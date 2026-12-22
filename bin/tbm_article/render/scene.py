"""The machine of the figures in a cut block of ground, for the card and the hero of the post (Cycles).
bk.py render scene.py --out DIR --name N --with GLB_AND_JSON -- extra: --shot ground|break|studio|whole"""
import bpy, json, math, random, sys
from mathutils import Vector, noise
from blenderkit import runtime as rt, look
a = rt.args({'samples': 256, 'res': '1200x800', 'opaque': False}); X = a.extra
shot = X[X.index('--shot') + 1] if '--shot' in X else 'ground'
whole = shot == 'whole'; src = 'whole' if whole else 'shield'
look.clear(); D = json.load(open(rt.here() / f'{src}.json')); R = D['R']
bpy.ops.import_scene.gltf(filepath=str(rt.here() / f'{src}.glb'))
for o in [o for o in bpy.context.scene.objects if o.name.startswith('grout') or (whole and o.name.startswith('duct_'))]: bpy.data.objects.remove(o) # so that the concrete segments show
obs = [o for o in bpy.context.scene.objects if o.type == 'MESH']; S = lambda c: tuple(((v / 12.92) if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in (int(c[i:i + 2], 16) / 255 for i in (1, 3, 5))) + (1,)

# ---------------------------------------------------------------- materials: painted steel with worn edges, dust and scratches
LOOK = {'head': ('#0c7566', .15, .4), 'tool': ('#e0a21a', .35, .38), 'steel': ('#aeb7c2', .9, .34), 'carbide': ('#e8ecf1', .85, .28), 'dark': ('#1f2933', .5, .5), 'black': ('#151b21', .2, .7), 'shield': ('#dfe4ea', .1, .4), 'frame': ('#8d9db0', .2, .5), 'drive': ('#0b4fc0', .2, .38), 'thrust': ('#b4552f', .2, .4), 'concrete': ('#a9aba8', 0, .85), 'concrete2': ('#bcbdb8', 0, .85), 'support': ('#23466f', .2, .45), 'cabin': ('#f4f6f8', .05, .4), 'vest': ('#f2791a', 0, .8)}
def paint(m, name):
    m.use_nodes = True; nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); L = nt.links.new; N = nt.nodes.new
    for l in list(nt.links):
        if l.to_node == b: nt.links.remove(l)
    c, me, ro = LOOK.get(name, (None, None, None)); col = S(c) if c else tuple(b.inputs['Base Color'].default_value)
    if me is not None: b.inputs['Metallic'].default_value = me; b.inputs['Roughness'].default_value = ro
    if name in ('skin', 'vest', 'glass', 'red'): b.inputs['Base Color'].default_value = col; return
    co = N('ShaderNodeTexCoord'); n1 = N('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = .55; n1.inputs['Detail'].default_value = 9; n1.inputs['Roughness'].default_value = .68; L(co.outputs['Object'], n1.inputs['Vector'])
    dust = N('ShaderNodeValToRGB'); e = dust.color_ramp.elements; e[0].position, e[1].position = .5, .74; L(n1.outputs['Fac'], dust.inputs['Fac'])
    amt = {'head': .4, 'tool': .4, 'steel': .3, 'carbide': .15, 'shield': .22, 'concrete': .18, 'concrete2': .18}.get(name, .2)
    mu = N('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = amt; L(dust.outputs['Color'], mu.inputs[0])
    mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs['A'].default_value = col; mx.inputs['B'].default_value = S('#8b7358' if name in ('head', 'tool', 'steel', 'carbide', 'dark', 'black') else '#9a9184'); L(mu.outputs[0], mx.inputs['Factor']); out = mx.outputs['Result']
    if name in ('head', 'tool', 'thrust', 'drive', 'support'): # paint worn off along the edges
        g = N('ShaderNodeNewGeometry'); bv = N('ShaderNodeBevel'); bv.samples = 6; bv.inputs['Radius'].default_value = .035; dt = N('ShaderNodeVectorMath'); dt.operation = 'DOT_PRODUCT'; L(bv.outputs[0], dt.inputs[0]); L(g.outputs['Normal'], dt.inputs[1]); r2 = N('ShaderNodeValToRGB'); q = r2.color_ramp.elements; q[0].position, q[1].position = .86, .99; q[0].color, q[1].color = (1, 1, 1, 1), (0, 0, 0, 1); L(dt.outputs['Value'], r2.inputs['Fac'])
        m2 = N('ShaderNodeMath'); m2.operation = 'MULTIPLY'; m2.inputs[1].default_value = .55; L(r2.outputs['Color'], m2.inputs[0]); w = N('ShaderNodeMix'); w.data_type = 'RGBA'; w.inputs['B'].default_value = S('#c9ced4'); L(out, w.inputs['A']); L(m2.outputs[0], w.inputs['Factor']); out = w.outputs['Result']; L(bv.outputs[0], b.inputs['Normal'])
    L(out, b.inputs['Base Color'])
    if name.startswith('concrete'):
        n2 = N('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 7; n2.inputs['Detail'].default_value = 6; L(co.outputs['Object'], n2.inputs['Vector']); bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = .12; bp.inputs['Distance'].default_value = .05; L(n2.outputs['Fac'], bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal'])
def section(m, c): # the front quarter is taken away; cut faces are flat colour
    nt = m.node_tree; N, L = nt.nodes.new, nt.links.new; o = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'); b = o.inputs['Surface'].links[0].from_socket; g = N('ShaderNodeNewGeometry'); sp = N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'], sp.inputs[0])
    lt = N('ShaderNodeMath'); lt.operation = 'LESS_THAN'; lt.inputs[1].default_value = -.002; L(sp.outputs['Y'], lt.inputs[0]); em = N('ShaderNodeEmission'); em.inputs['Color'].default_value = c; em.inputs['Strength'].default_value = .8
    f = N('ShaderNodeMixShader'); L(g.outputs['Backfacing'], f.inputs[0]); L(b, f.inputs[1]); L(em.outputs[0], f.inputs[2]); t = N('ShaderNodeBsdfTransparent'); k = N('ShaderNodeMixShader'); L(lt.outputs[0], k.inputs[0]); L(f.outputs[0], k.inputs[1]); L(t.outputs[0], k.inputs[2]); L(k.outputs[0], o.inputs['Surface'])
KEEP = {'screw', 'erector', 'head', 'tools', 'discs', 'ports', 'feeder', 'belt', 'gantries', 'man', 'ring'}
base = {}
for o in obs:
    part, mn = o.name.split('.')[0], o.name.split('.')[1]; cut = whole and part not in KEEP; key = (mn, cut)
    if key not in base:
        m = bpy.data.materials[mn].copy(); m.name = f'{mn}{"_cut" if cut else ""}'; paint(m, mn); c = LOOK.get(mn); base[key] = m
        if cut: section(m, tuple(v * .72 for v in (S(c[0]) if c else tuple(m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value)))[:3] + (1,))
    o.data.materials.clear(); o.data.materials.append(base[key])
    if part == 'man': o.location = Vector((-1.6 if shot != 'whole' else -1.2, -(R * .62), -R)); o.rotation_mode = 'XYZ'; o.rotation_euler = (0, 0, .5)
    if part in ('head', 'tools', 'discs', 'ports'): o.rotation_mode = 'XYZ'; o.rotation_euler = (.2, 0, 0)

# ---------------------------------------------------------------- ground: a cut block with layers, pebbles and a town on top
def earth(name='earth'):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes.new, nt.links.new; b = nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .95
    g = N('ShaderNodeNewGeometry'); sp = N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'], sp.inputs[0]); wv = N('ShaderNodeTexNoise'); wv.inputs['Scale'].default_value = .09; wv.inputs['Detail'].default_value = 4; L(g.outputs['Position'], wv.inputs['Vector'])
    ad = N('ShaderNodeMath'); ad.operation = 'MULTIPLY_ADD'; ad.inputs[1].default_value = 3.2; L(wv.outputs['Fac'], ad.inputs[0]); L(sp.outputs['Z'], ad.inputs[2]); mr = N('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = -R - 4; mr.inputs['From Max'].default_value = R + 8.5; L(ad.outputs[0], mr.inputs['Value'])
    cr = N('ShaderNodeValToRGB'); cr.color_ramp.interpolation = 'CONSTANT'; E = cr.color_ramp.elements; lay = [(0, '#8c7a68'), (.13, '#9b876f'), (.27, '#b39a78'), (.44, '#a88c69'), (.6, '#c2a87f'), (.76, '#ad8f69'), (.9, '#6f5a45')]
    E[0].color = S(lay[0][1]); E[1].position = lay[1][0]; E[1].color = S(lay[1][1])
    for p, c in lay[2:]: e = E.new(p); e.color = S(c)
    L(mr.outputs[0], cr.inputs['Fac']); vo = N('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value = 1.15; vo.inputs['Randomness'].default_value = 1; L(g.outputs['Position'], vo.inputs['Vector']); st = N('ShaderNodeValToRGB'); st.color_ramp.elements[0].position, st.color_ramp.elements[1].position = .2, .25; st.color_ramp.elements[0].color, st.color_ramp.elements[1].color = (1, 1, 1, 1), (0, 0, 0, 1); L(vo.outputs['Distance'], st.inputs['Fac'])
    sc = N('ShaderNodeSeparateColor'); L(vo.outputs['Color'], sc.inputs[0]); gt = N('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = .62; L(sc.outputs[0], gt.inputs[0]); pr = N('ShaderNodeMath'); pr.operation = 'MULTIPLY'; L(st.outputs['Color'], pr.inputs[0]); L(gt.outputs[0], pr.inputs[1])
    mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; L(pr.outputs[0], mx.inputs['Factor']); L(cr.outputs['Color'], mx.inputs['A']); mx.inputs['B'].default_value = S('#8f8373'); fn = N('ShaderNodeTexNoise'); fn.inputs['Scale'].default_value = 3; fn.inputs['Detail'].default_value = 10; L(g.outputs['Position'], fn.inputs['Vector']); vr = N('ShaderNodeMix'); vr.data_type = 'RGBA'; vr.blend_type = 'OVERLAY'; vr.inputs['Factor'].default_value = .45; L(mx.outputs['Result'], vr.inputs['A']); L(fn.outputs['Fac'], vr.inputs['B']); hs = N('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = .84; hs.inputs['Value'].default_value = .84; L(vr.outputs['Result'], hs.inputs['Color']); L(hs.outputs[0], b.inputs['Base Color'])
    sm = N('ShaderNodeMath'); sm.operation = 'ADD'; L(fn.outputs['Fac'], sm.inputs[0]); L(pr.outputs[0], sm.inputs[1]); bp = N('ShaderNodeBump'); bp.inputs['Strength'].default_value = .5; bp.inputs['Distance'].default_value = .12; L(sm.outputs[0], bp.inputs['Height']); L(bp.outputs[0], b.inputs['Normal']); return m
def mesh(name, v, f, m): me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(m); return o
def flat(c, r=.8): m = bpy.data.materials.new('f' + c); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = S(c); b.inputs['Roughness'].default_value = r; return m
random.seed(4)
def cube(x, y, z, w, d, h, m, bev=.06): bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + h / 2)); o = bpy.context.object; o.scale = (w, d, h); bpy.ops.object.transform_apply(scale=True); k = o.modifiers.new('b', 'BEVEL'); k.width = bev; k.segments = 2; o.data.materials.append(m); return o
if shot in ('ground', 'whole'):
    x0, x1, top, yb, yf, bot = 1.15, (D['xBack'] + 3 * (D['Lg'] + .6) + 2 if whole else 46), R + (3 if whole else 2.4), 10, -(R + 2.2), -R - 1.5
    arcp = [(math.sin(t) * (R + .02), math.cos(t) * (R + .02)) for t in [math.pi * i / 64 for i in range(65)]]
    poly = [(0, top)] + arcp + [(yf, -R), (yf, bot), (yb, bot), (yb, top)]; E = earth(); n = len(poly); v = [(x, y, z) for x in (x0, x1) for y, z in poly]
    f = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(range(n))[::-1], tuple(range(n, 2 * n))]; o = mesh('block', v, f, E); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    cube(x0 - 2.75, (yf + yb) / 2, bot, 5.52, yb - yf, -R - bot, E, .02) # the bench in front of the head
    grass = flat('#7f9f7c'); cube((x0 + x1) / 2, yb / 2, top - .02, x1 - x0, yb, .22, grass, .03); road = flat('#5f6872'); cube((x0 + x1) / 2, 2.2, top + .2, x1 - x0, 2.6, .06, road, .01)
    W, Rf, Bl = flat('#f3f1ec'), flat('#b4552f'), flat('#2c5f9e', .25); x = x0 + 1.2
    while x < x1 - 3:
        w, h = random.uniform(3.2, 5.2), random.uniform(2.6, 5.4); d = random.uniform(3.6, 5); y = 4.6 + d / 2; cube(x + w / 2, y, top + .2, w, d, h, W); cube(x + w / 2, y, top + .2 + h, w + .25, d + .25, .22, Rf if random.random() < .5 else flat('#04204b'))
        for i in range(int(h // 1.45)):
            for j in range(int(w // 1.05)): cube(x + (j + .5) * w / int(w // 1.05), y - d / 2, top + .75 + i * 1.45, .5, .08, .8, Bl, .01)
            for j in range(int(d // 1.2)): cube(x, y - d / 2 + (j + .5) * d / int(d // 1.2), top + .75 + i * 1.45, .08, .5, .8, Bl, .01)
        if random.random() < .75:
            tx = x + w + .8; bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=.95, location=(tx, 4.4, top + 2)); t = bpy.context.object; t.data.materials.append(flat('#5f8a68')); bpy.ops.object.shade_smooth(); cube(tx, 4.4, top, .2, .2, 1.4, flat('#6f5a45'))
        x += w + random.uniform(.5, 2.4)
    rubble = 46
elif shot == 'break':
    E = earth(); v, f = [], []; nr, na = 60, 220
    for i in range(nr):
        for j in range(na):
            t = 2 * math.pi * j / na; r0 = R + .12 + .28 * abs(noise.noise(Vector((math.cos(t) * 3, math.sin(t) * 3, 1)))); r = r0 + (i / (nr - 1)) ** 2.2 * 46; y, z = r * math.sin(t), r * math.cos(t); q = Vector((y * .28, z * .28, 3)); dx = noise.multi_fractal(q, .9, 2.1, 7) * .55 + noise.noise(q * .35) * 1.6; x = 2.7 - min(1, i / 6) * .5 + dx * min(1, i / 5) + (0 if i else .9); v.append((x, y, max(z, -R - .4)))
    for i in range(nr - 1):
        for j in range(na): k = (j + 1) % na; f.append((i * na + j, i * na + k, (i + 1) * na + k, (i + 1) * na + j))
    mesh('wall', v, f, E); cube(-20, 0, -R - .55, 60, 90, .5, flat('#cfc8bd', .95), .01); rubble = 150
else: rubble = 0; look.ground(z=-R)
if rubble:
    ms = [flat(c, .95) for c in ('#a88c69', '#8c7a68', '#b9a88e', '#c9bda8')]
    for i in range(rubble * 3):
        r = random.uniform(.06, .34) ** 1.25 * 1.4; x, y = random.uniform(-3.2, .6), random.gauss(-.3, R * .55)
        if -2.5 < x < -.9 and abs(y + R * .62) < 1: continue
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=r, location=(x, y, -R + r * .3)); o = bpy.context.object; o.scale = (1, random.uniform(.6, 1.1), random.uniform(.5, .8)); o.rotation_euler = (0, 0, random.uniform(0, 6)); o.data.materials.append(random.choice(ms)); s = random.random() * 50
        for w in o.data.vertices: w.co *= 1 + .5 * noise.noise(w.co / r * 1.4 + Vector((s, 0, 0)))

# ---------------------------------------------------------------- light and camera
look.world('white', .34)
def area(loc, to, size, e, c): l = bpy.data.lights.new('a', 'AREA'); l.shape = 'DISK'; l.size = size; l.energy = e; l.color = S(c)[:3]; o = bpy.data.objects.new('a', l); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 4.2; sun.angle = .035; sun.color = S('#fff1dd')[:3]; so = bpy.data.objects.new('sun', sun); bpy.context.collection.objects.link(so); so.rotation_euler = (Vector((0, 0, 0)) - Vector((-14, -9, 15))).to_track_quat('-Z', 'Y').to_euler()
area((-20, -2, 2), (0, 0, 0), 9, 1500, '#eaf1ff'); area((6, -26, 8), (8, 0, 0), 12, 2600, '#dfe9ff')
if shot in ('ground', 'whole'): cube(0, 0, 0, 1, 1, 1, W) if False else look.ground(z=bot)
CAM = {'ground': ((-13, -14.6, 1.3), (3.6, -.5, .75), 28.5), 'break': ((-15, -12, -2), (.2, -.2, .5), 33), 'studio': ((-22, -21, 4.2), (7.2, 0, -.6), 38), 'whole': ((-13, -31, 6.2), (15.6, 0, .75), 32.5)}[shot]
if '--cam' in X: CAM = eval(X[X.index('--cam') + 1])
look.camera(CAM[0], CAM[1], lens=CAM[2]); rt.setup(a); sc = bpy.context.scene; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - High Contrast'; sc.view_settings.exposure = -.05; sc.cycles.transparent_max_bounces = 64; rt.render(a)
