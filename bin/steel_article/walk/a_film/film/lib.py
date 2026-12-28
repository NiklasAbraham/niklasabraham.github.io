"""Steelworks film kit: mesh accumulators, worn-material nodes, structural parts, sparks, steam. Metres, z up."""
import bpy, math, random
import numpy as np
from mathutils import Matrix, Vector, Euler
PI = math.pi
FPS = 24
V3 = lambda *a: np.array(a, float)
CAM, STREAKS = [None], []
_mats, ANIM, TICK, MOVE = {}, [], [], []          # ANIM: (obj, station, fn(t)->loc,rot[,scale]); TICK: (station, fn(t)); MOVE: node sockets (station, socket, fn(t))

# ------------------------------------------------------------------ materials
class G:
    def __init__(s, name):
        s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.nt = s.m.node_tree; s.nt.nodes.clear(); s.name = name
    def n(s, typ, ins=None, out=0, **at):
        nd = s.nt.nodes.new('ShaderNode' + typ)
        for k, v in at.items(): setattr(nd, k, v)
        for k, v in (ins or {}).items():
            k = k if not isinstance(k, str) else k
            sk = nd.inputs[k]
            if isinstance(v, bpy.types.NodeSocket): s.nt.links.new(v, sk)
            else: sk.default_value = v
        return nd.outputs[out]
    def co(s, scale=(1, 1, 1), kind=3): return s.n('Mapping', {'Vector': s.n('TexCoord', out=kind), 'Scale': scale})
    def noise(s, scale, detail=5, rough=.6, vec=None, w=None):
        i = {'Vector': vec if vec is not None else s.co(), 'Scale': scale, 'Detail': detail, 'Roughness': rough}
        if w is not None: i['W'] = w
        return s.n('TexNoise', i, noise_dimensions='4D' if w is not None else '3D')
    def ramp(s, f, a, b, lo=0., hi=1.): return s.n('MapRange', {0: f, 1: a, 2: b, 3: lo, 4: hi}, clamp=True)
    def math(s, op, a, b=0., c=0.): return s.n('Math', {0: a, 1: b, 2: c}, operation=op)
    def mix(s, f, a, b, mode='MIX'): return s.n('MixRGB', {0: f, 1: a, 2: b}, blend_type=mode)
    def bump(s, h, st=.4, d=.05): return s.n('Bump', {'Strength': st, 'Distance': d, 'Height': h})
    def pbr(s, **k):
        i = {}
        for a, v in k.items():
            i[{'col': 'Base Color', 'rough': 'Roughness', 'metal': 'Metallic', 'nor': 'Normal', 'em': 'Emission Color', 'es': 'Emission Strength', 'alpha': 'Alpha', 'trans': 'Transmission Weight', 'ior': 'IOR'}[a]] = v
        return s.n('BsdfPrincipled', i)
    def out(s, surf=None, vol=None):
        o = s.nt.nodes.new('ShaderNodeOutputMaterial')
        if surf is not None: s.nt.links.new(surf, o.inputs[0])
        if vol is not None: s.nt.links.new(vol, o.inputs[1])
        _mats[s.name] = s.m; return s.m
c4 = lambda h: tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (1, 3, 5)) + (1,)

def paint(name, base, rust=.5, rough=.55, metal=0., streak=.5):
    g = G(name); big = g.noise(.35, 8, .68); fine = g.noise(5, 6, .7); st = g.noise(1.3, 4, .6, g.co((1.6, 1.6, .16)))
    mask = g.ramp(big, .72 - .35 * rust, .80 - .30 * rust); rc = g.mix(fine, c4('#3a1d10'), c4('#8a4a26'))
    col = g.mix(mask, c4(base), rc); col = g.mix(g.ramp(st, .42, .75, 0, streak), col, c4('#120e0c')); col = g.mix(g.ramp(fine, .3, .7, 0, .35), col, c4('#1b1613'))
    return g.out(g.pbr(col=col, rough=g.ramp(fine, .2, .8, rough - .15, rough + .25), metal=metal, nor=g.bump(fine, .25, .02)))
def rough_mat(name, a, b, scale=2., rough=.9, bump=.8, d=.15, metal=0.):
    g = G(name); n1 = g.noise(scale, 8, .7); n2 = g.noise(scale * .12, 4, .6)
    return g.out(g.pbr(col=g.mix(g.ramp(n1, .3, .7), c4(a), c4(b)) if True else 0, rough=rough, metal=metal, nor=g.bump(g.math('ADD', n1, n2), bump, d)))
def floor_mat(name='floor', dust='#6b625a', wet=.5):
    g = G(name); a = g.noise(.12, 6, .62); b = g.noise(1.8, 8, .7); c = g.noise(12, 4, .7)
    col = g.mix(b, c4('#3b3631'), c4(dust)); col = g.mix(g.ramp(a, .5, .66, 0, .55), col, c4('#4a2c1d')); p = g.ramp(g.noise(.10, 4, .55, g.co((1, 2.0, 1))), .60 - .06 * wet, .67 - .06 * wet)
    col = g.mix(p, col, c4('#15120f')); sl = g.n('TexBrick', {'Vector': g.co(), 'Scale': .16, 'Mortar Size': .004, 'Color1': (1, 1, 1, 1), 'Color2': (1, 1, 1, 1), 'Mortar': (.25, .25, .25, 1)})
    col = g.mix(1., col, sl, 'MULTIPLY')
    return g.out(g.pbr(col=col, rough=g.mix(p, g.ramp(c, .2, .8, .65, .95), (.09,) * 3 + (1,)), nor=g.bump(g.mix(p, b, (.5,) * 3 + (1,)), .35, .03)))
def clad(name, base, per=.45, streak=.6, rust=.25):
    g = G(name); x = g.n('SeparateXYZ', {0: g.co()}); 
    sx = g.nt.nodes[x.node.name]; s_ = g.math('ADD', sx.outputs[0], sx.outputs[1]); w = g.math('SINE', g.math('MULTIPLY', s_, 2 * PI / per)); fine = g.noise(3, 6, .7); st = g.noise(.8, 5, .65, g.co((1.5, 1.5, .08)))
    big = g.noise(.15, 7, .7); col = g.mix(g.ramp(st, .40, .72, 0, streak), c4(base), c4('#2b1d15')); col = g.mix(g.ramp(big, .66 - .2 * rust, .74 - .15 * rust, 0, .9), col, c4('#5d3018'))
    return g.out(g.pbr(col=col, rough=g.ramp(fine, .2, .8, .45, .8), metal=.0, nor=g.bump(g.math('MULTIPLY', w, .5), .7, .06)))
def hot(name, T, var=80, S=5., scale=1.5, crust=0., crustT=500, flow=None, Tsock=None, station=None, vec=(1, 1, 1), rough=.7):
    """blackbody emitter; crust = fraction of cooler skin; flow = (vx,vy,vz) texture speed"""
    g = G(name); mp = g.co(vec)
    if flow: MOVE.append((station, mp.node.inputs['Location'], lambda t, f=flow: tuple(-a * t for a in f)))
    n1 = g.noise(scale, 6, .62, mp); n2 = g.noise(scale * 3.3, 7, .72, mp); Ts = Tsock(g) if Tsock else T
    t = g.math('ADD', Ts, g.ramp(n1, .2, .8, -var, var))
    if crust > 0: t = g.math('SUBTRACT', t, g.ramp(n2, .62 - .3 * crust, .72 - .25 * crust, 0, crustT))
    bb = g.n('Blackbody', {0: g.math('ADD', g.math('MULTIPLY', g.math('MAXIMUM', t, 700), .72), 420)}); st = g.math('MULTIPLY', g.math('POWER', g.math('DIVIDE', g.math('MAXIMUM', t, 300), 1500), 9), S * .34)
    return g.out(g.pbr(col=c4('#2a1a14'), rough=rough, em=bb, es=st, nor=g.bump(n2, .3, .03)))
def emit(name, col, s):
    g = G(name); return g.out(g.n('Emission', {0: c4(col), 1: s}))

def steam_mat(name, dens=.5, col=(.95, .95, .95), scale=2.2, rise=1.2, station=None, shape='plume', glow=None):
    """volume in a unit cube domain (generated coordinates), ragged by noise"""
    g = G(name); gen = g.n('TexCoord', out=0); sp = g.n('SeparateXYZ', {0: gen}).node; X, Y, Z = sp.outputs
    dx = g.math('SUBTRACT', X, .5); dy = g.math('SUBTRACT', Y, .5); r = g.math('SQRT', g.math('ADD', g.math('MULTIPLY', dx, dx), g.math('MULTIPLY', dy, dy)))
    mp = g.n('Mapping', {'Vector': g.n('TexCoord', out=3)}); MOVE.append((station, mp.node.inputs['Location'], lambda t, v=rise: (0., .15 * v * t, -v * t)))
    n = g.noise(scale, 5, .62, mp)
    if shape == 'plume': rad = g.math('ADD', g.math('MULTIPLY', Z, .30), .13)
    elif shape == 'plumeX': r = g.math('ABSOLUTE', dy); rad = .42
    else: rad = .40
    edge = g.math('SUBTRACT', 1., g.math('DIVIDE', r, rad)); d = g.math('ADD', g.math('MULTIPLY', g.math('SUBTRACT', n, .52), 3.4), g.math('MULTIPLY', edge, 1.3)); d = g.math('MINIMUM', g.math('MAXIMUM', d, 0), 1.)
    top = g.math('MULTIPLY', g.ramp(Z, 1., .55), g.ramp(Z, 0., .06)); d = g.math('MULTIPLY', g.math('MULTIPLY', d, top), dens)
    i = {'Color': (*col, 1), 'Density': d, 'Anisotropy': .2}
    if glow: i.update({'Emission Color': (*glow[0], 1), 'Emission Strength': g.math('MULTIPLY', g.math('MULTIPLY', d, g.ramp(Z, .5, 0.)), glow[1])})
    return g.out(vol=g.n('VolumePrincipled', i))
def haze_mat(name, dens, col=(.9, .93, 1.)):
    g = G(name); return g.out(vol=g.n('VolumeScatter', {'Color': (*col, 1), 'Density': dens, 'Anisotropy': .35}))

def mats():
    paint('steel', '#4b5256', .45); paint('steel2', '#6c7070', .30, .5); paint('dark', '#23272a', .45, .6); paint('yellow', '#c98f12', .28, .5, 0, .45); paint('blue', '#2a4a6b', .35, .5); paint('green', '#41594c', .4); paint('white', '#a9a8a0', .35, .6); paint('red', '#8a2b1c', .35, .5)
    paint('rust', '#6a3a22', .9, .8); paint('machined', '#8b9094', .06, .3, .9, .2); paint('soot', '#1a1715', .35, .8)
    paint('concrete', '#807b74', .05, .85, 0, .32); rough_mat('ore', '#2c140e', '#5c2f22', 2.6, .95, 1., .3); rough_mat('coal', '#070707', '#24221f', 2.6, .55, 1., .3); rough_mat('coke', '#141312', '#3b3835', 3., .8, 1., .25); rough_mat('lime', '#8d877a', '#c0b9a8', 2.6, .95, 1., .3); rough_mat('sinter', '#1f1a18', '#4a3027', 3.5, .85, 1., .2); rough_mat('ground', '#3f372f', '#6d5f50', .5, .97, .6, .15); rough_mat('scrap', '#4d4a47', '#8a6a52', 3., .5, .5, .05, .7)
    rough_mat('sand', '#4a4038', '#7d6b58', 3., .97, .8, .08); rough_mat('graphite', '#1a1a1c', '#33343a', 6., .5, .2, .02, .3)
    g = G('brick'); b = g.n('TexBrick', {'Vector': g.co(kind=3), 'Scale': 1.6, 'Color1': c4('#8a5a3c'), 'Color2': c4('#5b3a29'), 'Mortar': c4('#211712'), 'Mortar Size': .02}); n = g.noise(2.5, 6, .7); g.out(g.pbr(col=g.mix(g.ramp(n, .45, .75, 0, .7), b, c4('#1b1310')), rough=.9, nor=g.bump(n, .5, .04)))
    clad('clad', '#7f8d95', .45, .4, .1); clad('clad_in', '#5c666b', .45, .42, .02); clad('clad_blue', '#4d6f8f', .5, .5, .15); clad('roof', '#3a3f41', .5, .8, .4)
    mats2(); floor_mat(); floor_mat('floor_dry', '#766a5e', -.8); floor_mat('floor_wet', '#5f5a55', 1.1)
    g = G('water'); n = g.noise(.35, 6, .6, g.co((1, 2.2, 1))); g.out(g.pbr(col=c4('#0f2a30'), rough=.08, nor=g.bump(n, .5, .4), ior=1.33))
    g = G('glass'); g.out(g.pbr(col=c4('#1c2b33'), rough=.06, metal=.3))
    emit('lamp', '#ffd79a', 60); emit('lampc', '#dfeaff', 30); emit('sky', '#cfe0f2', 2.4); emit('window', '#dbe6f2', 1.3); emit('arc', '#cfe0ff', 260); emit('sign', '#ff3a1a', 12); emit('green_l', '#4affa0', 8)
    hot('iron', 1780, 60, 6., 1.2, .22, 260, (3.2, 0, 0), station=5, vec=(.5, 1.6, 1)); hot('iron_still', 1700, 80, 2.4, .8, .34, 260); hot('stream', 1800, 50, 8., 1.6, 0, 0, (0, 0, -7), vec=(1.6, 1.6, .3)); hot('steelm', 1900, 60, 1.9, 1.0, .22, 260); hot('slag', 1560, 90, 5., 1.3, .5, 380, (0, -1.0, 0), station=5)
    hot('cokehot', 1360, 130, 5.5, 2.2, .5, 380); hot('slabhot', 1500, 55, 2.7, 1.1, .30, 230); hot('slab2', 1450, 60, 2.6, 1.1, .34, 240); hot('bar', 1410, 50, 3., 2., .3, 200); hot('furn', 1560, 20, 5, .6); hot('dullred', 1130, 70, 5., 1., .2, 150); hot('ember', 1500, 100, 9., 3.); hot('tip', 1900, 60, 6.); hot('spark', 1950, 80, 20., 3.)
    g = G('coil'); s = g.n('SeparateXYZ', {0: g.co()}).node; r = g.math('SQRT', g.math('ADD', g.math('POWER', s.outputs[0], 2), g.math('POWER', s.outputs[2], 2))); w = g.noise(26, 3, .6, r); n = g.noise(1.2, 5, .6)
    nd = w.node; nd.noise_dimensions = '1D'; g.nt.links.new(r, nd.inputs['W']); g.out(g.pbr(col=g.mix(g.ramp(n, .3, .7), c4('#4e5a66'), c4('#8793a0')), rough=g.ramp(n, .2, .8, .28, .48), metal=.85, nor=g.bump(w, .55, .03)))
    g = G('chrome'); g.out(g.pbr(col=c4('#9aa0a5'), rough=.18, metal=1.))
    g = G('curtain'); st = g.co((2.6, 2.6, .12)); MOVE.append((11, st.node.inputs['Location'], lambda t: (0, 0, 2.2 * t))); n = g.noise(5, 5, .65, st); tr = g.n('BsdfTransparent'); d = g.pbr(col=(.85, .92, 1, 1), rough=.25, em=(.55, .7, .9, 1), es=.10); g.out(g.n('MixShader', {0: g.ramp(n, .38, .60, .10, .85), 1: tr, 2: d}))
    g = G('jet'); st = g.co((3, 3, .3)); MOVE.append((10, st.node.inputs['Location'], lambda t: (0, 0, 5 * t))); n = g.noise(5, 5, .65, st); tr = g.n('BsdfTransparent'); d = g.pbr(col=(.9, .95, 1, 1), rough=.4, em=(.8, .88, 1, 1), es=.25); g.out(g.n('MixShader', {0: g.ramp(n, .4, .7, .1, .8), 1: tr, 2: d}))
    g = G('flame'); st = g.co((1, 1, .35)); MOVE.append((None, st.node.inputs['Location'], lambda t: (0, 0, -5 * t))); n = g.noise(1.4, 5, .65, st); gz = g.n('SeparateXYZ', {0: g.n('TexCoord', out=0)}).node.outputs[2]; lw = g.n('LayerWeight', {0: .35}, out=1)
    a = g.math('MULTIPLY', g.math('MULTIPLY', g.ramp(n, .40, .62), g.ramp(gz, 1., .25)), g.math('SUBTRACT', 1., lw)); g.out(g.n('MixShader', {0: a, 1: g.n('BsdfTransparent'), 2: g.n('Emission', {0: g.n('Blackbody', {0: g.ramp(gz, 0, 1, 2250, 1650)}), 1: g.ramp(gz, 0, .8, 7, 1.6)})}))
def mats2():
    paint('torp', '#4a423c', .55, .7); paint('ladle', '#4a4540', .5, .75); paint('vessel', '#3f3a36', .5, .8); paint('hood', '#59534c', .5, .7); paint('mill', '#3f5a52', .30, .5); paint('copper', '#9a5a36', .15, .4, .7); paint('furncase', '#5c5f5e', .4, .7)
    rough_mat('slagcrust', '#1c1815', '#4a4039', 3., .9, 1., .15); rough_mat('ballast', '#4b433c', '#857a6d', 4., .95, 1., .12); floor_mat('floor5', '#4f453c', .1); floor_mat('floor_mill', '#5a5650', .5)
    hot('slag4', 1540, 90, 3., 1.2, .4, 300); hot('cokebed', 1340, 170, 3.6, 1.6, .6, 460); hot('soft', 1260, 90, 3.4, 1.4, .25, 200); rough_mat('orelay', '#4a1f13', '#8a4427', 2.6, .95, 1., .2); hot('race', 2150, 60, 5.5, 2.); hot('foam', 1640, 150, 1.7, 1.6, .25, 260); hot('slab3', 1330, 50, 3., 1.2, .34, 220); hot('warmcoil', 1060, 60, 2.4, 1.6, .5, 160, vec=(1, .15, 1), rough=.35); hot('warmcoil2', 900, 90, 1.4, 1.2, .6, 220, vec=(1, .15, 1), rough=.35); hot('hotcoil', 1130, 50, 7., 4., .2, 120, vec=(1, .1, 1), rough=.35); hot('striptail', 1120, 20, 7., 2., .15, 80, rough=.35)
    emit('arcjet', '#dfe8ff', 60)
    X = lambda a, b, lo, hi: (lambda g: g.ramp(g.n('SeparateXYZ', {0: g.co()}).node.outputs[0], a, b, lo, hi)); Z = lambda a, b, lo, hi: (lambda g: g.ramp(g.n('SeparateXYZ', {0: g.co()}).node.outputs[2], a, b, lo, hi))
    hot('cast', 0, 55, 2.7, 1.2, .34, 260, (-.05, 0, 0), Tsock=Z(3.2, 14.5, 1420, 1600), station=9); hot('strip', 0, 14, 5.5, 1.2, .14, 90, (9, 0, 0), Tsock=X(995, 1100, 1370, 1060), station=11, vec=(.25, 1.6, 1), rough=.4)
def M(n): return _mats[n] if isinstance(n, str) else n

# ------------------------------------------------------------------ geometry accumulators
def frame_of(d):
    d = np.asarray(d, float); d = d / np.linalg.norm(d); up = V3(0, 0, 1) if abs(d[2]) < .95 else V3(1, 0, 0)
    x = np.cross(up, d); x /= np.linalg.norm(x); return x, np.cross(d, x), d
class K:
    """geometry collected per material; flush() turns it into one mesh object per material. group() = its own movable parent."""
    all = []
    def __init__(s, name, station=0, coll=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), link=True):
        s.name, s.station, s.d, s.parent, s.loc, s.rot, s.smooth = name, station, {}, parent, loc, rot, set(); s.kids = []
        s.coll = coll or bpy.data.collections.new(name)
        if coll is None and link: bpy.context.scene.collection.children.link(s.coll)
        s.empty = None
        if parent is not None:
            s.empty = bpy.data.objects.new(name, None); s.empty.location = loc; s.empty.rotation_euler = rot; s.coll.objects.link(s.empty)
            if parent is not True and parent.empty: s.empty.parent = parent.empty
        s.rnd = random.Random(name); K.all.append(s)
    def group(s, name, loc=(0, 0, 0), rot=(0, 0, 0)): return K(name, s.station, s.coll, s, loc, rot)
    def add(s, mat, vs, fs, smooth=False):
        b = s.d.setdefault((mat, smooth), [[], [], 0]); vs = np.asarray(vs, float); o = b[2]; b[0].append(vs); b[1].extend([tuple(i + o for i in f) for f in fs]); b[2] += len(vs)
    def flush(s):
        obs = []
        for (mat, sm), (vs, fs, n) in s.d.items():
            me = bpy.data.meshes.new(f'{s.name}_{mat}'); me.from_pydata(np.concatenate(vs).tolist(), [], fs); me.materials.append(M(mat))
            if sm: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
            ob = bpy.data.objects.new(me.name, me); s.coll.objects.link(ob)
            if s.empty: ob.parent = s.empty
            if sm:
                try: me.set_sharp_from_angle(angle=math.radians(40))
                except Exception: pass
            obs.append(ob)
        s.d = {}; return obs
    # primitives
    BF = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    def box(s, c, sz, mat='steel', rz=0., rx=0., ry=0., base=False):
        x, y, z = sz[0] / 2, sz[1] / 2, sz[2] / 2; v = np.array([(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)])
        if base: v[:, 2] += z
        if rz or rx or ry: v = v @ np.array(Euler((rx, ry, rz)).to_matrix()).T
        s.add(mat, v + np.asarray(c, float), s.BF)
    def bx(s, x0, x1, y0, y1, z0, z1, mat='steel'): s.box(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), mat)
    def bar(s, a, b, w, h=None, mat='steel'):
        a, b = np.asarray(a, float), np.asarray(b, float); h = h or w; x, y, d = frame_of(b - a); x = x * w / 2; y = y * h / 2
        s.add(mat, [p + i * x + j * y for p in (a, b) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))], s.BF)
    def ibeam(s, a, b, w=.3, h=.5, mat='steel', t=.05, side=None):
        a, b = np.asarray(a, float), np.asarray(b, float); x, y, d = frame_of(b - a)
        if side is not None: x, y = y, -x
        for q, ww, hh in ((0, t, h), (h / 2, w, t), (-h / 2, w, t)):
            xx, yy = x * ww / 2, y * hh / 2; s.add(mat, [p + y * q + i * xx + j * yy for p in (a, b) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))], s.BF)
    def cyl(s, a, b, r0, mat='steel', n=16, r1=None, cap=True, smooth=True):
        a, b = np.asarray(a, float), np.asarray(b, float); r1 = r0 if r1 is None else r1; x, y, d = frame_of(b - a); A = np.linspace(0, 2 * PI, n, endpoint=False); C = np.cos(A)[:, None] * x + np.sin(A)[:, None] * y
        fs = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]; s.add(mat, np.concatenate([a + C * r0, b + C * r1]), fs, smooth)
        if cap: s.add(mat, np.concatenate([a + C * r0, b + C * r1]), [tuple(range(n))[::-1], tuple(range(n, 2 * n))])
    def tube(s, P, r, mat='steel2', n=12, cap=True):
        P = np.asarray(P, float); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; x, _, _ = frame_of(T[0]); R = np.broadcast_to(np.asarray(r, float), (len(P),)); A = np.linspace(0, 2 * PI, n, endpoint=False); vs = []
        for p, t, rr in zip(P, T, R):
            x = x - t * (x @ t); x /= np.linalg.norm(x); y = np.cross(t, x); vs.append(p + rr * (np.cos(A)[:, None] * x + np.sin(A)[:, None] * y))
        m = len(P); fs = [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for k in range(m - 1) for i in range(n)]
        if cap: fs += [tuple(range(n))[::-1], tuple(range((m - 1) * n, m * n))]
        s.add(mat, np.concatenate(vs), fs, True)
    def pipe(s, P, r, mat='steel2', n=12, bend=None, flange=0):
        """polyline pipe with rounded corners, flanges every `flange` metres"""
        P = [np.asarray(p, float) for p in P]; bend = bend or r * 2.2; Q = [P[0]]
        for a, b, c in zip(P, P[1:], P[2:]):
            u = (a - b); v = (c - b); lu, lv = np.linalg.norm(u), np.linalg.norm(v); k = min(bend, lu * .45, lv * .45); p, q = b + u / lu * k, b + v / lv * k
            Q += [(1 - w) ** 2 * p + 2 * w * (1 - w) * b + w * w * q for w in np.linspace(0, 1, 6)]
        Q.append(P[-1]); s.tube(Q, r, mat, n)
        if flange:
            for a, b in zip(P, P[1:]):
                L = np.linalg.norm(b - a); d = (b - a) / L
                for i in range(1, int(L // flange) + 1): p = a + d * (i * flange - flange / 2); s.cyl(p - d * .06, p + d * .06, r * 1.25 + .03, mat, n)
    def lathe(s, prof, mat, c=(0, 0, 0), a0=0., a1=360., n=48, close=False, caps=None, smooth=True):
        """(r, z) profile about the vertical axis; closed polygon if close; cut faces in material caps"""
        full = abs(a1 - a0) >= 359.9; A = np.radians(np.linspace(a0, a1, n + 1))[:n if full else n + 1]; p = np.asarray(prof, float); m = len(p); c = np.asarray(c, float)
        vs = np.concatenate([np.stack([p[:, 0] * math.cos(a), p[:, 0] * math.sin(a), p[:, 1]], 1) + c for a in A]); N = len(A); fs = []
        for i in range(N if full else N - 1):
            j = (i + 1) % N
            for k in range(m if close else m - 1): q = (k + 1) % m; fs.append((i * m + k, j * m + k, j * m + q, i * m + q))
        s.add(mat, vs, fs, smooth)
        if caps and not full: s.add(caps, np.concatenate([vs[:m], vs[-m:]]), [tuple(range(m)), tuple(range(m, 2 * m))[::-1]])
    def sphere(s, c, r, mat, n=14, sq=(1, 1, 1)):
        c = np.asarray(c, float); pr = [(math.sin(t) * r, -math.cos(t) * r) for t in np.linspace(0.02, PI - .02, n // 2 + 1)]; A = np.linspace(0, 2 * PI, n, endpoint=False); m = len(pr)
        vs = [c + V3(p * math.cos(a) * sq[0], p * math.sin(a) * sq[1], z * sq[2]) for a in A for p, z in pr]; s.add(mat, vs, [(i * m + k, ((i + 1) % n) * m + k, ((i + 1) % n) * m + k + 1, i * m + k + 1) for i in range(n) for k in range(m - 1)], True)
    # structure
    def rail(s, P, h=1.1, mat='yellow', post=1.8):
        P = [np.asarray(p, float) for p in P]; up = V3(0, 0, 1)
        for a, b in zip(P, P[1:]):
            L = np.linalg.norm(b - a); n = max(1, int(round(L / post)))
            for q, w in ((h, .06), (h * .55, .045)): s.bar(a + up * q, b + up * q, w, w, mat)
            s.bar(a + up * .08, b + up * .08, .015, .15, mat)
            for i in range(n + 1): p = a + (b - a) * i / n; s.bar(p, p + up * h, .055, .055, mat)
    def deck(s, x0, x1, y0, y1, z, sides='NSWE', mat='steel', legs=None, beam=2.5, th=.08, rail='yellow'):
        s.bx(x0, x1, y0, y1, z - th, z, mat)
        for x in np.arange(x0 + .15, x1, beam): s.ibeam((x, y0, z - th - .16), (x, y1, z - th - .16), .16, .3, mat)
        for y in (y0 + .1, y1 - .1): s.ibeam((x0, y, z - th - .22), (x1, y, z - th - .22), .2, .42, mat)
        e = {'S': ((x0, y0, z), (x1, y0, z)), 'N': ((x0, y1, z), (x1, y1, z)), 'W': ((x0, y0, z), (x0, y1, z)), 'E': ((x1, y0, z), (x1, y1, z))}
        for k in sides: s.rail(e[k], mat=rail)
        if legs is not None:
            for x in np.linspace(x0 + .3, x1 - .3, max(2, int((x1 - x0) / 7) + 1)):
                for y in (y0 + .3, y1 - .3): s.ibeam((x, y, legs), (x, y, z - th), .3, .3, mat)
    def stair(s, a, b, w=.9, mat='steel', rail='yellow'):
        a, b = np.asarray(a, float), np.asarray(b, float); n = max(3, int(abs(b[2] - a[2]) / .22)); hd = (b - a) * V3(1, 1, 0); hd /= np.linalg.norm(hd); sd = V3(-hd[1], hd[0], 0) * w / 2; rz = math.atan2(hd[1], hd[0])
        for k in (-1, 1): s.bar(a + sd * k, b + sd * k, .06, .28, mat); s.bar(a + sd * k + V3(0, 0, 1.05), b + sd * k + V3(0, 0, 1.05), .05, .05, rail); [s.bar(a + (b - a) * u + sd * k, a + (b - a) * u + sd * k + V3(0, 0, 1.05), .045, .045, rail) for u in np.linspace(0, 1, max(2, n // 6))]
        for i in range(n): p = a + (b - a) * (i + .5) / n; s.box(p, (.28, w, .04), mat, rz=rz)
    def ladder(s, x, y, z0, z1, ax=0., mat='yellow'):
        d = V3(math.cos(ax), math.sin(ax), 0) * .23; p = V3(x, y, 0)
        for k in (-1, 1): s.bar(p + d * k + V3(0, 0, z0), p + d * k + V3(0, 0, z1), .05, .05, mat)
        for z in np.arange(z0 + .3, z1, .3): s.bar(p - d + V3(0, 0, z), p + d + V3(0, 0, z), .03, .03, mat)
        o = V3(-math.sin(ax), math.cos(ax), 0)
        for z in np.arange(z0 + 2.4, z1, 1.2): s.tube([p + V3(0, 0, z) + d * 1.5 * math.cos(t) + o * .75 * math.sin(t) for t in np.linspace(0, PI, 7)], .02, mat, 4, False)
    def truss(s, a, b, h=2., mat='steel', bay=2.5, w=.18):
        a, b = np.asarray(a, float), np.asarray(b, float); up = V3(0, 0, h); n = max(2, int(np.linalg.norm(b - a) / bay)); s.bar(a, b, w, w, mat); s.bar(a + up, b + up, w, w, mat); P = [a + (b - a) * i / n for i in range(n + 1)]
        for i in range(n): s.bar(P[i] + up * (i % 2), P[i + 1] + up * ((i + 1) % 2), w * .6, w * .6, mat); s.bar(P[i], P[i] + up, w * .55, w * .55, mat)
    def pipes(s, x0, x1, y, z, seed=0, n=6, sup=10., ground=0., along='x', w=.8, rmax=.42):
        r = random.Random(seed); yy = y
        T = (lambda a, b, c: (a, b, c)) if along == 'x' else (lambda a, b, c: (b, a, c))
        for i in range(n):
            q = r.choice([.08, .12, .16, .22, .3, rmax]); yy += q + .1; m = r.choice(['steel2', 'steel2', 'rust', 'green', 'white', 'yellow', 'blue'] if q < .3 else ['steel2', 'rust', 'white']); s.cyl(T(x0, yy, z + q), T(x1, yy, z + q), q, m, 10, cap=False)
            for x in np.arange(x0 + r.uniform(0, 6), x1, r.uniform(7, 13)): s.cyl(T(x - .06, yy, z + q), T(x + .06, yy, z + q), q * 1.3 + .02, m, 10)
            yy += q + .1
        for x in np.arange(x0 + sup / 2, x1, sup):
            s.ibeam(T(x, y - .2, z - .15), T(x, yy + .2, z - .15), .2, .3, 'steel')
            for q in (y - .1, yy + .1): s.ibeam(T(x, q, ground), T(x, q, z), .25, .25, 'steel')
        return yy
    def tray(s, x0, x1, y, z, seed=1, w=.6, mat='steel2'):
        r = random.Random(seed); s.bx(x0, x1, y, y + w, z, z + .02, mat); s.bx(x0, x1, y, y + .02, z, z + .14, mat); s.bx(x0, x1, y + w, y + w + .02, z, z + .14, mat)
        for i in range(int(w / .09)): s.tube([(x, y + .06 + i * .09 + r.uniform(-.02, .02), z + .06 + r.uniform(0, .05)) for x in np.linspace(x0, x1, max(4, int((x1 - x0) / 3)))], .035, r.choice(['dark', 'dark', 'soot', 'red']), 5, False)
    def motor(s, c, rz=0., sc=1., mat='blue'):
        c = np.asarray(c, float); R = np.array(Euler((0, 0, rz)).to_matrix()); f = lambda *p: c + R @ (V3(*p) * sc)
        s.cyl(f(-1.1, 0, .9), f(1., 0, .9), .75 * sc, mat, 20); s.box(f(0, 0, .15), (2.4 * sc, 1.5 * sc, .3 * sc), 'dark', rz); s.cyl(f(1., 0, .9), f(1.7, 0, .9), .14 * sc, 'machined', 10); s.box(f(.0, .0, 1.75), (.7 * sc, .5 * sc, .4 * sc), mat, rz); s.cyl(f(-1.35, 0, .9), f(-1.1, 0, .9), .6 * sc, 'dark', 20)
        for i in range(7): x = -.95 + i * .3; s.cyl(f(x, 0, .9), f(x + .06, 0, .9), .81 * sc, mat, 20)
    def cabinets(s, x0, y, z, n, ax='x', mat='white', h=2.1):
        for i in range(n): c = (x0 + i * .82 + .4, y, z) if ax == 'x' else (y, x0 + i * .82 + .4, z); s.box(c, (.8, .6, h) if ax == 'x' else (.6, .8, h), mat, base=True)
    def lampbell(s, x, y, z, mat='lamp', r=.35): s.cyl((x, y, z + .5), (x, y, z), .1, 'dark', 10, r1=r, cap=False); s.cyl((x, y, z + .02), (x, y, z + .06), r * .85, mat, 12); s.bar((x, y, z + .5), (x, y, z + 1.6), .03, .03, 'dark')
    def post(s, x, y, h=12., z=0, mat='lamp'): s.cyl((x, y, z), (x, y, z + h), .14, 'steel2', 8, r1=.08); s.bar((x, y, z + h), (x + 1.6, y, z + h + .2), .08, .08, 'steel2'); s.box((x + 1.6, y, z + h + .1), (.9, .35, .12), 'dark'); s.box((x + 1.6, y, z + h + .02), (.8, .28, .03), mat)
    def person(s, x, y, z, rz=0., suit='red', helm='yellow'):
        R = np.array(Euler((0, 0, rz)).to_matrix()); f = lambda *p: V3(x, y, z) + R @ V3(*p)
        for k in (-1, 1): s.tube([f(0, .1 * k, 0.05), f(.02, .1 * k, .45), f(0, .1 * k, .88)], [.075, .08, .1], suit, 8); s.tube([f(0, .22 * k, 1.42), f(.06, .28 * k, 1.12), f(.26, .22 * k, 1.0)], [.065, .06, .05], suit, 8); s.box(f(.05, .1 * k, .04), (.28, .1, .09), 'dark', rz)
        s.tube([f(0, 0, .85), f(0, 0, 1.15), f(0, 0, 1.45), f(0, 0, 1.52)], [.16, .17, .2, .1], suit, 10); s.sphere(f(0, 0, 1.65), .115, 'sand', 10); s.sphere(f(0, 0, 1.70), .145, helm, 10, (1.1, 1, .75)); s.bar(f(-.17, -.18, 1.2), f(-.17, .18, 1.2), .03, .08, 'white')
    def hall(s, x0, x1, y0, y1, h, bay=10., wall='clad_in', sky=2, d0=None, d1=None, col='steel', runway=.68, lamps='lamp', skirt=0., sides='SN', lampstep=2, z=0.):
        xs = np.linspace(x0, x1, max(2, int(round((x1 - x0) / bay)) + 1)); W = y1 - y0; th = max(1.6, W * .055)
        for i, x in enumerate(xs):
            for y, q in ((y0, 1), (y1, -1)):
                for o in (0, .9 * q): s.ibeam((x, y + o, z), (x, y + o, z + h * runway), .35, .5, col)
                for a, zz in enumerate(np.arange(z + .5, z + h * runway - 1.2, 1.2)): s.bar((x, y + (0 if a % 2 else .9 * q), zz), (x, y + (.9 * q if a % 2 else 0), zz + 1.2), .09, .09, col)
                s.ibeam((x, y, z + h * runway), (x, y, z + h), .35, .45, col); s.box((x, y + .45 * q, z), (1., 2., .5), 'concrete', base=True)
            s.truss((x, y0, z + h - th), (x, y1, z + h - th), th, col, 2.6, .24)
            if i % lampstep == 0:
                for y in np.linspace(y0 + W * .2, y1 - W * .2, 3): s.lampbell(x + .5, y, z + h - th - 1.8, lamps, .5)
        for y in np.arange(y0, y1 + .1, W / max(4, int(W / 4))): s.bar((x0, y, z + h + .1), (x1, y, z + h + .1), .12, .22, col)
        for y, q in ((y0, 1), (y1, -1)): s.ibeam((x0, y + .9 * q, z + h * runway + .5), (x1, y + .9 * q, z + h * runway + .5), .5, 1.1, 'yellow' if False else col); s.bar((x0, y + .9 * q, z + h * runway + 1.1), (x1, y + .9 * q, z + h * runway + 1.1), .1, .12, 'machined'); s.rail([(x0, y + 1.6 * q, z + h * runway + 1.05), (x1, y + 1.6 * q, z + h * runway + 1.05)], post=2.5)
        # roof with strips of skylight, walls with a band of dirty windows
        n = 2 * sky + 1; ys = np.linspace(y0 - .4, y1 + .4, n + 1)
        ys = [y0 - .4]; 
        for j in range(sky): c = y0 + W * (j + .5) / sky; ys += [c - W * .045, c + W * .045]
        ys.append(y1 + .4)
        for j in range(len(ys) - 1): s.bx(x0, x1, ys[j], ys[j + 1], z + h + .2, z + h + .3, 'sky' if j % 2 else 'roof')
        for k, y in (('S', y0 - .35), ('N', y1 + .35)):
            if k in sides: s.bx(x0, x1, y - .05, y + .05, z + skirt, z + h * .74, wall); s.bx(x0, x1, y - .05, y + .05, z + h * .84, z + h + .2, wall); s.bx(x0, x1, y - .03, y + .03, z + h * .74, z + h * .84, 'window'); [s.bar((x, y, z + h * .74), (x, y, z + h * .84), .12, .12, col) for x in np.arange(x0, x1, 1.6)]; [s.bar((x0, y + (.2 if k == 'S' else -.2), zz), (x1, y + (.2 if k == 'S' else -.2), zz), .14, .2, col) for zz in np.arange(z + 2, z + h, 3.2)]
        for x, dd in ((x0, d0), (x1, d1)):
            if dd is None: continue
            a, b, c, e = dd                                    # opening y a..b, z c..e
            s.bx(x - .05, x + .05, y0 - .4, a, z, z + h + .2, wall); s.bx(x - .05, x + .05, b, y1 + .4, z, z + h + .2, wall); s.bx(x - .05, x + .05, a, b, e, z + h + .2, wall)
            if c > z: s.bx(x - .05, x + .05, a, b, z, c, wall)
            for p, q in (((x, a, c), (x, a, e)), ((x, b, c), (x, b, e)), ((x, a, e), (x, b, e))): s.bar(p, q, .5, .4, 'yellow')
    def text(s, t, c, size=1., rot=(PI / 2, 0, 0), mat='white'):
        cu = bpy.data.curves.new(t, 'FONT'); cu.body = t; cu.size = size; cu.align_x = 'CENTER'; cu.extrude = .01; cu.materials.append(M(mat)); o = bpy.data.objects.new(t, cu); o.location = c; o.rotation_euler = rot; s.coll.objects.link(o)
    def clutter(s, x0, x1, y0, y1, z=0., n=20, seed=1):
        """crates, drums, cable reels, gas bottles, cones, pallets, a fork-lift: what stands around on a works floor"""
        r = random.Random(seed)
        for i in range(n):
            x, y, a, q = r.uniform(x0, x1), r.uniform(y0, y1), r.uniform(0, 3), r.random(); c, d = math.cos(a), math.sin(a)
            if q < .28: w, h = r.uniform(.8, 2.2), r.uniform(.5, 1.3); s.box((x, y, z), (w, w * r.uniform(.5, 1), h), r.choice(['blue', 'rust', 'green', 'yellow', 'steel2']), a, base=True); s.box((x, y, z + h), (w * .9, w * .4, .06), 'dark', a, base=True)
            elif q < .5: [s.cyl((x + u, y + v, z), (x + u, y + v, z + .9), .29, m, 18) for (u, v), m in zip(((0, 0), (.62, .05), (.3, .58)), (r.choice(['blue', 'red', 'green']), 'blue', 'rust'))]
            elif q < .64: s.cyl((x - d * .5, y + c * .5, z + .8), (x + d * .5, y - c * .5, z + .8), .5, 'soot', 20); [s.cyl((x - d * k_, y + c * k_, z + .8), (x - d * (k_ + .06), y + c * (k_ + .06), z + .8), .8, 'rust', 20) for k_ in (-.55, .5)]
            elif q < .8: [s.cyl((x + j * .27, y, z), (x + j * .27, y, z + 1.4), .115, m, 10) for j, m in enumerate(('red', 'red', 'blue', 'steel2'))]; s.rail([(x - .2, y + .2, z), (x + 1., y + .2, z)], 1., 'yellow', 1.2)
            elif q < .9: [s.box((x, y, z + j * .16), (1.2, .8, .1), 'sand', a + j * .03, base=True) for j in range(r.randint(3, 8))]
            else: s.lathe([(.22, 0), (.05, .7)], 'red', (x, y, z), n=12); s.box((x, y, z), (.5, .5, .05), 'dark', base=True)
    def forklift(s, x, y, z=0., rz=0.):
        g = s.group(f'fork{x}', (x, y, z), (0, 0, rz)); g.box((-.4, 0, .4), (2.2, 1.2, .9), 'yellow', base=True); g.box((-1.3, 0, .5), (.7, 1.2, 1.1), 'dark', base=True); [g.bar((a, b, 1.2), (a * .8 - .1, b, 2.3), .07, .07, 'dark') for a in (-1., .5) for b in (-.5, .5)]; g.box((-.3, 0, 2.3), (1.6, 1.2, .08), 'yellow'); [g.bar((.9, b, .2), (.9, b, 2.9), .1, .14, 'steel2') for b in (-.4, .4)]; [g.box((1.6, b, .2), (1.3, .14, .06), 'machined') for b in (-.3, .3)]; [g.cyl((a, b - .1, .35), (a, b + .1, .35), .35, 'soot', 16) for a in (-1.2, .5) for b in (-.6, .6)]; g.person(-.3, 0, .75, 0)
    def worklight(s, name, loc, tgt, p=150, col=(1, .88, .68)): area(s, name, loc, tgt, .5, p, col); s.box(loc, (.5, .3, .3), 'dark')
    def backwall(s, x0, x1, y, h, levels=(6.5, 13), seed=1, dep=2.6, step=9.):
        """walkways, risers, ducts, cabinets and small lamps along a far wall"""
        r = random.Random(seed)
        for z in levels:
            s.bx(x0, x1, y - dep, y, z - .1, z, 'steel'); s.rail([(x0, y - dep, z), (x1, y - dep, z)], post=2.2); s.ibeam((x0, y - dep + .1, z - .3), (x1, y - dep + .1, z - .3), .2, .4, 'steel')
            for x in np.arange(x0 + r.uniform(0, 3), x1, step): s.bar((x, y - .1, z - 2.2), (x, y - dep + .1, z - .3), .14, .14, 'steel'); s.lampbell(x + 2, y - dep + .3, z - 1.9, 'lamp', .16)
            x = x0 + 2
            while x < x1 - 5: n = r.randint(2, 5); s.cabinets(x, y - .5, z, n, 'x', r.choice(['white', 'green', 'steel2']), r.uniform(1.5, 2.3)); x += n * .82 + r.uniform(4, 11)
        for x in np.arange(x0 + 1, x1, 3.1):
            q = r.choice([.09, .12, .16, .22, .3, .5]); s.pipe([(x + r.uniform(-1, 1), y - .5 - q, 0), (x, y - .5 - q, h * r.uniform(.4, .95)), (x + r.uniform(-6, 6), y - .5 - q, h * .95)], q, r.choice(['rust', 'steel2', 'steel2', 'yellow', 'blue', 'white']), 10, None, 4)
        s.pipes(x0, x1, y - 2.2, h * .52, seed, 4, 12, h * .52 - 1.5); s.cyl((x0, y - 1.6, h * .66), (x1, y - 1.6, h * .66), .9, 'steel2', 20); [s.cyl((x, y - 1.6, h * .66), (x + .16, y - 1.6, h * .66), 1.02, 'rust', 20) for x in np.arange(x0 + 2, x1, 6)]
    def crane(s, x, y0, y1, z, span=7., trolley=.5, mat='yellow', hook=6.):
        for q in (-1, 1): s.bx(x + q * span / 2 - .5, x + q * span / 2 + .5, y0, y1, z, z + 1.9, mat); s.rail([(x + q * (span / 2 + .9), y0, z + 1.9), (x + q * (span / 2 + .9), y1, z + 1.9)], mat='yellow', post=2.4); s.bx(x + q * span / 2 - (1.3 if q < 0 else -.5), x + q * span / 2 + (1.3 if q > 0 else -.5), y0, y1, z + 1.8, z + 1.88, 'steel')
        for y in (y0 + .6, y1 - .6): s.bx(x - span / 2 - 1.6, x + span / 2 + 1.6, y - .5, y + .5, z - .5, z + .7, mat); [s.cyl((x + d, y - .25, z - .5), (x + d, y + .25, z - .5), .45, 'machined', 14) for d in (-span / 2 - 1., -span / 2, span / 2, span / 2 + 1.)]
        ty = y0 + (y1 - y0) * trolley; s.box((x, ty, z + 1.95), (span + 1.4, 5., .5), 'steel', base=True); s.cyl((x - 2.4, ty, z + 3.3), (x + 2.4, ty, z + 3.3), .75, 'dark', 18); s.motor((x + 1, ty - 1.7, z + 2.4), 0, .8); s.box((x - 2, ty + 1.6, z + 2.4), (1.8, 1.2, 1.4), mat, base=True)
        s.box((x - span / 2 - 1.4, y0 + 3.5, z - 2.6), (2.2, 2.4, 2.5), mat, base=True); s.box((x - span / 2 - 1.4, y0 + 3.5, z - 1.7), (2.24, 2.44, 1.1), 'glass', base=True)
        return ty

def beam(k, top, bot, r0=1.2, r1=2.6, s=.05, col=(.80, .90, 1.)):
    """a shaft of daylight in dusty air: a soft additive cone, no volume needed"""
    if 'beam' not in _mats:
        g = G('beam'); lw = g.n('LayerWeight', {0: .5}, out=1); gz = g.n('SeparateXYZ', {0: g.n('TexCoord', out=0)}).node.outputs[2]; n = g.noise(.28, 4, .6)
        f = g.math('MULTIPLY', g.math('POWER', g.math('SUBTRACT', 1., lw), 2.2), g.math('MULTIPLY', g.ramp(gz, 0, .85, .12, 1.), g.ramp(n, .3, .7, .45, 1.))); a = g.n('AddShader', {0: g.n('BsdfTransparent'), 1: g.n('Emission', {0: (*col, 1), 1: g.math('MULTIPLY', f, s)})}); g.out(a)
    b = K('beam', k.station, k.coll); b.cyl(top, bot, r0, 'beam', 24, r1=r1, cap=False); [setattr(o, 'visible_shadow', False) or setattr(o, 'visible_diffuse', False) or setattr(o, 'visible_glossy', False) for o in b.flush()]
def flush_all():
    for k in K.all: k.flush()

# ------------------------------------------------------------------ rock piles
def vnoise(x, y, seed=0):
    r = np.random.RandomState(seed); T = r.rand(256, 256); xi, yi = np.floor(x).astype(int), np.floor(y).astype(int); fx, fy = x - xi, y - yi; fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy); g = lambda a, b: T[a % 256, b % 256]
    return (g(xi, yi) * (1 - fx) + g(xi + 1, yi) * fx) * (1 - fy) + (g(xi, yi + 1) * (1 - fx) + g(xi + 1, yi + 1) * fx) * fy
def fbm(x, y, seed=0, o=5): return sum(vnoise(x * 2 ** i, y * 2 ** i, seed + i) * .5 ** i for i in range(o)) / 1.9
def pile(k, x0, x1, y0, y1, h, mat, seed=0, step=.6, z=0., cut=None):
    X, Y = np.meshgrid(np.arange(x0, x1 + step, step), np.arange(y0, y1 + step, step), indexing='ij'); yc, hw = (y0 + y1) / 2, (y1 - y0) / 2
    d = np.minimum(np.minimum(hw - np.abs(Y - yc), X - x0), x1 - X); H = np.clip(d * h / hw * 1.12, 0, h * (.93 + .12 * vnoise(X * .06, Y * .02, seed)))
    H += (fbm(X * .25, Y * .25, seed) - .5) * 2.2 * np.clip(d / 3, 0, 1) + (fbm(X * 1.1, Y * 1.1, seed + 9) - .5) * .8 * np.clip(d, 0, 1)
    if cut: H = np.minimum(H, cut(X, Y))
    nx, ny = X.shape; vs = np.stack([X.ravel(), Y.ravel(), np.maximum(H, -.1).ravel() + z], 1); I = np.arange(nx * ny).reshape(nx, ny); fs = np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 4).tolist(); k.add(mat, vs, fs, True)

# ------------------------------------------------------------------ particles: ballistic, analytic in t, one mesh rebuilt per frame
class Sparks:
    def __init__(s, k, name, o, d, n=600, speed=(4, 9), spread=.5, life=(.4, 1.2), size=.010, streak=.04, floor=None, mat='spark', box=(0, 0, 0), g=9.8, on=None, chunk=None, drag=.6):
        r = np.random.RandomState(abs(hash(name)) % 99999 if False else sum(map(ord, name))); s.n, s.o, s.floor, s.g, s.st, s.on, s.drag, s.chunk = n, np.asarray(o, float), floor, g, streak, on, drag, chunk
        d = np.asarray(d, float); d /= np.linalg.norm(d); v = d + r.normal(size=(n, 3)) * spread; v /= np.linalg.norm(v, axis=1)[:, None]; s.v = v * r.uniform(*speed, n)[:, None]; s.p = s.o + (r.rand(n, 3) - .5) * np.asarray(box, float)
        s.life = r.uniform(*life, n); s.ph = r.rand(n); s.sz = size * r.uniform(.5, 1.6, n) * (1 if chunk is None else 1)
        if chunk: q = np.array([(-1, -1, -1), (1, -1, -1), (1, 1, -1), (-1, 1, -1), (-1, -1, 1), (1, -1, 1), (1, 1, 1), (-1, 1, 1)], float) * .5; s.R = [np.array(Euler(r.rand(3) * 6).to_matrix()) for _ in range(n)]; s.q = np.stack([(q * r.uniform(.6, 1.3, 3) + r.uniform(-.12, .12, (8, 3))) @ R.T for R in s.R]); F = K.BF; m = 8
        else: F = [(0, 1, 4, 3), (1, 2, 5, 4), (2, 0, 3, 5)]; m = 6
        s.me = bpy.data.meshes.new(name); s.me.from_pydata(np.zeros((n * m, 3)).tolist(), [], [tuple(a + i * m for a in f) for i in range(n) for f in F]); s.me.materials.append(M(mat)); s.ob = bpy.data.objects.new(name, s.me); k.coll.objects.link(s.ob); s.ob.cycles.use_motion_blur = not chunk; s.ob.cycles.use_deform_motion = False; s.ob.visible_shadow = bool(chunk); STREAKS.append(s.ob) if not chunk else None
        TICK.append((k.station, s.tick))
    def at(s, a):
        e = (1 - np.exp(-s.drag * np.maximum(a, 0))) / s.drag; p = s.p + s.v * e[:, None]; p[:, 2] -= .5 * s.g * a * a / (1 + .3 * a)
        if s.floor is not None: u = p[:, 2] < s.floor; p[u, 2] = s.floor + (s.floor - p[u, 2]) * (.12 if s.chunk is None else 0) + .02
        return p
    def tick(s, t):
        a = ((t / s.life + s.ph) % 1.) * s.life; p1 = s.at(a); amt = 1. if s.on is None else s.on(t); al = np.clip(1.15 - a / s.life, 0, 1) * (np.arange(s.n) < amt * s.n)
        if s.chunk: co = p1[:, None] + s.q * (s.sz * (al > 0))[:, None, None]
        else:
            # both ends as the moving camera sees them, in camera space (the mesh is parented to the camera): a streak, never a smeared box
            h = min(s.st, 1.1 / FPS) / 2; R0, c0 = CAM[0](t - h); R1, c1 = CAM[0](t + h); p0 = (s.at(a - h) - c0) @ R0; p1 = (s.at(a + h) - c1) @ R1; d = p1 - p0; x = np.cross(d, V3(.3, .5, .81)); x /= np.linalg.norm(x, axis=1)[:, None] + 1e-9; y = np.cross(d, x); y /= np.linalg.norm(y, axis=1)[:, None] + 1e-9; w = (s.sz * al)[:, None]; tri = [w * (x * math.cos(q) + y * math.sin(q)) for q in (0, 2.09, 4.19)]; co = np.stack([p0 + w0 * .3 for w0 in tri] + [p1 + w0 for w0 in tri], 1)
        s.me.vertices.foreach_set('co', co.astype(np.float32).ravel()); s.me.update()

def volume_box(k, name, c, size, mat):
    me = bpy.data.meshes.new(name); x, y, z = (a / 2 for a in size); me.from_pydata([(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)], [], K.BF); me.materials.append(M(mat)); ob = bpy.data.objects.new(name, me); ob.location = c; k.coll.objects.link(ob); return ob
def area(k, name, loc, tgt, size, power, col=(1, .9, .75), sy=None, spot=None):
    l = bpy.data.lights.new(name, 'SPOT' if spot else 'AREA'); l.energy = power; l.color = col
    if spot: l.spot_size = math.radians(spot); l.spot_blend = .35; l.shadow_soft_size = size
    else: l.shape = 'RECTANGLE'; l.size = size; l.size_y = sy or size
    ob = bpy.data.objects.new(name, l); ob.location = loc; ob.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); k.coll.objects.link(ob); ob.visible_camera = False; return ob
