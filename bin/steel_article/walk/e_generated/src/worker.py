"""One worker under one GPU lease. Takes jobs from queue/*.json in name order, writes to out/; ends after IDLE seconds without work or when the file STOP exists.
Job types: edit (Qwen-Image-Edit 2511, 4 steps), i2v (Wan 2.2 A14B, 4 steps), film (FILM interpolation), sh (a shell command, e.g. Blender; ComfyUI frees the card first)."""
import json, os, pathlib, shutil, subprocess, sys, time, urllib.request, urllib.error
import imageio_ffmpeg
R = pathlib.Path(__file__).resolve().parents[1]; C = pathlib.Path.home() / 'trailer/ComfyUI'; OUT = R / 'out'; Q = R / 'queue'; T = R / 'comfy'
for d in (OUT, Q, T / 'in', T / 'out/s', T / 'tmp'): d.mkdir(exist_ok=True, parents=True)
PORT = int(os.environ.get('PORT', 8431)); U = f'http://127.0.0.1:{PORT}'; IDLE = float(os.environ.get('IDLE', 240)); FF = imageio_ffmpeg.get_ffmpeg_exe()
NEG = 'camera movement, zoom, pan, shaking camera, scene cut, morphing, deformed machinery, new objects appearing, text, subtitles, watermark, logo, flicker, oversaturated, cartoon, 3d render, low quality, blurry'


def post(path, d):
    try: return json.load(urllib.request.urlopen(urllib.request.Request(U + path, json.dumps(d).encode(), {'Content-Type': 'application/json'}), timeout=60))
    except urllib.error.HTTPError as e: raise RuntimeError(e.read().decode()[:2000])
    except json.JSONDecodeError: return {}


def N(cls, **k): return {'class_type': cls, 'inputs': k}


def img(g, f, w=None, h=None):
    n = f.replace('/', '_'); shutil.copy(R / f, T / 'in' / n); i = 'img_' + n; g[i] = N('LoadImage', image=n)
    if w: g[i + '_s'] = N('ImageScale', image=[i, 0], upscale_method='lanczos', width=w, height=h, crop='center'); return [i + '_s', 0]
    return [i, 0]


def edit(j):
    w, h = j.get('size', [1664, 928])
    g = {'u': N('UNETLoader', unet_name='qwen_image_edit_2511_fp8mixed.safetensors', weight_dtype='default'),
         'l': N('LoraLoaderModelOnly', model=['u', 0], lora_name='Qwen-Image-Edit-2511-Lightning-4steps-V1.0-bf16.safetensors', strength_model=1.0),
         's': N('ModelSamplingAuraFlow', model=['l', 0], shift=3.1), 'n': N('CFGNorm', model=['s', 0], strength=1.0),
         'c': N('CLIPLoader', clip_name='qwen_2.5_vl_7b_fp8_scaled.safetensors', type='qwen_image', device='default'), 'v': N('VAELoader', vae_name='qwen_image_vae.safetensors')}
    im = {f'image{i + 1}': img(g, f) for i, f in enumerate(j['refs'])}
    g['p'] = N('TextEncodeQwenImageEditPlus', clip=['c', 0], vae=['v', 0], prompt=j['prompt'], **im); g['q'] = N('TextEncodeQwenImageEditPlus', clip=['c', 0], vae=['v', 0], prompt='', **im)
    for a, b in (('p', 'pp'), ('q', 'qq')): g[b] = N('FluxKontextMultiReferenceLatentMethod', conditioning=[a, 0], reference_latents_method='index_timestep_zero')
    g['e'] = N('EmptySD3LatentImage', width=w, height=h, batch_size=1)
    g['k'] = N('KSampler', model=['n', 0], positive=['pp', 0], negative=['qq', 0], latent_image=['e', 0], seed=j.get('seed', 1), steps=j.get('steps', 4), cfg=1.0, sampler_name='euler', scheduler='simple', denoise=1.0)
    g['d'] = N('VAEDecode', samples=['k', 0], vae=['v', 0]); g['o'] = N('SaveImage', images=['d', 0], filename_prefix='s/' + j['name']); return g


def i2v(j):
    w, h = j.get('size', [832, 464]); st = j.get('steps', 4); hs = j.get('high', st // 2)
    g = {'c': N('CLIPLoader', clip_name='umt5_xxl_fp8_e4m3fn_scaled.safetensors', type='wan', device='default'), 'v': N('VAELoader', vae_name='wan_2.1_vae.safetensors'),
         'p': N('CLIPTextEncode', clip=['c', 0], text=j['prompt']), 'q': N('CLIPTextEncode', clip=['c', 0], text=NEG)}
    for x in ('high', 'low'):
        g['u' + x] = N('UNETLoader', unet_name=f'wan2.2_i2v_{x}_noise_14B_fp8_scaled.safetensors', weight_dtype='default')
        g['l' + x] = N('LoraLoaderModelOnly', model=['u' + x, 0], lora_name=f'wan2.2_i2v_lightx2v_4steps_lora_v1_{x}_noise.safetensors', strength_model=1.0); g['s' + x] = N('ModelSamplingSD3', model=['l' + x, 0], shift=5.0)
    g['w'] = N('WanImageToVideo', positive=['p', 0], negative=['q', 0], vae=['v', 0], width=w, height=h, length=j.get('frames', 81), batch_size=1, start_image=img(g, j['start'], w, h))
    kk = dict(noise_seed=j.get('seed', 1), steps=st, cfg=1.0, sampler_name='euler', scheduler='simple', positive=['w', 0], negative=['w', 1])
    g['k1'] = N('KSamplerAdvanced', model=['shigh', 0], add_noise='enable', latent_image=['w', 2], start_at_step=0, end_at_step=hs, return_with_leftover_noise='enable', **kk)
    g['k2'] = N('KSamplerAdvanced', model=['slow', 0], add_noise='disable', latent_image=['k1', 0], start_at_step=hs, end_at_step=10000, return_with_leftover_noise='disable', **kk)
    g['d'] = N('VAEDecode', samples=['k2', 0], vae=['v', 0])
    if j.get('film', 1):    # twice the frame rate straight away
        g['fm'] = N('FrameInterpolationModelLoader', model_name='film_net_fp16.safetensors'); g['f'] = N('FrameInterpolate', interp_model=['fm', 0], images=['d', 0], multiplier=2)
    g['o'] = N('SaveImage', images=['f' if j.get('film', 1) else 'd', 0], filename_prefix='s/' + j['name']); return g


def done(j): return any((OUT / (j['name'] + e)).exists() for e in ('.png', '.mp4', '.ok'))


log = open(R / 'comfy.log', 'w')
srv = subprocess.Popen([sys.executable, 'main.py', '--listen', '127.0.0.1', '--port', str(PORT), '--disable-auto-launch', '--disable-all-custom-nodes', '--reserve-vram', os.environ.get('RESERVE', '3.0'), '--input-directory', str(T / 'in'), '--output-directory', str(T / 'out'), '--temp-directory', str(T / 'tmp'), '--database-url', 'sqlite:///:memory:'], cwd=C, stdout=log, stderr=log)
try:
    for _ in range(200):
        try: urllib.request.urlopen(U + '/system_stats', timeout=2); break
        except Exception:
            if srv.poll() is not None: sys.exit('ComfyUI crashed, see comfy.log')
            time.sleep(1)
    print('READY on GPU', os.environ.get('CUDA_VISIBLE_DEVICES'), flush=True); last = time.time(); bad = set()
    while not (R / 'STOP').exists() and time.time() - last < IDLE:
        j = None
        for q in sorted(Q.glob('*.json')):
            try: L = json.load(open(q))
            except Exception: continue
            j = next((x for x in L if not done(x) and x['name'] not in bad), None)
            if j: break
        if not j: time.sleep(2); continue
        t0 = time.time()
        try:
            if j['type'] == 'sh':
                urllib.request.urlopen(urllib.request.Request(U + '/free', b'{"unload_models":true,"free_memory":true}', {'Content-Type': 'application/json'}), timeout=60); time.sleep(3)
                r = subprocess.run(j['cmd'], shell=True, cwd=R, stdout=open(OUT / (j['name'] + '.log'), 'w'), stderr=subprocess.STDOUT)
                if r.returncode: raise RuntimeError(f'exit {r.returncode}')
                (OUT / (j['name'] + '.ok')).touch()
            else:
                pid = post('/prompt', {'prompt': {'edit': edit, 'i2v': i2v}[j['type']](j)})['prompt_id']
                while True:
                    time.sleep(1); h = json.load(urllib.request.urlopen(f'{U}/history/{pid}', timeout=30)).get(pid)
                    if srv.poll() is not None: sys.exit('ComfyUI crashed')
                    if h and h['status'].get('completed'): break
                    if h and h['status'].get('status_str') == 'error': raise RuntimeError(json.dumps(h['status']['messages'][-1])[:1200])
                fs = [T / 'out' / f['subfolder'] / f['filename'] for f in h['outputs']['o']['images']]
                if j['type'] == 'edit': shutil.move(fs[0], OUT / (j['name'] + '.png'))
                else:
                    d = T / 'tmp' / (j['name'] + '_f'); shutil.rmtree(d, ignore_errors=True); d.mkdir(parents=True); [f.rename(d / f'{i:04d}.png') for i, f in enumerate(fs)]; tmp = OUT / ('.' + j['name'] + '.mp4')
                    subprocess.run([FF, '-y', '-loglevel', 'error', '-framerate', '25', '-i', str(d / '%04d.png'), '-c:v', 'libx264', '-threads', '4', '-preset', 'fast', '-crf', '8', '-pix_fmt', 'yuv420p', str(tmp)], check=True); tmp.rename(OUT / (j['name'] + '.mp4')); shutil.rmtree(d)
            print(f"OK {j['name']} {time.time() - t0:.0f} s", flush=True)
        except Exception as e: bad.add(j['name']); print(f"BAD {j['name']} {e}", flush=True)
        last = time.time()
finally:
    srv.terminate()
    try: srv.wait(15)
    except Exception: srv.kill()
print('WORKER_END', flush=True)
