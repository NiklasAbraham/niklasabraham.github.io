"""One continuous run through a steelworks. blender -b -P film.py -- --frames 0-1679 --step 12 --res 480x270 --samples 24 --out DIR [--stations 4,5] [--still 7] [--noblur]"""
import sys, pathlib, time, os
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import argparse
from lib import *
import lib, st_a, st_b
ap = argparse.ArgumentParser(); ap.add_argument('--frames', default='0-1823'); ap.add_argument('--step', type=int, default=1); ap.add_argument('--offset', type=int, default=0); ap.add_argument('--res', default='480x270'); ap.add_argument('--samples', type=int, default=32); ap.add_argument('--out', default='out'); ap.add_argument('--stations', default=''); ap.add_argument('--device', default='OPTIX'); ap.add_argument('--threads', type=int, default=4); ap.add_argument('--novol', action='store_true'); ap.add_argument('--build', default=''); ap.add_argument('--noglare', action='store_true'); ap.add_argument('--passes', action='store_true'); ap.add_argument('--bench', action='store_true'); ap.add_argument('--thr', type=float, default=.05); ap.add_argument('--list', default=''); ap.add_argument('--skip', action='store_true')
a = ap.parse_args(sys.argv[sys.argv.index('--') + 1:])
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; T0 = time.time(); say = lambda *x: print(f'[{time.time() - T0:6.1f}s]', *x, flush=True)

# --- camera: time, position, look-at, exposure (stops), lens. One spline, no cut.
KEY = [(0., (-166, -52, 40), (-60, 2, 2), .0, 27), (2.6, (-88, -57, 25), (-10, -18, 6), .0, 27), (5., (-32, -62, 15.5), (4, -28, 8), .0, 26), (6.6, (28, -71, 20), (88, -14, 9), .0, 26),
  (8.6, (90, -30, 11.5), (134, -3, 7), .1, 26), (10.6, (118, -18.5, 7), (137, -4, 6.6), .1, 27), (12., (140, -18.5, 8.4), (172, -5, 14), .1, 26), (13.2, (192, -28, 15), (250, -6, 14), .1, 25),
  (14.4, (228, -6.5, 11.5), (262, 1.5, 8), .6, 24), (16., (266, -5.6, 11), (290, 2, 7), .7, 24), (17.4, (298, -8.4, 9.6), (309, 2, 5.), .6, 25), (18.5, (308, -9.8, 8.6), (312, 2, 4.4), .5, 25), (19.9, (338, -12, 13.6), (404, 6, 27), .3, 24),
  (21.4, (372, -40, 40), (428, 8, 40), .1, 24), (23.4, (404, -36, 36), (430, 9, 31), .1, 25), (25.2, (429, -24, 22), (432, 10, 19.5), .1, 25), (26.6, (445.5, -13, 17), (445, 9, 13.8), .2, 25),
  (28.6, (453, -2.4, 15.4), (447, 10, 13.1), .1, 25), (29.6, (459.5, -3.4, 16.), (458.5, 8, 12.2), .15, 25), (30.6, (467.5, -4.6, 15.2), (474, 10, 12.), .2, 25), (31.7, (479.5, -10.4, 11.4), (480, 10, 7.6), .2, 25), (32.7, (488.5, -8.4, 6.8), (483, 10, 5.2), .2, 25), (34., (504, -4, 4.2), (527, 9, 3.2), .1, 26), (35.6, (548, -2.2, 3.2), (575, 9, 3.2), .1, 26), (37.2, (606, -1, 5), (650, 6, 8), .3, 25),
  (38.8, (643, -6, 11), (668, 12, 18), .7, 24), (40.8, (660, -14, 17), (670, 10, 18.4), .5, 24), (43., (684, -13, 16.4), (696, 16, 15.6), .4, 24), (45.2, (712, -12, 14), (723, 17, 11), .5, 24), (47., (743, -7, 11), (764, 13, 8), .7, 25),
  (49.2, (766, -3, 9.4), (780, 13, 9.4), .7, 25), (51.2, (800, -8, 15), (828, 9, 17.5), .7, 24), (53.2, (829, -7.4, 18.6), (842, 8, 14.4), .6, 24), (55., (856, -4., 9.6), (852.5, 8.5, 6.2), .5, 25), (56.1, (866, -4.8, 7.4), (867, 7.5, 3.8), .5, 25), (56.9, (877, -5.6, 6.3), (883, 6.4, 3.4), .5, 26), (58., (896, -7, 6.5), (925, 3, 4), .7, 25),
  (59.4, (918, -9.4, 6), (939, 5, 2.5), .7, 25), (60.8, (939, -7.4, 5.2), (942, 6, 2.), .6, 25), (62.2, (956, -6., 5), (965, 6, 3), .6, 25), (64.4, (987, -4.6, 5.), (1003, 6, 2.6), .7, 25), (66.6, (1027, -4.2, 4.8), (1052, 6, 2.4), .7, 25), (69., (1070, -3.6, 5.2), (1092, 5.6, 2.2), .7, 25), (71.2, (1100, -5.2, 4.4), (1110.5, 5.4, 1.8), .6, 26), (73.2, (1120, -7, 4.6), (1138, 3, 2), .7, 25), (76., (1138, -4.5, 6), (1168, 2, 3.4), .7, 25)]
START = [0, 6.6, 13.6, 19.7, 25.8, 32.4, 37.6, 46.0, 50.6, 57.8, 66.4]; END = 76.0; NF = int(END * FPS)
tt = np.array([k[0] for k in KEY]); VV = np.array([[*k[1], *k[2], k[3], k[4]] for k in KEY], float)
def cam_at(t):
    i = int(np.clip(np.searchsorted(tt, t, 'right') - 1, 0, len(tt) - 2)); h = tt[i + 1] - tt[i]; u = np.clip((t - tt[i]) / h, 0, 1)
    def m(j):
        if j in (0, len(tt) - 1): return np.zeros(VV.shape[1])
        d0, d1 = (VV[j] - VV[j - 1]) / (tt[j] - tt[j - 1]), (VV[j + 1] - VV[j]) / (tt[j + 1] - tt[j]); w0, w1 = tt[j + 1] - tt[j], tt[j] - tt[j - 1]; return (d0 * w0 + d1 * w1) / (w0 + w1)
    return (2 * u ** 3 - 3 * u * u + 1) * VV[i] + (u ** 3 - 2 * u * u + u) * h * m(i) + (3 * u * u - 2 * u ** 3) * VV[i + 1] + (u ** 3 - u * u) * h * m(i + 1)
station_of = lambda t: int(np.searchsorted(START, t + 1e-6, 'right'))

def cam_rt(t):
    c = cam_at(t); d = c[3:6] - c[:3]; d /= np.linalg.norm(d); r_ = np.cross(d, V3(0, 0, 1)); r_ /= np.linalg.norm(r_); return np.stack([r_, np.cross(r_, d), -d], 1), c[:3]
lib.CAM[0] = cam_rt
# --- build
mats(); say('materials'); f0, f1 = (int(x) for x in a.frames.split('-')); f1 = min(f1, NF - 1); FR = [int(x) for x in (open(a.list[1:]).read() if a.list[0] == '@' else a.list).split(',')] if a.list else (list(range(f0, f1 + 1, 2)) + list(range(f0 + 1, f1 + 1, 2)) if a.passes else list(range(f0 + a.offset, f1 + 1, a.step)))
NEAR = {1: (1, 2), 2: (1, 2, 3), 3: (2, 3, 4), 4: (3, 4, 5, 6), 5: (4, 5, 6), 6: (4, 5, 6, 7), 7: (6, 7, 8), 8: (7, 8, 9), 9: (8, 9, 10), 10: (9, 10, 11), 11: (10, 11)}
VS = [0, 120, 326, 440, 619, 778, 902, 1060, 1214, 1360, 1594]          # frames where the set of visible units changes: while the new one is out of view
vis_of = lambda t: NEAR[int(np.searchsorted(VS, round(t * FPS), 'right'))]
need = sorted({n for f in FR for n in vis_of(f / FPS)} | ({10} if any(station_of(f / FPS) == 11 for f in FR) else set()))
if a.build: need = [int(x) for x in a.build.split(',')]
W = K('world', 0); [W.bx(x0, x1, y0, y1, -.3, -.05, 'ground') for x0, x1, y0, y1 in ((-420, 230, -400, 27.5), (230, 1500, -400, 500))]
for n in need: getattr(st_a if n <= 4 else st_b, f's{n}')(); say('station', n)
st_a.skyline(W)
flush_all(); colls = {n: [c for c in sc.collection.children if c.name.startswith(f's{n:02d}_')] for n in need}; say('meshes', sum(len(m.polygons) for m in bpy.data.meshes), 'faces', len(bpy.data.objects), 'objects')
if a.novol:
    for o in bpy.data.objects:
        if o.type == 'MESH' and o.data.materials and o.data.materials[0].name[:3] in ('hz3', 'hz5', 'hz7', 'hz8', 'hz9', 'hz1') : o.hide_render = True
# --- animation curves, sampled on the frames that are rendered (and their neighbours, for motion blur)
def curves(ob, path, F, V):
    ob.animation_data_create(); act = ob.animation_data.action or bpy.data.actions.new(ob.name); ob.animation_data.action = act; V = np.asarray(V, float).reshape(len(F), -1)
    for i in range(V.shape[1]):
        fc = act.fcurves.new(path, index=i); fc.keyframe_points.add(len(F)); fc.keyframe_points.foreach_set('co', np.stack([F, V[:, i]], 1).astype(np.float32).ravel()); fc.keyframe_points.foreach_set('interpolation', [1] * len(F)); fc.update()
F = np.arange(f0 - 1, f1 + 3); cd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.sensor_width = 36; cd.clip_start = .1; cd.clip_end = 2500; cam.rotation_mode = 'QUATERNION'
C = np.array([cam_at(f / FPS) for f in F]); shake = lambda f, s: .010 * math.sin(f * .21 + s) + .006 * math.sin(f * .47 + 2 * s)
Q = []; pq = None
for f, c in zip(F, C):
    q = Vector(c[3:6] - c[:3]).to_track_quat('-Z', 'Y')
    if pq and pq.dot(q) < 0: q.negate()
    Q.append(tuple(q)); pq = q
for o_ in lib.STREAKS: o_.parent = cam
curves(cam, 'location', F, C[:, :3]); curves(cam, 'rotation_quaternion', F, Q); curves(cd, 'lens', F, C[:, 7]); EXP = {int(f): c[6] for f, c in zip(F, C)}
for ob, st, fn in ANIM:
    if st not in need: continue
    rng = [f for f in F if any(st in vis_of(min(max(f + d, 0), NF - 1) / FPS) for d in (-1, 0, 1))] or list(F[:2]); vals = [fn(f / FPS) for f in rng]
    if vals[0][0] is not None: curves(ob, 'location', rng, [v[0] for v in vals])
    if vals[0][1] is not None: curves(ob, 'rotation_euler', rng, [v[1] for v in vals])
say('animation')
# --- sky, sun, render settings
w = bpy.data.worlds.new('sky'); sc.world = w; w.use_nodes = True; nt = w.node_tree; sk = nt.nodes.new('ShaderNodeTexSky'); sk.sky_type = 'NISHITA'; sk.sun_disc = False; sk.sun_elevation = math.radians(11); sk.sun_rotation = math.radians(215); sk.air_density = 1.4; sk.dust_density = 3.; sk.ozone_density = 1.2; bg = nt.nodes['Background']; nt.links.new(sk.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .30
sl = bpy.data.lights.new('sun', 'SUN'); sl.energy = 3.4; sl.angle = math.radians(1.2); sl.color = (1, .82, .62); so = bpy.data.objects.new('sun', sl); so.rotation_euler = Vector((.62, .72, -.36)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(so)
sc.render.engine = 'CYCLES'; cy = sc.cycles; pf = bpy.context.preferences.addons['cycles'].preferences
if a.device != 'CPU':
    pf.compute_device_type = a.device; pf.refresh_devices(); [setattr(d, 'use', d.type == a.device) for d in pf.devices]; cy.device = 'GPU'
cy.samples = a.samples; cy.use_adaptive_sampling = True; cy.adaptive_threshold = a.thr; cy.use_denoising = True; cy.denoiser = 'OPTIX' if a.device == 'OPTIX' else 'OPENIMAGEDENOISE'; cy.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; cy.max_bounces = 5; cy.diffuse_bounces = 2; cy.glossy_bounces = 2; cy.transmission_bounces = 2; cy.volume_bounces = 0; cy.transparent_max_bounces = 10; cy.sample_clamp_indirect = 3.; cy.sample_clamp_direct = 0; cy.caustics_reflective = cy.caustics_refractive = False; cy.use_light_tree = True; cy.volume_step_rate = 4.; cy.volume_max_steps = 32; cy.blur_glossy = 1.
r = sc.render; r.resolution_x, r.resolution_y = (int(x) for x in a.res.split('x')); r.resolution_percentage = 100; r.use_persistent_data = True; r.use_motion_blur = True; r.motion_blur_shutter = .5; r.threads_mode = 'FIXED'; r.threads = a.threads; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGB'; r.image_settings.compression = 15; r.fps = FPS
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'; sc.frame_start, sc.frame_end = f0, f1
# aerial haze by depth outdoors and glow around what is white hot, in the compositor
sc.use_nodes = True; ct = sc.node_tree; ct.nodes.clear(); vl = sc.view_layers[0]; vl.use_pass_mist = True; w.mist_settings.start = 30; w.mist_settings.depth = 900; w.mist_settings.falloff = 'LINEAR'
rl = ct.nodes.new('CompositorNodeRLayers'); gl = ct.nodes.new('CompositorNodeGlare'); gl.glare_type = 'FOG_GLOW'; gl.quality = 'MEDIUM'; gl.threshold = 2.2; gl.size = 7; gl.mix = -.80; mx = ct.nodes.new('CompositorNodeMixRGB'); mx.inputs[2].default_value = (.50, .47, .46, 1); ml = ct.nodes.new('CompositorNodeMath'); ml.operation = 'MULTIPLY'; ml.inputs[1].default_value = .55; cp = ct.nodes.new('CompositorNodeComposite')
ct.links.new(rl.outputs['Mist'], ml.inputs[0]); ct.links.new(ml.outputs[0], mx.inputs[0]); ct.links.new(rl.outputs['Image'], mx.inputs[1]); ct.links.new(mx.outputs[0], gl.inputs[0]); ct.links.new(gl.outputs[0], cp.inputs[0])
XP = lambda t: float(np.interp(t, [0, 13.4, 14.6, 18.6, 20, 24, 26.4, 32.6, 34, 37.8, 38.8, 46, 47.5, 57, 58.5, 76], [.95, .8, 1.35, 1.35, .8, .55, .35, .4, .8, .8, .7, .7, .85, .85, .95, .85]))
if a.noglare: ct.links.new(mx.outputs[0], cp.inputs[0])
INDOOR = lambda t: (14.3 < t < 19.1) or t > 38.4
os.makedirs(a.out, exist_ok=True); say('ready', len(FR), 'frames'); shown = None
for i, f in enumerate(FR):
    if a.bench and i == 4: ct.links.new(mx.outputs[0], cp.inputs[0]); say('-- no glare')
    if a.bench and i == 7: [setattr(o, 'hide_render', True) for o in bpy.data.objects if o.name.startswith('haze')]; say('-- no haze')
    if a.bench and i == 10: r.use_motion_blur = False; say('-- no blur')
    if a.bench and i == 13: cy.samples = 1; say('-- 1 sample')
    if a.bench and i == 16: sc.use_nodes = False; say('-- no comp')
    if a.bench and i == 19: cy.use_denoising = False; say('-- no denoise')
    t = f / FPS; st = station_of(t); p = f'{a.out}/f_{f:04d}.png'
    if a.skip and os.path.exists(p): continue
    vis = set(vis_of(t))
    if vis != shown:
        for n, cs in colls.items(): [setattr(c, 'hide_render', n not in vis) for c in cs]
        shown = vis
    for n, fn in TICK:
        if n in vis: fn(t)
    for n, s_, fn in MOVE:
        if n is None or n in vis: s_.default_value = fn(t)
    sc.view_settings.exposure = EXP[f] + XP(t); ml.inputs[1].default_value = .07 if INDOOR(t) else .40
    sc.frame_set(f); r.filepath = p; t1 = time.time(); bpy.ops.render.render(write_still=True); say(f'frame {f} station {st} {time.time() - t1:.2f}s ({i + 1}/{len(FR)})')
