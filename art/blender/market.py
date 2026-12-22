"""Blender 5.3 market kits. Build with blender -b -P art/blender/market.py.

X is lateral, Y is height, +Z faces the customer, dimensions in metres.
All geometry is original. Shared materials become vertex tint in district.js.
"""

from math import cos, pi, sin, sqrt
from pathlib import Path
from random import Random

import bpy
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path(__file__).resolve().parents[2] / "public/models/market.glb"
rng = Random(2345)
tau = pi * 2
materials = {}
# The renderer treats tints brighter than white as self-illuminated.
palette = dict(
    void="080916",
    night="161b2c",
    iron="414c64",
    alum="adcad6",
    snow="fff6da",
    gold="f8b957",
    brass="b98242",
    timber="893d23",
    oak="e4914e",
    tile="a31c29",
    red="f13727",
    plum="52122c",
    sun="ff9347",
    tea="133831",
    jade="05957f",
    bud="bace53",
    moss="1a7452",
    lime="64c65b",
    fern="34995e",
    sea="145582",
    cobalt="204df1",
    purple="691aa2",
    **{
        k: (v, b)
        for k, v, b in [
            ("lantern", "ff4927", 0.72),
            ("rice", "ffdb85", 1.52),
            ("fire", "ff590c", 2.6),
            ("lamp", "fff1bd", 2.85),
            ("cyan", "1ddfff", 2.5),
            ("led", "2773ff", 1.35),
            ("hot", "ff227c", 2.15),
            ("mauve", "c587ff", 1.75),
            ("menthol", "43ffd2", 1.85),
            ("haze", "ff9fab", 0.21),
            ("coral", "ff5184", 0.25),
            ("dew", "ff68a2", 0.103),
            ("fuchsia", "ff3572", 0.023),
            ("bloom", "ff83ad", 0.64),
            ("blush", "ffc9c2", 0.52),
        ]
    },
    bark="63283d",
    branch="975053",
    petal="f183a9",
    claret="b82f65",
    chiffon="ff95c0",
)
for k, col in palette.items():
    col, glow = col if isinstance(col, tuple) else (col, 0)
    mat = bpy.data.materials.new(k)
    mat.use_backface_culling = True
    node = mat.node_tree.nodes.get("Principled BSDF")
    rgb = tuple((i / 255) ** 2.2 for i in bytes.fromhex(col)) + (1,)
    node.inputs["Base Color"].default_value = rgb
    if glow:
        node.inputs["Emission Color"].default_value = rgb
        node.inputs["Emission Strength"].default_value = glow
    materials[k] = mat

verts, faces, slots = [], [], []


def points(ps):
    k = len(verts)
    for x, y, z in ps:
        verts.append((x, -z, y))
    return k


def face(c, ids):
    faces.append(tuple(ids))
    slots.append(c)


def plane(c, ps, both=False):
    k = points(ps)
    face(c, range(k, k + len(ps)))
    if both:
        kr = points(reversed(ps))
        face(c, range(kr, kr + len(ps)))


def loft(c, rings, caps=True):
    n = len(rings[0])
    k = len(verts)
    for row in rings:
        points(row)
    if caps:
        face(c, range(k + n - 1, k - 1, -1))
    for j in range(len(rings) - 1):
        for i in range(n):
            a, b = k + i, k + (i + 1) % n
            face(c, (a, b, b + n, a + n))
        k += n
    if caps:
        face(c, range(k, k + n))


def box(c, x, y, z, w, h, d, bevel=0, r=0):
    b = bevel
    xy = (
        [
            (-w / 2 + b, -h / 2),
            (w / 2 - b, -h / 2),
            (w / 2, -h / 2 + b),
            (w / 2, h / 2 - b),
            (w / 2 - b, h / 2),
            (-w / 2 + b, h / 2),
            (-w / 2, h / 2 - b),
            (-w / 2, -h / 2 + b),
        ]
        if b
        else [(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]
    )
    loft(
        c,
        [
            [(x + cos(r) * u - sin(r) * v, y + sin(r) * u + cos(r) * v, z + d * t / 2) for u, v in xy]
            for t in (-1, 1)
        ],
    )


def decal(c, x, y, z, w, h, r=0):
    plane(
        c,
        [
            (x + cos(r) * u - sin(r) * v, y + sin(r) * u + cos(r) * v, z)
            for u, v in ((-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2))
        ],
    )


def lathe(c, x, y, z, profile, n=10, axis="y", caps=True):
    uv = [(cos(i * tau / n), sin(i * tau / n)) for i in range(n)]
    if axis == "y":
        rings = [[(x + r * u, y + w, z - r * v) for u, v in uv] for w, r in profile]
    elif axis == "x":
        rings = [[(x + w, y + r * u, z + r * v) for u, v in uv] for w, r in profile]
    else:
        rings = [[(x + r * u, y + r * v, z + w) for u, v in uv] for w, r in profile]
    loft(c, rings, caps)


def cyl(c, x, y, z, r, h, n=8, axis="y"):
    lathe(c, x, y, z, [(-h / 2, r), (h / 2, r)], n, axis)


def line(c, route, n=6):
    # Transport the radial basis along the tangent for gently twisting limbs.
    ps = [Vector(p[:3]) for p in route]
    rings = []
    u = Vector((1, 0.1, 0.15))
    for j, p in enumerate(ps):
        direction = (ps[min(len(ps) - 1, j + 1)] - ps[max(j - 1, 0)]).normalized()
        if abs(u.dot(direction)) > 0.97:
            u = direction.orthogonal()
        v = direction.cross(u).normalized()
        u = v.cross(direction)
        rings.append([p + (u * cos(i * tau / n) + v * sin(i * tau / n)) * route[j][3] for i in range(n)])
    loft(c, rings)


def rod(c, p, q, r, n=6):
    line(c, [(*p, r), (*q, r)], n)


def finish(name):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    keys = list(dict.fromkeys(slots))
    for k in keys:
        mesh.materials.append(materials[k])
    for f, k in zip(mesh.polygons, slots):
        f.material_index = keys.index(k)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    mesh.calc_loop_triangles()
    bb = list(zip(*[(x, y, -z) for x, z, y in verts]))
    print(name, len(mesh.loop_triangles), [(round(min(b), 3), round(max(b), 3)) for b in bb])
    assert min(bb[1]) >= -0.0001
    if name.startswith("Shop"):
        assert max(map(abs, bb[0])) <= 4.5 and max(bb[1]) <= 5.2 and min(bb[2]) >= 0 and max(bb[2]) <= 1.95
    elif name.startswith("Stand"):
        assert max(map(abs, bb[0])) < 1.5 and max(bb[1]) < 2.95 and max(map(abs, bb[2])) < 0.85
    else:
        print("Canopy radius:", max(sqrt(x * x + z * z) for x, z, y in verts))
        assert 5.0 < max(bb[1]) < 6.0
    verts.clear()
    faces.clear()
    slots.clear()


def lantern(x, y, z, r, shade):
    # Squashed paper globe with lacquer caps and a short hanging tassel.
    lathe(
        shade,
        x,
        y,
        z,
        [(-1.14 * r, 0.54 * r), (-0.75 * r, 0.87 * r), (0, r), (0.75 * r, 0.87 * r), (1.14 * r, 0.54 * r)],
        10,
    )
    for s in (-1, 1):
        cyl("night", x, y + 1.22 * r * s, z, 0.56 * r, 0.19 * r)
        cyl("brass", x, y + 0.74 * r * s, z, 0.9 * r, 0.061 * r, 10)
    cyl("gold", x, y, z, 1.016 * r, 0.053 * r, 10)
    lathe("red", x, y - 1.35 * r, z, [(-0.88 * r, 0.18 * r), (0, 0.06 * r)], 5)


def leaf(p, q, w, c):
    a = Vector(p)
    b = Vector(q)
    edge = (b - a).orthogonal().normalized()
    edge = (edge * cos(w * 72) + (b - a).normalized().cross(edge) * sin(w * 72)) * w
    center = a.lerp(b, 0.44)
    plane(c, [a, center + edge, b, center - edge], True)


def vine(x, y, z, h, n=8):
    route = [
        (x + sin(i * 1.01) * 0.036, y - h * i / n, z + 0.045 * sin(i * 0.73), 0.013) for i in range(n + 1)
    ]
    line("moss", route, 3)
    for i, (px, py, pz, _) in enumerate(route):
        d = 0.183 - 0.069 * i / n
        a = i * 2.39
        leaf(
            (px, py, pz),
            (px + cos(a) * d, py - d * 0.64, pz + d * sin(a)),
            d * 0.36,
            rng.choice(["moss", "fern", "lime", "bud"]),
        )


def rosette(x, y, z, width, n=12, flower=False):
    for i in range(n):
        a = i * 2.39
        d = width * (0.41 + 0.55 * i / n)
        h = width * (1.7 - i / n) * rng.uniform(0.67, 1.28)
        p = x + cos(a) * d, y + h, z + sin(a) * d
        leaf((x, y, z), p, width * 0.21, rng.choice(["moss", "fern", "lime", "bud"]))
        if flower and i % 3 == 0:
            petal(x + cos(a) * d, y + h, z + sin(a) * d, width * 0.19, "haze")


def petal(x, y, z, r, c):
    lathe(c, x, y, z, [(-r * 0.62, r * 0.27), (0, r), (r * 0.48, r * 0.61)], 4)


def shop(i):
    # Both apertures are reserved for projected glazing and sign textures.
    border = ["timber", "iron", "tea"][i]
    trim = ["gold", "alum", "brass"][i]
    neon = ["fire", "cyan", "rice"][i]
    box("night", 0, 0.071, 0.315, 9, 0.142, 0.63)
    box(trim, 0, 0.165, 0.22, 9, 0.041, 0.44)
    box(border, 0, 3.31, 0.178, 9, 0.072, 0.356)
    box(trim, 0, 3.31, 0.389, 8.4, 0.027, 0.068)
    box(border, 0, 4.63, 0.21, 9, 0.22, 0.42)
    for s in (-1, 1):
        x = s * 4.34
        box(border, x, 2.35, 0.195, 0.32, 4.7, 0.39)
        box("night", x, 1.84, 0.411, 0.225, 3.28, 0.063)
        box(neon, x + s * 0.063, 1.97, 0.457, 0.033, 2.72, 0.05)
        box(trim, x - s * 0.057, 1.86, 0.459, 0.026, 3.05, 0.064)
        box("iron", x, 0.28, 0.34, 0.31, 0.56, 0.65, 0.047)
        box(trim, x, 0.554, 0.371, 0.305, 0.045, 0.681)
        for j in range(3):
            box(trim, x, 3.595 + j * 0.29, 0.273, 0.315, 0.089, 0.481)
        rod(border, (x, 3.79, 0.28), (x, 4.706, 1.39), 0.089, 6)
    for x in [-3.6, -1.76, 0, 1.76, 3.6]:
        cyl("night", x, 4.578, 0.768, 0.195, 0.093)
        cyl("lamp", x, 4.531, 0.768, 0.153, 0.034)


shop(0)


# Swept scarlet roof in four planes; lacquered rafter ends and glazed tile ridges.
def eave(x):
    return 0.26 * (x / 4.48) ** 8


def roof(x):
    rise = eave(x)
    return [(x, 4.63, 0.014), (x, 4.625 + rise, 1.77), (x, 4.76 + rise, 1.77), (x, 5.08, 0.014)]


xs = [-4.475, -4.17, -3.77, -2.71, 0, 2.71, 3.77, 4.17, 4.475]
loft("tile", [list(reversed(roof(x))) for x in xs])
for z, h, d, c in [(1.777, 4.66, 0.14, "timber"), (1.85, 4.71, 0.042, "fire"), (1.77, 4.77, 0.05, "gold")]:
    # Counterclockwise in the YZ cross section.
    loft(
        c,
        [
            [(x, h + eave(x) + a * d / 2, z + b * 0.046) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
            for x in xs
        ],
    )
for j in range(27):
    x = (j - 13) * 0.338
    rise = eave(x)
    rod("red" if j % 3 else "plum", (x, 5.081, 0.06), (x, 4.764 + rise, 1.79), 0.052, 5)
    box("timber", x, 4.586 + rise, 1.67, 0.094, 0.091, 0.44)
    decal("gold", x, 4.59 + rise, 1.895, 0.051, 0.045)
for s in (-1, 1):
    for j in range(4):
        box("tile", s * 4.344, 3.94 + j * 0.172, 0.61 + j * 0.14, 0.298, 0.108, 0.72 + j * 0.22)
    # These two lanterns live outside the sign, on the tips of the brackets.
    x = s * 4.319
    cyl("brass", x, 4.462, 1.54, 0.023, 0.61)
    lantern(x, 4.024, 1.54, 0.171, "lantern")
    for y in (0.87, 1.53, 2.2, 2.87):
        decal("gold", s * 4.306, y, 0.504, 0.103, 0.103, pi / 4)
finish("Shop0")

shop(1)
# Clipped cobalt overhang with translucent-looking electric fins.
loft(
    "iron",
    [
        [(x, y, z) for x, y in [(-4.45, 4.63), (4.45, 4.63), (4.45, 5.01), (-4.45, 5.01)]]
        for z in (0.035, 1.52)
    ],
)
box("night", 0, 4.79, 1.56, 8.73, 0.411, 0.19, 0.153)
box("led", 0, 4.714, 1.662, 8.13, 0.067, 0.066, 0.03)
box("cobalt", 0, 5.053, 0.81, 8.93, 0.109, 1.6, 0.048)
for s in (-1, 1):
    x = s * 4.34
    box("cobalt", x, 3.75, 0.541, 0.284, 1.742, 0.21, 0.123)
    box("cyan", x, 3.87, 0.66, 0.081, 1.124, 0.037)
    for j in range(4):
        decal("hot", x, 3.125 + 0.063 * j, 0.668, 0.168, 0.022, 0.27 * s)
    box("iron", x, 1.58, 0.562, 0.277, 1.28, 0.213, 0.124)
    box("night", x, 1.843, 0.68, 0.186, 0.37, 0.039)
    for j in range(9):
        decal("alum", x, 1.15 + j * 0.05, 0.695, 0.162, 0.021)
    decal("led", x, 1.882, 0.705, 0.128, 0.212)
    decal("hot", x, 1.722, 0.705, 0.091, 0.039)
    for j in range(4):
        box("alum", s * (3.91 - j * 0.221), 4.87, 1.71, 0.131, 0.211, 0.28, r=s * 0.45)
    for j in range(5):
        xx = s * (0.29 + j * 0.569)
        box("cobalt", xx, 4.899, 1.73, 0.36, 0.26, 0.28, 0.084)
        box("cyan" if j != 1 else "hot", xx, 4.903, 1.876, 0.241, 0.079, 0.045, 0.033)
        box("iron", xx, 5.08, 0.763, 0.21, 0.151, 1.31, 0.04)
    # Optical tracks on the soffit, visible from under the canopy.
    for k in (0, 1):
        box("led", s * 2.23, 4.6, 0.23 + k * 1.06, 4.19, 0.06, 0.087)
finish("Shop1")

shop(2)
# A floating jade coffer on bronze outriggers. Tiny asymmetric vines cascade
# from each outside corner, leaving a clear view of the shop name and window.
box("tea", 0, 4.702, 0.926, 8.97, 0.191, 1.842, 0.08)
box("gold", 0, 4.78, 0.95, 8.96, 0.076, 1.9, 0.029)
box("jade", 0, 4.901, 0.875, 8.79, 0.196, 1.749, 0.071)
box("tea", 0, 5.027, 0.765, 8.48, 0.076, 1.51, 0.021)
box("menthol", 0, 4.682, 1.86, 8.37, 0.033, 0.047)
for j in range(19):
    x = (j - 9) * 0.446
    box("brass", x, 4.898, 1.774, 0.06, 0.209, 0.074)
    box("gold", x, 4.577, 0.977, 0.038, 0.063, 1.46)
for s in (-1, 1):
    x = s * 4.34
    for j in range(3):
        box("gold", x, 3.814 + j * 0.273, 0.746 + j * 0.143, 0.258, 0.067, 1.021 + 0.217 * j)
    for j in range(7):
        box("jade", x, 1.024 + j * 0.318, 0.521, 0.185, 0.185, 0.143, r=pi / 4)
        decal("rice", x, 1.028 + j * 0.318, 0.602, 0.069, 0.069, pi / 4)
    for j in range(4):
        vine(s * (4.31 - 0.23 * j), 4.745, 1.746, 1.12 / (1 + j * 0.92), 8 - j)
    cyl("brass", s * 3.918, 4.532, 1.303, 0.026, 0.271)
    lathe(
        "rice", s * 3.918, 4.295, 1.303, [(-0.136, 0.042), (-0.061, 0.18), (0.035, 0.201), (0.133, 0.061)], 10
    )
    cyl("gold", s * 3.918, 4.278, 1.303, 0.21, 0.024)
finish("Shop2")


# Small ramen cart. Sliding doors, exposed copper stock pots, paper curtains,
# two bowls with wooden chopsticks, a bank of sauces and a neon bowl emblem.
def wheel(x, z):
    cyl("night", x, 0.239, z, 0.239, 0.109, 12, "z")
    cyl("brass", x, 0.239, z + 0.065, 0.173, 0.035, 12, "z")
    cyl("void", x, 0.239, z + 0.084, 0.121, 0.022, 10, "z")
    cyl("gold", x, 0.239, z + 0.104, 0.045, 0.021, 8, "z")


def ramen(x, z):
    lathe("snow", x, 1.069, z, [(0, 0.078), (0.02, 0.078), (0.081, 0.146), (0.106, 0.158)], 10)
    cyl("sun", x, 1.176, z, 0.134, 0.008, 10)
    cyl("red", x, 1.134, z, 0.138, 0.018, 10)
    for dx in (-0.041, 0.041):
        rod("oak", (x + dx, 1.173, z), (x + dx * 1.53 + 0.09, 1.424, z - 0.06), 0.012, 4)


box("night", 0, 0.649, 0, 2.51, 0.741, 1.041, 0.052)
box("gold", 0, 0.398, 0, 2.545, 0.075, 1.1)
box("timber", 0, 0.685, 0.531, 2.473, 0.53, 0.067)
for i in range(24):
    box("oak", i * 0.099 - 0.1 * 11.45, 0.688, 0.583, 0.044, 0.51, 0.036)
for x in (-1.036, 1.036):
    wheel(x, 0.498)
    wheel(x, -0.498)
for s in (-1, 1):
    x = s * 1.18
    for z in (-0.483, 0.404):
        cyl("timber", x, 1.713, z, 0.064, 1.894)
        cyl("brass", x, 1.217, z, 0.084, 0.194)
        rod("brass", (x, 2.069, z), (x, 2.505, z - sin(z * 3) * 0.361), 0.041, 5)
    rod("red", (x, 1.166, -0.401), (x, 1.166, 0.382), 0.039)
    lantern(s * 1.18, 1.985, 0.671, 0.154, "lantern")
    cyl("night", s * 1.18, 2.302, 0.671, 0.017, 0.286)
    cyl("brass", s * 1.18, 1.997, 0.822, 0.107, 0.009, 8, "z")
    decal("plum", s * 1.18, 1.997, 0.829, 0.102, 0.102, pi / 4)

box("tile", 0, 0.966, 0, 2.773, 0.113, 1.363, 0.035)
box("oak", 0, 1.043, 0.049, 2.83, 0.052, 1.42, 0.024)
box("fire", 0, 0.981, 0.694, 2.53, 0.022, 0.034)
box("timber", 0, 1.635, -0.539, 2.388, 1.208, 0.068)
box("plum", 0, 1.78, -0.488, 2.197, 0.741, 0.057)
box("brass", 0, 1.525, -0.398, 2.17, 0.052, 0.225)
box("lamp", 0, 2.164, -0.401, 2.153, 0.041, 0.187)
for j in range(6):
    x = 0.031 + 0.164 * j
    lathe(
        ("jade", "tile", "oak")[j % 3],
        x,
        1.55,
        -0.336,
        [(0, 0.061), (0.201, 0.059), (0.237, 0.028), (0.308, 0.029)],
        6,
    )
    decal("rice", x, 1.668, -0.273, 0.057, 0.081)
for j in range(3):
    x = -0.929 + 0.326 * j
    box("snow", x, 1.855, -0.431, 0.281, 0.49, 0.036)
    for k in range(5):
        decal("tile" if k == 0 else "night", x, 2.032 - 0.064 * k, -0.409, 0.194 - 0.031 * (k % 3), 0.032)
for x in (-0.841, 0.713):
    ramen(x, 0.433)
lathe("alum", 0.037, 1.069, -0.103, [(0, 0.244), (0.311, 0.251), (0.382, 0.204)], 12)
cyl("iron", 0.037, 1.464, -0.103, 0.237, 0.051, 12)
cyl("timber", 0.037, 1.518, -0.103, 0.077, 0.067)
for x in (-0.661, -0.455, 0.48):
    lathe("red" if x > 0 else "jade", x, 1.069, -0.076, [(0, 0.064), (0.222, 0.064), (0.293, 0.027)], 6)
    cyl("rice", x, 1.188, -0.076, 0.066, 0.066, 6)
for i in range(3):
    lathe("snow", 0.858, 1.069 + 0.053 * i, -0.077, [(0, 0.108), (0.081, 0.161)], 8)
    cyl("tile", 0.858, 1.149 + 0.053 * i, -0.077, 0.147, 0.01, 8)
# A timber canopy with overlapping tapered canvas and split noren.
box("timber", 0, 2.415, 0, 2.795, 0.167, 1.561, 0.072)
box("gold", 0, 2.494, 0, 2.902, 0.051, 1.62)
loft(
    "tile",
    [
        [(-w, h, -d), (-w, h, d), (w, h, d), (w, h, -d)]
        for h, w, d in ((2.521, 1.45, 0.821), (2.741, 1.111, 0.581))
    ],
)
box("red", 0, 2.782, 0.012, 2.251, 0.086, 1.143, 0.041)
box("lamp", 0, 2.317, 0.146, 2.378, 0.034, 0.162)
for i in range(5):
    x = (i - 2) * 0.401
    h = 0.406 + 0.014 * (i % 2)
    box("tile" if i % 2 else "red", x, 2.106, 0.666, 0.377, h, 0.046, r=(i - 2) * 0.018)
    decal("gold", x, 1.958, 0.694, 0.359, 0.024)
    cyl("snow", x, 2.14, 0.698, 0.104, 0.014, 8, "z")
    decal("tile", x, 2.14, 0.708, 0.098, 0.099, pi / 4)
# Backlit noodle bowl, two skimming chopsticks and rising steam.
box("plum", 0, 2.611, 0.783, 1.381, 0.555, 0.084, 0.13)
for s in (-1, 1):
    for j in range(3):
        decal("fire", s * (0.389 + 0.078 * j), 2.605, 0.828, 0.042, 0.217 + j * 0.037, -s * 0.21)
plane("rice", [(-0.213, 2.603, 0.829), (-0.098, 2.436, 0.829), (0.098, 2.436, 0.829), (0.213, 2.603, 0.829)])
decal("lamp", 0, 2.621, 0.829, 0.446, 0.025)
for x in (-0.105, 0, 0.105):
    decal("fire", x, 2.714, 0.829, 0.023, 0.119, -0.43)
finish("Stand0")

# A trio of different game cabinets. Marquees, sound grilles and joysticks
# share the angled cabinet, each screen gets its own backlit pixel illustration.
sprites = [
    [
        "...1...1...",
        "..1221221..",
        ".122222221.",
        "12211211221",
        "12211211221",
        ".122222221.",
        "..11.1.11..",
        ".1..1.1..1.",
        "1.........1",
    ],
    [
        ".....1.....",
        "....121....",
        "....121....",
        "...11211...",
        ".1.12221.1.",
        ".211222112.",
        "12221212221",
        "11..1.1..11",
        "....2.2....",
    ],
    [
        "...11111...",
        "..1222221..",
        ".122222221.",
        "12212221221",
        "12212221221",
        "12222222221",
        ".121111121.",
        "..1222221..",
        "...11111...",
    ],
]


def sprite(pattern, colors, x, y, z):
    for j, row in enumerate(pattern):
        start = 0
        while start < len(row):
            end = start + 1
            while end < len(row) and row[end] == row[start]:
                end += 1
            if row[start] != ".":
                decal(
                    colors[int(row[start]) - 1],
                    x + (start + end - 11) * 0.021,
                    y + (0.163 - j * 0.042),
                    z,
                    0.042 * (end - start) - 0.002,
                    0.039,
                )
            start = end


for k in range(3):
    x = (k - 1) * 0.946
    z = -0.084 if k == 1 else 0.041
    top = 2.368 if k == 1 else 2.194
    trim = ["hot", "cyan", "mauve"][k]
    hull = ["purple", "cobalt", "sea"][k]
    # Angular cheek panels protect the face of the cabinet.
    profile = [
        (0.46, 0.08),
        (0.46, 0.88),
        (0.694, 1.08),
        (0.694, 1.19),
        (0.327, 1.269),
        (0.294, 1.88),
        (0.547, 2.018),
        (0.487, top),
        (-0.541, top),
        (-0.637, top - 0.17),
        (-0.637, 0.144),
        (-0.536, 0.08),
    ]
    for s in (-1, 1):
        loft(
            hull,
            [[(a, y, z + d) for d, y in profile] for a in (x + s * 0.414 + 0.038, x + s * 0.414 - 0.038)],
        )
        box(trim, x + s * 0.414, 1.579, z + 0.346, 0.036, 0.55, 0.036)
        box("night", x + s * 0.332, 0.622, z + 0.481, 0.123, 0.512, 0.056, 0.041)
        for i in range(5):
            decal(trim if i == 0 else "iron", x + s * 0.332, 0.44 + i * 0.085, z + 0.516, 0.081, 0.028)
    box("night", x, top * 0.46, z - 0.092, 0.785, top * 0.92, 0.736)
    box("void", x, 0.081, z - 0.021, 0.828, 0.162, 1.106)
    box(hull, x, 0.501, z + 0.244, 0.746, 0.82, 0.458, 0.034)
    box("night", x, 0.589, z + 0.49, 0.39, 0.482, 0.055, 0.052)
    box("iron", x, 0.687, z + 0.525, 0.262, 0.138, 0.023)
    for s in (-1, 1):
        decal("rice", x + s * 0.056, 0.694, z + 0.542, 0.027, 0.076)
    decal(trim, x, 0.442, z + 0.53, 0.176, 0.048)
    box("iron", x, 1.084, z + 0.215, 0.861, 0.272, 0.99, 0.062)
    box("void", x, 1.205, z + 0.492, 0.855, 0.08, 0.448, 0.028)
    box(trim, x, 1.146, z + 0.726, 0.771, 0.041, 0.028, 0.014)
    box("void", x, 1.584, z + 0.307, 0.744, 0.696, 0.061)
    decal("led", x, 1.591, z + 0.341, 0.644, 0.495)
    decal("sea", x, 1.591, z + 0.342, 0.623, 0.469)
    decal("night", x, 1.591, z + 0.343, 0.568, 0.451)
    sprite(sprites[k], (trim, ["rice", "lamp", "night"][k]), x, 1.596, z + 0.348)
    for i in range(6):
        decal(trim, x - 0.269 + 0.108 * i, 1.301, z + 0.345, 0.061, 0.023)
    box(hull, x, top - 0.149, z - 0.057, 0.789, 0.297, 1.035)
    box("night", x, top - 0.154, z + 0.479, 0.784, 0.259, 0.053, 0.064)
    for j in range(5):
        decal(trim, x + (j - 2) * 0.091, top - 0.146, z + 0.507, 0.051, 0.166 - 0.039 * abs(j - 2), -0.314)
    for s in (-1, 1):
        decal("lamp", x + s * 0.309, top - 0.15, z + 0.507, 0.067, 0.036)
    cyl("night", x - 0.201, 1.253, z + 0.521, 0.081, 0.039)
    cyl("alum", x - 0.201, 1.322, z + 0.521, 0.023, 0.139, 6)
    lathe(trim, x - 0.201, 1.421, z + 0.521, [(-0.058, 0.041), (0, 0.067), (0.058, 0.041)], 7)
    for i in range(4):
        cyl(
            trim if i < 3 else "lamp",
            x + 0.106 + 0.142 * (i % 2),
            1.26,
            z + 0.43 + 0.143 * (i // 2),
            0.048,
            0.043,
        )
finish("Stand1")

# Jade terrace. Stone serving bench, flush tea sink, brushed metal brewing
# station and open brass pavilion with a floating flower medallion.
box("night", 0, 0.087, 0, 2.633, 0.174, 1.061, 0.06)
box("tea", 0, 0.527, 0, 2.622, 0.778, 1.058, 0.043)
box("jade", 0, 0.527, 0.532, 2.571, 0.613, 0.045, 0.073)
for j in range(25):
    box("brass", 1.189 - j * 0.099, 0.527, 0.574, 0.028, 0.614, 0.063)
box("gold", 0, 0.896, 0, 2.849, 0.072, 1.296, 0.03)
box("snow", 0, 0.98, 0, 2.888, 0.117, 1.379, 0.047)
box("menthol", 0, 0.875, 0.661, 2.651, 0.028, 0.034)
box("alum", 0, 1.044, -0.022, 0.734, 0.018, 0.466)
box("tea", 0, 1.055, -0.022, 0.686, 0.012, 0.408)
for s in (-1, 1):
    x = s * 1.231
    cyl("brass", x, 1.876, -0.422, 0.066, 1.68)
    cyl("gold", x, 1.876, 0.376, 0.03, 1.677)
    cyl("brass", x, 1.138, 0.376, 0.059, 0.191)
    box("tea", s * 0.728, 1.735, -0.415, 0.958, 0.067, 0.294)
    for k in range(4):
        xx = s * (0.409 + 0.201 * k)
        cyl(("jade", "snow", "tea", "jade")[k], xx, 1.913, -0.389, 0.08, 0.281)
        cyl("gold", xx, 2.05, -0.389, 0.085, 0.045)
        decal("brass", xx, 1.92, -0.306, 0.048, 0.097)
    for k in range(3):
        xx = s * (0.529 + k * 0.222)
        cyl("gold", xx, 1.048, 0.391, 0.099, 0.012)
        lathe("snow", xx, 1.05, 0.391, [(0, 0.051), (0.118, 0.078)], 8)
        cyl("tea", xx, 1.168, 0.391, 0.064, 0.008, 8)
    lathe("jade", s * 1.089, 1.04, -0.079, [(0, 0.103), (0.195, 0.144), (0.237, 0.129)], 8)
    rosette(s * 1.089, 1.27, -0.079, 0.265, 19, True)
    lathe("tea", s * 0.643, 1.04, -0.116, [(0, 0.131), (0.24, 0.18), (0.395, 0.138), (0.468, 0.089)], 10)
    cyl("gold", s * 0.643, 1.511, -0.116, 0.107, 0.048)
    cyl("gold", s * 0.643, 1.251, -0.116, 0.183, 0.035)
    rod("brass", (s * 0.621, 1.265, -0.117), (s * 0.389, 1.417, -0.117), 0.041)
    cyl("gold", s * 0.914, 2.52, 0.288, 0.014, 0.301)
    lathe("rice", s * 0.914, 2.28, 0.288, [(-0.109, 0.045), (0, 0.146), (0.153, 0.051)], 10)
    for j in range(3):
        vine(s * (1.24 - j * 0.131), 2.794, 0.621, 0.614 / (j + 1), 6 - j)
box("tea", 0, 2.665, 0, 2.811, 0.134, 1.236, 0.061)
box("gold", 0, 2.741, 0, 2.876, 0.054, 1.254, 0.023)
box("jade", 0, 2.83, 0, 2.683, 0.126, 1.091, 0.055)
box("lamp", 0, 2.594, -0.244, 2.198, 0.026, 0.146)
cyl("brass", 0, 2.456, 0.572, 0.385, 0.101, 24, "z")
cyl("tea", 0, 2.456, 0.649, 0.347, 0.074, 24, "z")
for j in range(5):
    a = j * tau / 5
    box("rice", 0.156 * sin(a), 2.456 + 0.156 * cos(a), 0.704, 0.116, 0.203, 0.029, 0.053, -a)
cyl("gold", 0, 2.456, 0.715, 0.056, 0.042, 10, "z")
finish("Stand2")

# Old cherry in a bronze-bound tree pit. Distinct forks and asymmetric crown
# keep an open space in front of the trunk. A few fibre lights hang in the leaves.
lathe("tea", 0, 0, 0, [(0, 0.697), (0.076, 0.726), (0.144, 0.627), (0.55, 0.786), (0.606, 0.801)], 16)
cyl("brass", 0, 0.115, 0, 0.732, 0.059, 16)
cyl("gold", 0, 0.566, 0, 0.823, 0.078, 16)
cyl("rice", 0, 0.483, 0, 0.791, 0.038, 16)
cyl("moss", 0, 0.607, 0, 0.746, 0.045, 16)
for i in range(11):
    a = tau * i / 11
    rosette(0.535 * cos(a), 0.608, 0.535 * sin(a), 0.194, 7)
    if i % 2:
        line(
            "bark",
            [
                (0, 0.952, 0, 0.118),
                (0.17 * cos(a), 0.729, 0.17 * sin(a), 0.115),
                (0.49 * cos(a), 0.64, 0.49 * sin(a), 0.047),
            ],
            5,
        )

line(
    "bark",
    [
        (0, 0.553, 0, 0.265),
        (0.063, 0.939, 0.015, 0.198),
        (-0.147, 1.38, 0.022, 0.154),
        (-0.27, 1.84, -0.119, 0.174),
        (-0.174, 2.12, -0.091, 0.137),
        (0.138, 2.604, 0.008, 0.124),
        (0.276, 3.287, 0.091, 0.121),
        (0.62, 3.914, 0.17, 0.081),
        (0.47, 4.698, 0.237, 0.051),
        (0.32, 5.326, 0.309, 0.031),
    ],
    9,
)
line(
    "branch",
    [
        (0.201, 0.664, 0.07, 0.058),
        (0.164, 0.909, 0.134, 0.062),
        (-0.022, 1.385, 0.105, 0.042),
        (-0.159, 1.832, -0.035, 0.044),
        (-0.104, 2.094, 0.016, 0.031),
        (0.208, 2.57, 0.069, 0.042),
        (0.372, 3.238, 0.131, 0.028),
        (0.613, 3.817, 0.19, 0.015),
    ],
    5,
)
forks = [
    [
        (-0.24, 1.89, -0.094),
        (-0.868, 2.49, -0.216),
        (-1.178, 3.113, -0.182),
        (-1.75, 3.26, -0.12),
        (-2.409, 3.461, 0.144),
    ],
    [(-1.159, 3.03, -0.194), (-1.531, 3.48, -0.538), (-1.737, 3.98, -1.28)],
    [
        (-0.097, 2.21, -0.053),
        (-0.396, 2.68, 0.414),
        (-0.909, 3.123, 0.93),
        (-1.522, 3.43, 1.016),
        (-1.694, 3.537, 1.62),
    ],
    [
        (0.027, 2.423, -0.019),
        (0.763, 2.83, -0.317),
        (1.157, 3.235, -0.61),
        (1.96, 3.294, -0.526),
        (2.403, 3.789, -0.657),
    ],
    [(1.151, 3.212, -0.616), (1.492, 3.461, -1.136), (1.658, 4.095, -1.711)],
    [(0.283, 3.286, 0.1), (0.728, 3.592, 0.731), (1.165, 3.789, 0.936), (1.748, 4.39, 1.539)],
    [(0.792, 3.572, 0.746), (0.412, 3.957, 1.351), (0.287, 4.226, 1.966)],
    [(0.63, 3.898, 0.176), (1.122, 4.297, -0.059), (1.769, 4.53, 0.296), (2.242, 4.632, 0.181)],
    [(0.53, 4.267, 0.221), (0.123, 4.519, -0.491), (-0.478, 4.428, -1.202), (-0.631, 4.741, -2.02)],
    [(0.29, 3.182, 0.078), (-0.264, 3.628, 0.006), (-0.485, 4.193, 0.026), (-1.314, 4.739, 0.286)],
    [(-0.517, 4.162, 0.049), (-0.49, 4.591, 0.73), (-0.691, 4.724, 1.34)],
    [(0.477, 4.694, 0.235), (-0.136, 4.93, 0.387), (-0.37, 5.424, 0.694)],
    [(0.473, 4.673, 0.233), (0.865, 5.023, -0.053), (1.167, 5.213, -0.664)],
    [(0.417, 4.792, 0.243), (0.214, 5.173, 0.141), (0.092, 5.536, -0.11)],
]


def blossom(p, normal, r, kind):
    u = normal.orthogonal().normalized()
    v = normal.cross(u)
    phase = rng.random() * tau
    petals = []
    for i in range(5):
        a = phase + i * tau / 5
        for da, size in ((0, r), (0.628, r * 0.72)):
            petals.append(p + (u * cos(a + da) + v * sin(a + da)) * size + normal * (size * 0.34))
    k = points(petals)
    for j in range(5):
        face(kind, [k + (2 * j - 1) % 10, k + 2 * j, k + 2 * j + 1])
    face("blush" if kind == "bloom" else "bloom", [k + j for j in (1, 3, 5, 7, 9)])


def spray(x, y, z, scale):
    # A glowing heart with many small petal clusters at the outer edge.
    theta = rng.random() * tau
    d = scale * rng.uniform(0.399, 0.522)
    h = d * rng.uniform(0.77, 0.99)
    sides = 6
    center = Vector((x, y, z))
    contour = []
    for i in range(sides):
        a = theta - i * tau / sides
        t = d * rng.uniform(0.59, 0.92)
        contour.append((x + t * cos(a), y + h * rng.uniform(-0.17, 0.18), z + t * sin(a)))
    m = points(contour + [(x, y - h * 0.62, z), (x, y + h * 0.53, z)])
    c = rng.choice(["claret", "chiffon", "chiffon", "petal"])
    for i in range(sides):
        u, v = m + i, m + (i + 1) % sides
        face("fuchsia" if c != "claret" else c, (v, u, m + 6))
        face("dew", (u, v, m + 7))
    for i in range(20):
        a = i * 2.399 + theta
        altitude = rng.uniform(-0.96, 0.98)
        spread = sqrt(1 - altitude * altitude)
        direction = Vector((cos(a) * spread, altitude, sin(a) * spread))
        distance = d * rng.uniform(0.53, 1.1)
        loc = center + direction * distance
        kind = rng.choice(["haze", "coral", "dew", "bloom", "blush", "haze", "chiffon"])
        if i % 7 == 0:
            blossom(loc, direction, d * rng.uniform(0.24, 0.42), kind)
        else:
            r = d * rng.uniform(0.18, 0.365)
            axis = direction.orthogonal().normalized()
            u = axis * r
            v = direction.cross(u) * 0.91
            k = points([loc + u, loc + v * 0.88, loc - u, loc - v * 1.08 + direction * 0.43 * r])
            face(kind, (k, k + 1, k + 2))
            face("haze" if i % 2 else kind, (k, k + 2, k + 3))


for k, branch in enumerate(forks):
    n = len(branch)
    line("bark", [(*p, 0.027 + (n - i - 1) * 0.022) for i, p in enumerate(branch)], 6)
    for i, (x, y, z) in enumerate(branch[-2:]):
        # Fine branch tips fork at different heights instead of a spherical crown.
        a = rng.random() * tau
        for j in range(3 if i else 2):
            a += 2.399
            d = (0.27 + 0.22 * rng.random()) * (1 if i else 0.79)
            reach = Vector((x + d * cos(a), y + 0.25 * (j - 1) + 0.09, z + d * sin(a)))
            if reach.y > 5.601:
                reach.y = 5.55
            if reach.x**2 + reach.z**2 > 2.425**2:
                factor = 2.425 / sqrt(reach.x**2 + reach.z**2)
                reach.x *= factor
                reach.z *= factor
            line(
                "branch",
                [
                    (x, y, z, 0.029),
                    ((x + reach.x) * 0.5, y + 0.041, (z + reach.z) * 0.5, 0.02),
                    (*reach, 0.011),
                ],
                4,
            )
            spray(*reach, rng.uniform(0.84, 1.11))
        if i and k in (0, 2, 3, 5, 6, 8):
            length = 0.577 + rng.random() * 0.311
            cyl("gold", x, y - length / 2, z, 0.009, length, 4)
            lathe("rice", x, y - length, z, [(-0.14, 0.019), (0, 0.092), (0.14, 0.019)], 5)
            cyl("gold", x, y - length - 0.188, z, 0.021, 0.118, 5)

# Fit the crown in the clearance volume reserved in the level.
verts[:] = [(x * 0.962, z * 0.962, min(y, 0.66 + (y - 0.66) * 0.954)) for x, z, y in verts]
finish("Sakura")

bpy.context.view_layer.update()
bpy.ops.export_scene.gltf(
    filepath=str(out), export_format="GLB", export_yup=True, export_animations=False, export_cameras=False
)
print("Built", out, out.stat().st_size)
