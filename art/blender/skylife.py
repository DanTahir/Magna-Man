"""Air traffic, holograms, enemy hardware and activity props for New Meridian.

Run with Blender 5.3: blender -b --factory-startup -P art/blender/skylife.py
Coordinates are the game's: metres, Y up, forward is -Z. Every top-level empty
becomes one GLB node, and named children stay separate so the game can move them.
"""
from math import cos, pi, radians, sin, tau
from pathlib import Path
from random import Random

import bpy
import bmesh
from mathutils import Matrix, Vector as V

ROOT = globals().get('MAGNA_ROOT') or Path(__file__).resolve().parents[2]
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)
for m in list(bpy.data.materials):
    bpy.data.materials.remove(m)
rng = Random(2089)
mats = {}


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


carbon = mat('Carbon', '11161f', rough=.42, metal=.6)
gun = mat('Gunmetal', '3b4654', rough=.38, metal=.85)
steel = mat('Steel', '8593a0', rough=.3, metal=.9)
white = mat('Ceramic', 'cfd3d2', rough=.35)
olive = mat('Olive', '4b5043', rough=.62)
rust = mat('Oxide', '7c3b22', rough=.8, metal=.3)
amber = mat('Amber', 'f0a02a', rough=.4)
crimson = mat('Crimson', 'b3122b', rough=.35, metal=.3)
teal = mat('Teal', '14606c', rough=.35, metal=.4)
glass = mat('Canopy', '0c1a26', rough=.06, metal=.5)
wood = mat('Teak', '6d4327', rough=.7)
leaf = mat('Leaf', '3f7a45', rough=.8)
moss = mat('Moss', '6f9a3f', rough=.85)
soil = mat('Planter', '2c2a2c', rough=.9)
headlamp = mat('Headlamp', 'dff1ff', 5)
tail = mat('Tail', 'ff1830', 5)
jet = mat('Jet', '49c8ff', 4.2)
sodium = mat('Sodium', 'ff9a35', 4)
eye = mat('Eye', 'ff2b20', 6)
core = mat('Core', 'ff3a4e', 6)
mint = mat('Mint', '4dffd0', 3.6)
screen = mat('Screen', '7fe9ff', 1.6)
porcelain = mat('Porcelain', 'e9edf2', rough=.24, metal=.05)
edge = mat('Edge', 'f2f8ff', 3.4, rough=.2)
volt = mat('Volt', '8c9dff', 6)


class Part:
    """Collects raw geometry, then becomes one mesh with crisp or soft edges."""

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

    def box(self, c, size, m, bevel=.12, rot=None):
        """Chamfered box. bevel is a share of the smallest side."""
        w, h, d = (s / 2 for s in size)
        b = min(size) * bevel
        rows = []
        for z, inset in ((-d, b), (-d + b, 0), (d - b, 0), (d, b)):
            x, y = w - inset, h - inset
            rows.append([(x, y - b, z), (x - b, y, z), (-x + b, y, z), (-x, y - b, z),
                         (-x, -y + b, z), (-x + b, -y, z), (x - b, -y, z), (x, -y + b, z)])
        turn = Matrix.Identity(3)
        for ax, a in (rot or {}).items():
            turn = Matrix.Rotation(a, 3, ax.upper()) @ turn
        return self.grid([[turn @ V(p) + V(c) for p in r] for r in rows], m)

    def tube(self, a, b, r, m, r2=None, n=12):
        a, b = V(a), V(b)
        d = (b - a).normalized()
        u = d.cross(V((0, 1, 0)) if abs(d.y) < .9 else V((1, 0, 0))).normalized()
        w = d.cross(u)
        return self.grid([[p + (u * cos(i / n * tau) + w * sin(i / n * tau)) * q for i in range(n)]
                          for p, q in ((a, r), (b, r if r2 is None else r2))], m)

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
        rows = [[V((cos(a / n * tau) * sin(max(.02, min(pi - .02, b / k * pi))) * s[0], cos(max(.02, min(pi - .02, b / k * pi))) * s[1],
                    sin(a / n * tau) * sin(max(.02, min(pi - .02, b / k * pi))) * s[2])) + V(c) for a in range(n)] for b in range(k + 1)]
        return self.grid(rows, m)

    def fin(self, outline, spine, thick, m, fold=0.0):
        """A tapered blade: root line to tip line, thin at both edges."""
        rows = []
        for t, (a, b) in enumerate(outline):
            a, b = V(a), V(b)
            nrm = V(spine)
            row = []
            for q in (0, .25, .5, .75, 1):
                row.append(a.lerp(b, q) + nrm * (thick * (sin(q * pi)) + fold * sin(q * pi * 2)) * (1 - .7 * t / len(outline)))
            for q in (.75, .5, .25):
                row.append(a.lerp(b, q) - nrm * (thick * (sin(q * pi)) - fold * sin(q * pi * 2)) * (1 - .7 * t / len(outline)))
            rows.append(row)
        return self.grid(rows, m)

    def mirror(self):
        base, count = len(self.v), len(self.f)
        self.v += [V((-p.x, p.y, p.z)) for p in self.v[:base]]
        for i in range(count):
            self.f.append(tuple(base + j for j in reversed(self.f[i])))
            self.m.append(self.m[i])
        return self

    def done(self, smooth=34):
        mesh = bpy.data.meshes.new(self.name)
        mesh.from_pydata([(p.x, -p.z, p.y) for p in self.v], [], self.f)
        for s in self.slots:
            mesh.materials.append(mats[s])
        mesh.polygons.foreach_set('material_index', self.m)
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


def single(name, smooth=34):
    p = Part(name + 'Mesh', group(name))
    return p


# --- Air traffic -----------------------------------------------------------
def spinner():
    g = single('Spinner')
    # A low wedge with a bubble canopy and four ducted lift fans.
    g.loft([(-2.62, 0, .34, .34, .10, .7), (-2.3, 0, .38, .72, .20, .7), (-1.3, 0, .48, .92, .36, .7),
            (0, 0, .56, .98, .44, .7), (1.3, 0, .56, .94, .40, .7), (2.3, 0, .56, .74, .28, .7), (2.62, 0, .58, .5, .14, .7)], white, 24)
    g.loft([(-1.5, 0, .74, .28, .06, .8), (-.95, 0, .86, .60, .28, .8), (-.1, 0, .92, .70, .42, .8),
            (.8, 0, .90, .62, .34, .8), (1.7, 0, .80, .3, .10, .8)], glass, 20)
    g.box((0, .22, 0), (1.5, .16, 4.3), carbon)
    side = Part('tmp')
    for z, r in ((-1.62, .44), (1.55, .50)):
        side.ring((1.34, .46, z), r, .085, gun, n=22, k=8, squash=1.5)
        side.tube((1.34, .37, z), (1.34, .34, z), r * .9, jet, n=16)
        side.box((1.0, .48, z), (.5, .14, .36), carbon)
    side.box((.58, .42, -2.42), (.44, .07, .16), headlamp)
    side.box((.44, .64, 2.56), (.52, .07, .12), tail)
    side.fin([((.62, .84, 1.5), (.62, .8, 2.5)), ((.80, 1.38, 2.1), (.80, 1.36, 2.72))], (1, 0, 0), .035, crimson)
    side.mirror()
    merge(g, side)
    g.done()


def merge(a, b):
    base = len(a.v)
    a.v += b.v
    for f, m in zip(b.f, b.m):
        a.f.append(tuple(base + i for i in f))
        a.m.append(a.slot(b.slots[m]))


def hauler():
    g = single('Hauler')
    g.box((0, 1.5, .9), (2.5, 2.3, 6.4), amber, .07)
    for i in range(6):
        g.box((0, 1.5, -1.9 + i * 1.12), (2.62, 2.42, .16), carbon, .2)
    g.loft([(-4.3, 0, .82, .82, .38, .5), (-3.7, 0, 1.15, 1.15, .78, .5), (-2.5, 0, 1.4, 1.2, 1.1, .5)], gun, 20)
    g.box((0, 1.62, -4.02), (1.86, .62, .5), glass, .2, {'x': -.42})
    g.box((0, .2, .3), (2.2, .3, 7.4), carbon)
    side = Part('tmp')
    for z in (-2.7, .4, 3.2):
        side.loft([(z - .8, 1.62, .42, .30, .24), (z - .5, 1.62, .42, .40, .34), (z + .5, 1.62, .42, .40, .34), (z + .8, 1.62, .42, .26, .22)], steel, 14)
        side.box((1.62, .06, z), (.44, .06, .8), jet)
    side.box((.8, .74, -4.2), (.5, .13, .14), headlamp)
    side.box((1.0, 2.2, 4.13), (.22, .5, .06), tail)
    side.box((1.27, 2.46, .9), (.06, .07, 6.1), sodium)
    side.mirror()
    merge(g, side)
    g.done()


def airship():
    root = group('Airship')
    g = Part('AirshipHull', root)
    prof = [(-34, .3), (-32, 2.6), (-27, 5.4), (-18, 7.9), (-6, 9.0), (8, 8.7), (20, 6.9), (29, 4.2), (35, 1.7), (37, .5)]
    g.loft([(z, 0, 0, r, r * .94) for z, r in prof], lambda r, c: carbon if c % 4 == 0 else white if r % 2 else steel, 32)
    for z, r in prof[2:8]:
        g.ring((0, 0, z), r * 1.004, .16, gun, 'z', 40, 6)
    for i in range(4):
        a = i * pi / 2 + pi / 4
        d = V((cos(a), sin(a), 0))
        n = V((-sin(a), cos(a), 0))
        g.fin([(d * 3.0 + V((0, 0, 24)), d * 1.4 + V((0, 0, 35))), (d * 11.2 + V((0, 0, 31)), d * 11 + V((0, 0, 37.5)))], n, .22, crimson)
        g.tube(d * 11.2 + V((0, 0, 31)), d * 11 + V((0, 0, 37.5)), .12, tail, n=6)
    g.loft([(-13, 0, -9.6, 1.0, .7, .7), (-11, 0, -9.9, 2.1, 1.5, .7), (6, 0, -9.9, 2.2, 1.6, .7), (9, 0, -9.5, 1.1, .8, .7)], carbon, 20)
    g.box((0, -9.6, -3), (4.5, .5, 13), sodium, .2)
    side = Part('tmp')
    for z in (-15, 12):
        side.loft([(z - 2.4, 10.4, -3.4, .9, .9), (z - 1.6, 10.4, -3.4, 1.5, 1.5), (z + 1.4, 10.4, -3.4, 1.35, 1.35), (z + 2.6, 10.4, -3.4, .8, .8)], gun, 18)
        side.tube((10.4, -3.4, z + 2.55), (10.4, -3.4, z + 2.75), .72, jet, n=16)
        side.tube((8.0, -3.0, z), (10.2, -3.4, z), .4, steel)
    side.box((8.86, .6, -4), (.5, 9.4, 27), carbon, .2)
    side.mirror()
    merge(g, side)
    g.done()
    # The side displays get live campaign art in the game.
    for s in (-1, 1):
        p = Part('AirshipScreen' + ('R' if s > 0 else 'L'), root)
        x = s * 9.15
        zs = (-17, 9) if s > 0 else (9, -17)
        p.v = [V((x, -3.6, zs[0])), V((x, -3.6, zs[1])), V((x, 4.8, zs[1])), V((x, 4.8, zs[0]))]
        p.face((0, 1, 2, 3), screen)
        p.done()


def barge():
    g = single('Barge')
    g.loft([(-7.4, 0, .62, .25, .5, .6), (-6.4, 0, .5, 1.25, .62, .6), (-4, 0, .42, 1.78, .66, .6), (4.8, 0, .42, 1.8, .66, .6), (6.6, 0, .5, 1.5, .6, .6)], wood, 20)
    g.box((0, 1.04, 0), (3.3, .12, 12), carbon)
    for z in (-4.4, -1.2, 2, 5.2):
        for s in (-1, 1):
            g.tube((s * 1.5, 1.0, z), (s * 1.5, 3.05, z), .07, rust, n=8)
            g.orb((s * 1.5, 2.55, z - .7), (.2, .27, .2), sodium, 10, 7)
    rows = []
    for z in (-5.1, -2.5, 0, 2.5, 5.9):
        rows.append([(x, 3.12 + .55 * cos(x * .95) - .12 * abs(z) * .1, z) for x in (-2, -1.4, -.7, 0, .7, 1.4, 2)])
    g.grid(rows, lambda r, c: crimson if (r + c) % 2 else white, wrap=False)
    for i in range(5):
        g.box((-.9 + (i % 2) * 1.6, 1.42, -3.6 + i * 1.7), (.9, .66, .8), [teal, amber, wood][i % 3])
    g.box((0, .9, -7.2), (.24, .24, .3), headlamp)
    g.done()


# --- Roofscape and gardens ---------------------------------------------------
def roofs():
    g = single('Tank')
    g.loft([(1.9, 0, 0, 1.7, 1.7), (2.1, 0, 0, 1.85, 1.85), (4.9, 0, 0, 1.85, 1.85), (5.1, 0, 0, 1.7, 1.7), (5.9, 0, 0, .3, .3)], lambda r, c: rust if c % 5 == 0 else steel, 24, axis='y')
    for y in (2.5, 3.5, 4.5):
        g.ring((0, y, 0), 1.87, .06, carbon, n=28, k=6)
    for i in range(4):
        a = i * pi / 2 + pi / 4
        g.tube((cos(a) * 1.6, 0, sin(a) * 1.6), (cos(a) * 1.25, 2, sin(a) * 1.25), .13, gun, n=8)
        b = a + pi / 2
        g.tube((cos(a) * 1.58, .3, sin(a) * 1.58), (cos(b) * 1.3, 1.8, sin(b) * 1.3), .06, gun, n=6)
    g.tube((1.9, .2, 0), (1.9, 4.4, 0), .16, rust, n=8)
    g.tube((1.9, .2, 0), (3.6, .2, 0), .16, rust, n=8)
    g.done()

    g = single('Dish')
    g.box((0, .25, 0), (2.2, .5, 2.2), carbon)
    g.tube((0, .4, 0), (0, 2.2, 0), .22, gun)
    rows = []
    tilt = Matrix.Rotation(-.7, 3, 'X')
    for r, h in ((.12, 0), (.7, .1), (1.3, .36), (1.8, .72), (1.86, .74), (1.3, .28), (.12, -.1)):
        rows.append([tilt @ V((cos(i / 28 * tau) * r, h, sin(i / 28 * tau) * r)) + V((0, 2.4, 0)) for i in range(28)])
    g.grid(rows, white, cap=False)
    tip = tilt @ V((0, 1.5, 0)) + V((0, 2.4, 0))
    for i in range(3):
        a = i / 3 * tau
        g.tube(tilt @ V((cos(a) * 1.7, .68, sin(a) * 1.7)) + V((0, 2.4, 0)), tip, .035, steel, n=6)
    g.orb(tip, .13, tail, 10, 7)
    g.done()

    g = single('Mast')
    for i in range(3):
        a = i / 3 * tau
        g.tube((cos(a) * .9, 0, sin(a) * .9), (cos(a) * .12, 13, sin(a) * .12), .075, crimson if i else white, n=6)
    for j in range(9):
        y, r = .8 + j * 1.35, .9 - (.8 + j * 1.35) * .06
        for i in range(3):
            a, b = i / 3 * tau, (i + 1) / 3 * tau
            g.tube((cos(a) * r, y, sin(a) * r), (cos(b) * (r - .08), y + 1.3, sin(b) * (r - .08)), .035, steel, n=5)
    for y in (6.2, 8.8, 11):
        g.tube((-.9, y, 0), (.9, y, 0), .06, gun, n=6)
        for s in (-1, 1):
            g.box((s * .9, y, .06), (.22, 1.3, .16), white)
    g.tube((0, 12.8, 0), (0, 16.2, 0), .05, steel, n=6)
    g.orb((0, 16.3, 0), .16, tail, 10, 7)
    g.done()

    g = single('Pipes')
    for i in range(4):
        x = -.9 + i * .6
        m = [steel, rust, gun, steel][i]
        g.tube((x, .35 + .1 * (i % 2), -4), (x, .35 + .1 * (i % 2), 4), .19, m, n=10)
        for z in (-3, 0, 3):
            g.ring((x, .35 + .1 * (i % 2), z), .21, .05, carbon, 'z', 14, 6)
    for z in (-3.4, 3.4):
        g.box((0, .12, z), (2.8, .24, .3), carbon)
    g.box((1.6, .9, 1.2), (1.1, 1.8, 1.5), olive)
    g.box((1.6, 1.86, 1.2), (.8, .14, 1.2), carbon)
    g.box((1.04, 1.1, 1.2), (.04, .3, .6), sodium)
    g.done()

    g = single('Lamp')
    g.loft([(0, 0, 0, .24, .24), (.5, 0, 0, .16, .16), (4, 0, 0, .1, .1), (7.2, 0, 0, .07, .07)], carbon, 10, axis='y')
    pts = [V((0, 7.1, 0)), V((0, 7.7, -.4)), V((0, 8.0, -1.1)), V((0, 8.05, -2.2))]
    for a, b in zip(pts, pts[1:]):
        g.tube(a, b, .07, carbon, .06, n=8)
    g.box((0, 7.98, -2.3), (.34, .12, 1.5), gun)
    g.box((0, 7.9, -2.3), (.24, .05, 1.3), headlamp)
    g.box((0, 3.3, -.3), (.07, 1.9, .5), teal)
    g.box((.045, 3.3, -.3), (.02, 1.7, .4), mint)
    g.done()


# --- Holograms ---------------------------------------------------------------
def koi():
    g = single('Koi')
    # Length runs along Z in fine rings so the game can swim the body in a shader.
    prof = [(0, .02), (.03, .16), (.08, .30), (.16, .44), (.27, .54), (.38, .56), (.50, .50), (.62, .40), (.74, .27), (.84, .17), (.92, .11), (1, .07)]

    def radius(t):
        for (a, ra), (b, rb) in zip(prof, prof[1:]):
            if t <= b:
                u = (t - a) / (b - a)
                u = u * u * (3 - 2 * u) * .4 + u * .6
                return ra + (rb - ra) * u
        return prof[-1][1]
    N = 46
    g.loft([(-2.2 + 4.6 * i / N, 0, .06 * sin(i / N * pi), radius(i / N) * .78, radius(i / N) * 1.02) for i in range(N + 1)],
           lambda r, c: crimson if (sin(r * .39 + 1) + sin(c * .62 + r * .21) > .62 and 3 < r < 40) else white, 28)
    tailfin = [((0, .10 - .02 * i, 2.15 + .02 * i), (0, -.10 + .02 * i, 2.15 + .02 * i)) for i in range(1)]
    for s in (1, -1):
        rows = []
        for i in range(9):
            u = i / 8
            z = 2.2 + 1.75 * u
            rows.append(((.05 * sin(u * 5), s * (.05 + .95 * u ** .8), z + .25 * u), (0, s * (.02 + .16 * u ** 2), z - .22 * u)))
        g.fin(rows, (1, 0, 0), .025, amber)
    rows = []
    for i in range(12):
        u = i / 11
        z = -.75 + 1.9 * u
        rows.append(((0, .50 - .12 * u, z), (.05 * sin(u * 9), .50 - .1 * u + .62 * sin(min(1, u * 1.25) * pi) ** .7, z + .42)))
    g.grid([[V(a) + V((.02, 0, 0)), V(b), V(a) - V((.02, 0, 0))] for a, b in rows], amber, wrap=True, cap=False)
    side = Part('tmp')
    for z0, y0, L in ((-1.15, -.24, 1.25), (.55, -.36, .75)):
        rows = []
        for i in range(8):
            u = i / 7
            rows.append(((.38 + L * u * .82, y0 - .30 * u, z0 + .75 * u), (.36 + L * u * .5, y0 - .42 * u, z0 + .32 + 1.05 * u)))
        side.fin(rows, (0, 1, 0), .02, amber)
    side.orb((.30, .14, -1.86), .075, eye, 10, 7)
    for i, z in enumerate((-2.12, -2.05)):
        a = V((.12, -.08, z))
        for k in range(5):
            b = a + V((.07, -.05 - .02 * k, -.03 + .05 * k))
            side.tube(a, b, .014, amber, .011, n=5)
            a = b
    side.mirror()
    merge(g, side)
    g.done(60)


def whale():
    g = single('Whale')
    prof = [(0, .05), (.04, .5), (.12, .95), (.25, 1.32), (.4, 1.42), (.55, 1.2), (.7, .8), (.84, .42), (1, .16)]

    def radius(t):
        for (a, ra), (b, rb) in zip(prof, prof[1:]):
            if t <= b:
                u = (t - a) / (b - a)
                return ra + (rb - ra) * (u * u * (3 - 2 * u) * .5 + u * .5)
        return .16
    N = 54
    g.loft([(-6 + 12 * i / N, 0, .35 * sin(i / N * pi) - .12, radius(i / N) * 1.05, radius(i / N) * .92) for i in range(N + 1)],
           lambda r, c: white if 17 < c < 29 and r < 34 and c % 2 else teal, 36)
    side = Part('tmp')
    rows = [((1.15 + 3.2 * u, -.55 - .9 * u, -2.6 + 1.4 * u), (1.1 + 2.9 * u, -.6 - 1.0 * u, -1.3 + 1.6 * u)) for u in [i / 9 for i in range(10)]]
    side.fin(rows, (0, 1, 0), .13, teal)
    rows = [((.05 + 2.3 * u, .05 + .16 * u, 5.6 + .9 * u ** 1.4), (.02 + 2.2 * u, .05 + .18 * u, 6.7 + .55 * u - .5 * u * u)) for u in [i / 9 for i in range(10)]]
    side.fin(rows, (0, 1, 0), .1, teal)
    side.orb((1.0, -.1, -4.3), .1, eye, 10, 7)
    side.mirror()
    merge(g, side)
    g.fin([((0, .98, 1.6), (0, .85, 2.8)), ((0, 1.45, 2.4), (0, 1.38, 2.95))], (1, 0, 0), .08, teal)
    g.done(60)


# --- Hostile hardware --------------------------------------------------------
def drone():
    root = group('Drone')
    g = Part('DroneBody', root)
    g.loft([(-.62, 0, 0, .10, .08, .7), (-.46, 0, 0, .27, .17, .7), (0, 0, .02, .36, .22, .7), (.42, 0, .03, .26, .17, .7), (.62, 0, .04, .12, .09, .7)], gun, 20)
    g.box((0, .2, .06), (.26, .12, .62), carbon)
    g.orb((0, -.02, -.55), (.17, .12, .12), eye, 14, 9)
    g.box((0, -.25, -.1), (.12, .16, .5), carbon)
    g.tube((0, -.27, -.3), (0, -.27, -.82), .042, steel, n=10)
    side = Part('tmp')
    for z in (-.55, .55):
        side.tube((.28, .06, z * .5), (.86, .14, z), .05, steel, .04, n=8)
        side.ring((.92, .16, z), .36, .035, carbon, n=26, k=8, squash=1.7)
        side.tube((.92, .05, z), (.92, .24, z), .07, gun, n=10)
        side.box((1.27, .16, z), (.03, .08, .16), tail)
    side.fin([((.2, .16, .3), (.2, .14, .7)), ((.34, .5, .62), (.34, .5, .86))], (1, 0, 0), .02, crimson)
    side.mirror()
    merge(g, side)
    g.done()
    for i, (x, z) in enumerate(((-.92, -.55), (.92, -.55), (-.92, .55), (.92, .55))):
        p = Part('Rotor%d' % i, root, (x, .22, z))
        for k in range(3):
            a = k / 3 * tau
            d, n = V((cos(a), 0, sin(a))), V((-sin(a), .35, cos(a)))
            p.fin([(d * .05 - n * .03, d * .05 + n * .03), (d * .33 - n * .035, d * .33 + n * .03)], (0, 1, 0), .008, steel)
        p.done()


def shield():
    g = single('Shield')
    rows = []
    for y in (-.92, -.84, .74, .9):
        w = .52 if abs(y) > .85 else .60
        rows.append([(x * w, y, -.16 * cos(x * 1.25)) for x in (-1, -.72, -.36, 0, .36, .72, 1)] +
                    [(x * w, y, -.16 * cos(x * 1.25) + .055) for x in (1, .72, .36, 0, -.36, -.72, -1)])
    g.grid(rows, olive)
    g.box((0, .48, -.15), (.64, .17, .07), glass, .2)
    for y in (-.6, .1):
        g.box((0, y, -.17), (.92, .07, .05), carbon, .2)
    g.box((0, -.26, -.19), (.4, .24, .05), amber, .1)
    for x in (-.5, .5):
        g.box((x, -.02, -.10), (.05, 1.3, .06), sodium, .2)
    g.done()


def armour():
    # Bolt-on plates for the breacher, in the rig's shoulder and chest space.
    g = single('Pauldron')
    g.loft([(-.17, 0, 0, .10, .09, .7), (-.1, 0, .01, .16, .15, .7), (.1, 0, .01, .16, .15, .7), (.17, 0, 0, .10, .09, .7)], olive, 16)
    g.box((.10, .02, 0), (.10, .20, .26), carbon)
    g.box((.155, .03, 0), (.02, .05, .18), sodium)
    g.done()
    g = single('Pack')
    g.box((0, .02, 0), (.46, .52, .22), olive, .16)
    for x in (-.15, .15):
        g.tube((x, -.28, .06), (x, .34, .06), .085, gun, n=14)
        g.tube((x, -.31, .06), (x, -.27, .06), .06, sodium, n=12)
    g.box((0, .1, .13), (.2, .2, .05), carbon)
    g.done()
    g = single('Minigun')
    for i in range(6):
        a = i / 6 * tau
        g.tube((cos(a) * .045, sin(a) * .045, -.25), (cos(a) * .045, sin(a) * .045, -1.02), .017, steel, n=8)
    for z in (-.32, -.66, -.98):
        g.ring((0, 0, z), .066, .014, carbon, 'z', 18, 6)
    g.box((0, 0, -.02), (.17, .20, .5), gun)
    g.box((-.17, -.04, .02), (.17, .26, .32), olive)
    g.box((0, .13, -.02), (.04, .05, .34), carbon)
    g.done()
    g = single('Longrifle')
    g.tube((0, .02, -.2), (0, .02, -1.42), .019, carbon, n=10)
    g.box((0, .02, -1.47), (.06, .05, .15), gun)
    g.box((0, .01, -.02), (.06, .11, .66), gun)
    g.box((0, -.03, .42), (.05, .15, .34), carbon)
    g.tube((0, .12, -.18), (0, .12, .16), .034, carbon, n=12)
    g.tube((0, .12, -.21), (0, .12, -.18), .036, eye, n=12)
    g.done()
    g = single('Baton')
    g.tube((0, -.1, 0), (0, .22, 0), .026, carbon, n=10)
    g.tube((0, .22, 0), (0, .95, 0), .02, jet, n=10)
    for y in (.3, .5, .7, .9):
        g.ring((0, y, 0), .03, .009, steel, n=12, k=6)
    g.done()


def duelist():
    """White plate and a white sword for the one who cuts rounds out of the air.

    The sword lies along -Z from the middle of its grip, with the edge facing down.
    Mask and plates sit in the space of the joint they are fixed to.
    """
    g = single('Saber')
    rows = []
    for i in range(15):
        t = i / 14
        z, lift = -.125 - 1.02 * t, .062 * t * t
        tip = max(0, (t - .86) / .14)
        high, low = .021 * (1 - .8 * tip), -.024 * (1 - .15 * tip) + .03 * tip * tip
        rows.append([(0, lift + low, z), (.0068 * (1 - .7 * tip), lift + low + .016, z), (.0052 * (1 - .6 * tip), lift + high, z),
                     (-.0052 * (1 - .6 * tip), lift + high, z), (-.0068 * (1 - .7 * tip), lift + low + .016, z)])
    g.grid(rows, lambda r, c: edge if c in (0, 4) else porcelain)
    g.ring((0, 0, -.108), .046, .009, steel, 'z', 22, 6)
    g.tube((0, 0, -.116), (0, 0, -.1), .046, porcelain, n=18)
    g.tube((0, 0, -.1), (0, 0, .17), .0165, carbon, .0155, n=12)
    for i in range(7):
        g.ring((0, 0, -.075 + i * .036), .0175, .0035, gun, 'z', 12, 5)
    g.tube((0, 0, .165), (0, 0, .192), .021, steel, n=12)
    g.tube((0, 0, -.122), (0, 0, -.15), .016, edge, .010, n=10)
    g.done()
    g = single('Scabbard')
    g.loft([(-.1, 0, 0, .019, .034, .8), (.2, 0, -.012, .018, .033, .8), (.55, 0, -.006, .017, .031, .8), (.88, 0, .03, .014, .026, .8)], carbon, 14)
    for z in (-.08, .1, .84):
        g.box((0, -.004 if z < .5 else .026, z), (.046, .076, .034), porcelain, .2)
    g.done()
    # A smooth white face with one vertical eye, and a swept crest.
    g = single('Mask')
    rows = []
    for y, w, d, z in ((-.098, .030, .030, -.126), (-.07, .062, .052, -.132), (-.02, .094, .082, -.118), (.035, .112, .112, -.072),
                       (.09, .115, .118, -.06), (.135, .111, .112, -.052), (.175, .088, .092, -.036)):
        rows.append([(w * sin(a), y, z - d * cos(a)) for a in [-1.5 + 3 * i / 14 for i in range(15)]])
    g.grid(rows, porcelain, wrap=False)
    for x in (-.030, .030):
        g.box((x, -.052, -.186), (.006, .05, .012), carbon, .2, {'y': -x * 9})
    g.box((0, .062, -.181), (.016, .125, .014), edge, .2)
    g.box((0, .062, -.176), (.034, .15, .014), carbon, .2)
    side = Part('tmp')
    side.fin([((.03, .165, -.118), (.05, .19, .02)), ((.085, .29, -.06), (.11, .30, .05)), ((.15, .40, .05), (.165, .405, .10))], (.5, .1, 0), .010, porcelain)
    side.box((.117, .07, -.01), (.018, .07, .07), carbon, .2)
    side.mirror()
    merge(g, side)
    g.done()
    # Three overlapping plates over the upper arm, each with a swept lower edge and
    # a dark gap above it. Drawn for the right shoulder.
    g = single('Mantle')
    for i in range(3):
        top, x, half = .10 - i * .078, .050 + i * .020, .128 - i * .016
        rows = []
        for k in range(4):
            t = k / 3
            row = []
            for j in range(13):
                q = -1 + j / 6
                # The point of the lower edge sits in the middle.
                drop = t * (.060 + .034 * (1 - abs(q)) ** .8)
                bow = (1 - q * q) ** .5 if abs(q) < 1 else 0
                row.append((x + .066 * bow + .020 * t, top - drop, half * q * (1 + .06 * t)))
            rows.append(row)
        outer = [[V(p) + V((.011, .002, 0)) for p in row] for row in rows]
        g.grid([rows[0]] + outer + [rows[-1]], porcelain, wrap=False)
        g.grid(rows, carbon, wrap=False)
        g.grid([[V(p) + V((.004, .010, 0)) for p in rows[0]], [V(p) + V((.004, -.012, 0)) for p in rows[0]]], carbon, wrap=False)
        for q in (-.55, .55):
            g.tube((x + .066 * (1 - q * q) ** .5, top - .022, half * q), (x + .066 * (1 - q * q) ** .5 + .019, top - .022, half * q), .0065, steel, n=8)
    g.box((.146, .012, 0), (.014, .012, .058), edge, .2, {'z': .3})
    g.done(40)
    # Hip plates. They hang from the belt and leave the legs free.
    g = single('Tasset')
    for a in (-2.45, -1.35, -.72, .72, 1.35, 2.45):
        d, n = V((sin(a), 0, -cos(a))), V((cos(a), 0, sin(a)))
        at = lambda u, y, out: V((d.x * (.205 + out), y, d.z * (.155 + out))) + n * u
        rows = []
        for y, w, out in ((-.02, .062, .0), (-.06, .066, .022), (-.20, .058, .042), (-.235, .036, .046)):
            rows.append([at(-w, y, out), at(-w * .5, y, out + .012), at(w * .5, y, out + .012), at(w, y, out), at(w * .5, y, out), at(-w * .5, y, out)])
        g.grid(rows, porcelain)
        g.box(at(0, -.13, .046), (.012, .09, .012), edge if abs(a) < 1 else carbon, .2, {'y': -a})
    g.done()


def warden():
    """The gunship. Four engine pods are separate, each with an exposed reactor."""
    root = group('Warden')
    g = Part('WardenHull', root)
    g.loft([(-8.4, 0, -.5, .5, .4, .6), (-7.4, 0, -.3, 1.5, .95, .6), (-5, 0, .1, 2.25, 1.5, .6), (-1.5, 0, .3, 2.7, 1.85, .6),
            (2.6, 0, .4, 2.5, 1.7, .6), (5.6, 0, .7, 1.6, 1.1, .6), (8.2, 0, 1.0, .7, .6, .6)], gun, 28)
    g.loft([(-7.2, 0, .3, .5, .2, .8), (-6, 0, .9, 1.15, .62, .8), (-4.2, 0, 1.45, 1.3, .8, .8), (-2.4, 0, 1.75, .8, .4, .8)], glass, 20)
    g.box((0, 2.2, 1.2), (1.6, .7, 5.4), carbon, .2)
    g.box((0, 2.62, 1.6), (.6, .22, 3.8), olive, .2)
    for i in range(6):
        g.box((0, 2.58, -.6 + i * .75), (1.7, .16, .16), steel, .2)
    g.box((0, -1.55, -1.6), (2.4, .6, 5.2), carbon, .2)
    g.ring((0, -1.95, -3.2), .9, .16, steel, n=30, k=8)
    side = Part('tmp')
    # Shoulder wings, armour skirts and a twin tail.
    side.fin([((2.2, .9, -3.6), (2.2, .7, 3.0)), ((6.6, 1.3, -2.7), (6.6, 1.2, 2.1)), ((8.2, 1.25, -1.8), (8.2, 1.2, 1.3))], (0, 1, 0), .42, olive)
    side.box((2.72, .1, -.6), (.42, 1.9, 5.2), olive, .2)
    side.box((2.98, .35, -.6), (.08, .12, 4.8), sodium)
    side.box((1.55, .1, -6.9), (.9, .5, 1.4), carbon, .2)
    side.box((1.5, -.05, -7.66), (.62, .16, .12), headlamp)
    side.fin([((1.0, 1.2, 5.4), (1.0, 1.0, 8.3)), ((1.9, 4.2, 7.7), (1.9, 4.1, 9.4))], (1, .3, 0), .14, crimson)
    side.box((1.9, 4.18, 8.6), (.12, .12, 1.5), tail)
    for z in (-4.4, -3.6, -2.8):
        side.box((2.5, -1.0, z), (.5, .5, .5), carbon)
        side.tube((2.5, -1.0, z - .28), (2.5, -1.0, z - .2), .19, crimson, n=12)
    side.mirror()
    merge(g, side)
    g.done()
    turret = Part('WardenTurret', root, (0, -2.2, -3.2))
    turret.orb((0, 0, 0), (.86, .62, .86), carbon, 20, 10)
    for s in (-1, 1):
        turret.tube((s * .38, -.08, -.4), (s * .38, -.08, -2.9), .13, steel, n=12)
        turret.tube((s * .38, -.08, -2.86), (s * .38, -.08, -3.2), .2, gun, n=12)
        turret.box((s * .38, -.05, -.9), (.36, .42, 1.1), olive, .2)
    turret.orb((0, .1, -.78), (.2, .16, .2), eye, 12, 8)
    turret.done()
    for i, (x, z) in enumerate(((-7.4, -1.9), (7.4, -1.9), (-7.0, 2.2), (7.0, 2.2))):
        p = Part('WardenPod%d' % i, root, (x, 1.1, z))
        p.ring((0, 0, 0), 1.62, .34, olive, n=36, k=12, squash=1.9)
        p.ring((0, .62, 0), 1.62, .13, sodium, n=36, k=8)
        for k in range(5):
            a = k / 5 * tau
            p.box((cos(a) * .85, -.2, sin(a) * .85), (1.5, .14, .24), gun, .2, {'y': -a})
        p.tube((0, -.7, 0), (0, -.55, 0), 1.3, jet, n=24)
        p.done()
        c = Part('WardenCore%d' % i, root, (x, 1.35, z))
        c.orb((0, 0, 0), .52, core, 18, 12)
        for k in range(3):
            c.ring((0, 0, 0), .62, .055, steel, 'xyz'[k], 26, 6)
        c.done()


def watcher():
    """The flying eye. The iris is its own part, so it can turn and open as it charges."""
    root = group('Eye')
    g = Part('EyeBody', root)
    g.orb((0, 0, 0), 1.0, porcelain, 36, 22)
    for z, R in ((.1, .995), (.42, .908)):
        g.ring((0, 0, z), R, .026, carbon, 'z', 48, 6)
    # A dark socket, sunk into the white, and the housing behind it.
    g.loft([(-1.0, 0, 0, .60, .60), (-.90, 0, 0, .70, .70), (-.66, 0, 0, .78, .78)], carbon, 36)
    g.ring((0, 0, -.90), .67, .06, steel, 'z', 44, 8)
    g.loft([(.50, 0, 0, .90, .90), (.78, 0, 0, .84, .84), (1.10, 0, 0, .56, .56), (1.34, 0, 0, .40, .40)], gun, 28)
    for z in (.86, .98, 1.10):
        g.ring((0, 0, z), .84 - (z - .78) * .8, .035, steel, 'z', 36, 6)
    # Lids: plates over and under the white, with a gap for the socket.
    for s in (-1, 1):
        # From above the socket, over the crown and down the back.
        rows = []
        for i in range(8):
            b = .62 + i * .19
            rows.append([(1.07 * sin(a) * sin(b), s * 1.07 * cos(a) * sin(b), -1.07 * cos(b)) for a in [-.95 + 1.9 * k / 14 for k in range(15)]])
        inner = [[V(p) * .955 for p in row] for row in rows]
        g.grid(rows, crimson if s > 0 else gun, wrap=False)
        g.grid(inner, carbon, wrap=False)
        for a, b in ((rows[0], inner[0]), (rows[-1], inner[-1]), ([r[0] for r in rows], [r[0] for r in inner]), ([r[-1] for r in rows], [r[-1] for r in inner])):
            g.grid([a, b], steel, wrap=False)
    # Severed-nerve cables trail behind, in jointed sections.
    for i in range(6):
        a = i / 6 * tau + .3
        last = V((cos(a) * .22, sin(a) * .22, 1.3))
        for k in range(1, 8):
            t = k / 7
            p = V((cos(a + t * .9) * (.22 + .22 * t), sin(a + t * .9) * (.22 + .2 * t) - .62 * t * t, 1.3 + (1.15 + .22 * (i % 3)) * t))
            g.tube(last, p, .062 * (1 - .55 * t), carbon if k % 2 else gun, .054 * (1 - .55 * t), n=8)
            last = p
        g.orb(last, .05, volt, 8, 6)
    # Three emitters reach past the lens. The lightning gathers between them.
    for i in range(3):
        a = pi / 2 + i / 3 * tau
        d = V((cos(a), sin(a), 0))
        g.tube(d * .96 + V((0, 0, -.30)), d * 1.16 + V((0, 0, -.78)), .10, gun, .085, n=10)
        g.tube(d * 1.16 + V((0, 0, -.78)), d * .74 + V((0, 0, -1.62)), .075, steel, .028, n=10)
        g.orb(d * 1.16 + V((0, 0, -.78)), .13, carbon, 12, 8)
        g.orb(d * .72 + V((0, 0, -1.66)), .068, volt, 10, 8)
    side = Part('tmp')
    side.tube((.90, -.02, .18), (1.20, -.02, .18), .15, gun, .12, n=12)
    side.ring((1.38, -.02, .18), .27, .07, carbon, 'y', 28, 8, 1.9)
    side.tube((1.38, -.16, .18), (1.38, -.10, .18), .20, jet, n=18)
    side.fin([((1.30, .08, .02), (1.30, .08, .62)), ((1.62, .42, .50), (1.62, .42, 1.05))], (1, -.6, 0), .03, crimson)
    side.mirror()
    merge(g, side)
    g.done()
    p = Part('EyeIris', root, (0, 0, -.93))
    p.ring((0, 0, -.02), .50, .055, volt, 'z', 44, 8)
    for i in range(14):
        a = i / 14 * tau
        d = V((cos(a), sin(a), 0))
        p.box(d * .36 + V((0, 0, .0)), (.22, .055, .07), steel, .2, {'z': a + .5})
    p.orb((0, 0, .06), (.30, .30, .20), glass, 24, 12)
    p.ring((0, 0, -.10), .17, .022, volt, 'z', 28, 6)
    p.orb((0, 0, -.10), (.075, .075, .05), edge, 12, 8)
    p.done()


def soldier():
    """SOLDIER, a seven metre walker. Legs, guns, launchers and core are separate parts.

    Thigh and shin hang down from their joints and are 1.75 m long each, which
    src/mech.js relies on. The torso turns on the waist, the guns on the shoulders.
    """
    root = group('Soldier')
    hips = Part('SoldierHips', root, (0, 3.35, 0))
    hips.box((0, 0, 0), (1.35, .62, 1.15), carbon, .2)
    hips.box((0, .02, -.52), (.78, .74, .34), olive, .2)
    hips.box((0, -.02, .56), (.9, .6, .3), olive, .2)
    hips.tube((-.98, -.05, 0), (.98, -.05, 0), .30, steel, n=20)
    hips.tube((0, .2, 0), (0, .5, 0), .52, gun, n=24)
    hips = hips.done()
    for s, l in ((-1, 'L'), (1, 'R')):
        thigh = Part('SoldierThigh' + l, hips, (s * .92, -.05, 0))
        thigh.tube((-.27, 0, 0), (.27, 0, 0), .40, gun, n=22)
        thigh.loft([(.12, s * .04, 0, .27, .34, .6), (-.45, s * .05, .03, .34, .44, .6), (-1.2, s * .03, .02, .27, .33, .6), (-1.6, 0, 0, .20, .25, .6)][::-1], carbon, 18, axis='y')
        thigh.box((s * .10, -.66, -.38), (.56, .98, .20), olive, .22, {'x': .06})
        thigh.box((s * .36, -.66, 0), (.14, .92, .58), olive, .2)
        thigh.box((s * .44, -.62, 0), (.04, .5, .10), sodium, .2)
        for x in (-.15, .15):
            thigh.tube((x, -.35, .38), (x, -1.45, .24), .055, steel, n=10)
        thigh = thigh.done()
        shin = Part('SoldierShin' + l, thigh, (0, -1.75, 0))
        shin.tube((-.33, 0, 0), (.33, 0, 0), .29, steel, n=20)
        shin.box((0, .05, -.30), (.52, .56, .24), olive, .24)
        shin.loft([(-.1, 0, 0, .20, .25, .6), (-.6, 0, -.04, .29, .36, .6), (-1.3, 0, 0, .21, .26, .6), (-1.66, 0, 0, .17, .19, .7)][::-1], carbon, 18, axis='y')
        shin.box((0, -.82, -.30), (.54, 1.08, .20), olive, .22, {'x': -.05})
        shin.box((0, -.42, -.415), (.30, .07, .04), crimson, .2)
        shin.box((0, -.72, .30), (.34, .74, .18), gun, .2)
        for x in (-.2, .2):
            shin.tube((x, -.36, .30), (x * .8, -1.6, .26), .05, steel, n=10)
        shin = shin.done()
        foot = Part('SoldierFoot' + l, shin, (0, -1.75, 0))
        foot.tube((-.28, 0, 0), (.28, 0, 0), .20, steel, n=18)
        foot.box((0, -.10, .02), (.52, .30, .70), carbon, .22)
        foot.box((0, -.30, -.05), (.84, .16, 1.15), gun, .22)
        for x in (-.27, .27):
            foot.box((x, -.27, -.78), (.34, .22, .62), olive, .24, {'y': -x * .35})
            foot.box((x * 1.1, -.31, -1.08), (.26, .13, .16), steel, .24)
        foot.box((0, -.27, .68), (.44, .22, .46), olive, .24)
        foot.done()
    torso = Part('SoldierTorso', root, (0, 3.85, 0))
    torso.tube((0, -.12, 0), (0, .16, 0), .62, steel, n=28)
    torso.loft([(.05, 0, 0, .78, .66, .55), (.5, 0, .05, 1.14, .96, .5), (1.25, 0, .1, 1.52, 1.16, .5), (2.05, 0, .02, 1.50, 1.14, .5), (2.5, 0, -.05, .98, .84, .55)], gun, 28, axis='y')
    # Chest plates leave the core open between them.
    side = Part('tmp')
    side.box((.98, 1.42, -1.17), (.80, 1.34, .26), olive, .2, {'y': -.20})
    side.box((.98, 1.90, -1.325), (.52, .09, .05), sodium, .2, {'y': -.20})
    side.box((.80, .48, -.98), (.66, .48, .24), olive, .2, {'y': -.24, 'x': -.3})
    side.box((1.48, 1.2, .05), (.20, 1.35, 1.7), olive, .2)
    side.box((.62, 1.35, 1.20), (.78, 1.3, .46), carbon, .2)
    side.tube((.62, 1.95, 1.34), (.62, 2.62, 1.52), .17, steel, .20, n=16)
    side.tube((.62, 2.62, 1.52), (.62, 2.64, 1.525), .15, sodium, n=16)
    for i in range(4):
        side.box((.62, .9 + i * .25, 1.45), (.62, .08, .08), steel, .2)
    side.tube((1.35, 1.72, -.05), (2.02, 1.72, -.05), .36, steel, n=20)
    side.box((1.28, 2.42, .2), (.62, .34, .9), carbon, .2)
    side.mirror()
    merge(torso, side)
    torso.box((0, 2.06, -1.18), (1.02, .38, .36), olive, .2)
    torso.box((0, .58, -1.06), (.74, .40, .34), olive, .2)
    torso.orb((0, 1.28, -1.02), (.62, .62, .24), carbon, 28, 12)
    torso.ring((0, 1.28, -1.24), .58, .085, steel, 'z', 40, 8)
    for i in range(8):
        a = i / 8 * tau + tau / 16
        torso.box((cos(a) * .60, 1.28 + sin(a) * .60, -1.27), (.17, .12, .16), crimson if i % 2 else gun, .2, {'z': a})
    # A low head between the launchers with one wide visor.
    torso.loft([(-1.02, 0, 2.66, .30, .13, .6), (-.72, 0, 2.70, .44, .24, .6), (.0, 0, 2.70, .42, .26, .6), (.34, 0, 2.66, .28, .18, .6)], olive, 20)
    torso.box((0, 2.72, -.965), (.56, .10, .12), eye, .2)
    torso.tube((.34, 2.85, .1), (.42, 3.62, .28), .018, steel, .008, n=6)
    torso = torso.done()
    c = Part('SoldierCore', torso, (0, 1.28, -1.30))
    c.orb((0, 0, 0), (.40, .40, .30), core, 24, 14)
    for ax in 'xy':
        c.ring((0, 0, 0), .44, .035, steel, ax, 30, 6)
    c.done()
    for s, l in ((-1, 'L'), (1, 'R')):
        gunner = Part('SoldierGun' + l, torso, (s * 2.18, 1.72, -.05))
        gunner.orb((0, 0, 0), (.52, .50, .52), carbon, 22, 12)
        gunner.box((s * .12, .36, .02), (.82, .30, 1.02), olive, .24, {'z': -s * .16})
        gunner.box((s * .03, -.28, -.62), (.60, .64, 1.34), carbon, .2)
        gunner.box((s * .37, -.26, -.62), (.10, .50, 1.14), olive, .2)
        gunner.box((s * .43, -.10, -.62), (.03, .08, .8), sodium, .2)
        gunner.box((s * .03, -.68, -.34), (.40, .30, .56), steel, .2)
        for x in (-.15, .15):
            gunner.tube((s * .03 + x, -.28, -1.2), (s * .03 + x, -.28, -2.62), .095, steel, n=14)
            gunner.tube((s * .03 + x, -.28, -2.56), (s * .03 + x, -.28, -2.88), .15, gun, n=14)
            gunner.tube((s * .03 + x, -.28, -2.86), (s * .03 + x, -.28, -2.885), .10, carbon, n=14)
        for z in (-1.5, -1.95, -2.4):
            gunner.box((s * .03, -.28, z), (.48, .12, .10), gun, .2)
        gunner.done()
        pod = Part('SoldierPod' + l, torso, (s * 1.34, 2.94, .18))
        pod.box((0, .06, -.02), (1.06, .84, 1.62), olive, .12)
        pod.box((0, .06, -.80), (.96, .74, .12), carbon, .12)
        pod.box((0, .06, .84), (.80, .60, .14), gun, .2)
        pod.box((s * .55, .06, 0), (.05, .12, 1.2), crimson, .2)
        for x in (-.25, .25):
            for y in (-.13, .25):
                pod.ring((x, y, -.865), .145, .03, steel, 'z', 22, 6)
                pod.tube((x, y, -.84), (x, y, -.875), .11, carbon, n=16)
                pod.orb((x, y, -.86), (.085, .085, .10), crimson, 12, 8)
        pod.done()
    # Nose to -Z, origin in the middle.
    m = single('Missile')
    m.loft([(-.62, 0, 0, .015, .015), (-.50, 0, 0, .085, .085), (-.34, 0, 0, .13, .13), (.46, 0, 0, .13, .13), (.56, 0, 0, .09, .09)], lambda r, k: crimson if r < 2 else porcelain, 16)
    m.ring((0, 0, -.20), .132, .014, carbon, 'z', 20, 5)
    for i in range(4):
        a = i / 4 * tau + pi / 4
        d = V((cos(a), sin(a), 0))
        m.fin([(d * .11 + V((0, 0, .16)), d * .11 + V((0, 0, .54))), (d * .34 + V((0, 0, .44)), d * .34 + V((0, 0, .60)))], d.cross(V((0, 0, 1))), .012, gun)
    m.tube((0, 0, .55), (0, 0, .60), .085, sodium, .06, n=14)
    m.done()


# --- Activity props ----------------------------------------------------------
def props():
    g = single('DustCore')
    g.orb((0, 0, 0), .20, core, 6, 4)
    for ax in 'xyz':
        g.ring((0, 0, 0), .34, .028, steel, ax, 30, 6)
    for i in range(8):
        d = V(((i & 1) * 2 - 1, (i >> 1 & 1) * 2 - 1, (i >> 2 & 1) * 2 - 1)).normalized()
        g.tube(d * .24, d * .46, .045, carbon, .004, n=6)
    g.done(20)
    g = single('Gate')
    g.ring((0, 0, 0), 5.2, .16, carbon, 'z', 60, 8)
    g.ring((0, 0, 0), 4.92, .07, mint, 'z', 60, 6)
    for i in range(6):
        a = i / 6 * tau
        d = V((cos(a), sin(a), 0))
        g.box(d * 5.36, (.5, 1.1, .5), gun, .2, {'z': a - pi / 2 + pi / 2})
        g.box(d * 5.72, (.16, .5, .54), mint, .2, {'z': a})
    g.done()
    g = single('Jammer')
    g.loft([(0, 0, 0, 1.5, 1.5, .6), (.4, 0, 0, 1.4, 1.4, .6), (.7, 0, 0, .8, .8, .7), (3.4, 0, 0, .52, .52, .8), (3.7, 0, 0, .7, .7, .8)], carbon, 24, axis='y')
    for i in range(3):
        a = i / 3 * tau
        d = V((cos(a), 0, sin(a)))
        g.box(d * 1.3 + V((0, .5, 0)), (1.3, .5, .5), olive, .2, {'y': -a})
        g.fin([(d * .6 + V((0, 3.4, 0)), d * .3 + V((0, 3.7, 0))), (d * 1.7 + V((0, 6.4, 0)), d * 1.3 + V((0, 6.6, 0)))], d.cross(V((0, 1, 0))), .09, gun)
        g.box(d * 1.5 + V((0, 6.1, 0)), (.18, .8, .18), eye)
    g.done()
    g = single('JammerCore')
    g.orb((0, 0, 0), .46, core, 16, 10)
    for y in (-.34, .34):
        g.ring((0, y, 0), .5, .06, steel, n=26, k=6)
    g.done()


for make in (spinner, hauler, airship, barge, roofs, koi, whale, drone, shield, armour, duelist, warden, props, watcher, soldier):
    make()
bpy.context.view_layer.update()
out = Path(ROOT) / 'public/models/skylife.glb'
bpy.ops.export_scene.gltf(filepath=str(out), export_format='GLB', export_yup=True, export_cameras=False,
                          export_lights=False, export_animations=False, export_texcoords=False)
total = sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == 'MESH' for p in o.data.polygons)
print('Built', out, len(bpy.data.objects), 'objects', total, 'triangles', out.stat().st_size // 1024, 'KB')
