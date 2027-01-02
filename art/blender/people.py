"""New Meridian street cast. Run with Blender 5.3 from the repository root.

blender -b --factory-startup -P art/blender/people.py -- /path/to/human_base_meshes_bundle.blend
Append --proof /path/to/preview.png to render a costume check.

The pedestrian faces and hands use Blender Studio & community contributions,
Human Base Meshes 1.4.1 (CC0), collections Body Male/Female - Realistic.
https://www.blender.org/download/demo-files/#assets
https://mirror.blender.org/demo/asset-bundles/human-base-meshes/human-base-meshes-bundle-v1.4.1.zip
SHA256 811f43accbb31a88266d932f8f5563b2d13586fca0ba2693aad1f5fe582b3515.
Clothes, equipment, hair, armor, expressions, color painting and rigs authored here.
"""

import random
import sys
from math import copysign, cos, pi, sin, sqrt, tau
from pathlib import Path

import bpy
from mathutils import Euler, Vector
from mathutils.bvhtree import BVHTree

args = sys.argv[sys.argv.index("--") + 1 :]
root = Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
with bpy.data.libraries.load(str(Path(args[0]).resolve()), link=False) as (source, target):
    target.objects = ["GEO-body_female_realistic", "GEO-body_male_realistic"]

# Modeling space in millimeters, +Y looking forward. glTF exports this as -Z.
V = Vector


def clamp(a):
    return max(0.0, min(1.0, a))


def ease(x):
    v = clamp(x)
    return v * v * (3 - 2 * v)


def srgb(v):
    return (v / 255 / 12.92) if v < 11 else ((v / 255 + 0.055) / 1.055) ** 2.4


def paint(value, rough=0.62, metal=0.0, channel=0.0, light=0.0):
    color = tuple(srgb(int(value[i : i + 2], 16)) for i in (0, 2, 4))
    return color, (rough, metal, channel + light)


def shade(mat, factor):
    return tuple(t * factor for t in mat[0]), mat[1]


# z of _FINISH encodes positive light strength or a negative color region.
graphite = paint("272936", 0.44, 0.32)
night = paint("171921", 0.73)
leather = paint("382f34", 0.49)
rubber = paint("101117", 0.85)
steel = paint("697180", 0.35, 0.78)
silver = paint("c9d4d7", 0.28, 0.86)
ceramic = paint("c7c4b6", 0.44, 0.25)
sand = paint("b5a591", 0.56, 0.36, -1.0)
shell = paint("535055", 0.47, 0.55)
visor = paint("3e1514", 0.12, 0.65)
gold = paint("c98536", 0.28, 0.62)
strip = paint("e5ebdb", 0.53)
danger = paint("ff531f", 0.39, 0.15)
arc = paint("ff6530", 0.28, 0.25, light=3.2)
ice = paint("54f6ff", 0.31, 0.2, light=2.2)
denim = paint("29303c", 0.87)
weave = paint("42424b", 0.85)
dyed = paint("d5cdbd", 0.56, 0.08, -1.0)
cord = paint("79757a", 0.72)
face = paint("d89c77", 0.62, 0.0, -2.0)
lips = paint("a2483e", 0.53, 0.0, -2.0)
hair = paint("341d24", 0.56, 0.0, -3.0)
patch = paint("822426", 0.42, 0.3)
gloss = paint("15131e", 0.21, 0.35)
signal = paint("ff6a14", 0.6)
tape = paint("dfe8d2", 0.3, 0.15)
helmet = paint("f3bd22", 0.36, 0.1)
lamp = paint("fff1cf", 0.25, 0.1, light=3.0)
glove = paint("333a43", 0.8)
charcoal = paint("1d2028", 0.82)
velvet = paint("0f1016", 0.9)

# One sleeve from cuff to shoulder: height, half width, half depth, offset, forward.
SLEEVE = [
    (855, 43, 56, 39, 18),
    (896, 45, 58, 42, 17),
    (920, 56, 64, 41, 13),
    (951, 57, 64, 40, 10),
    (996, 58, 70, 39, 3),
    (1041, 61, 75, 37, 0),
    (1070, 62, 74, 36, -6),
    (1098, 63, 75, 32, -12),
    (1117, 61, 71, 32, -13),
    (1145, 60, 69, 29, -17),
    (1179, 62, 75, 27, -13),
    (1236, 66, 79, 23, -3),
    (1286, 73, 86, 15, 0),
    (1364, 80, 94, 7, 1),
    (1405, 81, 93, 0, 0),
    (1433, 70, 81, -5, 0),
    (1457, 52, 65, -14, 0),
    (1468, 31, 38, -26, 1),
    (1472, 14, 13, -31, 1),
]


# Where a mercenary's elbows and palms are while holding the rifle.
ELBOW = {1: (329, 226, 1201), -1: (-231, 293, 1185)}
PALM = {1: (117, 366, 1332), -1: (64, 541, 1351)}


class Person:
    """Indexed geometry with explicit skin influences and per-vertex PBR settings."""

    def __init__(self, kind, far):
        self.kind = kind
        self.far = far
        self.name = kind + ("Far" if far else "")
        self.merc = kind == "merc"
        self.femme = kind in ("courier", "executive")
        self.rng = random.Random(341)
        self.p, self.color, self.finish, self.influences, self.faces = [], [], [], [], []
        self.joints = {}
        self.bone = "body"
        self.eye = 1690 if self.merc else 1610 if self.femme else 1660
        self.shoulder = 210 if self.merc else 173 if self.femme else 196
        self.joint("body", (0, 0, 970), None)
        self.joint("head", (0, 23, self.eye - 96))
        for s, key in ((-1, "L"), (1, "R")):
            self.joint("leg" + key, (s * 97, 0, 920))
            self.joint("shin" + key, (s * 105, 24, 490), "leg" + key)
            self.joint("ankle" + key, (s * 111, 0, 91), "shin" + key)
            if not self.merc:
                self.joint("arm" + key, (s * self.shoulder, 0, 1404))
                self.joint("fore" + key, (s * (self.shoulder + 31), -9, 1115), "arm" + key)
        if self.merc:
            # Arms and rifle hang from one aiming joint, but can let go of it.
            self.joint("aim", (0, 0, 1430))
            self.joint("gun", (117, 366, 1332), "aim")
            for s, key in ((-1, "L"), (1, "R")):
                self.joint("arm" + key, (s * 213, 22, 1425), "aim")
                self.joint("fore" + key, ELBOW[s], "arm" + key)

    def joint(self, key, p, parent="body"):
        self.joints[key] = V(p) / 1000, parent

    def add(self, p, mat):
        bone = self.bone(p) if callable(self.bone) else self.bone
        self.influences.append({bone: 1} if isinstance(bone, str) else bone)
        self.p.append(tuple(v * 0.001 for v in p))
        self.color.append((*mat[0], 1.0))
        self.finish.append(mat[1])
        return len(self.p) - 1

    def join(self, a, b):
        n = len(a)
        for i in range(n):
            j = (i + 1) % n
            self.faces.append((a[i], a[j], b[j], b[i]))

    def loft(self, rows, mat, n=20, k=1.0, wrinkle=0, warp=None, cap=True):
        """Horizontal patterns (height, halfwidth, half-depth, center x, center y).
        k controls superellipse corner radius. Wrinkles displace both seam and shell.
        """
        if self.far:
            n = max(6, n // 2)
        exponent = lambda q: copysign(abs(q) ** k, q)
        last = None
        for l, row in enumerate(rows):
            z, w, d, x, y = (*row, 0, 0)[:5]
            ring = []
            for i in range(n):
                a = i * tau / n
                r = sin(a * 3 + z * 0.018) * 0.4 + cos(5 * a - z * 0.009) * 0.24 + sin(9 * a + z * 0.012) * 0.12
                crease = sin(2.2 * a + z * 0.09) * 0.55 + sin(a * 4 - 0.03 * z) * 0.45
                fade = 0 if l in (0, len(rows) - 1) else wrinkle
                u = V(
                    (
                        x + exponent(cos(a)) * (w + fade * r),
                        y + exponent(sin(a)) * (d + fade * (r + 0.7 * crease)),
                        z + fade * crease,
                    )
                )
                if warp:
                    u = warp(u, a, l)
                color = mat(u, a, l) if callable(mat) else mat
                ring.append(self.add(u, shade(color, 1 + fade * 0.015 * crease) if fade else color))
            if last:
                self.join(last, ring)
            elif cap:
                self.faces.append(ring[::-1])
            last = ring
        if cap:
            self.faces.append(last)

    def tube(self, points, r, mat, n=8, aspect=1.0, axis=None):
        pts = list(map(V, points))
        if self.far:
            n = max(4, n // 2)
        last = None
        for j, p in enumerate(pts):
            t = (pts[min(j + 1, len(pts) - 1)] - pts[max(j - 1, 0)]).normalized()
            if axis is None:
                axis = V((1, 0, 0)) if abs(t.x) < 0.9 else V((0, 1, 0))
            v = t.cross(V(axis)).normalized()
            u = v.cross(t).normalized()
            axis = u
            radius = r[j] if isinstance(r, (tuple, list)) else r
            ring = [
                self.add(p + radius * (u * cos(i * tau / n) + aspect * v * sin(i * tau / n)), mat)
                for i in range(n)
            ]
            if last:
                self.join(last, ring)
            else:
                self.faces.append(ring[::-1])
            last = ring
        self.faces.append(last)

    def orb(self, p, scale, mat, n=16, steps=9):
        x, y, z = p
        w, d, h = scale
        if self.far:
            steps = max(4, steps // 2)
        self.loft(
            [
                (z + h * sin(a), w * cos(a), d * cos(a), x, y)
                for a in [-1.54 + 3.08 * j / steps for j in range(steps + 1)]
            ],
            mat,
            n,
        )

    def box(self, p, size, mat, b=3, rot=(0, 0, 0)):
        w, d, h = (v * 0.5 for v in size)
        b = min(w * 0.65, d * 0.65, h * 0.7, b)
        m = Euler(rot).to_matrix()
        # Layered bevels with controlled normals on broad faces.
        last = None
        for z, a in (
            (-h, b),
            (-h + 0.22 * b, 0.35 * b),
            (-h + b, 0),
            (h - b, 0),
            (h - 0.22 * b, 0.35 * b),
            (h, b),
        ):
            if self.far and a:
                continue
            ring = []
            for i in range(4):
                for j in (0, 1):
                    theta = (i + j) * pi / 2
                    u = copysign(w - b, cos((i + 0.5) * pi / 2)) + (b - a + 0.01) * cos(theta)
                    v = copysign(d - b, sin((i + 0.5) * pi / 2)) + (b - a + 0.01) * sin(theta)
                    if self.far and j:
                        continue
                    ring.append(self.add(V(p) + m @ V((u, v, z)), mat))
            if last:
                self.join(last, ring)
            else:
                self.faces.append(ring[::-1])
            last = ring
        self.faces.append(last)

    def panel(self, poly, d, mat, b=3):
        # Convex front plates with swept side planes. Input is counterclockwise in XZ.
        pts = list(map(V, poly))
        ctr = sum(pts, V()) / len(pts)
        last = None
        if (pts[1] - pts[0]).cross(pts[2] - pts[1]).y < 0:
            pts.reverse()
        for z, g in ((-d, 0.96), (-b, 1.0), (0, 0.94), (0, 0.91)):
            ring = [self.add(ctr + (p - ctr) * g + V((0, z, 0)), mat) for p in pts]
            if last:
                self.join(last, ring)
            else:
                self.faces.append(ring[::-1])
            last = ring
        self.faces.append(last)

    def ambient(self, mesh):
        """Bake short-range self-shadowing to the static albedo before skinning."""
        if self.far:
            return
        tree = BVHTree.FromPolygons(self.p, self.faces)
        samples = 16
        directions = []
        for i in range(samples):
            phi = i * 2.399963
            r = sqrt((i + 0.5) / samples)
            directions.append(V((r * cos(phi), r * sin(phi), sqrt(1 - r * r))))
        for i, v in enumerate(mesh.vertices):
            if self.finish[i][2] > 0:
                continue
            start = v.co + v.normal * 0.0012
            basis = V((0, 0, 1)).rotation_difference(v.normal)
            occlusion = 0.0
            for d in directions:
                hit = tree.ray_cast(start, basis @ d, 0.136)[3]
                if hit is not None:
                    occlusion += 1 / (1 + 24 * hit)
            shade = max(0.16, 1 - 1.44 * occlusion / samples)
            self.color[i] = tuple(c * shade for c in self.color[i][:3]) + (1.0,)

    def bake(self):
        mesh = bpy.data.meshes.new(self.name)
        mesh.from_pydata(self.p, [], self.faces)
        mesh.update()
        mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
        self.ambient(mesh)
        obj = bpy.data.objects.new(self.name, mesh)
        scene.collection.objects.link(obj)
        col = mesh.color_attributes.new(name="Color", type="BYTE_COLOR", domain="POINT")
        for a, b in zip(col.data, self.color):
            a.color = b
        desc = mesh.attributes.new(name="_FINISH", type="FLOAT_VECTOR", domain="POINT")
        for a, b in zip(desc.data, self.finish):
            a.vector = b

        rig = bpy.data.armatures.new(self.name + "Rig")
        arm = bpy.data.objects.new(self.name + "Rig", rig)
        scene.collection.objects.link(arm)
        bpy.context.view_layer.objects.active = arm
        bpy.ops.object.mode_set(mode="EDIT")
        for key, (p, parent) in self.joints.items():
            bone = rig.edit_bones.new(key)
            bone.head = p
            bone.tail = p + V((0, 0, 0.075))
            if parent:
                bone.parent = rig.edit_bones[parent]
        bpy.ops.object.mode_set(mode="OBJECT")
        groups = {k: obj.vertex_groups.new(name=k) for k in self.joints}
        for i, weights in enumerate(self.influences):
            for key, w in weights.items():
                if w > 0:
                    groups[key].add([i], w, "REPLACE")
        obj.parent = arm
        obj.modifiers.new("Skin", "ARMATURE").object = arm
        print(self.name, len(mesh.vertices), "vertices", len(mesh.loop_triangles), "triangles")
        return obj, arm

    def portrait(self):
        f = self.femme
        z = self.eye
        self.bone = "head"
        self.loft([(z - 218, 58, 58, 0, 13), (z - 125, 54, 55, 0, 20), (z - 35, 49, 48, 0, 21)], face, 20)
        if self.far:
            self.orb((0, 34, z - 18), (84, 92, 108), face, 18)
            self.orb((0, 124, z - 22), (12, 15, 22), face, 10)
            self.box((0, 116, z - 66), (42, 11, 7), lips, 2)
            for s in (-1, 1):
                self.box(
                    (s * 30, 121, z + 1),
                    (36 if f else 55, 12, 10 if f else 24),
                    night if f else gloss,
                    4,
                    (0, 0, -s * 0.32),
                )
        else:
            base = target.objects[0 if f else 1].data
            # Tint lips, nostrils, ears and edge of eyelids on the facial topology.
            ids = {}
            for v in base.vertices:
                x, y, h = v.co * 1000
                h -= 1534.44 if f else 1573.70
                if h < -122:
                    continue
                u = abs(x)
                c = face
                if -y > 115:
                    lipdist = (u / 25) ** 2 + ((h + 71 + 0.075 * u) / 8) ** 2
                    if lipdist < 1.1:
                        c = shade(lips, (1.02 if f else 1.48) * (1.09 if h < -72 else 0.91))
                    elif -45 < h < -33 and 6 < u < 15:
                        c = shade(c, 0.50)
                    elif -9 < h < 11 and 15 < u < 50:
                        c = shade(c, 0.58 if f else 0.73)
                    elif self.kind == "engineer" and h < -49:
                        # A short beard, thinning out towards the cheekbones.
                        c = shade(hair, 1.5)
                    elif not f and h < -61:
                        c = shade(c, 0.8)
                    elif -43 < h < -11 and u > 27:
                        c = shade(c, 0.93)
                if u > 70:
                    c = shade(c, 0.8)
                # Sink the cut edge into the neck instead of leaving a visible lip.
                taper = 1 - 0.31 * ease((-h - 94) / 26)
                ids[v.index] = self.add((-x * taper, 20 + (-y - 36) * taper, z + h), c)
            for poly in base.polygons:
                if all(i in ids for i in poly.vertices):
                    self.faces.append(tuple(ids[i] for i in poly.vertices))
            for s in [-1, 1]:
                x = s * 32.88
                self.orb((x, 105.8, z), (12, 12, 12), paint("bdada4", 0.24))
                self.orb((x, 117, z), (6.45, 1.13, 6.45), paint("251920", 0.16), 16, 5)
                self.orb((x - 1.7, 118.1, z + 1.5), (1, 0.45, 1), strip, 6, 4)
                self.tube(
                    [
                        (s * 13, 126, z + 10),
                        (s * 20, 126, z + 11),
                        (s * 36, 121, z + 14),
                        (s * 44, 116, z + 15),
                        (s * 52, 109, z + 13),
                        (s * 60, 97, z + 8),
                    ],
                    [1, 3, 3.4, 2.8, 1.8, 0.4],
                    hair,
                    7,
                    1.18,
                )
                self.tube([(s * 71, 24, z - 17), (s * 75, 32, z - 37), (s * 79, 40, z - 50)], [4, 6, 3], steel, 8)
                self.box((s * 79, 42, z - 48), (5, 8, 16), ice, 1)
                # Thin articulated high-contrast telepresence glasses.
                if self.kind == "engineer":
                    continue
                if not f:
                    self.panel(
                        [
                            (s * 7, 138, z - 4),
                            (s * 17, 136, z - 15),
                            (s * 41, 128, z - 15),
                            (s * 59, 112, z - 7),
                            (s * 64, 106, z + 10),
                            (s * 12, 139, z + 10),
                        ],
                        6,
                        gloss,
                        1,
                    )
                    self.tube(
                        [
                            (s * 59, 111, z - 7),
                            (s * 64, 107, z + 10),
                            (s * 78, 66, z + 11),
                            (s * 80, 30, z + 4),
                            (s * 78, 10, z - 15),
                        ],
                        2.8,
                        steel,
                        7,
                    )
                    self.tube([(s * 36, 128, z - 12), (s * 48, 123, z - 11), (s * 57, 115, z - 6)], 1, ice, 5)
                else:
                    self.tube(
                        [(s * 50, 104, z - 4), (s * 59, 101, z - 10), (s * 64, 91, z - 18)], 1.2, graphite, 6
                    )
                    self.tube([(s * 54, 104, z - 10), (s * 59, 100, z - 13)], 1.4, ice, 6)
            if self.kind == "local":
                self.box((0, 138, z + 6), (34, 9, 8), silver, 2)
        if self.kind == "engineer":
            return self.hardhat()
        if self.kind == "executive":
            return self.bob()
        # Scalp, swept side locks, part and bun. Hair edges fade into the temples.
        dark = shade(hair, 0.52)
        self.loft(
            [
                (z - 90, 44, 38, 0, -18),
                (z - 67, 63, 61, 0, -17),
                (z - 19, 77, 77, 0, -9),
                (z + 20, 81, 94, 0, 4),
                (z + 52, 83, 108, 0, 15),
                (z + 85, 72, 91, 0, 21),
                (z + 108, 48, 57, 0, 32),
                (z + 118, 13, 17, 0, 28),
            ],
            dark,
            26,
            1,
            2,
        )
        if f:
            self.orb((0, -56, z + 91), (66, 63, 64), dark, 22, 11)
            self.orb((0, -30, z + 68), (60, 43, 58), gold, 18)
        if self.far:
            return
        for i in range(-11, 12):
            t = i / 11
            x = 74 * t
            c = shade(hair, self.rng.uniform(0.68, 2.1))
            if f:
                path = [
                    (x, 119 - 41 * abs(t) ** 2, z + 54 - 31 * t * t),
                    (x * 1.04, 96 - 17 * t * t, z + 86 - 26 * t * t),
                    (x * 0.95, 60, z + 111 - 41 * t * t),
                    (x * 0.84, 8, z + 123 - 30 * t * t),
                    (x * 0.61, -36, z + 93 - 18 * t * t),
                ]
                self.tube(path, [0.8, 8, 10, 9, 4], c, 7)
                self.tube(
                    [
                        (x * 0.66, -27, z + 107),
                        (x * 0.80, -66, z + 153 - 40 * t * t),
                        (x * 0.6, -103, z + 137 - 22 * t * t),
                        (x * 0.36, -119, z + 79),
                    ],
                    [5, 10, 12, 4],
                    c,
                    7,
                )
            else:
                path = [
                    (x * 1.02 - 7, 123 - 45 * abs(t) ** 2, z + 52 - 35 * t * t),
                    (x, 113 - 31 * t * t, z + 98 - 52 * t * t),
                    (x * 0.93 + 10, 84 - 18 * t * t, z + 125 - 57 * t * t),
                    (x * 0.8 + 14, 38, z + 134 - 52 * t * t),
                    (x * 0.62 + 22, -25, z + 110 - 42 * t * t),
                    (x * 0.46 + 25, -61, z + 65 - 32 * t * t),
                ]
                self.tube(path, [2, 8, 11, 12, 7, 0.5], c, 8)
        for s in (-1, 1):
            for i in range(11):
                u = i / 10
                self.tube(
                    [
                        (s * (65 + 8 * u), 83 - 50 * u, z + 7 - 20 * u),
                        (s * (76 + 4 * u), 65 - 37 * u, z + 38 - 23 * u),
                        (s * 79, 23 - 21 * u, z + 58 - 31 * u),
                        (s * 65, -32, z + 54 - 20 * u),
                        (s * 32, -55, z + 26 - 24 * u),
                    ],
                    [0.6, 6, 8, 7, 3],
                    shade(hair, self.rng.uniform(0.55, 1.43)),
                    7,
                )
            if f:
                self.tube(
                    [
                        (s * 52, 89, z + 67),
                        (s * 66, 100, z + 15),
                        (s * 64, 102, z - 23),
                        (s * 70, 84, z - 65),
                        (s * 70, 79, z - 88),
                    ],
                    [8, 5, 4, 2, 0.2],
                    hair,
                    6,
                )
        if f:
            # Asymmetric copper bang.
            for i in range(7):
                self.tube(
                    [
                        (-36 - i * 3, 85, z + 81),
                        (1 - i * 2, 122, z + 81 - i * 4),
                        (45, 110, z + 55 - i * 3),
                        (63 + i, 89, z + 25 - i * 3),
                        (66 + i, 74, z - 5),
                    ],
                    [3, 6, 6, 5, 0.4],
                    shade(patch, 0.35 + i * 0.15),
                    7,
                )

    def skin(self):
        return glove if self.kind == "engineer" else face

    def hands(self, s, key):
        f = self.femme
        self.bone = "fore" + key
        x = (self.shoulder + 40) * s
        if self.far:
            self.orb((x, 35, 808), (32, 49, 90), self.skin(), 12, 7)
            return
        ids = {}
        base = target.objects[0 if f else 1].data
        for v in base.vertices:
            a, b, h = v.co * 1000
            if -s * a < 265 or h < 620 or h > (912 if f else 931):
                continue
            dz = h - (884 if f else 897)
            # Record the relaxed wrist in the long axis of the fitted jacket sleeve.
            dx = abs(a) - (331 if f else 371) + (0.45 if f else 0.31) * dz
            dy = -b - (20 if f else 56) + 0.34 * dz
            ids[v.index] = self.add((x + s * (dx - 0.00064 * dz * dz), dy + 18, 865 + dz), self.skin())
        for poly in base.polygons:
            if all(i in ids for i in poly.vertices):
                self.faces.append(tuple(ids[i] for i in poly.vertices))
        if self.kind == "engineer":
            return
        self.box((x + s * 25, 12, 826), (7, 37, 46), leather)
        self.box((x + s * 30, 14, 827), (5, 28, 12), gold)

    def legs(self):
        m, f = self.merc, self.femme
        fabric = {"merc": weave, "executive": velvet, "engineer": shade(dyed, 0.36)}.get(self.kind, denim)
        self.bone = "body"
        self.loft(
            [
                (795, 95, 62, 0, -15),
                (826, 152, 102, 0, -18),
                (873, 180, 124, 0, -12),
                (947, 173, 116),
                (995, 151, 106),
            ],
            fabric,
            22,
            0.85,
        )
        for s, key in [(-1, "L"), (1, "R")]:
            u = 1.11 if m else 0.92 if f else 1.0

            def bind(p, key=key):
                hip = ease((p[2] - 812) / 136)
                knee = ease((p[2] - 406) / 157)
                ankle = ease((p[2] - 70) / 99)
                return {"leg" + key: knee - hip, "body": hip, "shin" + key: ankle - knee, "ankle" + key: 1 - ankle}

            self.bone = bind
            dims = [
                (119, 53, 61, 111, 2),
                (157, 59, 65, 111, 1),
                (165, 54, 61, 113, 0),
                (178, 61, 70, 111, 2),
                (195, 57, 63, 111, 2),
                (205, 60, 66, 111, 0),
                (229, 56, 62, 111, -3),
                (262, 59, 62, 114, -4),
                (305, 67, 71, 114, -5),
                (357, 72, 78, 113, -3),
                (400, 68, 71, 112, 7),
                (425, 65, 62, 109, 14),
                (446, 71, 75, 107, 20),
                (461, 66, 67, 105, 22),
                (480, 66, 72, 105, 24),
                (499, 72, 71, 104, 24),
                (515, 69, 75, 103, 23),
                (530, 70, 72, 102, 21),
                (549, 72, 78, 101, 19),
                (576, 73, 82, 101, 16),
                (635, 82, 94, 100, 10),
                (697, 85, 102, 99, 6),
                (752, 89, 109, 97, 0),
                (780, 91, 111, 95, -5),
                (799, 87, 106, 94, -9),
                (821, 94, 110, 91, -10),
                (846, 96, 113, 88, -15),
                (886, 88, 107, 84, -14),
                (921, 76, 89, 82, -8),
                (947, 58, 79, 81, -4),
            ]
            self.loft(
                [(z, w * u, d * u, s * x, y) for z, w, d, x, y in dims[:: 3 if self.far else 1]],
                fabric,
                18,
                0.96,
                3 if f else 7,
            )
            if not self.far:
                self.tube([(s * (x + w * u), y + 7, z) for z, w, d, x, y in dims[2:-3]], 2, cord, 5)
                self.bone = "leg" + key
                x = s * (99 + u * 83)
                if m or not f:
                    self.box((x, 14, 676), (45, 135, 141), shade(fabric, 1.26), 12, (0.12, 0, 0))
                    self.box((x + 23 * s, 10, 718), (11, 143, 52), night, 5, (0.12, 0, 0))
                    self.box((x + 29 * s, 10, 724), (8, 63, 12), sand, 2, (0.12, 0, 0))
                if m or self.kind == "courier":
                    self.loft(
                        [(575, 77 * u, 88 * u, 102 * s, 14), (608, 81 * u, 95 * u, 101 * s, 10)], night, 16, 0.95
                    )
                    self.box((x, 32, 594), (16, 31, 34), steel, 4)
                    self.box((x + s * 3, 32, 594), (18, 23, 19), night, 4)
                if m:
                    self.loft([(741, 110, 137, 98 * s, 1), (779, 112, 137, 96 * s, -4)], rubber, 20)
                    self.box((x + 9 * s, 3, 760), (13, 60, 40), gold)
                    self.bone = "shin" + key
                    self.box((s * 106, 90, 470), (134, 48, 159), rubber, 18)
                    self.loft(
                        [
                            (395, 49, 37, s * 106, 101),
                            (432, 75, 44, s * 106, 104),
                            (507, 78, 47, s * 106, 105),
                            (545, 63, 41, s * 105, 104),
                            (558, 54, 39, s * 105, 99),
                        ],
                        sand,
                        12,
                        0.67,
                    )
                    self.box((s * 106, 153, 488), (87, 11, 41), shell, 5)
                    self.box((s * 106, 160, 487), (52, 5, 8), danger, 1)
                    self.loft(
                        [
                            (204, 43, 32, s * 111, 54),
                            (237, 56, 39, s * 111, 57),
                            (332, 66, 48, s * 111, 58),
                            (384, 63, 43, s * 111, 65),
                        ],
                        shell,
                        12,
                        0.74,
                    )
                    for z in (246, 357):
                        self.loft([(z, 88, 103, s * 111, 9), (z + 21, 88, 105, s * 111, 9)], night, 16)
                        self.box((s * 198, 6, z + 9), (14, 35, 23), steel)
            # Segmented street boot with side tabs, articulated ankle, raised toe.
            self.bone = "ankle" + key
            x = s * 111

            def pattern(rows, c, x=x):
                self.loft(
                    [(z, w, d, x, y) for z, w, d, y in rows],
                    c,
                    16,
                    0.73,
                    0,
                    lambda p, a, l: p + V((0, 0, 12 * clamp((p.y - 141) / 54) ** 2)),
                )

            pattern([(1, 57, 134, 60), (9, 62, 144, 60), (32, 64, 147, 60), (39, 60, 144, 60)], rubber)
            pattern([(30, 63, 146, 60), (44, 64, 146, 60), (50, 63, 145, 60)], graphite if m else strip)
            pattern(
                [
                    (47, 59, 143, 61),
                    (63, 59, 140, 61),
                    (75, 58, 134, 59),
                    (86, 55, 116, 48),
                    (112, 53, 88, 21),
                    (145, 55, 71, 5),
                    (173, 58, 73, 3),
                ],
                night if f else leather,
            )
            if not self.far:
                pattern([(143, 60, 78, 2), (161, 63, 81, 2)], shell if m else dyed)
                self.box((x + 61 * s, 15, 152), (9, 31, 20), steel)
                for j in range(4):
                    self.tube(
                        [
                            (x - 43, 89 + j * 15, 105 - j * 8),
                            (x, 85 + j * 15, 123 - j * 9),
                            (x + 43, 89 + j * 15, 105 - j * 8),
                        ],
                        3.5,
                        cord,
                        5,
                    )
                for j in range(4):
                    self.box(
                        (x + s * 57, 13 + j * 13, 72 + j * 2), (6, 7, 39), gold if m else dyed, 2, (-0.6, 0, 0)
                    )

    def jacket(self):
        f = self.femme
        self.bone = "body"
        # Soft-shell cropped courier jacket vs. long waterproof street parka.
        if f:
            self.loft(
                [
                    (920, 162, 117),
                    (980, 154, 110),
                    (1010, 144, 102),
                    (1070, 131, 103),
                    (1170, 154, 114),
                    (1240, 156, 112),
                ],
                night,
                24,
                1,
                4,
            )
            self.loft([(933, 189, 136), (985, 181, 134)], graphite, 22)
            self.box((0, 137, 962), (82, 12, 37), silver, 4)
            self.box((0, 144, 962), (62, 5, 21), night, 2)
            pattern = [
                (1057, 152, 119, 0, 6),
                (1075, 154, 120, 0, 7),
                (1100, 159, 119, 0, 10),
                (1121, 156, 123, 0, 11),
                (1131, 151, 117, 0, 8),
                (1156, 163, 129, 0, 9),
                (1182, 165, 133, 0, 12),
                (1224, 164, 140, 0, 14),
                (1274, 173, 147, 0, 14),
                (1301, 172, 143, 0, 13),
                (1339, 179, 133, 0, 10),
                (1344, 181, 132, 0, 10),
                (1390, 185, 112, 0, 7),
                (1426, 179, 104, 0, 0),
                (1451, 119, 94, 0, 1),
                (1461, 72, 74),
            ]
        else:
            pattern = [
                (790, 221, 180, 0, -6),
                (806, 221, 177, 0, -6),
                (819, 218, 171, 0, -8),
                (838, 217, 166, 0, -9),
                (866, 212, 157, 0, -8),
                (904, 200, 142, 0, -5),
                (946, 197, 138, 0, 0),
                (992, 187, 135, 0, 1),
                (1030, 180, 138, 0, 3),
                (1056, 181, 137, 0, 9),
                (1088, 186, 139, 0, 6),
                (1114, 179, 129, 0, 6),
                (1170, 180, 130, 0, 3),
                (1226, 189, 142, 0, 6),
                (1260, 206, 151, 0, 6),
                (1295, 208, 154, 0, 5),
                (1344, 207, 142, 0, 4),
                (1349, 209, 141, 0, 4),
                (1422, 190, 122),
                (1454, 170, 112),
                (1483, 89, 88),
            ]

        def base(p, a, l):
            if l < 2 and f and not self.far:
                return night
            if p.z < 988 and not f:
                return shade(dyed, 0.5)
            if l >= (11 if f else 17) and not self.far:
                return graphite
            return dyed

        def tail(p):
            if p.z >= 900:
                return "body"
            # Leg influences keep the bottom of the long coat over the thighs.
            bias = ease(abs(p.x) / 100) * ease((908 - p.z) / 100) * 0.72
            return {"body": 1 - bias, ("legR" if p.x > 0 else "legL"): bias}

        if not f:
            self.bone = tail
        self.loft(pattern[:: 2 if self.far else 1], base, 28, 0.92, 6)
        self.bone = "body"
        if not self.far:
            # Irregular zipper track, metal pull and concealed placket.
            ys = [(x[0], x[2] + (x[4] if len(x) == 5 else 0) + 6) for x in pattern]
            for s in (-1, 1):
                self.tube([(s * 6, y, z) for z, y in ys], 5, graphite, 6)
                self.tube([(s * 9, y + 2, z) for z, y in ys], 1.8, steel, 5)
                self.tube([(s * 68, 139, 1379), (s * 126, 117, 1379), (s * 174, 77, 1379)], 4, strip, 6)
                if f:
                    self.tube([(s * 105, 139, 1216), (s * 65, 144, 1164), (s * 51, 133, 1100)], 4, night, 6)
                else:
                    self.tube([(s * 133, 110, 1072), (s * 115, 121, 1008), (s * 89, 131, 944)], 8, night, 7)
                    self.box((s * 132, 114, 1063), (14, 8, 42), steel, 3, (0, 0, -s * 0.25))
            for z, y in ys[::2]:
                self.box((0, y + 5, z), (8, 5, 4), silver, 1)
            self.box((0, 142, 1370), (13, 8, 45), silver, 3)
            # Double-stitched bias-cut shoulder seams, sleeve attachment and tape.
            for s in [-1, 1]:
                edge = (
                    [
                        (s * 164, 74, 1350),
                        (s * 141, 103, 1349),
                        (s * 94, 130, 1348),
                        (s * 57, 140, 1346),
                        (s * 12, 144, 1346),
                    ]
                    if f
                    else [
                        (s * 177, 92, 1340),
                        (s * 147, 112, 1340),
                        (s * 100, 137, 1340),
                        (s * 57, 145, 1338),
                        (s * 12, 150, 1338),
                    ]
                )
                self.tube(edge, 4, night, 6)
                self.tube([(x, y + 2, z - 6) for x, y, z in edge], 1.4, cord, 5)
                if not f:
                    self.box((s * 97, 146, 1287), (113, 19, 101), shade(dyed, 0.61), 7, (0, 0, -0.30 * s))
                    self.box((s * 99, 155, 1317), (121, 22, 48), shade(dyed, 0.76), 6, (0, 0.05, -0.30 * s))
                    self.box((s * 131, 153, 1302), (19, 16, 12), silver, 2, (0, 0, -0.30 * s))
                else:
                    self.tube(
                        [(s * 145, 82, 1168), (s * 130, 111, 1210), (s * 108, 137, 1252), (s * 92, 148, 1284)],
                        3,
                        shade(dyed, 0.54),
                        6,
                    )
                    self.box((s * 68, 155, 1280), (68, 12, 28), rubber, 3, (0, 0, -s * 0.22))
                    for j in range(3):
                        self.box(
                            (s * (49 + 13 * j), 165 - 3 * j, 1280),
                            (6, 5, 16),
                            ice if j == 0 else strip,
                            1,
                            (0, s * 0.32, -s * 0.22),
                        )
            if not f:
                self.box((96, 169, 1313), (80, 9, 32), night, 4, (0, 0, -0.3))
                for j in range(4):
                    self.box(
                        (75 + j * 14, 181 - j * 4, 1313),
                        (6, 4, 15),
                        danger if j == 3 else strip,
                        1,
                        (0, 0.33, -0.3),
                    )
                for s in (-1, 1):
                    self.tube(
                        [
                            (s * 12, -165, 796),
                            (s * 12, -162, 835),
                            (s * 12, -149, 909),
                            (s * 11, -140, 1001),
                            (s * 10, -136, 1126),
                            (s * 9, -149, 1290),
                        ],
                        3,
                        shade(dyed, 0.38),
                        6,
                    )
                self.box((0, -150, 1264), (203, 25, 77), night, 7)
                self.box((0, -165, 1264), (178, 6, 56), shade(dyed, 0.74), 4)
                for j in range(8):
                    self.box((-63 + j * 18, -169, 1265), (9, 4, 25), strip if j < 5 else night, 1, (0, -0.38, 0))
        # Padded open collar and folded hood.
        self.loft(
            [
                (1340, 121, 88, 0, -78),
                (1390, 158, 107, 0, -57),
                (1463, 151, 114, 0, -23),
                (1490, 135, 101, 0, -18),
                (1495, 92, 77, 0, -19),
            ],
            night,
            25,
            0.93,
            7,
        )
        # The local's insulated neck seal is high enough to meet the longer neck.
        if not f:
            self.loft(
                [(1442, 90, 87, 0, 12), (1512, 85, 80, 0, 10), (1545, 72, 69, 0, 13), (1549, 64, 62, 0, 13)],
                night,
                22,
                0.98,
            )
            for j in range(4):
                self.loft(
                    [
                        (1499 + j * 11, 87 - j * 3, 85 - j * 3, 0, 14),
                        (1506 + j * 11, 87 - j * 3, 85 - j * 3, 0, 14),
                    ],
                    graphite,
                    22,
                )
        self.loft(
            [
                (1373, 149, 126, 0, 10),
                (1414, 140, 126, 0, 10),
                (1451, 130, 129, 0, 10),
                (1482, 128, 125, 0, 10),
                (1491, 127, 125, 0, 10),
                (1496, 117, 117, 0, 10),
                (1491, 96, 99, 0, 8),
            ],
            dyed,
            26,
            0.97,
            1,
            lambda p, a, l: p + V((0, 0, (25 if not f else 0) - clamp((sin(a) - 0.55) * 2) * 47)),
        )
        if not self.far:
            self.box((0, 145, 1440 if f else 1463), (31, 29, 21), night, 2)
            self.box((0, 161, 1440 if f else 1463), (17, 6, 7), ice, 1)
        for s, key in [(-1, "L"), (1, "R")]:

            def sleeve(p, key=key):
                elbow = ease((p[2] - 1038) / 156)
                return {"arm" + key: elbow, "fore" + key: 1 - elbow}

            self.bone = sleeve
            x = self.shoulder
            dims = [
                (855, 43, 56, 39, 18),
                (872, 42, 56, 40, 18),
                (896, 45, 58, 42, 17),
                (910, 60, 66, 43, 17),
                (920, 61, 68, 41, 13),
                (937, 54, 67, 41, 11),
                (951, 59, 65, 40, 10),
                (975, 57, 74, 41, 7),
                (996, 59, 71, 39, 3),
                (1041, 64, 79, 37, 0),
                (1070, 65, 75, 36, -6),
                (1084, 59, 73, 34, -11),
                (1098, 66, 79, 32, -12),
                (1117, 63, 72, 32, -13),
                (1134, 62, 75, 31, -15),
                (1145, 61, 69, 29, -17),
                (1162, 69, 75, 29, -16),
                (1179, 61, 76, 27, -13),
                (1236, 67, 80, 23, -3),
                (1247, 69, 81, 22, -3),
                (1278, 74, 85, 17, 0),
                (1286, 76, 88, 15, 0),
                (1364, 82, 96, 7, 1),
                (1405, 83, 94, 0, 0),
                (1433, 71, 82, -5, 0),
                (1457, 53, 66, -14, 0),
                (1468, 31, 38, -26, 1),
                (1472, 14, 13, -31, 1),
            ]

            def garment(p, a, l):
                if (l < 3 or l > 22) and not self.far:
                    return graphite
                if 19 <= l <= 20:
                    return strip if f else shade(dyed, 0.42)
                return dyed

            self.loft(
                [(z, w, d, s * (x + off), y) for z, w, d, off, y in dims[:: 3 if self.far else 1]],
                garment,
                16,
                1,
                9,
            )
            if not self.far:
                self.bone = "arm" + key
                self.box((s * (x + 87), -2, 1307), (13, 88, 94), graphite, 6, (0.02, -s * 0.1, 0))
                self.box((s * (x + 95), 0, 1307), (9, 74, 78), leather, 4)
                self.box((s * (x + 101), 0, 1307), (5, 38, 38), danger if f else dyed, 2, (0.785, 0, 0))
                self.box((s * (x + 105), 0, 1307), (5, 24, 24), night, 2, (0.785, 0, 0))
                self.bone = "fore" + key
                self.box((s * (x + 93), 21, 964), (18, 58, 93), night, 7, (0.11, 0, 0))
                self.box((s * (x + 103), 22, 963), (5, 36, 65), steel, 2, (0.11, 0, 0))
                self.box((s * (x + 107), 20, 965), (5, 31, 48), gloss, 2, (0.11, 0, 0))
                self.box((s * (x + 110), 20, 965), (4, 21, 8), ice, 1)
            self.hands(s, key)
        self.bone = "body"
        if f:
            self.box((0, -188, 1220), (326, 198, 411), night, 45, (0.05, 0, 0))
            self.box((0, -255, 1224), (311, 134, 369), dyed, 30, (0.05, 0, 0))
            self.box((0, -320, 1220), (216, 25, 199), graphite, 12)
            self.box((0, -334, 1220), (97, 12, 97), strip, 4, (0, 0.785, 0))
            self.box((0, -341, 1220), (62, 8, 62), dyed, 3, (0, 0.785, 0))
            if not self.far:
                self.box((0, -350, 1220), (31, 7, 31), ice, 2, (0, 0.785, 0))
                for z in [1108, 1331]:
                    self.box((0, -333, z), (241, 11, 7), cord, 2)
                for j in range(4):
                    self.box((0, -319, 1074 + j * 7), (108, 12, 4), graphite, 1)
                for s in [-1, 1]:
                    self.box((s * 130, -313, 1218), (27, 32, 279), night, 7)
                    self.box((s * 130, -334, 1231), (9, 10, 84), strip, 2)
                    self.box((s * 155, -225, 1203), (36, 107, 197), graphite, 9)
                    self.box((s * 174, -225, 1259), (17, 91, 48), night, 6)
                    self.box((s * 182, -218, 1241), (11, 35, 22), steel, 3)
            for s in (-1, 1):
                pts = [
                    (s * 119, -221, 1365),
                    (s * 112, -136, 1443),
                    (s * 110, -61, 1476),
                    (s * 124, 25, 1458),
                    (s * 123, 96, 1415),
                    (s * 118, 135, 1329),
                    (s * 120, 143, 1249),
                    (s * 134, 106, 1178),
                    (s * 167, 7, 1128),
                    (s * 158, -134, 1102),
                ]
                self.tube(pts, 19, night, 8, 0.49)
                if not self.far:
                    self.tube([(x, y + 5, z + 8) for x, y, z in pts], 3, strip, 6)
                    self.box((s * 118, 147, 1297), (47, 19, 52), silver, 5)
                    self.box((s * 118, 157, 1297), (35, 8, 32), night, 4)
                    self.box((s * 107, -304, 1376), (49, 28, 18), ice, 4)
                    self.box((s * 102, -264, 1055), (27, 124, 32), rubber, 7)
        else:
            self.tube(
                [
                    (-154, -104, 1412),
                    (-153, 0, 1450),
                    (-138, 92, 1417),
                    (-98, 146, 1342),
                    (-43, 168, 1256),
                    (38, 145, 1141),
                    (155, 102, 1034),
                    (183, -29, 983),
                    (99, -109, 1064),
                    (-61, -153, 1267),
                    (-154, -104, 1412),
                ],
                22,
                night,
                8,
                0.45,
                axis=(0.9, 0, 0.55),
            )
            self.box((130, 118, 1013), (146, 85, 194), leather, 19, (0, -0.44, -0.39))
            self.box((147, 158, 1058), (147, 25, 66), night, 14, (0, -0.44, -0.39))
            self.box((159, 172, 1040), (50, 14, 21), gold, 5, (0, -0.44, -0.39))
            self.box((-66, 170, 1286), (53, 18, 76), steel, 6, (0, -0.55, 0))
            self.box((-66, 181, 1286), (39, 13, 43), night, 5, (0, -0.55, 0))
            self.box((-66, 190, 1284), (26, 6, 7), ice, 1, (0, -0.55, 0))

    def helmet(self):
        self.bone = "head"
        self.loft(
            [
                (1490, 72, 79, 0, 19),
                (1540, 78, 84, 0, 25),
                (1589, 87, 89, 0, 24),
                (1650, 90, 104, 0, 23),
                (1700, 91, 110, 0, 24),
                (1770, 64, 84, 0, 26),
            ],
            rubber,
        )
        self.loft(
            [
                (1597, 76, 79, 0, 35),
                (1634, 94, 108, 0, 37),
                (1670, 107, 123, 0, 27),
                (1716, 107, 126, 0, 26),
                (1764, 98, 111, 0, 17),
                (1800, 61, 81, 0, 16),
                (1816, 33, 38, 0, 15),
            ],
            graphite,
            24,
            0.8,
        )
        self.loft(
            [
                (1638, 98, 115, 0, 36),
                (1654, 104, 128, 0, 34),
                (1689, 109, 134, 0, 34),
                (1705, 109, 129, 0, 28),
                (1719, 100, 113, 0, 31),
            ],
            visor,
            26,
            0.71,
        )
        self.loft(
            [
                (1703, 119, 141, 0, 29),
                (1717, 122, 143, 0, 30),
                (1740, 116, 133, 0, 24),
                (1768, 109, 126, 0, 19),
                (1797, 94, 111, 0, 15),
                (1817, 68, 81, 0, 14),
                (1826, 33, 50, 0, 14),
                (1828, 11, 14, 0, 11),
            ],
            sand,
            24,
            0.83,
            0,
            lambda p, a, l: p - V((0, 0, 5 * max(0, sin(a)) * (1 - l * 0.1))),
        )
        self.loft(
            [
                (1568, 42, 52, 0, 95),
                (1583, 57, 61, 0, 98),
                (1625, 78, 68, 0, 96),
                (1651, 71, 69, 0, 103),
                (1677, 40, 45, 0, 119),
            ],
            shell,
            12,
            0.7,
        )
        self.box((0, 159, 1619), (78, 33, 61), night, 8, (-0.25, 0, 0))
        if not self.far:
            for i in range(5):
                self.box((0, 171 + i * 3, 1596 + i * 11), (57 - i * 2, 6, 4), steel, 1)
            self.box((0, 163, 1732), (70, 24, 51), graphite, 5, (0.28, 0, 0))
            self.box((0, 177, 1733), (53, 17, 38), steel, 4, (0.28, 0, 0))
            self.box((0, 186, 1733), (40, 13, 22), night, 4, (0.28, 0, 0))
            self.box((0, 192, 1733), (31, 7, 6), arc)
            self.tube(
                [
                    (0, 140, 1769),
                    (0, 121, 1790),
                    (0, 73, 1824),
                    (0, 20, 1833),
                    (0, -47, 1812),
                    (0, -90, 1777),
                    (0, -108, 1735),
                ],
                13,
                graphite,
                8,
                0.5,
            )
        for s in (-1, 1):
            self.panel(
                [
                    (s * x, y, h)
                    for x, y, h in [
                        (47, 160, 1599),
                        (69, 144, 1582),
                        (103, 83, 1646),
                        (103, 73, 1679),
                        (88, 126, 1655),
                        (71, 151, 1635),
                    ]
                ],
                23,
                sand,
            )
            self.tube(
                [
                    (s * 13, 170, 1677),
                    (s * 38, 168, 1681),
                    (s * 69, 160, 1687),
                    (s * 98, 129, 1691),
                    (s * 111, 71, 1695),
                ],
                [3, 5, 5, 3, 2],
                arc,
                8,
            )
            self.tube([(s * 92, 18, 1679), (s * 124, 18, 1679)], 54, rubber, 16)
            self.tube([(s * 116, 18, 1679), (s * 132, 18, 1679)], 44, shell, 12)
            if self.far:
                continue
            self.tube([(s * 127, 18, 1679), (s * 136, 18, 1679)], 33, night, 12)
            self.tube([(s * 129, 18, 1679), (s * 137, 18, 1679)], 20, steel, 10)
            for j in range(3):
                self.box((s * 139, 17, 1669 + j * 10), (5, 18, 5), danger, 1)
                self.box(
                    (s * (75 + j * 8), 123 - j * 12, 1757 + j * 5),
                    (10, 13, 38),
                    graphite,
                    3,
                    (0.47, s * 0.19, -s * 0.6),
                )
            self.tube(
                [
                    (s * 93, 72, 1713),
                    (s * 106, 44, 1744),
                    (s * 103, -4, 1761),
                    (s * 94, -48, 1759),
                    (s * 72, -80, 1726),
                ],
                10,
                steel,
                7,
            )
            self.tube([(s * 48, 137, 1621), (s * 80, 155, 1621)], 20, night, 12)
            self.tube([(s * 76, 152, 1621), (s * 85, 157, 1621)], 15, steel, 12)
            self.tube([(s * 81, 155, 1621), (s * 87, 159, 1621)], 10, rubber, 12)
            self.tube(
                [(s * 119, -8, 1661), (s * 121, -32, 1610), (s * 94, -40, 1560), (s * 90, -76, 1510)], 6, night, 7
            )
        self.tube([(-114, -5, 1716), (-128, -25, 1833)], 4, night, 7)

    def vest(self):
        self.bone = "body"
        self.loft(
            [
                (945, 176, 130),
                (983, 181, 129),
                (1024, 171, 128),
                (1082, 169, 121),
                (1140, 182, 127),
                (1241, 199, 135),
                (1323, 222, 149),
                (1412, 224, 133),
                (1463, 202, 116),
                (1502, 130, 96),
                (1513, 70, 70),
            ],
            night,
            22,
            0.88,
            5,
        )
        for z, w in [(1036, 176), (1090, 181), (1144, 190), (1198, 201)]:
            self.loft(
                [(z - 15, w - 14, 132), (z, w, 151), (z + 29, w, 151), (z + 40, w - 9, 143)], shell, 16, 0.65
            )
        self.loft([(935, 191, 134), (951, 200, 143), (1003, 201, 145), (1011, 190, 143)], rubber, 18, 0.81)
        self.box((0, 146, 973), (112, 20, 63), steel, 5)
        self.box((0, 159, 973), (91, 14, 46), night)
        self.box((0, 168, 973), (50, 9, 9), danger)
        self.loft(
            [
                (1221, 181, 139),
                (1251, 204, 146),
                (1353, 213, 150),
                (1428, 201, 137),
                (1473, 157, 124),
                (1506, 129, 113),
            ],
            graphite,
            20,
            0.71,
        )
        self.loft(
            [(1430, 146, 131), (1465, 138, 129), (1537, 124, 125), (1543, 117, 116), (1546, 93, 96)],
            shell,
            18,
            0.8,
        )
        for i in range(3):
            z = 1466 + i * 23
            self.loft(
                [
                    (z, 144 - i * 4, 138 - i * 3),
                    (z + 5, 146 - i * 4, 140 - i * 3),
                    (z + 15, 142 - i * 4, 137 - i * 3),
                ],
                night,
                22,
                0.8,
            )
        self.loft([(1531, 128, 129), (1544, 124, 130), (1552, 114, 114), (1552, 87, 89)], night, 18, 0.82)
        self.box((0, -185, 1305), (341, 146, 373), shell, 32, (0.07, 0, 0))
        self.box((0, -250, 1317), (280, 74, 282), sand, 23)
        self.box((0, -295, 1310), (179, 27, 222), night, 11)
        for j in range(5):
            self.box((0, -311, 1345 - j * 25), (139, 19, 14), steel)
        self.box((0, -312, 1381), (108, 10, 14), arc)
        if not self.far:
            for s in [-1, 1]:
                for h in [1182, 1439]:
                    self.box((s * 113, -283, h), (17, 20, 16), steel, 3)
                self.box((s * 117, -289, 1303), (16, 14, 152), shell, 3)
                for h in (1015, 1070, 1125, 1180):
                    self.box((s * 156, 106, h + 27), (28, 37, 27), graphite, 5, (0.03, -0.27 * s, -0.61 * s))
        self.box((0, 188, 1352), (47, 36, 167), rubber, 9)
        self.box((0, 212, 1369), (13, 11, 80), danger)
        for s in (-1, 1):
            self.panel(
                [
                    (s * x, y, z)
                    for x, y, z in [
                        (16, 193, 1281),
                        (120, 169, 1264),
                        (182, 132, 1291),
                        (191, 123, 1389),
                        (135, 150, 1454),
                        (18, 182, 1419),
                    ]
                ],
                39,
                sand,
                6,
            )
            self.panel(
                [
                    (s * x, y, z)
                    for x, y, z in [
                        (17, 181, 1212),
                        (135, 158, 1202),
                        (193, 118, 1249),
                        (185, 132, 1280),
                        (124, 162, 1256),
                        (17, 193, 1274),
                    ]
                ],
                40,
                shell,
                5,
            )
            self.tube(
                [
                    (s * 148, 130, 1417),
                    (s * 140, 97, 1468),
                    (s * 143, 0, 1502),
                    (s * 154, -96, 1489),
                    (s * 171, -143, 1398),
                ],
                [31, 33, 34, 31, 29],
                rubber,
                10,
                0.6,
            )
            self.box((s * 135, 108, 1440), (62, 34, 61), steel, 5, (0.39, 0, s * -0.19))
            self.box((s * 139, 123, 1440), (45, 18, 38), rubber, 4, (0.39, 0, s * -0.19))
            self.box((s * 160, -217, 1301), (62, 77, 267), rubber, 13)
            if self.far:
                continue
            for j in range(3):
                a = 0.58 + j * 0.53
                x, y = sin(a) * 211, cos(a) * 155
                self.box((s * x, y, 951), (83, 70, 127), weave, 6, (0, 0.1 * s, -a * s))
                self.box((s * x * 1.15, y * 1.18, 990), (88, 20, 61), leather, 5, (0, 0, -a * s))
                self.box((s * x * 1.19, y * 1.26, 969), (39, 11, 26), steel, 4, (0, 0, -a * s))
                self.box((s * (40 + j * 34), 194 - j * 8, 1379), (22, 9, 54), night, 3, (0, s * 0.27, -s * 0.3))
                self.box((s * (40 + j * 34), 201 - j * 8, 1379), (9, 7, 28), danger, 2, (0, s * 0.27, -s * 0.3))
                self.box((s * (82 + j * 24), 181 - j * 9, 1311), (12, 8, 10), steel, 2)
            for j in range(2):
                x = s * (43 + j * 76)
                self.box((x, 157 - 18 * j, 1150), (68, 76, 146), night, 9, (0.09, 0, -0.19 * s))
                self.box((x, 194 - 18 * j, 1141), (63, 17, 112), weave, 5, (0.09, 0, -0.19 * s))
                self.box((x, 201 - 18 * j, 1161), (64, 18, 29), leather, 4, (0.09, 0, -0.19 * s))
                self.box((x, 208 - 18 * j, 1161), (28, 13, 26), steel, 4, (0.09, 0, -0.19 * s))
                self.box((x, 214 - 18 * j, 1161), (15, 10, 14), night, 2, (0.09, 0, -0.19 * s))
                self.box((s * 160, -217, 1225 + j * 154), (73, 91, 43), steel, 5)
            self.tube([(s * 158, -174, 1479), (s * 183, -212, 1541), (s * 184, -204, 1584)], 9, rubber)
        self.bone = "body"
        self.tube([(158, -205, 1557), (165, -220, 1789)], [5, 3], night)
        self.bone = "legL"
        self.box((-192, 2, 718), (67, 99, 169), night, 8, (-0.15, 0, 0))
        self.box((-216, -39, 821), (52, 79, 144), shell, 8, (0.6, 0, 0))

    def rifle(self):
        # Short bullpup carried with the stock against the shoulder and both hands on the gun.
        for s, key in ((-1, "L"), (1, "R")):
            elbow, palm = ELBOW[s], PALM[s]
            shoulder = (s * 213, 22, 1425)
            self.bone = "arm" + key
            self.tube([shoulder, (s * 250, 68, 1373), (s * 279, 117, 1321), elbow], [73, 86, 85, 73], weave, 14)
            self.loft(
                [
                    (1325, 93, 98, s * 266, 75),
                    (1383, 111, 112, s * 251, 63),
                    (1456, 107, 115, s * 229, 43),
                    (1494, 91, 108, s * 212, 32),
                    (1514, 64, 83, s * 202, 25),
                    (1521, 24, 46, s * 198, 24),
                ],
                sand,
                16,
                0.83,
                0,
                lambda p, a, l, s=s: p - V((0, 0, 25 * s * cos(a))),
            )
            self.box((s * 349, 63, 1399), (32, 138, 88), shell, 10, (0.18, -0.21 * s, 0))
            self.box((s * 364, 63, 1400), (13, 98, 61), night, 5, (0.18, -0.21 * s, 0))
            self.box((s * 371, 63, 1400), (7, 39, 38), danger, 3, (0.785, -0.21 * s, 0))
            self.box((s * 280, 176, 1396), (116, 34, 44), rubber, 6, (0.11, -0.21 * s, -0.41 * s))
            self.box((s * 285, 193, 1397), (72, 15, 12), arc, 3, (0.11, -0.21 * s, -0.41 * s))
            self.bone = "fore" + key
            self.orb(elbow, (75, 76, 72), night, 14, 7)
            point = lambda t, elbow=elbow, palm=palm: V(elbow).lerp(V(palm), t)
            self.tube([point(t) for t in (0, 0.18, 0.46, 0.88, 1)], [63, 78, 67, 46, 44], night, 13)
            self.tube([point(t) for t in (0.12, 0.2, 0.69, 0.76)], [75, 87, 65, 55], shell, 10)
            self.tube([point(0.68), point(0.73)], 66, ceramic, 12)
            self.orb(palm, (56, 61, 59), rubber, 13, 7)
            if self.far:
                continue
            # Layered cuff chevrons and beveled shoulder inset, metal guide.
            self.bone = "arm" + key
            self.box((s * 255, 159, 1455), (112, 32, 30), graphite, 5, (0.18, 0.23 * s, -0.36 * s))
            for k in range(3):
                self.box(
                    (s * (227 + 25 * k), 184 - 10 * k, 1461 - 6 * k),
                    (11, 16, 17),
                    danger,
                    2,
                    (0.18, 0.23 * s, -0.36 * s),
                )
            self.bone = "fore" + key
            for i in range(3):
                t = 0.29 + i * 0.1
                self.tube([point(t), point(t + 0.05)], 84 - i * 4, rubber, 12)
            for i in range(4):
                x, y, z = palm
                self.box((x - 8 * s, y + 44, z - 32 + i * 18), (71, 29, 17), leather, 7)
                self.box((x + 19 * s, y + 49, z - 30 + i * 18), (24, 24, 15), graphite, 5)
            self.box((x - 33 * s, y + 4, z + 35), (32, 69, 31), leather, 9, (0.51, 0, 0))
        self.bone = "gun"
        x = 110
        self.box((x, 257, 1410), (88, 223, 105), night, 12, (-0.06, 0, 0))
        self.box((x, 245, 1431), (94, 198, 66), shell, 10)
        self.box((x, 418, 1414), (97, 296, 101), graphite, 12)
        self.box((x, 371, 1337), (53, 77, 147), rubber, 6, (-0.21, 0, 0))
        self.box((x, 466, 1325), (61, 84, 191), shell, 9, (0.16, 0, 0))
        self.box((x, 480, 1240), (65, 95, 31), rubber, 5, (0.16, 0, 0))
        self.box((x, 541, 1419), (103, 235, 89), sand, 14)
        self.tube([(x, 621, 1418), (x, 784, 1418)], 28, rubber, 14)
        self.tube([(x, 669, 1418), (x, 698, 1418)], 36, steel, 14)
        self.tube([(x, 723, 1418), (x, 808, 1418)], 41, graphite, 14)
        self.tube([(x, 800, 1418), (x, 815, 1418)], 38, silver, 14)
        self.tube([(x, 805, 1418), (x, 819, 1418)], 29, night, 14)
        self.tube([(x, 813, 1418), (x, 820, 1418)], 16, arc, 14)
        self.box((x, 484, 1471), (59, 366, 22), rubber)
        self.box((x, 366, 1494), (57, 110, 40), graphite)
        self.tube([(x, 266, 1521), (x, 440, 1521)], 39, night, 14)
        for y in (281, 422):
            self.tube([(x, y, 1521), (x, y + 21, 1521)], 44, shell, 14)
        self.tube([(x, 439, 1521), (x, 447, 1521)], 33, visor, 14)
        self.tube([(x, 441, 1521), (x, 449, 1521)], 21, arc, 14)
        if self.far:
            return
        for i in range(11):
            self.box((x, 445 + i * 19, 1485), (72, 13, 9), steel, 2)
        for s in (-1, 1):
            self.box((x + 52 * s, 368, 1420), (19, 117, 50), steel)
            self.box((x + 62 * s, 368, 1420), (8, 89, 26), rubber)
            self.box((x + 68 * s, 371, 1420), (6, 51, 9), arc)
            self.box((x + 54 * s, 538, 1405), (12, 181, 33), night)
            for i in range(6):
                self.box((x + 56 * s, 481 + 24 * i, 1441), (8, 12, 27), graphite, 2, (-0.25, 0, 0))
                self.box((x + 62 * s, 474 + 24 * i, 1404), (8, 17, 13), danger, 2, (-0.25, 0, 0))
            for i in range(4):
                self.box((x + 39 * s, 738 + i * 16, 1418), (7, 10, 22), night, 2, (-0.19, 0, 0))


    def ribbon(self, rows, mat):
        """A strip of cloth or light through pairs of points, seen from the front."""
        ids = [[self.add(p, mat) for p in row] for row in rows]
        for a, b in zip(ids, ids[1:]):
            self.faces.append((a[0], a[1], b[1], b[0]))

    def sleeves(self, mat, slim=1.0, cuff=None, n=16):
        for s, key in [(-1, "L"), (1, "R")]:

            def bend(p, key=key):
                elbow = ease((p[2] - 1038) / 156)
                return {"arm" + key: elbow, "fore" + key: 1 - elbow}

            self.bone = bend
            self.loft(
                [
                    (z, w * slim, d * slim, s * (self.shoulder + off), y)
                    for z, w, d, off, y in SLEEVE[:: 3 if self.far else 1]
                ],
                (lambda p, a, l: cuff if l < 2 else mat) if cuff and not self.far else mat,
                n,
                1,
                7,
            )
            self.hands(s, key)
        self.bone = "body"

    def bob(self):
        """A sleek chin-length cut with a heavy fringe and one shaved, lit temple."""
        z = self.eye
        self.bone = "head"
        dark = shade(hair, 0.5)
        self.loft(
            [
                (z - 96, 52, 40, 0, -30),
                (z - 60, 73, 66, 0, -19),
                (z - 10, 82, 82, 0, -8),
                (z + 30, 85, 97, 0, 3),
                (z + 62, 82, 104, 0, 13),
                (z + 92, 68, 87, 0, 17),
                (z + 112, 42, 54, 0, 20),
                (z + 119, 12, 16, 0, 20),
            ],
            dark,
            24,
        )
        count = 5 if self.far else 15
        for s in (-1, 1):
            for i in range(count):
                u = i / (count - 1)
                # From the parting, round the side of the head and in under the jaw.
                a = 0.38 + 2.5 * u
                x, y = s * 84 * sin(a), 8 + 92 * cos(a)
                low = z - 98 + 22 * u
                self.tube(
                    [
                        (s * 6 + x * 0.16, 30 + y * 0.18, z + 121),
                        (x * 0.72, 12 + y * 0.72, z + 102),
                        (x * 1.03, y * 1.02, z + 52),
                        (x * 1.1, y * 1.0, z - 14),
                        (x * 1.07, y * 0.96 + 3, z - 66),
                        (x * 0.95, y * 0.9 + 8, low),
                    ],
                    [3, 12, 14, 13, 12, 3] if not self.far else [4, 24, 30, 30, 26, 8],
                    shade(hair, self.rng.uniform(0.55, 1.35)),
                    6,
                )
        for i in range(3 if self.far else 9):
            x = -52 + i * (104 / (2 if self.far else 8))
            t = x / 62
            self.tube(
                [
                    (x * 0.5 + 8, 62, z + 116),
                    (x * 0.9, 104 - 14 * t * t, z + 82),
                    (x, 121 - 26 * t * t, z + 48),
                    (x * 1.02, 121 - 30 * t * t, z + 25),
                ],
                [5, 9, 8, 2] if not self.far else [9, 22, 20, 6],
                shade(hair, self.rng.uniform(0.7, 1.6)),
                6,
            )
        if self.far:
            return
        # An earpiece with a thin light, and two rings.
        self.tube([(88, 20, z - 8), (97, 26, z - 20), (94, 46, z - 42)], 4, silver, 7)
        self.tube([(97, 27, z - 20), (96, 40, z - 36)], 2, ice, 6)
        for h in (-34, -46):
            self.tube([(-92, 22, z + h), (-95, 30, z + h - 6), (-92, 37, z + h)], 2, gold, 6)

    def executive(self):
        """A long wrap coat with a stand collar, and a slim case in the left hand."""
        rows = [
            (640, 212, 158, 0, -12),
            (656, 214, 159, 0, -12),
            (745, 208, 156, 0, -10),
            (840, 200, 150, 0, -7),
            (925, 186, 139, 0, -4),
            (990, 160, 119, 0, 0),
            (1050, 143, 107, 0, 3),
            (1095, 137, 104, 0, 5),
            (1140, 143, 109, 0, 7),
            (1195, 156, 125, 0, 10),
            (1250, 163, 138, 0, 12),
            (1300, 168, 138, 0, 12),
            (1350, 172, 124, 0, 8),
            (1400, 176, 110, 0, 4),
            (1435, 160, 98),
            (1462, 96, 84),
        ]

        def skirt(p):
            if p[2] >= 940:
                return "body"
            bias = ease(abs(p[0]) / 110) * ease((945 - p[2]) / 210) * 0.84
            return {"body": 1 - bias, ("legR" if p[0] > 0 else "legL"): bias}

        def front(z, x=0.0, lift=4):
            for a, b in zip(rows, rows[1:]):
                if a[0] <= z <= b[0]:
                    t = (z - a[0]) / (b[0] - a[0])
                    w, d = a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t
                    y = (a[4] if len(a) > 4 else 0) * (1 - t) + (b[4] if len(b) > 4 else 0) * t
                    return V((x, y + (d + lift) * max(0, 1 - (abs(x) / w) ** 2.1) ** 0.48, z))

        self.bone = skirt
        self.loft(rows[:: 2 if self.far else 1], dyed, 30, 0.95, 4)
        # The front falls open over black trousers below the last fastening.
        opening = [(636, -66, 44), (760, -46, 30), (880, -28, 14), (985, -10, 2)]
        self.ribbon([[front(max(641, z), a, 6), front(max(641, z), b, 6)] for z, a, b in opening], velvet)
        if not self.far:
            for side in (1, 2):
                self.tube([front(max(641, o[0]), o[side], 7) for o in opening], 4, shade(dyed, 0.5), 6)
            self.loft([(636, 214, 160, 0, -12), (652, 217, 162, 0, -12)], shade(dyed, 0.45), 30, 0.95)
        self.bone = "body"
        # One diagonal closure from the collar to the hip, edged with light.
        seam = [front(z, x, 8) for z, x in [(1428, -74), (1370, -62), (1290, -38), (1210, -8), (1130, 24), (1052, 46)]]
        self.tube(seam, 7, shade(dyed, 0.42), 6)
        self.tube([p + V((6, 7, 0)) for p in seam], 2.6, ice, 5)
        self.loft([(1070, 145, 111, 0, 4), (1078, 148, 115, 0, 4), (1116, 148, 116, 0, 5), (1124, 145, 112, 0, 6)], night, 24, 0.95)
        self.box((40, 122, 1097), (58, 15, 42), silver, 5)
        self.box((40, 131, 1097), (36, 6, 20), night, 2)
        # Stand collar, higher at the back, and the knit underneath it.
        self.loft(
            [(1432, 92, 84, 0, 10), (1500, 70, 70, 0, 14), (1528, 62, 64, 0, 15), (1533, 54, 56, 0, 15)],
            charcoal,
            20,
        )
        self.loft(
            [
                (1420, 128, 102, 0, 2),
                (1462, 112, 100, 0, 4),
                (1508, 104, 101, 0, 5),
                (1536, 108, 105, 0, 4),
                (1530, 95, 92, 0, 6),
            ],
            shade(dyed, 0.72),
            26,
            0.96,
            0,
            lambda p, a, l: p - V((0, 0, clamp((sin(a) - 0.3) * 1.5) * (0 if l == 0 else 66))),
        )
        for s in (-1, 1):
            # Shoulder caps and the vent at the back.
            self.box((s * 158, 0, 1430), (76, 132, 20), shade(dyed, 0.48), 8, (0, s * 0.3, 0))
            if self.far:
                continue
            self.box((s * 166, 0, 1442), (48, 82, 9), silver, 4, (0, s * 0.3, 0))
            self.tube([front(1195, s * 118, 5), front(1262, s * 100, 5), front(1336, s * 86, 5)], 3, shade(dyed, 0.45), 6)
            self.tube([front(930, s * 142, 5), front(946, s * 112, 6), front(960, s * 82, 6)], 7, shade(dyed, 0.5), 7)
            self.tube([(s * 14, -174, 644), (s * 12, -161, 850), (s * 8, -124, 1000)], 3, shade(dyed, 0.4), 6)
        if not self.far:
            for i in range(3):
                self.box((-96 + i * 15, 128, 1322 - i * 3), (10, 7, 26), gold if i else ice, 2, (0, 0, 0.42))
        self.sleeves(dyed, 0.87, shade(dyed, 0.45))
        x = -(self.shoulder + 66)
        self.bone = "foreL"
        self.box((x, 30, 628), (54, 372, 262), graphite, 14)
        self.box((x, 30, 628), (60, 330, 24), silver, 5)
        self.box((x - 29, 128, 676), (5, 92, 8), ice, 1)
        self.tube([(x, -18, 760), (x, -14, 790), (x + 8, 30, 798), (x, 74, 790), (x, 78, 760)], 8, steel, 7)
        if not self.far:
            for y in (-118, 178):
                self.box((x, y, 628), (64, 20, 268), steel, 5)

    def hardhat(self):
        z = self.eye
        self.bone = "head"
        # Cropped hair shows below the shell.
        self.loft(
            [(z - 80, 62, 50, 0, -24), (z - 40, 80, 76, 0, -12), (z + 30, 86, 98, 0, 3), (z + 60, 84, 100, 0, 10)],
            shade(hair, 0.7),
            24,
        )
        self.loft(
            [
                (z + 30, 101, 120, 0, 12),
                (z + 44, 103, 123, 0, 12),
                (z + 84, 97, 116, 0, 12),
                (z + 120, 76, 94, 0, 11),
                (z + 142, 44, 58, 0, 10),
                (z + 149, 14, 20, 0, 10),
            ],
            helmet,
            26,
        )
        self.loft(
            [(z + 27, 108, 136, 0, 22), (z + 33, 116, 150, 0, 26), (z + 40, 112, 142, 0, 23), (z + 46, 100, 121, 0, 13)],
            shade(helmet, 0.86),
            26,
        )
        # Ridge, lamp and ear defenders.
        self.tube(
            [(0, 130, z + 62), (0, 104, z + 116), (0, 52, z + 148), (0, -20, z + 150), (0, -76, z + 112), (0, -104, z + 58)],
            13,
            shade(helmet, 0.8),
            8,
            1.5,
        )
        self.box((0, 142, z + 74), (58, 34, 44), graphite, 8, (0.2, 0, 0))
        self.box((0, 161, z + 76), (40, 8, 28), lamp, 4, (0.2, 0, 0))
        for s in (-1, 1):
            self.tube([(s * 82, 12, z - 20), (s * 112, 12, z - 20)], [44, 40], signal if s > 0 else signal, 16, 1.25)
            self.tube([(s * 110, 12, z - 20), (s * 118, 12, z - 20)], 26, night, 14, 1.25)
            if self.far:
                continue
            self.tube([(s * 104, 12, z + 16), (s * 112, 12, z + 40), (s * 104, 12, z + 66)], 7, steel, 7)
            self.tube([(s * 84, 44, z - 36), (s * 74, 68, z - 84), (s * 44, 92, z - 118), (0, 98, z - 126)], 3.4, night, 6)
            # Goggles pushed up on the shell.
            self.orb((s * 34, 128, z + 46), (29, 17, 19), night, 14, 7)
            self.orb((s * 34, 137, z + 46), (23, 12, 14), visor, 14, 7)
        if not self.far:
            # A mouthpiece on a thin arm.
            self.tube([(108, 24, z - 40), (98, 74, z - 70), (52, 118, z - 84)], 3, steel, 6)
            self.orb((46, 121, z - 84), (11, 8, 8), night, 10, 5)

    def engineer(self):
        """A works jacket with reflective tape, a tool belt and a power pack."""
        rows = [
            (922, 197, 140, 0, 0),
            (940, 200, 142, 0, 0),
            (992, 190, 138, 0, 1),
            (1030, 183, 139, 0, 3),
            (1088, 187, 140, 0, 6),
            (1114, 181, 132, 0, 6),
            (1170, 182, 132, 0, 3),
            (1226, 190, 143, 0, 6),
            (1295, 206, 152, 0, 5),
            (1344, 206, 142, 0, 4),
            (1422, 190, 122, 0, 0),
            (1454, 168, 112, 0, 0),
            (1483, 92, 90, 0, 0),
        ]
        self.bone = "body"
        self.loft(rows[:: 2 if self.far else 1], signal, 28, 0.92, 6)

        def at(z):
            for a, b in zip(rows, rows[1:]):
                if a[0] <= z <= b[0]:
                    t = (z - a[0]) / (b[0] - a[0])
                    return [a[i] + (b[i] - a[i]) * t for i in range(5)]

        for z in (1040, 1196):
            _, w, d, _, y = at(z)
            _, w2, d2, _, y2 = at(z + 46)
            self.loft([(z, w + 7, d + 9, 0, y), (z + 46, w2 + 7, d2 + 9, 0, y2)], tape, 28, 0.92)
        self.loft([(921, 201, 146, 0, 0), (941, 204, 147, 0, 0)], graphite, 26, 0.92)
        for s in (-1, 1):
            self.tube(
                [
                    (s * 112, 122, 1196),
                    (s * 110, 138, 1290),
                    (s * 112, 118, 1400),
                    (s * 116, 50, 1462),
                    (s * 116, -50, 1456),
                    (s * 112, -128, 1370),
                    (s * 110, -140, 1240),
                ],
                24,
                tape,
                8,
                0.42,
                axis=(1, 0, 0),
            )
        # Belt with pouches, drivers and a coil of cable.
        self.loft([(868, 196, 140, 0, -8), (876, 201, 144, 0, -8), (914, 203, 146, 0, -4), (920, 198, 142, 0, -3)], leather, 24, 0.92)
        self.box((0, 143, 896), (66, 14, 44), steel, 5)
        for a, size in ((0.72, (92, 54, 116)), (1.3, (84, 58, 138)), (-0.66, (86, 52, 104)), (2.3, (94, 50, 110))):
            x, y = sin(a) * 208, cos(a) * 160 - 6
            self.box((x, y, 838), size, shade(leather, 1.5), 9, (0, 0, -a))
            if not self.far:
                self.box((x * 1.07, y * 1.1, 874), (size[0] * 0.92, size[1] * 0.9, 34), leather, 6, (0, 0, -a))
        loop = [(-222 - 9 * cos(i * tau / 8), 6 + 58 * sin(i * tau / 8), 806 + 58 * cos(i * tau / 8)) for i in range(9)]
        self.tube(loop, 15, gold, 7)
        if not self.far:
            self.tube([(-212, -1, 806 + 76), (-216, 2, 806 - 70)], 9, night, 6)
            for i in range(3):
                x, y = 150 + 22 * i, 104 - 26 * i
                self.tube([(x, y, 850), (x, y + 4, 946)], 6, steel, 7)
                self.tube([(x, y + 4, 930), (x, y + 7, 978)], 11, danger if i % 2 else helmet, 8)
            zip_line = [(0, at(z)[2] + at(z)[4] + 7, z) for z in (930, 1000, 1080, 1180, 1290, 1380, 1440)]
            self.tube(zip_line, 6, graphite, 6)
            self.box((-96, 150, 1330), (88, 16, 60), night, 5, (0.05, 0, 0.3))
            self.box((-96, 160, 1338), (62, 6, 10), ice, 1, (0.05, 0, 0.3))
            self.box((94, 152, 1322), (98, 18, 76), shade(signal, 0.66), 7, (0.05, 0, -0.3))
        # Collar and a knit scarf.
        self.loft(
            [(1430, 128, 112, 0, 0), (1472, 118, 112, 0, 8), (1506, 112, 110, 0, 10), (1498, 92, 92, 0, 9)],
            shade(signal, 0.62),
            26,
            0.96,
            0,
            lambda p, a, l: p - V((0, 0, clamp((sin(a) - 0.5) * 2) * 30 * (l > 0))),
        )
        self.loft([(1448, 92, 90, 0, 12), (1520, 80, 78, 0, 12), (1548, 66, 66, 0, 14)], night, 20)
        # A power pack with a folded tool arm on the back.
        self.box((0, -186, 1236), (252, 112, 332), helmet, 26)
        self.box((0, -244, 1250), (184, 26, 232), graphite, 12)
        for s in (-1, 1):
            self.tube([(s * 62, -262, 1160), (s * 62, -262, 1330)], 24, steel, 12)
            self.box((s * 62, -282, 1352), (34, 14, 14), ice, 2)
            if not self.far:
                self.tube(
                    [(s * 96, -196, 1396), (s * 112, -110, 1462), (s * 104, 20, 1470), (s * 100, 100, 1412), (s * 102, 140, 1310)],
                    17,
                    night,
                    8,
                    0.5,
                    axis=(1, 0, 0),
                )
        if not self.far:
            self.tube([(112, -190, 1390), (166, -176, 1500), (128, -190, 1596)], [15, 12, 10], steel, 9)
            self.orb((126, -190, 1602), (20, 20, 20), night, 12, 7)
            self.tube([(126, -176, 1604), (126, -140, 1606)], [6, 3], silver, 7)
            for s, key in ((-1, "L"), (1, "R")):
                self.bone = "shin" + key
                self.box((s * 105, 92, 488), (122, 40, 142), rubber, 16)
                self.box((s * 105, 112, 490), (88, 16, 96), helmet, 9)
        self.sleeves(signal, 1.0, graphite)
        for s, key in ((-1, "L"), (1, "R")):
            self.bone = "arm" + key
            x = s * (self.shoulder + 20)
            self.loft([(1224, 74, 87, x, -3), (1262, 77, 90, x, -1)], tape, 16)


def build(kind, far):
    actor = Person(kind, far)
    actor.legs()
    if kind == "merc":
        actor.helmet()
        actor.vest()
        actor.rifle()
    else:
        actor.portrait()
        getattr(actor, kind if kind in ("executive", "engineer") else "jacket")()
    return actor.bake()


kinds = ("merc", "courier", "local", "executive", "engineer")
cast = [build(kind, far) for far in (False, True) for kind in kinds]
bpy.ops.export_scene.gltf(
    filepath=str(root / "public/models/people.glb"),
    export_format="GLB",
    export_attributes=True,
    export_vertex_color="ACTIVE",
    export_all_vertex_colors=False,
    export_materials="NONE",
    export_animations=False,
    export_skins=True,
    export_yup=True,
    export_normals=True,
    export_texcoords=False,
    export_def_bones=False,
)

if "--proof" in args:
    # Evaluate one physically-based shader from the game's same vertex attributes.
    mat = bpy.data.materials.new("Fabric")
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links

    def connect(a, i, b, j):
        links.new(a.outputs[i], b.inputs[j])

    attr = nodes.new("ShaderNodeAttribute")
    attr.attribute_name = "_FINISH"
    color = nodes.new("ShaderNodeVertexColor")
    color.layer_name = "Color"
    sep = nodes.new("ShaderNodeSeparateXYZ")
    connect(attr, "Vector", sep, "Vector")
    mix = nodes.new("ShaderNodeMixRGB")
    mix.blend_type = "MULTIPLY"
    mix.inputs[2].default_value = (0.08, 0.62, 0.86, 1)
    compare = nodes.new("ShaderNodeMath")
    compare.operation = "COMPARE"
    compare.inputs[1].default_value = -1
    compare.inputs[2].default_value = 0.01
    connect(sep, "Z", compare, 0)
    connect(compare, 0, mix, 0)
    connect(color, 0, mix, 1)
    bsdf = nodes.get("Principled BSDF")
    connect(mix, 0, bsdf, "Base Color")
    connect(sep, "X", bsdf, "Roughness")
    connect(sep, "Y", bsdf, "Metallic")
    connect(color, 0, bsdf, "Emission Color")
    limit = nodes.new("ShaderNodeMath")
    limit.operation = "MAXIMUM"
    connect(sep, "Z", limit, 0)
    limit.inputs[1].default_value = 0
    connect(limit, 0, bsdf, "Emission Strength")

    for i, (obj, arm) in enumerate(cast):
        obj.data.materials.append(mat)
        obj.hide_render = (i < len(kinds)) == ("--far" in args)
        i %= len(kinds)
        arm.location.x = 0.84 * (2 - i)
        arm.rotation_euler.z = (0.46, 0.18, -0.28, 0.24, -0.2)[i] + (pi if "--back" in args else 0)
        if i:
            for key, s in [("L", -1), ("R", 1)]:
                arm.pose.bones["arm" + key].rotation_mode = "XYZ"
                arm.pose.bones["arm" + key].rotation_euler = (-0.15, 0, s * 0.105)
                arm.pose.bones["fore" + key].rotation_mode = "XYZ"
                arm.pose.bones["fore" + key].rotation_euler = (0.3, 0, 0)

    scene.world = bpy.data.worlds.new("Studio")
    scene.world.color = (0.045, 0.085, 0.15)

    def light(x, y, z, c, power):
        bpy.ops.object.light_add(type="AREA", location=(x, y, z))
        o = bpy.context.object
        o.rotation_euler = (V((0, 0, 1)) - o.location).to_track_quat("-Z", "Y").to_euler()
        o.data.color = c
        o.data.energy = power
        o.data.size = 2

    light(1, 3, 3.3, (1, 0.81, 0.67), 165)
    light(-3, 2, 2, (0.54, 0.77, 1), 100)
    light(-1, -2, 2.3, (0.13, 0.62, 1), 150)
    light(3, -1, 2.1, (1, 0.21, 0.1), 120)
    bpy.ops.object.camera_add(location=(0, 6.3, 1.43))
    cam = bpy.context.object
    scene.camera = cam
    cam.rotation_euler = (V((0, 0, 0.94)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = 4.3
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 5
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 1512
    scene.render.resolution_y = 1000
    scene.render.resolution_percentage = 100
    scene.render.filepath = args[args.index("--proof") + 1]
    bpy.ops.render.render(write_still=True)
