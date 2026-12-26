"""New 3D scenes of the grid long read; objects, palette and camera come from bin/energy_article/grid3d.py.
    blender -b --python bin/grid_article/grid3d.py -- [hvdc machine blackstart computers] [--res 1600x1000] [--samples 48]
Writes bin/grid_article/cache/grid3d/<scene>.png + .json (label anchors; labels: grid3d_label.py). Nothing is to scale."""
import importlib.util, math, pathlib, random, sys
import bpy
HERE = pathlib.Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location("g3", HERE.parent / "energy_article" / "grid3d.py")
g = importlib.util.module_from_spec(sp); sp.loader.exec_module(g)
g.OUT = HERE / "cache" / "grid3d"
g.MAT.update({"water": "#7FB4DE", "rock": "#B9B3A6", "lit": "#FFD98A", "copper": "#C77B45", "dc": "#C0841A", "cloud": "#DCE6F4", "sea": "#A9CBE8"})
_setup = g.setup
def setup(*a, **k):
    c = _setup(*a, **k); bpy.context.scene.render.threads_mode = "FIXED"; bpy.context.scene.render.threads = 2; return c
S_, PI = g.Scene, math.pi

def tower(S, x, y, scale=1.0, rot=PI / 2, H=58):
    S.push((x, y, 0), rot, scale)
    g.lattice_tower(S, H=H, w0=8, w1=2.2, arms=((38, 11.5), (46, 9.5), (54, 7.5)), r=0.42)
    pts = []
    for z, L in ((38, 11.5), (46, 9.5), (54, 7.5)):
        for sgn in (-1, 1):
            wz = 8 + (2.2 - 8) * min(1, z / (H * 0.78)); pts.append(tuple(S.P((0, sgn * (L + wz * 0.4), z - 4.8))))
    S.pop(); return pts

def hvdc(res, n):
    S = S_(); g.slab(S, -190, 190, -100, 100)
    S.box((-20, 0, .04), (290, 130, .06), "concrete2")
    A = tower(S, -165, 0)
    S.push((-122, 0, 0), PI / 2); g.gantry(S, 70, 19); S.pop()
    for k, y in enumerate((-24, 0, 24)):
        S.span(A[k * 2 + (k == 2)], (-122, y, 19), .22, "wire", .02)
        S.push((-86, y, 0)); g.transformer(S, (13, 8, 10), key="ehv", bushing_h=3.6, rot=PI / 2); S.pop()
        S.span((-122, y, 19), (-86, y, 15), .2, "wire", .03)
        S.cyl((-79, y, 9), (-60, y, 9), .7, "ceramic", 12)
    S.anchor("ac", A[4]); S.anchor("trafo", (-86, -24, 17))
    # valve hall, front and roof open
    S.box((-20, 0, 0), (84, 74, .6), "concrete", z0=True); S.box((-20, 37, 0), (84, 1, 34), "wall", z0=True); S.box((-62, 0, 0), (1, 74, 34), "wall", z0=True)
    for i in range(6): S.cyl((-62 + i * 16.8, -37, 34), (-62 + i * 16.8, 37, 34), .6, "steel2", 6)
    for y in (-37, 37): S.cyl((-62, y, 34), (22, y, 34), .7, "steel2", 6)
    for i in (0, 5): S.cyl((-62 + i * 16.8, -37, 0), (-62 + i * 16.8, -37, 34), .7, "steel2", 6)
    for ix, x in enumerate((-45, -20, 5)):
        for y in (-20, 16):
            for sx in (-4, 4):
                for sy in (-3, 3): S.cyl((x + sx, y + sy, 6), (x + sx, y + sy, 34), .28, "ceramic", 6)
            for k in range(6):
                S.box((x, y, 6 + k * 3.7), (11, 8, 1.9), "steel"); S.box((x, y - 4.05, 6 + k * 3.7), (10, .3, 1.3), "dc")
    S.anchor("valves", (-20, -24, 18))
    # DC side
    for y in (-16, 16):
        S.cyl((8, y, 12), (56, y, 12), .7, "dc", 10)
        for x in (34, 46, 56): S.vcyl((x, y, 0), .7, 12, "ceramic", 10)
        S.push((72, y, 0)); S.vcyl((0, 0, 0), 3.2, 1.4, "concrete"); S.vcyl((0, 0, 4), 5, 9, "dc", 28); S.vcyl((0, 0, 1), 1, 3, "ceramic"); S.pop()
        S.cyl((56, y, 12), (68, y, 12), .5, "dc", 8)
    S.anchor("reactor", (72, -16, 13))
    # DC line: T pylons with two poles
    tips = []
    for x in (115, 172):
        S.cyl((x, 0, 0), (x, 0, 50), 1.7, "steel", 10, r1=.9); S.cyl((x, -13, 44), (x, 13, 44), .8, "steel", 8)
        t = []
        for y in (-13, 13):
            for i in range(14): S.vcyl((x, y, 43 - i * .45), .6, .2, "ceramic", 10)
            t.append((x, y, 36.5))
        tips.append(t)
    for k in (0, 1):
        S.span((72, (-16, 16)[k], 13), tips[0][k], .32, "dc", .02); S.span(tips[0][k], tips[1][k], .32, "dc", .05)
    S.anchor("dcline", (143, 13, 35)); g.building(S, (20, -76, 0), (34, 14, 8), hroof=2); S.anchor("control", (20, -76, 10))
    for p in ((-180, 85), (-140, -88), (-60, -90), (90, 85), (150, -85), (180, 60), (60, 90), (-90, 88)): g.tree(S, p, 9)
    cam = setup(res, n, ortho=430, target=(0, 0, 12), az=-55, el=31); g.finish("hvdc", S, cam)

def machine(res, n):
    """Left: a synchronous machine cut open. Right: battery container and inverter. Between them the same three-phase busbar."""
    S = S_()
    S.box((-34, 0, -1.5), (62, 44, 3), "concrete2"); S.box((36, 0, -1.5), (58, 44, 3), "concrete2")
    ax, z = -34, 13
    # stator: ring segments with the front upper quarter left out, windings in three colours
    Ncol = ("ehv", "mv", "lv")
    for i in range(48):
        a = 2 * PI * i / 48
        if PI * 0.56 < a < PI * 1.12: continue
        cy, cz = math.cos(a), math.sin(a)
        S.cyl((ax - 11, 11 * cy, z + 11 * cz), (ax + 11, 11 * cy, z + 11 * cz), .95, "steel", 6)
        S.cyl((ax - 13, 9 * cy, z + 9 * cz), (ax + 13, 9 * cy, z + 9 * cz), .52, Ncol[(i // 4) % 3], 8)
    S.box((ax, 0, 0), (24, 18, 2.4), "steel2", z0=True)
    S.cyl((ax - 10.5, 0, z), (ax + 10.5, 0, z), 6.4, "copper", 40)
    for i in range(20):
        a = 2 * PI * i / 20; S.cyl((ax - 10.6, 6.4 * math.cos(a), z + 6.4 * math.sin(a)), (ax + 10.6, 6.4 * math.cos(a), z + 6.4 * math.sin(a)), .28, "dark", 6)
    S.cyl((ax - 27, 0, z), (ax + 19, 0, z), 1.7, "steel2", 20)
    S.cyl((ax - 25, 0, z), (ax - 20, 0, z), 9.5, "steel2", 44); S.cyl((ax - 25.2, 0, z), (ax - 19.8, 0, z), 7.6, "steel", 44)
    for x in (ax - 16, ax + 16): S.box((x, 0, 0), (3, 6, z - 1), "concrete", z0=True)
    S.anchor("rotor", (ax + 4, -5.6, z - 2)); S.anchor("stator", (ax + 6, 0, z + 12)); S.anchor("mass", (ax - 25, -5, z + 5))
    # battery racks and inverter cabinets
    for i in range(4):
        x = 16 + i * 8
        S.box((x, 6, 0), (6.6, 15, 17), "white", z0=True)
        for k in range(5): S.box((x, -1.6, 2 + k * 3), (5.6, .3, 2.2), "panel", z0=True)
    S.box((54, 4, 0), (10, 15, 15), "steel", z0=True)
    for r in range(3):
        for c in range(2):
            S.box((51.8 + c * 4.4, -3.7, 2 + r * 4.3), (3.6, .4, 3.4), Ncol[r], z0=True); S.box((51.8 + c * 4.4, -4, 3 + r * 4.3), (1.6, .3, 1.3), "dark", z0=True)
    S.anchor("battery", (28, -2, 13)); S.anchor("inverter", (54, -4, 9))
    # busbars in front, one per phase
    for k, c in enumerate(Ncol):
        y = -14 - k * 2.6
        S.cyl((-62, y, 5), (63, y, 5), .55, c, 12)
        for x in (-55, -12, 14, 60): S.vcyl((x, y, 0), .5, 4.6, "ceramic", 8)
        S.tube([(ax + 13, -7 + k * 2, z - 6 + k), (ax + 18 + k * 2, -9, 7), (ax + 18 + k * 2, y, 5)], .42, c)
        S.tube([(52 + k * 2.4, -4, 2.6), (52 + k * 2.4, -9, 2.6), (52 + k * 2.4, y, 5)], .42, c)
    S.anchor("bus", (3, -16.6, 5.6))
    cam = setup(res, n, ortho=146, target=(1, -2, 7.5), az=-68, el=26); g.finish("machine", S, cam)

def blackstart(res, n):
    S = S_(); g.slab(S, -60, 1000, -130, 130, depth=16)
    # hill with upper reservoir
    S.lathe([(118, 0), (100, 28), (80, 62), (66, 84), (60, 92)], "field2", (40, 20, 0), 40); S.lathe([(60, 92), (56, 97), (50, 97), (47, 92)], "rock", (40, 20, 0), 40)
    S.vcyl((40, 20, 90), 49, 3.5, "water", 40); S.anchor("reservoir", (40, 0, 94))
    for dy in (-7, 7): S.tube([(95, 20 + dy - 20, 74), (128, dy - 10, 48), (168, dy - 20, 8)], 3, "steel", 12)
    g.building(S, (186, -20, 0), (34, 44, 20), "concrete", hroof=5); S.box((230, -20, .3), (46, 80, .6), "water"); S.anchor("hydro", (186, -20, 25))
    A = [tower(S, x, 0 if x > 280 else -20, 1.15) for x in (270, 350, 430)]
    for a, b in zip(A[:-1], A[1:]): g.conductors(S, a, b, r=.4, bundle=2, sag=.03, gap=.9)
    S.span((200, -20, 24), A[0][0], .35, "wire", .03); S.anchor("line", A[1][5])
    # thermal plant
    S.push((510, 0, 0), 0, .62); g.cooling_tower(S, (-10, 80, 0), H=110, rb=40, rt=25); g.building(S, (70, 80, 0), (50, 40, 55), roof=False, windows=False)
    S.lathe([(5, 0), (3.5, 105)], "concrete", (70, 125, 0), 20); g.building(S, (50, 12, 0), (56, 26, 20), roof=False, windows=False)
    S.push((100, 12, 0)); g.transformer(S, (12, 7.5, 9), key="ehv", bushing_h=3.4); S.pop(); S.pop(); S.anchor("thermal", (540, 45, 45))
    S.span(A[2][3], (572, 8, 13), .35, "wire", .02)
    S.push((660, 0, 0), 0, 1.3); g.transformer(S, (13, 8, 10), key="hv", bushing_h=3.6, rot=PI / 2); g.building(S, (24, 4, 0), (22, 12, 7), hroof=1.6); S.pop(); S.anchor("sub", (660, 0, 22))
    S.span((572, 8, 13), (655, 0, 21), .35, "wire", .03)
    # town in four blocks, the first two lit
    for b in range(4):
        x0 = 745 + b * 62
        for i in range(2):
            for y in (-62, -24, 24, 62):
                x = x0 + i * 26; lit = b < 2
                h = 8 if (i + b) % 2 else 14
                S.box((x, y, 0), (14, 12, h), "wall", z0=True); S.prism_roof((x, y, h), (15.5, 13.5), 5, "roof" if lit else "#6B7280")
                for yy in (-6.1,):
                    for xx in (-3.6, 3.6):
                        for zz in ((3,) if h < 10 else (3, 8.5)): S.box((x + xx, y + yy, zz), (3.2, .3, 3), "lit" if lit else "dark", z0=True)
    S.box((852, 0, .05), (250, 15, .06), "road")
    S.curves.append(([(690, 0, 1), (858, 0, 1)], 1.5, "lv:solid")); S.anchor("block1", (780, -24, 16)); S.anchor("dark", (930, -24, 16))
    rnd = random.Random(4)
    for _ in range(40): g.tree(S, (rnd.uniform(170, 985), rnd.choice([-1, 1]) * rnd.uniform(108, 124)), h=10)
    cam = setup(res, n, ortho=1130, target=(470, 0, 20), az=-72, el=27, dist=3000); g.finish("blackstart", S, cam)

def computers(res, n):
    """Everything in the grid that is run by a computer: control centre, substation, wind, battery, roofs, cloud, telecom mast."""
    S = S_(); g.slab(S, -170, 170, -120, 120)
    S.box((0, -48, .05), (340, 11, .06), "road"); S.box((-20, 36, .05), (11, 157, .06), "road"); S.box((-20, -87, .05), (11, 66, .06), "road")
    g.building(S, (-105, -88, 0), (52, 28, 18), "white", roof=False, windows=False)
    for r in range(3):
        for i in range(8): S.box((-127 + i * 6.3, -102.2, 3 + r * 5), (4.4, .3, 2.8), "panel", z0=True)
    S.anchor("control", (-105, -88, 18))
    S.vcyl((-62, -90, 0), 1.2, 52, "steel", 8, r1=.5)
    for z in (38, 44, 50): S.vcyl((-62, -90, z), 2.6, 1, "white", 14)
    S.lathe([(0.4, 0), (3.4, 1.6)], "white", (-62, -93, 32), 20); S.anchor("telecom", (-62, -90, 50))
    # substation
    S.box((-95, 40, .06), (120, 90, .06), "concrete2")
    A = tower(S, -150, 40, .9)
    S.push((-112, 40, 0), PI / 2); g.gantry(S, 60, 17); S.pop()
    for y in (22, 58):
        S.push((-80, y, 0)); g.transformer(S, (13, 8, 10), key="hv", bushing_h=3.4, rot=PI / 2); S.pop(); S.span((-112, y, 17), (-80, y, 15), .2, "wire", .03)
    for k, y in enumerate((22, 40, 58)): S.span(A[k * 2], (-112, y, 17), .22, "wire", .02)
    g.building(S, (-52, 12, 0), (18, 10, 7), hroof=1.8); S.anchor("substation", (-80, 22, 16)); S.anchor("relay", (-52, 12, 9))
    # wind and PV and battery
    for x, y, s in ((25, 88, .4), (85, 98, 1.1), (143, 82, .7)): g.wind_turbine(S, (x, y, 0), H=64, blade=36, spin=s)
    S.anchor("wind", (85, 93, 66))
    for j in range(3): g.pv_row(S, (22 + j * 24, 22, 0), 5, w=20, d=3.4, gap=6.5)
    S.anchor("solarpark", (46, 30, 3))
    for i in range(5): S.box((112 + i * 10, 30, 0), (7, 26, 8), "white", z0=True); S.box((112 + i * 10, 16.8, 1), (5, .3, 6), "mv", z0=True)
    S.anchor("battery", (132, 30, 9))
    # houses with roof solar and a wallbox
    for i in range(6):
        x = 12 + i * 27
        g.house(S, (x, -80, 0), size=(15, 12, 7), roof_key="roof" if i % 2 else "#7A4A38", hroof=5)
        M_y, M_z = -83.6, 10.0
        bm = S._bm("panel")
        import bmesh
        from mathutils import Matrix
        bmesh.ops.create_cube(bm, size=1.0, matrix=S.T @ Matrix.Translation((x, M_y, M_z + .4)) @ Matrix.Rotation(math.atan2(5, 6.5), 4, "X") @ Matrix.Diagonal((11, 5.4, .3, 1)))
        S.box((x + 11, -84, 0), (5, 9, 3), "white" if i % 2 else "steel2", z0=True); S.box((x + 11, -84, 3), (4.2, 5, 1.8), "glass", z0=True)
    S.anchor("roofs", (66, -84, 12)); S.anchor("wallbox", (131, -84, 4))
    # the vendor cloud, floating
    for dx, dy, dz, r in ((0, 0, 0, 12), (13, 0, -2, 9), (-13, 0, -2, 9), (6, 0, 6, 9), (-6, 2, 6, 8), (22, 0, -4, 6), (-22, 0, -4, 6)): S.sphere((70 + dx, -20 + dy, 74 + dz), r, "cloud", 24)
    S.anchor("cloud", (70, -26, 74))
    for a in ((66, -84, 14), (46, 30, 6), (132, 30, 10), (85, 95, 60)):
        for i in range(9):
            u = (i + .5) / 9; S.sphere((70 + (a[0] - 70) * u, -20 + (a[1] + 20) * u, 66 + (a[2] - 66) * u), .9, "hv", 8)
    for p in ((-160, -110), (-155, 105), (-20, 105), (160, -20), (165, -112), (-160, -60), (0, -112), (100, -112), (-30, 70)): g.tree(S, p, 9)
    cam = setup(res, n, ortho=420, target=(6, -5, 16), az=-58, el=31); g.finish("computers", S, cam)

SC = {"hvdc": hvdc, "machine": machine, "blackstart": blackstart, "computers": computers}
if __name__ == "__main__":
    a = sys.argv[sys.argv.index("--") + 1:]; res, n, names = None, 48, []
    while a:
        x = a.pop(0)
        if x == "--res": res = tuple(int(q) for q in a.pop(0).split("x"))
        elif x == "--samples": n = int(a.pop(0))
        else: names.append(x)
    for k in names or SC: SC[k](res or ((2000, 800) if k == "blackstart" else (1600, 1000)), n)
