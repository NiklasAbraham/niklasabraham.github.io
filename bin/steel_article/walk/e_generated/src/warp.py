"""warp.py <station…>: the camera move. Every target frame has an exact depth from Blender, so each pixel is put back into 3D, looked up in the generated picture
(seen from the first camera) and filled from its surroundings where the first camera could not see it. Moving fire, steam and flow come from the video model's
clip of the same, fixed view. Writes film/sNN.mp4 (picture) and film/cNN.mp4 (clay model), 1280x720, 25 fps, 162 frames."""
import struct, zlib, sys, json, pathlib, subprocess, numpy as np, torch, torch.nn.functional as F, cv2, imageio_ffmpeg
R = pathlib.Path(__file__).resolve().parents[1]; FF = imageio_ffmpeg.get_ffmpeg_exe(); D = 'cuda'; W, H, N = 1280, 720, 162; (R / 'film').mkdir(exist_ok=True)

# boxes (x0, y0, x1, y1) of the picture in which the still is kept, because the video model got something wrong there: people wandering about, iron running over the converter's rim, coke spilled under the car
STILL = {9: [(.26, .62, .62, 1), (0, .86, 1, 1)], 3: [(0, .3, .2, 1), (.6, .3, 1, 1)], 2: [(0, .655, 1, 1), (.67, .57, 1, 1)], 5: [(0, .58, .2, .84), (.62, .6, 1, .85)], 7: [(.525, .505, 1, 1), (0, .56, .525, 1)]}
FRAC = json.load(open(R / 'src/frac.json'))      # share of the rendered camera path that is used; the longer the way, the more the first picture has not seen


def pipe_in(args, n, shape, dt):
    p = subprocess.Popen([FF, '-loglevel', 'error', *args, '-'], stdout=subprocess.PIPE); k = int(np.prod(shape)) * np.dtype(dt).itemsize
    for _ in range(n):
        b = p.stdout.read(k)
        if len(b) < k: break
        yield np.frombuffer(b, dt).reshape(shape)
    p.kill()

# people are flat cards: (centre x, head, feet, half width) in the first frame, 0..1; they keep the distance of the ground at their feet
PEOPLE = {2: [(.275, .70, .83, .024)], 5: [(.082, .66, .80, .024), (.826, .635, .79, .045)], 6: [(.306, .62, .725, .03)], 7: [(.80, .70, .817, .02), (.842, .70, .817, .02), (.90, .70, .86, .02)]}
GHOST = {11: [(4.1, 4.8, 0)]}      # people of the model that the picture left out: their depth becomes the floor's


def exr(path):
    """one float channel, ZIP, as Blender's File Output node writes the depth"""
    b = path.read_bytes(); i = 8
    while b[i]:                                # attributes: name, type, size, value
        i = b.index(0, i) + 1; i = b.index(0, i) + 1; i += 4 + struct.unpack_from('<i', b, i)[0]
    i += 1; n = -(-H // 16); out = np.empty((H, W), np.float32)
    for o in struct.unpack_from(f'<{n}Q', b, i):
        y, m = struct.unpack_from('<ii', b, o); h = min(16, H - y); d = b[o + 8:o + 8 + m]
        if m < h * W * 4:
            a = np.frombuffer(zlib.decompress(d), np.uint8).astype(np.int64); a[1:] -= 128; a = np.cumsum(a).astype(np.uint8); c = np.empty_like(a); k = (len(a) + 1) // 2; c[0::2] = a[:k]; c[1::2] = a[k:]; d = c.tobytes()
        out[y:y + h] = np.frombuffer(d, '<f4').reshape(h, W)
    return out


def blur(x, r):
    k = max(1, int(r)); return F.interpolate(F.avg_pool2d(F.pad(x, (k, k, k, k), mode='replicate'), 2 * k + 1, stride=max(1, k // 2)), size=x.shape[-2:], mode='bilinear', align_corners=False)


def fill(c, m):
    """push-pull: holes (m = 0) take the weighted colour of the nearest known surroundings"""
    pyr = [(c * m, m)]
    while min(pyr[-1][0].shape[-2:]) > 4: a, b = pyr[-1]; pyr.append((F.avg_pool2d(a, 2, ceil_mode=True), F.avg_pool2d(b, 2, ceil_mode=True)))
    a, b = pyr[-1]; out = a / b.clamp(min=1e-4)
    for a, b in reversed(pyr[:-1]): u = F.interpolate(out, size=a.shape[-2:], mode='bilinear', align_corners=False); w = b.clamp(0, 1); out = (a / b.clamp(min=1e-4)) * w + u * (1 - w)
    return out


for k in map(int, sys.argv[1:]):
    cam = json.load(open(R / f'film/cam{k:02d}.json')); f = cam['lens'] / 36; M = torch.tensor(cam['mats'], dtype=torch.float64, device=D); fd = R / f'film/f{k:02d}'
    S = torch.tensor(cv2.imread(str(R / f'pic/s{k:02d}.png'))[:, :, ::-1].copy(), device=D).float().permute(2, 0, 1)[None] / 255; hs, ws = S.shape[-2:]
    vid = R / f'out/v{k:02d}.mp4'; V = pipe_in(['-i', str(vid), '-f', 'rawvideo', '-pix_fmt', 'rgb24'], 10 ** 6, (464, 832, 3), np.uint8) if vid.exists() else None
    yy, xx = torch.meshgrid(torch.arange(H, device=D) + .5, torch.arange(W, device=D) + .5, indexing='ij'); X = (xx / W - .5) / f; Y = -(yy - H / 2) / W / f
    enc = subprocess.Popen([FF, '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '25', '-i', '-', '-c:v', 'libx264', '-threads', '4', '-preset', 'medium', '-crf', '12', '-pix_fmt', 'yuv420p', str(R / f'film/s{k:02d}.mp4')], stdin=subprocess.PIPE)
    A = json.load(open(R / 'pic/align.json'))[str(k)]        # guide -> picture, src/align.py
    Z0 = V0 = None; keep = torch.ones(1, 1, hs, ws, device=D)
    for x0, y0, x1, y1 in STILL.get(k, []): keep[..., int(y0 * hs):int(y1 * hs), int(x0 * ws):int(x1 * ws)] = 0
    keep = blur(blur(keep, 14), 14)
    fr = FRAC[str(k)]; Ms = M; M = torch.stack([Ms[min(N - 1, int(i * fr))] * (1 - i * fr % 1) + Ms[min(N - 1, int(i * fr) + 1)] * (i * fr % 1) for i in range(N)]); held = {}
    for i in range(N):
        a0 = min(N - 1, int(i * fr)); a1 = min(N - 1, a0 + 1); t = i * fr % 1
        for a in (a0, a1): held.setdefault(a, None); held[a] = held[a] if held[a] is not None else torch.tensor(exr(fd / f'z_{a:04d}.exr'), device=D).clamp(max=4000.)
        for a in [a for a in held if a < a0]: del held[a]
        Za, Zb = held[a0], held[a1]; Z = torch.where((Za - Zb).abs() < .04 * Za, Za * (1 - t) + Zb * t, Za if t < .5 else Zb)      # between two poses
        W2C = torch.linalg.inv(M[i]).float(); cam3 = M[i][:3, 3].float()
        for q3 in GHOST.get(k, []):
            q = W2C @ torch.tensor([*q3, 1.], device=D); cx, cy, dq = (.5 + f * q[0] / -q[2]) * W, H / 2 - f * W * q[1] / -q[2], -q[2]; b = (xx > cx - 1.1 * f * W / dq) & (xx < cx + 1.1 * f * W / dq) & (yy < cy + .9 * f * W / dq) & (yy > cy - 2.1 * f * W / dq)
            dz = (torch.stack([X, Y, -torch.ones_like(X)], -1) @ M[i][:3, :3].float().T)[..., 2]; fl = torch.where(dz < -1e-3, (q3[2] - cam3[2]) / dz, Z); Z = torch.where(b, torch.maximum(Z, fl), Z)
        if Z0 is None: card = [(float(Z[int(y1 * H) + 2, int(x * W)]), x, y0, y1, hw) for x, y0, y1, hw in PEOPLE.get(k, [])]; card = [(M[0].float() @ torch.tensor([(x - .5) / f * dq, -(y1 - .5) * H / W / f * dq, -dq, 1.], device=D), (y1 - y0) * H / W / f * dq, hw / f * dq) for dq, x, y0, y1, hw in card]
        for p3, hm, wm in card:
            q = W2C @ p3; dq = -q[2]; cx, cy, e = (.5 + f * q[0] / dq) * W, H / 2 - f * W * q[1] / dq, f * W / dq; b = (xx > cx - wm * e) & (xx < cx + wm * e) & (yy < cy) & (yy > cy - hm * e) & (Z > dq * .93); Z = torch.where(b, dq, Z)
        if Z0 is None: Z0 = Z[None, None]; Zmin = -F.max_pool2d(-Z0, 5, 1, 2); Zmax = F.max_pool2d(Z0, 5, 1, 2)
        src = S
        if V is not None:
            v = next(V, None)
            if v is not None:
                v = F.interpolate(torch.tensor(v.copy(), device=D).float().permute(2, 0, 1)[None] / 255, size=(hs, ws), mode='bicubic', align_corners=False).clamp(0, 1)
                if V0 is None: V0 = v
                d = v - V0; a = blur(d.abs().amax(1, keepdim=True), 5); m = ((a - .05) / .14).clamp(0, 1); m = m * m * (3 - 2 * m); m, d = m * keep, d * keep; last = (S + d * .9) * (1 - m) + (v + (v - blur(v, 2)) * .5) * m
            src = last.clamp(0, 1)
        P = torch.stack([X * Z, Y * Z, -Z, torch.ones_like(Z)], -1).double() @ M[i].T; Q = P @ torch.linalg.inv(M[0]).T; q = -Q[..., 2]
        u = (Q[..., 0] / q * f * 2).float(); w = (-Q[..., 1] / q * f * 2).float(); q = q.float()          # u in half widths
        px, py = (u + 1) * 416, (w * ws / hs + 1) * 232; g = torch.stack([(A[0][0] * px + A[0][1] * py + A[0][2]) / 416 - 1, (A[1][0] * px + A[1][1] * py + A[1][2]) / 232 - 1], -1)[None]; gz = torch.stack([u, w * W / H], -1)[None]
        c = F.grid_sample(src, g, mode='bicubic', padding_mode='reflection', align_corners=False).clamp(0, 1); zn = F.grid_sample(Zmax, gz, mode='nearest', padding_mode='border', align_corners=False)[0, 0]
        ok = (q < zn * 1.03 + .15) & (u.abs() < 1.02) & ((w * ws / hs).abs() < 1.02); ok = ok[None, None].float(); ok = 1 - F.max_pool2d(1 - F.max_pool2d(ok, 3, 1, 1), 5, 1, 2)     # drop specks, widen real holes a little
        if (ok < 1).any():      # what the first camera could not see: mirror the nearest visible background along the line on which it moves; the rest is filled softly
            ce = torch.linalg.inv(M[0]).float() @ torch.tensor([*M[i][:3, 3].float().tolist(), 1.], device=D); X0, Y0 = (u + 1) * W / 2, (w * W / H + 1) * H / 2
            ex, ey = ((.5 + f * ce[0] / -ce[2]) * W, H / 2 - f * W * ce[1] / -ce[2]) if ce[2] < -1e-4 else (W / 2, H / 2); dx, dy = X0 - ex, Y0 - ey; l = torch.hypot(dx, dy).clamp(min=1); dx, dy = dx / l, dy / l; best = torch.zeros_like(X0)
            for n in range(1, 34):
                for sg in (1, -1):
                    gx, gy = X0 + sg * n * 4 * dx, Y0 + sg * n * 4 * dy; zs = F.grid_sample(Zmin, torch.stack([gx / W * 2 - 1, gy / H * 2 - 1], -1)[None], mode='nearest', padding_mode='zeros', align_corners=False)[0, 0]; best = torch.where((best == 0) & (zs > q * .93), torch.full_like(best, sg * n * 8.), best)
            mx, my = X0 + best * dx, Y0 + best * dy; zm = F.grid_sample(Z0, torch.stack([mx / W * 2 - 1, my / H * 2 - 1], -1)[None], mode='nearest', padding_mode='zeros', align_corners=False)[0, 0]; good = ((best != 0) & (zm > q * .8))[None, None].float()
            px, py = mx / W * 832, (my - H / 2) / W * 832 + 232; c2 = F.grid_sample(src, torch.stack([(A[0][0] * px + A[0][1] * py + A[0][2]) / 416 - 1, (A[1][0] * px + A[1][1] * py + A[1][2]) / 232 - 1], -1)[None], mode='bilinear', padding_mode='reflection', align_corners=False)
            c = torch.where(ok > 0, c, c2); have = torch.maximum(ok, good); s = blur(have, 1); c = c * s * have + fill(c, have) * (1 - s * have); s = blur(ok, 1); c = c * (.35 + .65 * s) + blur(c, 1) * (.65 - .65 * s)
        enc.stdin.write((c[0].permute(1, 2, 0).clamp(0, 1) * 255 + .5).byte().cpu().numpy().tobytes())
    enc.stdin.close(); enc.wait()
    subprocess.run([FF, '-y', '-loglevel', 'error', '-framerate', f'{25 * fr:.4f}', '-start_number', '0', '-i', str(fd / 'c_%04d.jpg'), '-frames:v', str(round((N - 1) * fr) + 1), '-c:v', 'libx264', '-threads', '4', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', str(R / f'film/c{k:02d}.mp4')], check=True)
    print(f'WARP {k:02d} frames {i + 1} video {vid.exists()}', flush=True)
