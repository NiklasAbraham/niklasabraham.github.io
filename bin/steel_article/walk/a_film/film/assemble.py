"""assemble.py FRAMES_DIR OUT.mp4 [crf]: on gpu133. Fills missing in-between frames by motion interpolation, applies the colour table, encodes with exact key frames."""
import sys, os, subprocess, pathlib, shutil
d, out, crf = pathlib.Path(sys.argv[1]), sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else '25'; H = pathlib.Path(__file__).resolve().parent; FF = str(H.parent / 'ffmpeg'); N = 1824
KEYS = [0, 6.6, 13.6, 19.7, 25.8, 31.5, 37.6, 46.0, 50.6, 57.8, 66.4] + [2.9, 9.7, 17.7, 24.2, 28.3, 32.65, 42.7, 48.7, 53.7, 64.1, 70.4]
have = [(d / f'f_{i:04d}.png').exists() and (d / f'f_{i:04d}.png').stat().st_size > 1000 for i in range(N)]; miss = [i for i in range(N) if not have[i]]; print('missing', len(miss)); seq = d.parent / 'seq'; shutil.rmtree(seq, ignore_errors=True); seq.mkdir()
for i in range(N):
    if have[i]: os.symlink(d / f'f_{i:04d}.png', seq / f'f_{i:04d}.png')
i = 0
while i < len(miss):                                   # runs of missing odd frames
    j = i
    while j + 1 < len(miss) and miss[j + 1] == miss[j] + 2: j += 1
    a, b = max(miss[i] - 3, 0), min(miss[j] + 3, N - 2); a -= a % 2; ev = [k for k in range(a, b + 1, 2) if have[k]]; print('interpolate', miss[i], miss[j], len(ev), flush=True)
    tmp = d.parent / 'tmpi'; shutil.rmtree(tmp, ignore_errors=True); tmp.mkdir(); [os.symlink(d / f'f_{k:04d}.png', tmp / f'e_{n:04d}.png') for n, k in enumerate(ev)]
    if not os.environ.get('NOINTERP') and len(ev) > 3 and ev[-1] - ev[0] == 2 * (len(ev) - 1):
        subprocess.run([FF, '-y', '-loglevel', 'error', '-threads', '4', '-framerate', '12', '-i', f'{tmp}/e_%04d.png', '-vf', 'minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1', '-start_number', '0', f'{tmp}/o_%04d.png'], check=True)
        for k in miss[i:j + 1]:
            o = tmp / f'o_{k - ev[0]:04d}.png'
            if o.exists(): shutil.move(o, seq / f'f_{k:04d}.png')
    i = j + 1
last = None
for k in range(N):                                     # whatever is still missing repeats the frame before
    f = seq / f'f_{k:04d}.png'
    if f.exists(): last = f.resolve()
    elif last: os.symlink(last, f)
subprocess.run([FF, '-y', '-loglevel', 'error', '-threads', '4', '-framerate', '24', '-i', f'{seq}/f_%04d.png', '-vf', f'hqdn3d=1.5:1.2:3:3,lut3d={H}/grade.cube,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', crf, '-g', '48', '-force_key_frames', ','.join(f'{k:.4f}' for k in sorted(KEYS)), '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', out], check=True); print(out, os.path.getsize(out))
