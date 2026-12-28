"""blender -b -P render.py -- still|film <out> <station ids…>
still: <out>/gNN.png (closed, guide for the image model) and <out>/mNN.png (model view) at 1664x928 with the camera at t = 0; labels at 1280x720.
film: <out>/fNN/c_####.jpg (model view, clay) and <out>/fNN/z_####.exr (depth) along the camera path; <out>/camNN.json."""
import sys, pathlib, json, math, time
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H))
import bpy, numpy as np
from mathutils import Vector
import kit, stations
MODE, OUT, *IDS = sys.argv[sys.argv.index('--') + 1:]; OUT = pathlib.Path(OUT); OUT.mkdir(parents=True, exist_ok=True); N = 162; FULL = (1664, 928)
CUTS = {4}


def gpu(sc):
    p = bpy.context.preferences.addons['cycles'].preferences
    for k in ('OPTIX', 'CUDA'):
        try: p.compute_device_type = k
        except TypeError: continue
        p.refresh_devices(); on = [d for d in p.devices if d.type == k]
        for d in p.devices: d.use = d.type == k
        if on: sc.cycles.device = 'GPU'; return k


def light(kind, cam):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']
    s = dict(out=((.72, .80, .90), .75), dusk=((.42, .50, .66), .55), **{'in': ((.55, .60, .68), .42)})[kind]; bg.inputs[0].default_value = (*s[0], 1); bg.inputs[1].default_value = s[1]
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = dict(out=3.2, dusk=1.2)[kind] if kind != 'in' else 1.1; l.color = (1, .93, .84) if kind == 'out' else (1, .85, .72); l.angle = .05 if kind != 'in' else .6
    o = bpy.data.objects.new('sun', l); bpy.context.scene.collection.objects.link(o); o.rotation_euler = (math.radians(48), math.radians(8), math.radians(38)) if kind != 'in' else (math.radians(38), math.radians(-14), 0)


def camat(cam, t):
    p0, q0, p1, q1 = map(np.array, cam); e = t; e = .82 * t + .18 * (3 * t * t - 2 * t ** 3); return p0 + (p1 - p0) * e, q0 + (q1 - q0) * e


def place(o, p, q): o.location = Vector(p); o.rotation_euler = (Vector(q) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()


for k in map(int, IDS):
    t0 = time.time()
    for cut in ([False, True] if k in CUTS else [False]):
        bpy.ops.wm.read_factory_settings(use_empty=True); kit.MATS.clear(); kit.ACC.clear(); sc = bpy.context.scene
        S = getattr(stations, f's{k:02d}')(cut); kit.flush(); light(S['light'], None)
        c = bpy.data.cameras.new('c'); c.lens = S['lens']; c.clip_start = .1; c.clip_end = 3000; co = bpy.data.objects.new('c', c); sc.collection.objects.link(co); sc.camera = co
        sc.render.engine = 'CYCLES'; dev = gpu(sc); sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPTIX' if dev == 'OPTIX' else 'OPENIMAGEDENOISE'; sc.cycles.max_bounces = 4; sc.view_settings.view_transform = 'AgX' if 'AgX' in [i.name for i in type(sc.view_settings).bl_rna.properties['view_transform'].enum_items] else 'Filmic'; sc.view_settings.exposure = .35 if MODE == 'still' or S['light'] != 'in' else .95
        sc.render.threads_mode = 'FIXED'; sc.render.threads = 4; sc.render.use_persistent_data = True; sc.cycles.use_adaptive_sampling = True
        hits = {}
        if MODE == 'labels': pass
        elif MODE == 'still':
            place(co, *camat(S['cam'], 0)); sc.render.resolution_x, sc.render.resolution_y = FULL; sc.cycles.samples = 48; sc.render.image_settings.file_format = 'PNG'
            sc.render.filepath = str(OUT / f'{"m" if cut else "g"}{k:02d}.png'); bpy.ops.render.render(write_still=True)
        else:
            d = OUT / f'f{k:02d}'; d.mkdir(exist_ok=True); sc.render.resolution_x, sc.render.resolution_y = 1280, 720; sc.cycles.samples = 6; sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 93
            need_z = not cut; need_c = cut or k not in CUTS
            if not need_c: sc.cycles.samples = 1; sc.cycles.use_denoising = False
            if need_z:
                sc.view_layers[0].use_pass_z = True; sc.use_nodes = True; nt = sc.node_tree; nt.nodes.clear(); rl = nt.nodes.new('CompositorNodeRLayers'); cm = nt.nodes.new('CompositorNodeComposite'); nt.links.new(rl.outputs['Image'], cm.inputs[0])
                fo = nt.nodes.new('CompositorNodeOutputFile'); fo.base_path = str(d); fo.format.file_format = 'OPEN_EXR'; fo.format.color_mode = 'RGB'; fo.format.color_depth = '32'; fo.format.exr_codec = 'ZIP'; fo.file_slots[0].path = 'z_'; nt.links.new(rl.outputs['Depth'], fo.inputs[0])
            sc.frame_start, sc.frame_end = 0, N - 1; J = []
            for f in range(N):
                place(co, *camat(S['cam'], f / (N - 1))); co.keyframe_insert('location', frame=f); co.keyframe_insert('rotation_euler', frame=f)
                bpy.context.view_layer.update(); J.append([list(r) for r in co.matrix_world])
            sc.render.filepath = str(d / ('c_####' if need_c else 'x_####')); bpy.ops.render.render(animation=True)
        # labels: 2D track over the path
        f = S['lens'] / 36 * 16 / 9; tr = {}; M = []
        for i in range(0, 28):
            place(co, *camat(S['cam'], i / 27)); bpy.context.view_layer.update(); m = np.array(co.matrix_world); M.append(m.tolist())
            for n, p, dx, dy, w in S['labels']:
                q = np.linalg.inv(m) @ np.array([*p, 1.]); tr.setdefault(n, dict(p=p, dx=dx, dy=dy, w=w, xy=[]))['xy'].append([round(50 + 50 * f * 9 / 16 * q[0] / -q[2] * 2 * .5 * 2, 2) if 0 else round((.5 + S['lens'] / 36 * q[0] / -q[2]) * 100, 2), round((.5 - S['lens'] / 36 * 16 / 9 * q[1] / -q[2]) * 100, 2)])
        J = J if MODE == 'film' else []
        (OUT / f'cam{k:02d}.json').write_text(json.dumps(dict(lens=S['lens'], labels=tr, mats=J)))
    print(f'STATION {k:02d} {MODE} {time.time() - t0:.1f} s', flush=True)
