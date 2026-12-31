"""Shared by the four thumbnail scenes: light, colours, and a few mesh builders."""
import math, sys
import bpy
from mathutils import Vector, Matrix
from blenderkit import look

def mat(c, rough=.6, metal=0., coat=0., emit=0., name=None):
    m = look.mat(c, 'matte', name=name or f'{c}_{rough}_{metal}')
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat
    b.inputs['Specular IOR Level'].default_value = .4
    if emit:
        b.inputs['Emission Color'].default_value = look.rgba(c)
        b.inputs['Emission Strength'].default_value = emit
    return m

def light(bg, sun=(-.6, -.5, 1.), power=2.2, soft=9, sky=.5):
    """An even sun and a sky that is white above and the ground colour below; no hot spots, no falloff."""
    w = look.world('white', 1); nt = w.node_tree; nt.nodes.clear()
    N, L = nt.nodes.new, nt.links.new
    tc, sep, ramp = N('ShaderNodeTexCoord'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeValToRGB')
    b, out = N('ShaderNodeBackground'), N('ShaderNodeOutputWorld')
    L(tc.outputs['Generated'], sep.inputs[0])
    mr = N('ShaderNodeMapRange'); mr.inputs[1].default_value = -1; mr.inputs[2].default_value = 1
    L(sep.outputs['Z'], mr.inputs[0]); L(mr.outputs[0], ramp.inputs[0])
    ramp.color_ramp.elements[0].position = .42; ramp.color_ramp.elements[0].color = look.rgba(bg)
    ramp.color_ramp.elements[1].position = .75; ramp.color_ramp.elements[1].color = (1, 1, 1, 1)
    L(ramp.outputs[0], b.inputs[0]); b.inputs[1].default_value = sky; L(b.outputs[0], out.inputs[0])
    s = look._light('sun', 'SUN', Vector(sun) * 20, (0, 0, 0), power, 1)
    s.data.angle = math.radians(soft)
    return s

def mesh(name, verts, faces, m, smooth=False, bevel=0, angle=35):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    import bmesh
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    me.materials.append(m)
    if bevel:
        md = ob.modifiers.new('b', 'BEVEL'); md.width, md.segments, md.limit_method = bevel, 3, 'ANGLE'
    if smooth or bevel:
        bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True)
        bpy.context.view_layer.objects.active = ob
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(angle))
    return ob

def box(m, c, s, bevel=.02, rot=0, M=None):
    """Box with centre c and size s, turned by rot degrees about z; M: a further transform."""
    x, y, z = (v / 2 for v in s)
    v = [Vector((i, j, k)) for i in (-x, x) for j in (-y, y) for k in (-z, z)]
    T = Matrix.Translation(c) @ Matrix.Rotation(math.radians(rot), 4, 'Z')
    if M is not None: T = M @ T
    f = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    return mesh('box', [T @ p for p in v], f, m, bevel=bevel)

def prism(m, poly, axis_len, T=None, bevel=.0):
    """Polygon (y, z) pushed along x, centred."""
    n, h = len(poly), axis_len / 2
    v = [Vector((-h, *p)) for p in poly] + [Vector((h, *p)) for p in poly]
    if T is not None: v = [T @ p for p in v]
    f = [tuple(range(n)), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    return mesh('prism', v, f, m, bevel=bevel)

def lathe(m, prof, T=None, a0=0, a1=360, n=128, closed=False, smooth=True, bevel=0, caps=True):
    """Profile (r, z) turned about z."""
    full = abs(a1 - a0) >= 360; k = n if full else n + 1; P = len(prof)
    v = [Vector((r * math.cos(t), r * math.sin(t), z)) for i in range(k)
         for t in [math.radians(a0 + (a1 - a0) * i / n)] for r, z in prof]
    if T is not None: v = [T @ p for p in v]
    f = []
    for i in range(n):
        j = (i + 1) % k
        for q in range(P if closed else P - 1):
            r = (q + 1) % P
            f.append((i * P + q, j * P + q, j * P + r, i * P + r))
    if closed and not full: f += [tuple(range(P)), tuple(range(n * P, n * P + P))]
    if caps and not closed and full:
        for q in (0, P - 1):
            if prof[q][0] > 1e-6: f.append(tuple(i * P + q for i in range(k)))
    return mesh('lathe', v, f, m, smooth=smooth, bevel=bevel)

def cyl(m, p0, p1, r, r2=None, n=48, bevel=0):
    p0, p1 = Vector(p0), Vector(p1); d = p1 - p0
    T = Matrix.Translation(p0) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    return lathe(m, [(r, 0), (r if r2 is None else r2, d.length)], T, n=n, bevel=bevel)

def tube(m, pts, r, res=12):
    cu = bpy.data.curves.new('tube', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 6
    s = cu.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1); s.resolution_u = res
    for b, p in zip(s.bezier_points, pts): b.co = p; b.handle_left_type = b.handle_right_type = 'AUTO'
    ob = bpy.data.objects.new('tube', cu); bpy.context.scene.collection.objects.link(ob); cu.materials.append(m)
    return ob

def floor(c, z=0): return look.ground(z, 600, catcher=False, colour=c)
