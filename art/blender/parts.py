"""Geometry helpers shared by the newer kits.

Coordinates are the game's: metres, Y up, forward is -Z. A Part collects raw
faces and becomes one mesh. Every top-level empty becomes one module in the GLB.
"""
from math import cos, pi, radians, sin, tau

import bpy
import bmesh
from mathutils import Matrix, Vector as V

mats = {}


def clean():
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    for m in list(bpy.data.materials):
        bpy.data.materials.remove(m)
    mats.clear()


def mat(name, hexed, light=0.0, rough=.5, metal=.0):
    m = bpy.data.materials.new(name)
    s = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    c = tuple((v / 255) ** 2.2 for v in bytes.fromhex(hexed)) + (1,)
    s.inputs['Base Color'].default_value = c
    s.inputs['Roughness'].default_value = rough
    s.inputs['Metallic'].default_value = metal
    if light:
        s.inputs['Emission Color'].default_value = c
        s.inputs['Emission Strength'].default_value = light
    mats[name] = m
    return name


class Part:
    def __init__(self, name, parent=None, at=(0, 0, 0)):
        self.name, self.parent, self.at = name, parent, V(at)
        self.v, self.f, self.m, self.slots = [], [], [], []

    def slot(self, name):
        if name not in self.slots:
            self.slots.append(name)
        return self.slots.index(name)

    def face(self, ids, m):
        self.f.append(ids)
        self.m.append(self.slot(m))

    def poly(self, points, m, both=False):
        """One flat face. With both, the back is modelled as well."""
        base = len(self.v)
        self.v += [V(p) for p in points]
        self.face(tuple(range(base, base + len(points))), m)
        if both:
            # A hair apart, so cleaning up doubles keeps the two sides separate.
            a, b, c = (V(p) for p in points[:3])
            n = (b - a).cross(c - a)
            n = n.normalized() * .002 if n.length > 1e-9 else V((0, .002, 0))
            base = len(self.v)
            self.v += [V(p) - n for p in points]
            self.face(tuple(reversed(range(base, base + len(points)))), m)
        return self

    def grid(self, rows, m, wrap=True, cap=True):
        """Skin between rows of equal length. m may be a function of (row, column)."""
        base, n = len(self.v), len(rows[0])
        for row in rows:
            self.v += [V(p) for p in row]
        pick = m if callable(m) else (lambda r, c: m)
        for r in range(len(rows) - 1):
            for c in range(n if wrap else n - 1):
                a, b = base + r * n + c, base + r * n + (c + 1) % n
                self.face((a, b, b + n, a + n), pick(r, c))
        if wrap and cap:
            self.face(tuple(base + i for i in reversed(range(n))), pick(0, 0))
            self.face(tuple(base + (len(rows) - 1) * n + i for i in range(n)), pick(len(rows) - 2, 0))
        return self

    def loft(self, sections, m, n=20, k=1.0, axis='z'):
        """sections: (along, cx, cy, half width, half height[, exponent])."""
        rows = []
        for s in sections:
            along, cx, cy, w, h = s[:5]
            e = s[5] if len(s) > 5 else k
            row = []
            for i in range(n):
                a = i / n * tau
                x = abs(cos(a)) ** e * (1 if cos(a) >= 0 else -1) * w + cx
                y = abs(sin(a)) ** e * (1 if sin(a) >= 0 else -1) * h + cy
                row.append({'z': (x, y, along), 'x': (along, y, -x), 'y': (x, along, -y)}[axis])
            rows.append(row)
        return self.grid(rows, m)

    def turned(self, profile, m, n=16, at=(0, 0, 0)):
        """Spin a list of (radius, height) round the vertical axis."""
        return self.grid([[V((cos(i / n * tau) * r, y, -sin(i / n * tau) * r)) + V(at) for i in range(n)]
                          for r, y in profile], m)

    def box(self, c, size, m, bevel=.12, rot=None):
        """Chamfered box. bevel is a share of the smallest side, and 0 leaves it square."""
        w, h, d = (s / 2 for s in size)
        turn = Matrix.Identity(3)
        for ax, a in (rot or {}).items():
            turn = Matrix.Rotation(a, 3, ax.upper()) @ turn
        if not bevel:
            rows = [[(w, h, z), (-w, h, z), (-w, -h, z), (w, -h, z)] for z in (-d, d)]
        else:
            b = min(size) * bevel
            rows = []
            for z, inset in ((-d, b), (-d + b, 0), (d - b, 0), (d, b)):
                x, y = w - inset, h - inset
                rows.append([(x, y - b, z), (x - b, y, z), (-x + b, y, z), (-x, y - b, z),
                             (-x, -y + b, z), (-x + b, -y, z), (x - b, -y, z), (x, -y + b, z)])
        return self.grid([[turn @ V(p) + V(c) for p in r] for r in rows], m)

    def tube(self, a, b, r, m, r2=None, n=12, cap=True):
        a, b = V(a), V(b)
        d = (b - a).normalized()
        u = d.cross(V((0, 1, 0)) if abs(d.y) < .9 else V((1, 0, 0))).normalized()
        w = d.cross(u)
        return self.grid([[p + (u * cos(i / n * tau) + w * sin(i / n * tau)) * q for i in range(n)]
                          for p, q in ((a, r), (b, r if r2 is None else r2))], m, cap=cap)

    def wire(self, points, r, m, n=5):
        for a, b in zip(points, points[1:]):
            self.tube(a, b, r, m, n=n, cap=False)
        return self

    def ring(self, c, R, r, m, axis='y', n=40, k=10, squash=1.0):
        rows = []
        for i in range(n + 1):
            a = i / n * tau
            row = []
            for j in range(k):
                b = j / k * tau
                q, h = R + cos(b) * r, sin(b) * r * squash
                p = {'y': (cos(a) * q, h, sin(a) * q), 'z': (cos(a) * q, sin(a) * q, h), 'x': (h, cos(a) * q, sin(a) * q)}[axis]
                row.append(V(p) + V(c))
            rows.append(row)
        return self.grid(rows, m, cap=False)

    def orb(self, c, s, m, n=20, k=12):
        s = (s, s, s) if isinstance(s, (int, float)) else s
        rows = []
        for b in range(k + 1):
            t = max(.02, min(pi - .02, b / k * pi))
            rows.append([V((cos(a / n * tau) * sin(t) * s[0], cos(t) * s[1], sin(a / n * tau) * sin(t) * s[2])) + V(c)
                         for a in range(n)])
        return self.grid(rows, m)

    def leaf(self, at, out, size, m, rng):
        """A folded card that faces roughly outwards, visible from both sides."""
        n = (V(out) + V((rng.uniform(-.8, .8), rng.uniform(-.5, .9), rng.uniform(-.8, .8)))).normalized()
        u = n.cross(V((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(-1, 1)))).normalized()
        w = n.cross(u)
        at = V(at)
        return self.poly([at - w * size * .55, at + u * size * .5 + n * size * .12, at + w * size * .55,
                          at - u * size * .5 + n * size * .12], m, both=True)

    def merge(self, other):
        base = len(self.v)
        self.v += other.v
        for f, m in zip(other.f, other.m):
            self.f.append(tuple(base + i for i in f))
            self.m.append(self.slot(other.slots[m]))
        return self

    def mirror(self):
        base, count = len(self.v), len(self.f)
        self.v += [V((-p.x, p.y, p.z)) for p in self.v[:base]]
        for i in range(count):
            self.f.append(tuple(base + j for j in reversed(self.f[i])))
            self.m.append(self.m[i])
        return self

    def done(self, smooth=34, recalc=True):
        """Set recalc to False for foliage, whose cards already face the right way."""
        mesh = bpy.data.meshes.new(self.name)
        mesh.from_pydata([(p.x, -p.z, p.y) for p in self.v], [], self.f)
        for s in self.slots:
            mesh.materials.append(mats[s])
        mesh.polygons.foreach_set('material_index', self.m)
        if recalc:
            bm = bmesh.new()
            bm.from_mesh(mesh)
            bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0004)
            bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=.0004)
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            bm.to_mesh(mesh)
            bm.free()
        mesh.polygons.foreach_set('use_smooth', [True] * len(mesh.polygons))
        mesh.set_sharp_from_angle(angle=radians(smooth))
        o = bpy.data.objects.new(self.name, mesh)
        bpy.context.scene.collection.objects.link(o)
        if self.parent:
            o.parent = self.parent
        o.location = (self.at.x, -self.at.z, self.at.y)
        return o


def group(name):
    o = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(o)
    return o


def module(name):
    """A root with one mesh to fill in. Call done() on it when finished."""
    return Part(name + 'Mesh', group(name))


def export(path):
    path.parent.mkdir(parents=True, exist_ok=True)
    bpy.context.view_layer.update()
    bpy.ops.export_scene.gltf(filepath=str(path), export_format='GLB', export_yup=True,
                              export_animations=False, export_cameras=False)
    for o in bpy.context.scene.collection.objects:
        if not o.parent:
            tris = sum(len(p.vertices) - 2 for c in o.children for p in c.data.polygons)
            print('%-12s %6d triangles' % (o.name, tris))
    print('Built', path, path.stat().st_size)
