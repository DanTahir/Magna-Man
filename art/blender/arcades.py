"""Portal and rib modules for New Meridian's covered pedestrian passages.
Generate with: blender -b --factory-startup --python-exit-code 1 -P art/blender/arcades.py

Coordinates in metres, Y up. The opening is centred over the origin, +Z out.
Gate fronts mount at the edge of the facade. Repeating ribs straddle Z=0.
"""

import itertools
from math import atan2, cos, pi, sin, sqrt
from pathlib import Path
from random import Random

import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path(__file__).resolve().parents[2] / "public/models/arcades.glb"
rng = Random(837)
palette = {
    "seal": "100f1a",
    "black": "202332",
    "plate": "494e61",
    "steel": "8f9aa7",
    "ceramic": "dce4ee",
    "copper": "af5c26",
    "oak": "cb874b",
    "brass": "d99638",
    "gold": "ffcf68",
    "merlot": "511625",
    "crimson": "bd0c2b",
    "rouge": "f33926",
    "prussian": "002d77",
    "teal": "116599",
    "blue": "224cef",
    "indigo": "431990",
    "magenta": "d51072",
    "mint": "63e996",
    "jade": "009b78",
    "bottle": "07443e",
    "leaf": "36ac5e",
    "lime": "a0d755",
    "moss": "216b52",
    "redlamp": ("ff531a", 1.15),
    "solar": ("ff9d36", 2.3),
    "warm": ("ffdc87", 1.93),
    "white": ("fffff3", 2.82),
    "raspberry": ("ff2465", 1.87),
    "azure": ("237dff", 1.65),
    "beam": ("27eaff", 2.68),
    "orchid": ("af85ff", 1.1),
    "blossom": ("ff89b5", 0.59),
    "glacier": ("48fbca", 1.4),
}
materials = {}
for name, value in palette.items():
    hex_rgb, power = value if isinstance(value, tuple) else (value, 0)
    rgba = tuple((x / 255) ** 2.2 for x in bytes.fromhex(hex_rgb)) + (1,)
    m = bpy.data.materials.new(name)
    m.use_backface_culling = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = rgba
    if power:
        bsdf.inputs["Emission Color"].default_value = rgba
        bsdf.inputs["Emission Strength"].default_value = power
    materials[name] = m

verts, faces, finishes = [], [], []
both = (-1, 1)


def polygon(c, coords):
    start = len(verts)
    verts.extend([(x, -z, y) for x, y, z in coords])
    faces.append(tuple(range(start, len(verts))))
    finishes.append(c)


def section(c, rows, caps=True):
    start = len(verts)
    n = len(rows[0])
    for j, row in enumerate(rows):
        verts.extend([(x, -z, y) for x, y, z in row])
        if not j:
            if caps:
                faces.append(tuple(range(start + n - 1, start - 1, -1)))
                finishes.append(c)
            continue
        for i in range(n):
            a, b = start + i, start + (i + 1) % n
            faces.append((a, b, b + n, a + n))
            finishes.append(c)
        start += n
    if caps:
        faces.append(tuple(range(start, start + n)))
        finishes.append(c)


def plate(c, outline, z0, z1, s=1):
    # Keep the outer side front-facing even on mirrored cutouts.
    xy = [(x * s, y) for x, y in outline]
    if sum(xy[i - 1][0] * p[1] - xy[i - 1][1] * p[0] for i, p in enumerate(xy)) < 0:
        xy.reverse()
    if z0 == z1:
        polygon(c, [(x, y, z1) for x, y in xy])
    else:
        section(c, [[(x, y, z) for x, y in xy] for z in (z0, z1)])


def block(c, x, y, w, h, z0, z1, cut=0, angle=0):
    a, b, k = w * 0.5, h * 0.5, cut
    corners = [(-a, -b), (a, -b), (a, b), (-a, b)]
    if k:
        corners = [
            (-a + k, -b),
            (a - k, -b),
            (a, -b + k),
            (a, b - k),
            (a - k, b),
            (-a + k, b),
            (-a, b - k),
            (-a, -b + k),
        ]
    plate(
        c,
        [(x + cos(angle) * u - sin(angle) * v, y + sin(angle) * u + cos(angle) * v) for u, v in corners],
        z0,
        z1,
    )


def stamp(c, x, y, z, w, h, turn=0):
    block(c, x, y, w, h, z, z, angle=turn)


def strip(c, p, q, w, z0, z1):
    x0, y0 = p
    x1, y1 = q
    dx = x1 - x0
    dy = y1 - y0
    block(c, (x0 + x1) / 2, (y0 + y1) / 2, sqrt(dx * dx + dy * dy), w, z0, z1, angle=atan2(dy, dx))


def wheel(c, x, y, r, z0, z1, n=10):
    plate(c, [(x + r * cos(i * pi * 2 / n), y + r * sin(i * pi * 2 / n)) for i in range(n)], z0, z1)


def turn(c, x, y, z, profile, n=8):
    section(
        c,
        [
            [(x + cos(i * pi * 2 / n) * r, y + h, z - sin(i * pi * 2 / n) * r) for i in range(n)]
            for h, r in profile
        ],
    )


def post(c, x, y, z, r, h, n=8):
    turn(c, x, y, z, [(-h / 2, r), (h / 2, r)], n)


def lantern(x, y, z, r, c):
    turn(c, x, y, z, [(-1.4 * r, r * 0.56), (-0.97 * r, r * 0.91), (0.9 * r, r), (1.34 * r, 0.56 * r)], 10)
    for k in both:
        post("brass", x, y + k * 1.38 * r, z, 0.61 * r, 0.24 * r, 8)
        post("merlot", x, y + k * 0.867 * r, z, r * (0.919 if k == -1 else 1.011), 0.095 * r, 10)
    post("gold", x, y, z, 0.975 * r, 0.057 * r, 10)
    turn("rouge", x, y - 1.51 * r, z, [(-r * 0.775, 0.161 * r), (0, 0.065 * r)], 5)


def vines(x, y, z, length, steps=9, radius=0.17):
    end = (x, y)
    for j in range(steps):
        next_point = (x + 0.041 * sin(j * 1.03), y - length * (j + 1) / steps)
        strip("moss", end, next_point, 0.014, z - 0.009, z + 0.009)
        dx, dy = next_point
        for s in both:
            reach = radius * rng.uniform(0.7, 1.19) * (1 - 0.48 * j / steps)
            hue = rng.choice(("leaf", "moss", "lime", "mint"))
            tip = z + rng.uniform(-0.054, 0.036)
            shape = [
                (dx, dy, z),
                (dx + s * reach * 0.72, dy - 0.023, tip),
                (dx + s * reach, dy - reach * 0.84, z + 0.061),
                (dx + s * reach * 0.28, dy - reach * 0.65, z + 0.038),
            ]
            polygon(hue, shape)
            polygon(hue, reversed(shape))
        if j % 3 == 1:
            wheel("blossom", dx, dy - 0.035, radius * 0.311, z + 0.045, z + 0.091, 5)
        end = next_point


def finish(name):
    rib = name.startswith("Rib")
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    slots = list(dict.fromkeys(finishes))
    for key in slots:
        mesh.materials.append(materials[key])
    for f, key in zip(mesh.polygons, finishes):
        f.material_index = slots.index(key)
    mesh.update()
    mesh.calc_loop_triangles()
    xyz = [(x, y, -z) for x, z, y in verts]
    # Corners are bevelled across the upper 0.9m. The other sections preserve
    # at least 11.56m clear width and full height up to the centre fascia.
    for x, y, z in xyz:
        assert y >= 0 and abs(x) <= (6.02 if rib else 7) and y <= (9.01 if rib else 10.35), (name, x, y, z)
        assert (-0.225 if rib else 0) <= z <= (0.225 if rib else 0.77), (name, x, y, z)
        height = 8.52 if rib else 8.60
        clear = 5.80 if rib else 5.78
        assert (
            abs(x) >= clear - 0.00001
            or y >= height - 0.00001
            or (y >= 7.61 and abs(x) + y >= height + clear - 1.19)
        ), (name, x, y, z)
    print(
        name, len(mesh.loop_triangles), "triangles", [(round(min(a), 4), round(max(a), 4)) for a in zip(*xyz)]
    )
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    verts.clear()
    faces.clear()
    finishes.clear()


trim = ("gold", "steel", "brass")
base = ("merlot", "prussian", "bottle")
coat = ("crimson", "blue", "jade")
light = ("solar", "beam", "glacier")
accent = ("redlamp", "raspberry", "warm")


def facade(i):
    # The 7.6 x 1.03 m illuminated sign is supplied separately by the renderer.
    block("black", 0, 9.161, 13.89, 1.034, 0.002, 0.321, 0.123)
    block(base[i], 0, 9.747, 13.742, 0.26, 0.02, 0.49, 0.072)
    block("seal", 0, 9.151, 7.873, 1.079, 0.282, 0.696, 0.097)
    block(trim[i], 0, 9.69, 7.944, 0.093, 0.386, 0.728)
    block(light[i], 0, 9.664, 7.697, 0.033, 0.728, 0.752)
    # Deep underside reflectors are visible when looking up from the arcade.
    for j in range(7):
        x = (j - 3) * 1.091
        block("plate", x, 8.661, 0.991, 0.103, 0.132, 0.54, 0.039)
        block("warm" if i != 1 else "white", x, 8.637, 0.736, 0.046, 0.164, 0.49)
    for s in both:
        # Stepped reveal and bevelled load-bearing corner
        block("black", s * 6.427, 4.596, 1.081, 9.192, 0, 0.311, 0.131)
        block(base[i], s * 6.401, 4.484, 0.982, 8.968, 0.309, 0.428, 0.137)
        block(trim[i], s * 6.844, 4.842, 0.113, 7.541, 0.424, 0.569)
        plate(
            "plate",
            [
                (5.832, 0),
                (6.139, 0),
                (6.139, 8.29),
                (5.466, 8.889),
                (3.931, 8.889),
                (3.931, 8.614),
                (5.166, 8.614),
                (5.832, 7.94),
            ],
            0,
            0.318,
            s,
        )
        plate(
            trim[i],
            [
                (5.792, 0.119),
                (5.889, 0.119),
                (5.889, 7.961),
                (5.168, 8.692),
                (3.958, 8.692),
                (3.958, 8.61),
                (5.123, 8.61),
                (5.792, 7.92),
            ],
            0.029,
            0.544,
            s,
        )
        plate(
            light[i],
            [
                (5.888, 0.264),
                (5.938, 0.264),
                (5.938, 7.974),
                (5.185, 8.736),
                (3.972, 8.736),
                (3.972, 8.683),
                (5.168, 8.683),
                (5.888, 7.946),
            ],
            0.218,
            0.553,
            s,
        )
        # Reinforced foot, rub strips, inlet covers, ID badges and inspection caps.
        block("plate", s * 6.383, 0.621, 1.119, 1.242, 0.062, 0.536, 0.117)
        block("seal", s * 6.387, 0.61, 0.877, 0.937, 0.528, 0.547, 0.096)
        block(coat[i], s * 6.387, 0.842, 0.737, 0.312, 0.535, 0.597, 0.056)
        block(trim[i], s * 6.387, 0.187, 1.02, 0.093, 0.535, 0.614)
        for j in range(4):
            stamp("steel", s * 6.39, 0.339 + j * 0.083, 0.561, 0.59 - j * 0.051, 0.029)
        for k in both:
            wheel("plate", s * 6.382 + 0.28 * k, 0.837, 0.048, 0.596, 0.626, 6)
            wheel("black", s * 6.382 + 0.28 * k, 0.837, 0.026, 0.626, 0.629, 6)
        block("black", s * 6.414, 1.333, 1.006, 0.23, 0.313, 0.588, 0.066)
        block(light[i], s * 6.379, 1.34, 0.746, 0.047, 0.581, 0.607)
        # Crown terminals modelled into the face of the lintel.
        block(coat[i], s * 5.391, 9.183, 2.933, 0.942, 0.304, 0.456, 0.136)
        block("seal", s * 5.396, 9.182, 2.681, 0.728, 0.453, 0.489, 0.093)
        block(trim[i], s * 3.916, 9.122, 0.151, 1.031, 0.48, 0.751, 0.065)


def scarlet():
    facade(0)
    # Broad swept eaves. Subtle rise toward the hips of the tiled roof.
    xs = (-6.961, -6.518, -5.902, -4.561, 0, 4.561, 5.902, 6.518, 6.961)

    def rise(x):
        return 0.337 * (abs(x) / 6.961) ** 7

    for c, y, h, z, d in (
        ("merlot", 9.794, 0.217, 0.018, 0.629),
        ("crimson", 9.898, 0.174, 0.28, 0.72),
        ("gold", 9.914, 0.044, 0.719, 0.764),
        ("redlamp", 9.84, 0.022, 0.719, 0.757),
    ):
        section(
            c, [[(x, y + rise(x) + v * h / 2, w) for v, w in ((-1, z), (1, z), (1, d), (-1, d))] for x in xs]
        )
    for i in range(-18, 19):
        x = i * 0.377
        block("copper", x, 9.732 + rise(x), 0.088, 0.163, 0.444, 0.728)
        stamp("warm" if i % 4 == 0 else "gold", x, 9.72 + rise(x), 0.733, 0.047, 0.062)
    for s in both:
        x = s * 6.417
        post("crimson", x, 4.793, 0.325, 0.225, 6.78, 10)
        for y in (1.645, 3.647, 5.783, 7.846):
            post("merlot", x, y, 0.341, 0.273, 0.221)
            for k in both:
                post("gold", x, y + k * 0.094, 0.341, 0.276, 0.038)
        block("copper", s * 6.056, 4.614, 0.122, 6.67, 0.413, 0.523)
        block("rouge", s * 6.811, 4.471, 0.043, 6.081, 0.56, 0.612)
        for j in range(5):
            y = 7.752 + j * 0.193
            w = 0.849 + j * 0.248
            block("rouge" if j % 2 else "merlot", s * (6.438 - 0.115 * j), y, w, 0.139, 0.293, 0.681, 0.042)
            stamp("gold", s * (6.102 - 0.238 * j), y, 0.69, 0.085, 0.073)
        # Paired street lanterns with brass hoops, shadow collars and tassels.
        for y in (2.481, 6.882):
            post("brass", x, y + 0.5, 0.511, 0.021, 0.553)
            block("oak", x, y + 0.711, 0.752, 0.086, 0.328, 0.728, 0.036)
            lantern(x, y, 0.504, 0.249, "redlamp")
            wheel("merlot", x, y, 0.145, 0.717, 0.741, 12)
            wheel("gold", x, y, 0.105, 0.741, 0.752, 12)
            stamp("crimson", x, y, 0.758, 0.119, 0.118, pi / 4)
        # Coin medallion with a stylised knot and flanking louvers.
        x = s * 5.372
        wheel("copper", x, 9.179, 0.401, 0.493, 0.553, 16)
        wheel("gold", x, 9.179, 0.352, 0.551, 0.596, 16)
        wheel("crimson", x, 9.179, 0.291, 0.596, 0.623, 16)
        block("warm", x, 9.179, 0.237, 0.237, 0.619, 0.671, 0.037, pi / 4)
        stamp("merlot", x, 9.179, 0.675, 0.114, 0.114, pi / 4)
        for side in both:
            for j in range(5):
                xx = x + side * (0.528 + j * 0.158)
                block("oak", xx, 9.179, 0.086, 0.581 - 0.07 * j, 0.49, 0.546, 0.026, side * 0.23)
                stamp("redlamp", xx, 9.179, 0.552, 0.037, 0.371 - 0.043 * j, side * 0.23)
    finish("Gate0")


def ion():
    facade(1)
    # Exposed horizontal fins and broken pink light band suggest a fast lane.
    for j in range(3):
        block(
            ("steel", "blue", "prussian")[j],
            0,
            9.811 + j * 0.137,
            12.99 - j * 0.342,
            0.121,
            0.014,
            0.661 - j * 0.137,
            0.052,
        )
    block("raspberry", 0, 9.812, 5.989, 0.043, 0.658, 0.679)
    for s in both:
        for j in range(3):
            xx = s * (6.128 + 0.238 * j)
            block(("blue", "teal", "plate")[j], xx, 4.817, 0.223, 6.697, 0.393, 0.575, 0.079)
        # Power rail and paired datalines branching around each control plate.
        for j in range(2):
            x = 6.096 + 0.156 * j
            points = [
                (x, 1.57),
                (x, 2.521 - 0.073 * j),
                (x + 0.307, 2.844 - 0.073 * j),
                (x + 0.307, 4.343 - 0.073 * j),
                (x, 4.671 - 0.073 * j),
                (x, 7.233 - 0.09 * j),
                (x + 0.309, 7.536 - 0.09 * j),
                (x + 0.309, 7.949),
            ]
            for a, b in itertools.pairwise(points):
                strip(("beam", "azure")[j], (s * a[0], a[1]), (s * b[0], b[1]), 0.042, 0.556, 0.614)
            for px, py in points[::3]:
                wheel("steel", s * px, py, 0.066, 0.615, 0.628, 8)
                wheel("white", s * px, py, 0.036, 0.627, 0.645, 8)
        block("seal", s * 6.195, 3.544, 0.362, 1.422, 0.572, 0.638, 0.112)
        for j in range(7):
            stamp(
                "raspberry" if j in (2, 3, 4) else "orchid",
                s * 6.198,
                3.094 + j * 0.151,
                0.644,
                0.216,
                0.052,
                s * 0.383,
            )
        block("black", s * 6.58, 5.883, 0.374, 2.419, 0.567, 0.651, 0.116)
        for j in range(10):
            stamp(
                "steel" if j % 3 else "raspberry",
                s * 6.577,
                4.959 + j * 0.203,
                0.661,
                0.218,
                0.095,
                -s * 0.46,
            )
        # Layered faceted shoulder shroud with a run of raceway stripes.
        plate(
            "prussian",
            [
                (5.508, 8.612),
                (5.508, 8.391),
                (6.23, 7.629),
                (6.979, 7.629),
                (6.979, 9.967),
                (6.651, 10.278),
                (4.601, 10.278),
                (3.921, 9.754),
                (6.327, 9.754),
                (6.682, 9.451),
                (6.682, 8.928),
                (6.436, 8.612),
            ],
            0.022,
            0.637,
            s,
        )
        for j in range(3):
            plate(
                ("steel", "blue", "beam")[j],
                [
                    (6.718 - 0.387 * j, 7.763),
                    (6.92 - 0.387 * j, 7.763),
                    (6.334 - 0.387 * j, 8.492),
                    (6.132 - 0.387 * j, 8.492),
                ],
                0.638,
                0.671,
                s,
            )
            plate(
                ("teal", "azure", "beam")[j],
                [
                    (4.822 + 0.521 * j, 9.891),
                    (5.163 + 0.521 * j, 9.891),
                    (5.434 + 0.521 * j, 10.15),
                    (5.093 + 0.521 * j, 10.15),
                ],
                0.636,
                0.668,
                s,
            )
        block("magenta", s * 6.814, 9.121, 0.136, 1.658, 0.639, 0.72, 0.054)
        block("raspberry", s * 6.814, 9.123, 0.052, 1.358, 0.718, 0.753)
        # Inset chevrons point toward the central panel from both directions.
        for j in range(5):
            x = 4.137 + j * 0.468
            arrow = [
                (x, 9.178),
                (x + 0.292, 8.891),
                (x + 0.455, 8.891),
                (x + 0.18, 9.178),
                (x + 0.455, 9.469),
                (x + 0.292, 9.469),
            ]
            plate(("beam", "azure", "indigo", "magenta", "raspberry")[j], arrow, 0.486, 0.621, s)
    finish("Gate1")


def leaf(c, x, y, z, w, h, angle):
    # Folded, pointed enamel leaf in a shallow milled recess.
    def p(u, v, d):
        return (x + cos(angle) * u - sin(angle) * v, y + sin(angle) * u + cos(angle) * v, z + d)

    root = p(0, 0, 0)
    tip = p(0, h, 0.019)
    ridge = p(0, h * 0.6, 0.062)
    polygon(c, [root, ridge, tip, p(-w, h * 0.483, 0.004)])
    polygon(c, [root, p(w, h * 0.447, 0.004), tip, ridge])


def verdant():
    facade(2)
    block("bottle", 0, 9.901, 13.737, 0.277, 0.007, 0.636, 0.099)
    block("gold", 0, 10.018, 13.771, 0.074, 0.019, 0.684, 0.035)
    block("glacier", 0, 9.806, 12.562, 0.052, 0.636, 0.686)
    for s in both:
        x = s * 6.381
        for j in range(-2, 3):
            post("jade" if j % 2 == 0 else "brass", x + j * 0.14, 4.713, 0.471, 0.086, 6.72, 6)
        for y in (1.587, 3.683, 7.251):
            for j in (0, 1, 2):
                block(
                    ("brass", "bottle", "gold")[j],
                    x,
                    y + 0.097 * j,
                    0.841 - 0.061 * j,
                    0.086,
                    0.427,
                    0.631,
                    0.031,
                )
            for k in range(-2, 3):
                stamp("glacier", x + k * 0.129, y + 0.099, 0.642, 0.046, 0.046, pi / 4)
        # Twin frosted glass wall sconces clasped by gold petals.
        for y in (2.648, 6.661):
            block("bottle", x, y, 0.477, 1.274, 0.479, 0.621, 0.19)
            block("warm", x, y, 0.231, 0.892, 0.617, 0.711, 0.111)
            for k in both:
                block("brass", x + k * 0.156, y, 0.029, 0.951, 0.599, 0.727)
                leaf("gold", x, y - 0.423, 0.704, 0.066, 0.432, k * 0.438)
                leaf("jade", x, y + 0.423, 0.705, 0.066, 0.432, pi + k * 0.438)
        # Tall decorative crown. The silhouette opens like a fan.
        for j in range(5):
            tx = s * (4.716 + 0.478 * j)
            block("bottle", tx, 10.065, 0.361, 0.472, 0.019, 0.498, 0.129)
            block("brass", tx, 10.112, 0.201, 0.416, 0.493, 0.538, 0.085)
            stamp("warm", tx, 10.144, 0.541, 0.09, 0.094, pi / 4)
        x = s * 5.377
        block("brass", x, 9.173, 1.823, 0.614, 0.488, 0.532, 0.214)
        block("bottle", x, 9.173, 1.771, 0.566, 0.531, 0.546, 0.198)
        wheel("gold", x, 9.173, 0.422, 0.529, 0.579, 16)
        wheel("bottle", x, 9.173, 0.385, 0.578, 0.613, 16)
        for j in range(-2, 3):
            leaf(
                ("mint", "jade", "glacier")[2 - abs(j)],
                x,
                8.968,
                0.612 + 0.017 * (2 - abs(j)),
                0.073,
                0.508 - 0.099 * abs(j),
                -0.481 * j,
            )
        wheel("warm", x, 8.969, 0.062, 0.706, 0.732, 8)
        for k in both:
            for j in range(3):
                stamp(
                    "warm" if j == 0 else "gold",
                    x + (0.513 + 0.123 * j) * k,
                    9.173,
                    0.569,
                    0.106,
                    0.106,
                    pi / 4,
                )
        # Bracketed planters with variegated trailing plants.
        for x, y in ((s * 6.398, 8.392), (s * 6.424, 4.992)):
            block("brass", x, y, 0.896, 0.314, 0.297, 0.599, 0.138)
            block("bottle", x, y + 0.075, 0.93, 0.213, 0.321, 0.641, 0.056)
            block("gold", x, y + 0.194, 0.965, 0.059, 0.312, 0.651)
            for j in range(-3, 4):
                leaf(
                    rng.choice(("lime", "mint", "leaf")),
                    x + 0.105 * j,
                    y + 0.191,
                    0.589,
                    0.073,
                    0.26 + 0.041 * (3 - abs(j)),
                    -0.274 * j,
                )
            for j in range(-1, 2):
                vines(x + 0.287 * j, y + 0.23, 0.647, rng.uniform(0.409, 1.077), 6, 0.164)
    finish("Gate2")


def rib(i):
    # Symmetric coffers and suspended troffers visible from either approach.
    block("black", 0, 8.878, 11.991, 0.263, -0.152, 0.152)
    block(base[i], 0, 8.746, 10.919, 0.189, -0.176, 0.176)
    block(trim[i], 0, 8.719, 6.733, 0.049, -0.194, 0.194)
    for j in range(-1, 2):
        x = j * 2.181
        block("plate", x, 8.697, 2.093, 0.204, -0.181, 0.181, 0.071)
        block("seal", x, 8.605, 1.926, 0.093, -0.171, 0.171, 0.031)
        block(("warm", "beam", "glacier")[i], x, 8.563, 1.713, 0.067, -0.139, 0.139, 0.027)
    for s in both:
        # Short inward guardrail, a canted upper brace and a stepped collar.
        block("plate", s * 5.954, 4.497, 0.124, 8.994, -0.146, 0.146)
        block(base[i], s * 5.885, 4.427, 0.079, 8.823, -0.176, 0.176)
        block("black", s * 5.911, 0.548, 0.192, 1.096, -0.214, 0.214, 0.043)
        for y, h in ((0.299, 0.086), (0.958, 0.048), (1.196, 0.142), (6.568, 0.144), (7.445, 0.203)):
            block(trim[i], s * 5.913, y, 0.207, h, -0.207, 0.207)
        block(light[i], s * 5.841, 3.907, 0.068, 5.241, -0.045, 0.045)
        if i == 1:
            plate(
                "seal",
                [
                    (5.823, 7.756),
                    (5.993, 7.756),
                    (5.993, 8.933),
                    (4.401, 8.933),
                    (4.401, 8.676),
                    (4.892, 8.676),
                ],
                -0.178,
                0.178,
                s,
            )
            plate(
                coat[i],
                [(5.81, 7.693), (5.991, 7.884), (5.991, 8.979), (4.798, 8.979), (4.798, 8.693)],
                -0.188,
                0.188,
                s,
            )
        else:
            plate(
                coat[i],
                [
                    (5.759, 7.973),
                    (5.973, 8.152),
                    (5.973, 8.901),
                    (5.528, 8.901),
                    (5.528, 8.641),
                    (5.759, 8.511),
                ],
                -0.188,
                0.188,
                s,
            )
            block(trim[i], s * 5.426, 8.729, 0.732, 0.131, -0.201, 0.201, 0.046)
        plate(trim[i], [(5.815, 7.689), (5.876, 7.741), (4.869, 8.744), (4.711, 8.744)], -0.21, 0.21, s)
        plate(light[i], [(5.853, 7.805), (5.89, 7.84), (4.913, 8.811), (4.845, 8.811)], -0.218, 0.218, s)
        # Variants are readable at speed from above or obliquely through the sides.
        if i == 0:
            block("copper", s * 4.025, 8.785, 1.277, 0.212, -0.196, 0.196, 0.067)
            for j in range(6):
                x = s * (3.518 + j * 0.208)
                block("gold", x, 8.738, 0.087, 0.227, -0.213, 0.213)
            x = s * 5.36
            post("brass", x, 8.582, 0, 0.021, 0.242)
            lantern(x, 8.271, 0, 0.159, "redlamp")
            for y in (2.436, 5.615):
                for j in (-1, 0, 1):
                    block("crimson" if j else "solar", s * 5.882, y + 0.122 * j, 0.152, 0.048, -0.182, 0.182)
        if i == 1:
            for j in range(4):
                x = 3.411 + j * 0.307
                plate(
                    ("azure", "beam", "magenta", "raspberry")[j],
                    [(x, 8.583), (x + 0.118, 8.583), (x + 0.35, 8.889), (x + 0.232, 8.889)],
                    -0.197,
                    0.197,
                    s,
                )
            for j in range(3):
                x = 5.337 + j * 0.146
                plate(
                    "raspberry" if j == 2 else "azure",
                    [
                        (x, 8.844),
                        (x + 0.073, 8.844),
                        (x + 0.181, 8.683 - j * 0.123),
                        (x + 0.108, 8.683 - j * 0.123),
                    ],
                    -0.207,
                    0.207,
                    s,
                )
            for j in range(6):
                block(
                    "raspberry" if j in (1, 2, 3) else "ceramic",
                    s * 5.879,
                    2.094 + j * 0.21,
                    0.145,
                    0.104,
                    -0.188,
                    0.188,
                )
        if i == 2:
            for j in range(5):
                x = s * (3.437 + j * 0.273)
                block("gold", x, 8.781, 0.163, 0.163, -0.204, 0.204, angle=pi / 4)
                block("warm", x, 8.781, 0.094, 0.094, -0.214, 0.214, angle=pi / 4)
            # Low-profile radial corner rosette and two strands of ivy.
            for x, y, r in ((s * 5.688, 8.611, 0.188), (s * 5.877, 4.612, 0.071)):
                wheel("brass", x, y, r, -0.207, 0.207, 10)
                wheel("glacier", x, y, r * 0.742, -0.215, 0.215, 10)
                wheel("bottle", x, y, r * 0.573, -0.222, 0.222, 10)
            for j in range(2):
                start_f = len(faces)
                vines(s * (5.288 + j * 0.188), 8.683, 0.114, 0.331 + 0.134 * j, 5, 0.111)
                # Duplicate on the opposite side with winding preserved.
                end_f = len(faces)
                for f in range(start_f, end_f):
                    polygon(
                        finishes[f], [(verts[k][0], verts[k][2], verts[k][1]) for k in reversed(faces[f])]
                    )
    finish(f"Rib{i}")


scarlet()
ion()
verdant()
for style in range(3):
    rib(style)

bpy.context.view_layer.update()
bpy.ops.export_scene.gltf(
    filepath=str(out), export_format="GLB", export_yup=True, export_animations=False, export_cameras=False
)
print("Built", out, out.stat().st_size)
