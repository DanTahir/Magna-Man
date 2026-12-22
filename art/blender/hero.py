"""Magna-Man / Ferrite suit.

Build from the repository root with Blender 5.3:
    blender --background --factory-startup --python-exit-code 1 --python art/blender/hero.py

All sections use centimetres. +Y faces forward and converts to -Z on GLB export.
The flexible suit is weight painted while each hard plate follows its nearest bone.
The same armature is used by the title, showroom and gameplay.
"""

from bisect import bisect_right
from functools import lru_cache
from itertools import pairwise
from math import ceil, cos, exp, pi, radians, sin, sqrt
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public/models/hero.glb"
bpy.ops.wm.read_factory_settings(use_empty=True)


def color(hex_rgb):
    return tuple((int(hex_rgb[i : i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)) + (1,)


def relief(name, height):
    """Bake a tileable tangent-space relief from a measured-height surface."""
    w = height.shape[0]
    dx = np.roll(height, 1, 1) - np.roll(height, -1, 1)
    dy = np.roll(height, 1, 0) - np.roll(height, -1, 0)
    vec = np.stack((dx, dy, np.ones_like(dx)), 2)
    tex = np.ones((w, w, 4), dtype=np.float32)
    tex[:, :, :3] = 0.5 + 0.5 * vec / np.linalg.norm(vec, axis=2, keepdims=True)
    img = bpy.data.images.new(name, w, w, alpha=False)
    img.colorspace_settings.name = "Non-Color"
    img.pixels.foreach_set(tex.ravel())
    img.pack()
    return img


y, x = np.mgrid[:256, :256] / 256 * (2 * pi)
noise = np.random.default_rng(6108).standard_normal((256, 256))
weave = relief(
    "Bias weave",
    0.10 * np.cos(16 * (x + y)) * np.cos(16 * (x - y))
    + 0.06 * np.sin(32 * (x + y))
    + 0.02 * noise
    + 0.08 * np.sign(np.cos(8 * x) * np.cos(8 * y)),
)
flake = relief("Hammered enamel", noise * 0.026 + 0.012 * np.cos(x * 6 + y * 9))
materials = []


def finish(name, rgb, metal, rough, normal=None, glow=0):
    mat = bpy.data.materials.new(name)
    mat.use_backface_culling = True
    tree = mat.node_tree
    p = tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value = color(rgb)
    p.inputs["Metallic"].default_value = metal
    p.inputs["Roughness"].default_value = rough
    if normal:
        n = tree.nodes.new("ShaderNodeNormalMap")
        img = tree.nodes.new("ShaderNodeTexImage")
        img.image = normal
        tree.links.new(img.outputs["Color"], n.inputs["Color"])
        tree.links.new(n.outputs["Normal"], p.inputs["Normal"])
    if glow:
        p.inputs["Emission Color"].default_value = color(rgb)
        p.inputs["Emission Strength"].default_value = glow
    materials.append(mat)
    return len(materials) - 1


suit = finish("Basalt | ballistic knit", "23262c", 0.22, 0.56, weave)
gasket = finish("Basalt | seals", "101119", 0.18, 0.49)
carbon = finish("Basalt | reinforced panels", "333741", 0.52, 0.42, weave)
iron = finish("Black iron", "363942", 0.70, 0.31, flake)
steel = finish("Brushground titanium", "9295a2", 0.87, 0.26, flake)
ruby = finish("Oxblood | undercoat", "73071a", 0.54, 0.32, flake)
red = finish("Vermilion | ferrite", "d20b25", 0.48, 0.26, flake)
candy = finish("Vermilion | ridge", "fb1b28", 0.54, 0.22, flake)
obsidian = finish("Onyx | optical glass", "090e19", 0.55, 0.11)
heat = finish("Ionized ferrite", "ff1229", 0.17, 0.27, None, 2.45)
optic = finish("Arc | optical sensor", "bcf7ff", 0.12, 0.21, None, 5.1)


def industrial_finish():
    """Enamel wear is sampled in sleeve UV space, so glints stay locked to
    individual plates as the suit moves. A seeded distribution of hairline
    scratches and tiny nickel chips also breaks up the clear-coat highlights.
    """
    rng = np.random.default_rng(2307)
    scale = 384
    grain = rng.standard_normal((scale, scale))
    wear = np.zeros_like(grain)

    def scratch(x, y, theta, length, depth):
        for i in range(length):
            width = rng.uniform(0.44, 0.96)
            x = (x + cos(theta)) % scale
            y = (y + sin(theta)) % scale
            for dx in (0, 1):
                for dy in (0, 1):
                    u, v = int(x) + dx, int(y) + dy
                    d = max(0, 1 - ((u - x) ** 2 + (v - y) ** 2) / width)
                    wear[v % scale, u % scale] = max(wear[v % scale, u % scale], d * depth)

    for _ in range(75):
        x0, y0 = rng.random(2) * scale
        angle = rng.random() * pi
        for i in range(rng.integers(1, 4)):
            scratch(
                x0 + rng.normal(0, 6),
                y0 + rng.normal(0, 6),
                angle + rng.normal(0, 0.09),
                rng.integers(5, 33),
                rng.uniform(0.14, 0.82),
            )
    wear = np.maximum(0.44 * wear, np.maximum(0, grain - 2.68) * 0.34)
    u, v = np.mgrid[:scale, :scale] / scale * 2 * pi
    stain = 0.4 * np.cos(u + np.cos(5 * v)) + 0.26 * np.cos(5 * u - 7 * v) + 0.13 * np.sin(u * 13 + v * 9)
    grain = grain * 0.034 + stain * 0.082
    rgb = np.array(color("d00921")[:3])[None, None, :] * (1 + grain[:, :, None])
    rgb = rgb * (1 - wear[:, :, None]) + np.array((0.32, 0.26, 0.24)) * wear[:, :, None]
    rgba = np.ones((scale, scale, 4), dtype=np.float32)
    rgba[:, :, :3] = np.maximum(0, rgb) ** (1 / 2.2)
    surface = bpy.data.images.new("Ferrite chips", scale, scale, alpha=False)
    surface.colorspace_settings.name = "sRGB"
    surface.pixels.foreach_set(rgba.ravel())
    surface.pack()
    mat = materials[red]
    tree = mat.node_tree
    p = tree.nodes.get("Principled BSDF")
    tex = tree.nodes.new("ShaderNodeTexImage")
    tex.image = surface
    tree.links.new(tex.outputs["Color"], p.inputs["Base Color"])
    # Non-colour map channels follow the glTF ORM convention.
    rgba[:, :, 0] = 1
    rgba[:, :, 1] = np.clip(0.295 + grain * 0.89 + 0.16 * wear, 0.18, 0.76)
    rgba[:, :, 2] = np.clip(0.53 + grain + 0.4 * wear, 0.39, 0.94)
    orm = bpy.data.images.new("Weathered coating", scale, scale, alpha=False)
    orm.colorspace_settings.name = "Non-Color"
    orm.pixels.foreach_set(rgba.ravel())
    orm.pack()
    packed = tree.nodes.new("ShaderNodeTexImage")
    packed.image = orm
    channels = tree.nodes.new("ShaderNodeSeparateColor")
    tree.links.new(packed.outputs["Color"], channels.inputs["Color"])
    tree.links.new(channels.outputs["Green"], p.inputs["Roughness"])
    tree.links.new(channels.outputs["Blue"], p.inputs["Metallic"])


industrial_finish()

# The limb joint origin and axes are the gameplay aiming reference frame.
skeleton = {"hips": ((0, 0, 95), None), "body": ((0, 0, 100), "hips"), "head": ((0, 0, 162), "body")}
for s, l in ((1, "R"), (-1, "L")):
    skeleton["arm" + l] = ((s * 24, 0, 148), "body")
    skeleton["fore" + l] = ((s * 24, 0, 116), "arm" + l)
    skeleton["leg" + l] = ((s * 9.7, 0, 95), "hips")
    skeleton["shin" + l] = ((s * 9.7, 0, 52), "leg" + l)
    skeleton["foot" + l] = ((s * 9.7, 0, 10.6), "shin" + l)

armature = bpy.data.armatures.new("Ferrite | Skeleton")
rig = bpy.data.objects.new("Ferrite", armature)
bpy.context.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode="EDIT")
bones = {}
for name, (pos, parent) in skeleton.items():
    bone = bones[name] = armature.edit_bones.new(name)
    bone.head = Vector(pos) * 0.01
    bone.tail = bone.head + Vector((0, 0, 0.08))
    if parent:
        bone.parent = bones[parent]
bpy.ops.object.mode_set(mode="OBJECT")


def mix(a, b, t):
    return a + (b - a) * t


def fade(a, b, h):
    t = min(1, max(0, (h - a) / (b - a)))
    return t * t * (3 - 2 * t)


def blend(a, b, t):
    return {a: 1 - t, b: t}


class Batch:
    """One multi-material mesh. UV seam is duplicated only at the back of each sleeve."""

    def __init__(self):
        self.verts, self.uvs, self.weights, self.faces, self.mats = [], [], [], [], []

    def vert(self, p, uv, bind):
        self.verts.append(tuple(0.01 * v for v in p))
        self.uvs.append(uv)
        self.weights.append(bind if isinstance(bind, dict) else {bind: 1})
        return len(self.verts) - 1

    def face(self, ids, mat, reverse=False):
        self.faces.append(ids[::-1] if reverse else ids)
        self.mats.append(mat)

    def emit(self, name, skin=True):
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.verts, [], self.faces)
        mesh.update()
        obj = bpy.data.objects.new(name, mesh)
        bpy.context.collection.objects.link(obj)
        for m in materials:
            mesh.materials.append(m)
        mesh.polygons.foreach_set("material_index", np.asarray(self.mats, dtype=np.int32))
        mesh.polygons.foreach_set("use_smooth", np.ones(len(self.faces), dtype=bool))
        layer = mesh.uv_layers.new(name="UVMap")
        inds = np.empty(len(mesh.loops), dtype=np.int32)
        mesh.loops.foreach_get("vertex_index", inds)
        layer.uv.foreach_set("vector", np.array(self.uvs, dtype=np.float32)[inds].ravel())
        if skin:
            obj.parent = rig
            obj.modifiers.new("Deform", "ARMATURE").object = rig
            groups = {name: obj.vertex_groups.new(name=name) for name in skeleton}
            weights = {}
            for i, w in enumerate(self.weights):
                for k, v in w.items():
                    if v > 0:
                        weights.setdefault((k, round(v, 5)), []).append(i)
            for (k, v), indices in weights.items():
                groups[k].add(indices, v, "REPLACE")
        return obj


mesh = Batch()


def cubic(points):
    zs = [p[0] for p in points]
    vals = [np.array(p[1:]) for p in points]
    slopes = [(vals[k + 1] - vals[k]) / (zs[k + 1] - zs[k]) for k in range(len(zs) - 1)]
    tangents = [slopes[0]]
    for d, e in pairwise(slopes):
        tangents.append(np.where(d * e > 0, (d + e) * 0.5, 0))
    tangents.append(slopes[-1])

    @lru_cache(maxsize=4000)
    def at(h):
        k = max(0, min(len(zs) - 2, bisect_right(zs, h) - 1))
        span = zs[k + 1] - zs[k]
        t = min(1, max(0, (h - zs[k]) / span))
        return tuple(
            mix(vals[k], vals[k + 1], t * t * (3 - 2 * t))
            + span * t * (1 - t) * ((1 - t) * tangents[k] - t * tangents[k + 1])
        )

    return at


class Sleeve:
    """Anatomical loft in polar space. Each ring is (height, width radius,
    anterior radius, posterior radius, centre X, centre Y)."""

    def __init__(self, profile, bind, side=1, sculpt=None, roundness=1):
        self.section = cubic([tuple(p) + (0,) * (6 - len(p)) for p in profile])
        self.heights = [p[0] for p in profile]
        self.bind = bind
        self.side = side
        self.sculpt = sculpt
        self.roundness = roundness
        self.u_scale = max(p[1] for p in profile) * 0.82

    def point(self, a, h, d=0):
        w, front, back, x, y = self.section(h)
        t = radians(a)
        u, v = sin(t), cos(t)
        if self.sculpt:
            d += self.sculpt(a, h, u, v)

        def power(f):
            return f * abs(f) ** (self.roundness - 1) if f else 0

        return self.side * (x + power(u) * (w + d)), y + power(v) * ((front if v >= 0 else back) + d), h

    def vertex(self, a, h, d=0, bone=None):
        p = self.point(a, h, d)
        binder = bone or self.bind
        weight = binder(a, h, p) if callable(binder) else binder
        return mesh.vert(p, (radians(a) * self.u_scale / 13, h / 13), weight)

    def tube(self, mat, n=30, steps=2, depth=0):
        hs = []
        for a, b in zip(self.heights, self.heights[1:]):
            hs.extend(mix(a, b, i / steps) for i in range(steps))
        hs.append(self.heights[-1])
        prev = None
        for h in hs:
            row = [self.vertex(i * 360 / n - 180, h, depth) for i in range(n + 1)]
            if prev is not None:
                for i in range(n):
                    mesh.face((prev[i], row[i], row[i + 1], prev[i + 1]), mat, self.side < 0)
            else:
                mesh.face(row[:-1], mat, self.side < 0)
            prev = row
        mesh.face(prev[:-1], mat, self.side > 0)

    def panel(self, mat, profile, d=0.5, b=0.12, bulge=0, bone=None, cols=9, rows=4, edge=None):
        """Fit beveled armour between an upper and lower contour. Profiles
        list (angle, bottom, top, optional depth); concave and folded edges
        are specified independently of the underlying anatomical surface."""
        columns = []
        for left, right in pairwise(profile):
            n = max(1, ceil((right[0] - left[0]) / cols))
            x, y = [tuple(p) + (d,) * (4 - len(p)) for p in (left, right)]
            for k in range(n):
                columns.append(tuple(mix(u, v, k / n) for u, v in zip(x, y)))
        columns.append(tuple(profile[-1]) + (d,) * (4 - len(profile[-1])))
        rev = self.side < 0
        grid = []
        for i, (a, lo, hi, r) in enumerate(columns):
            t = i / (len(columns) - 1)
            line = []
            for j in range(rows + 1):
                s = j / rows
                line.append(self.vertex(a, mix(lo, hi, s), r + bulge * sin(s * pi) * sin(t * pi), bone))
            if grid:
                first = grid[-1]
                for j in range(rows):
                    mesh.face((first[j], first[j + 1], line[j + 1], line[j]), mat, rev)
            grid.append(line)
        if not b:
            return
        # Outer two rim loops catch small reflections around every forged edge.
        ids = (
            [(0, j) for j in range(rows)]
            + [(i, rows) for i in range(len(columns) - 1)]
            + [(len(columns) - 1, j) for j in range(rows, 0, -1)]
            + [(i, 0) for i in range(len(columns) - 1, 0, -1)]
        )
        ring = [grid[i][j] for i, j in ids]
        for drop, spread, finish in (
            (b * 0.56, b * 0.75, edge if edge is not None else mat),
            (b * 2.2, b * 0.8, iron if mat in (red, candy, ruby, steel) else gasket),
        ):
            new = []
            for i, j in ids:
                a, lo, hi, r = columns[i]
                az = a + spread * 57 / max(3, self.u_scale) * (
                    -1 if i == 0 else 1 if i == len(columns) - 1 else 0
                )
                z = mix(lo, hi, j / rows) + spread * (-1 if j == 0 else 1 if j == rows else 0)
                # Deeper shells sit on black inset sidewalls.
                support = max(drop, r + 0.04) if drop > b >= 0.08 else drop
                new.append(self.vertex(az, z, r - support, bone))
            for k in range(len(new)):
                mesh.face((ring[k - 1], new[k - 1], new[k], ring[k]), finish, rev)
            ring = new


def mirrored(sleeve):
    wrapper = object.__new__(Sleeve)
    wrapper.__dict__.update(sleeve.__dict__, side=-sleeve.side)
    return wrapper


def oval(mat, center, size, bone, n=12, m=8, axis=(0, 0, 1)):
    x, y, z = size
    q = Vector((0, 0, 1)).rotation_difference(Vector(axis))
    prev = None
    for j in range(m + 1):
        b = (j / m - 0.5) * pi
        ring = []
        for i in range(n):
            a = i / n * 2 * pi
            p = Vector(center) + q @ Vector((cos(a) * x * cos(b), sin(a) * y * cos(b), sin(b) * z))
            ring.append(mesh.vert(p, (i / n * 2 * pi * x / 13, j / m * 2 * z / 13), bone))
        if prev:
            for i in range(n):
                mesh.face((prev[i - 1], prev[i], ring[i], ring[i - 1]), mat)
        prev = ring


def rivet(sleeve, a, h, r, bone, size=0.29):
    """Counterbored titanium fastener."""
    vec = Vector((sleeve.side * sin(radians(a)), cos(radians(a)), 0))
    p = Vector(sleeve.point(a, h, r))
    oval(gasket, p, (size, size, 0.09), bone, 8, 4, vec)
    oval(steel, p + 0.08 * vec, (size * 0.61, size * 0.61, 0.06), bone, 6, 4, vec)


def band(section, mat, low, high, d, bone=None, b=0.08):
    section.panel(mat, [(-180, low, high), (180, low, high)], d, b, bone=bone, cols=12, rows=2)


def field(a, h, center, height, width, span):
    return exp(-(((a - center) / width) ** 2) - ((h - height) / span) ** 2)


# Anatomical foundations. Apply radial displacements before plating so that
# carbon seams and hard shells follow the same pectoral and oblique lines.
def trunk(a, h, u, v):
    t = abs((a + 180) % 360 - 180)
    d = 1.25 * field(t, h, 29, 141, 22, 5.8) - 0.65 * field(t, h, 0, 141, 4, 7.2)
    d += 1.03 * field(t, h, 145, 143, 22, 11) - 0.88 * field(t, h, 180, 128, 9, 20)
    d += 0.78 * field(t, h, 72, 128, 17, 7) + 1.18 * field(t, h, 149, 92, 21, 5)
    d -= 0.93 * field(t, h, 180, 88, 11, 8)
    for height in (131, 124, 117, 110):
        d += 0.5 * field(t, h, 14, height, 13, 3.5)
    return d


def bend(a, h, p):
    return blend("hips", "body", fade(97, 118, h))


core = Sleeve(
    [
        (83, 4, 3, 4, 0, -2),
        (85, 10, 7, 8, 0, -1),
        (89, 15, 10, 11.7),
        (94, 16.7, 10.2, 12.9),
        (99, 16.9, 10.4, 12),
        (104, 15.6, 10, 10.5),
        (109, 14.7, 10.2, 9.6),
        (115, 14.65, 10.7, 9.75),
        (122, 16.2, 11.2, 10.6),
        (132, 19.6, 12.4, 11.7),
        (136, 21, 12.6, 12.4),
        (141, 21.4, 13.6, 13.2),
        (146, 22.7, 11.6, 12.9),
        (149.5, 23, 9.7, 11.4),
        (152, 21, 8.4, 10),
        (154, 16.5, 7, 9),
        (156.6, 9, 6.3, 7.6),
        (159, 6.95, 6.6, 7.2),
        (163, 6.88, 7.8, 7.4),
        (168, 6.4, 8, 6.9),
    ],
    bend,
    sculpt=trunk,
    roundness=0.91,
)
core.tube(suit, 52, 2)
for z in (157.1, 158.21, 159.32, 160.43, 161.54, 162.65):
    band(core, gasket, z, z + 0.47, 0.13, "body", 0.08)

# Collar, split clavicle plates, magnetic pole insignia, rib and vertebral segments
for shell in (core, mirrored(core)):
    p = shell.panel
    p(
        iron,
        [
            (14, 156.93, 159.79),
            (46, 156.4, 161.32),
            (66, 155.83, 164.11),
            (109, 155.42, 164.18),
            (129, 156.64, 161.31),
            (164, 157.06, 160.66),
        ],
        0.39,
        0.14,
    )
    p(
        gasket,
        [(44, 157.44, 159.28), (67, 156.85, 162.07), (89, 156.43, 162.93), (105, 157.42, 162.15)],
        0.69,
        0.106,
    )
    p(ruby, [(65, 158.37, 161.27), (73, 157.32, 161.96), (82, 157.89, 161.27)], 0.94, 0.073)
    p(
        iron,
        [(0.8, 149.8, 152.7), (19, 151.7, 155.4), (62, 153.6, 156), (127, 153, 156), (179.5, 152.5, 155.7)],
        0.61,
        0.23,
        0.12,
    )
    p(
        ruby,
        [
            (2, 145, 149),
            (23, 148, 151.6),
            (65, 148, 153.8),
            (89, 148, 152),
            (132, 146, 151),
            (179, 146, 151.5),
        ],
        0.87,
        0.16,
        0.27,
    )
    p(
        iron,
        [(1, 145, 149.3), (8, 146, 150.4), (41, 149, 152.5), (62, 149.5, 153), (76, 148, 150)],
        1.25,
        0.09,
    )
    p(steel, [(6, 150.2, 150.36), (35, 152.35, 152.55), (62, 153.1, 153.2)], 1.4, 0.045, rows=1)
    # The breastplate is split at the sternum. Flared tips embrace the shoulder.
    p(
        iron,
        [(0.5, 134.3, 145), (19, 134.4, 148), (40, 135.9, 149.5), (68, 141, 150.8), (81, 146, 148)],
        0.74,
        0.21,
        0.38,
        rows=7,
    )
    p(
        red,
        [(0.7, 137, 144.9), (18, 139.2, 147.6), (41, 142.4, 148.9), (61, 145, 150.1), (75, 147.5, 148.9)],
        1.38,
        0.15,
        0.18,
        rows=6,
    )
    p(
        candy,
        [(1.0, 137, 137.6), (20, 139.8, 140.2), (48, 143.7, 144.2), (68, 146.6, 146.8)],
        1.61,
        0.07,
        rows=1,
    )
    p(ruby, [(5, 134.8, 136.6), (27, 135.2, 139.75), (53, 139.1, 143.1), (67, 143, 144.9)], 1.3, 0.1)
    p(heat, [(6, 136.11, 136.32), (27, 139.11, 139.36), (48, 142, 142.16)], 1.49, 0.055, rows=1)
    p(gasket, [(2.1, 136, 143), (8, 138.3, 142.6), (34, 143.1, 146.6), (41, 144.6, 146.8)], 1.77, 0.1)
    p(
        iron,
        [(3.2, 137.7, 142.2), (10, 139.9, 142.3), (30, 143.4, 145.6), (36, 144.8, 145.95)],
        2.02,
        0.07,
        0.09,
    )
    p(
        heat,
        [(3.4, 137.9, 138.7), (13, 140.5, 141.16), (30, 143.67, 144.1), (35, 144.6, 144.79)],
        2.24,
        0.07,
        rows=2,
    )
    p(optic, [(10, 140.2, 140.37), (17, 141.83, 142.03), (25, 143.15, 143.3)], 2.33, 0.04, rows=1)
    # Embossed collar joint, outer pectoral inserts and lateral perforations.
    p(
        ruby,
        [(11, 151.44, 152.5), (26, 152.36, 154.18), (45, 153.54, 155.19), (69, 153.89, 155.11)],
        0.93,
        0.107,
        rows=3,
    )
    p(gasket, [(31, 149.65, 150.29), (45, 150.47, 152.12), (57, 150.71, 151.68)], 1.52, 0.071, rows=2)
    for i in range(5):
        a = 39 + i * 3.12
        p(
            steel,
            [(a, 150.59 + 0.055 * i, 151.01 + 0.074 * i), (a + 1.29, 150.45 + 0.055 * i, 151.13 + 0.074 * i)],
            1.75,
            0.035,
            rows=1,
        )
    p(gasket, [(25, 136.19, 136.48), (39, 137.81, 138.86), (53, 140.52, 141.06)], 1.51, 0.072, rows=2)
    p(iron, [(45, 144.81, 145.35), (57, 146.59, 147.51), (72, 147.91, 148.31)], 1.74, 0.057, rows=2)
    # Micro-stamped serial hash along the outer edge.
    for i in range(6):
        a = 43 + i * 2.6
        p(
            iron,
            [(a, 145.3 + i * 0.3, 145.9 + i * 0.3), (a + 1.4, 145.46 + i * 0.3, 146.06 + i * 0.3)],
            1.83,
            0.025,
            rows=1,
        )
    for a, z in ((49, 147.7), (23, 149.6)):
        rivet(shell, a, z, 1.55 if z > 149 else 1.76, "body", 0.245)
    # Segmented muscle plates float above dark knit seams.
    for i in range(4):
        z = 130.6 - i * 6.8
        p(
            carbon,
            [
                (2.1, z - 2.8, z + 2.35),
                (15, z - 2.2, z + 2.9),
                (28, z - 0.95, z + 3.45),
                (37, z + 2, z + 2.8),
            ],
            0.55,
            0.17,
            0.51,
        )
        p(
            iron,
            [(3.6, z - 2.66, z - 2), (18, z - 1.84, z - 1.17), (30, z - 0.13, z + 0.2)],
            0.87,
            0.095,
            rows=2,
        )
        # Swept ribs interlock with the rear panels.
        k = 131.5 - i * 6.9
        p(
            iron if i < 2 else carbon,
            [
                (39, k - 1, k + 1.2),
                (61, k + 0.7, k + 5.25),
                (91, k + 3, k + 7.9),
                (116, k + 2.6, k + 7.8),
                (144, k - 3, k + 0.55),
            ],
            0.48,
            0.2,
            0.44,
        )
        p(
            ruby if i != 0 else red,
            [(62, k + 1, k + 1.42), (93, k + 3.35, k + 5.06), (123, k + 1.7, k + 3.12), (132, k, k + 0.56)],
            0.98,
            0.095,
            rows=2,
        )
    # Shoulder blades sweep back towards the dorsal spine.
    p(
        iron,
        [(101, 140, 147), (117, 135, 150), (143, 131, 150), (168, 128.8, 149.3), (173, 133, 146)],
        0.74,
        0.16,
        0.44,
        bone="body",
        rows=8,
    )
    p(
        red,
        [(102, 143.8, 148.4), (123, 140.7, 150.4), (144, 138, 150.5), (167, 134.6, 145.3)],
        1.42,
        0.19,
        0.23,
        bone="body",
        rows=7,
    )
    p(candy, [(113, 143.05, 143.67), (143, 138.4, 139.18), (166.6, 134.75, 135.6)], 1.73, 0.075, rows=2)
    p(iron, [(126, 146.6, 147.15), (147, 143, 145.8), (167, 138.56, 141.3)], 1.87, 0.14)
    p(heat, [(132, 145.88, 146.24), (147, 143.3, 143.8), (166.6, 138.75, 139.42)], 2.13, 0.04, rows=2)
    p(ruby, [(117, 135.4, 137.6), (146, 131.4, 136.08), (167, 128.8, 132.8)], 1.21, 0.11, 0.14)
    p(carbon, [(134, 128.6, 131), (151, 124.2, 128.66), (167, 123.1, 126.6)], 0.8, 0.14)
    p(carbon, [(139, 115.6, 126.2), (151, 110, 122.6), (168, 108.3, 121.1)], 0.65, 0.17, 0.33)
    # Inset oblique seams and articulated seat panels.
    p(
        gasket,
        [(34, 111.9, 112.91), (39, 118.7, 124.7), (40.3, 127.2, 132.1), (45, 134.43, 134.72)],
        0.87,
        0.085,
        rows=4,
    )
    p(
        carbon,
        [(97, 91.63, 99.51), (124, 90.41, 99.64), (156, 94.09, 99.42), (179.6, 95.91, 99.78)],
        0.48,
        0.15,
        0.18,
        "hips",
        rows=5,
    )
    p(
        iron,
        [(119, 93.3, 95.11), (144, 95.77, 97.12), (179.5, 97.58, 98.66)],
        0.77,
        0.115,
        bone="hips",
        rows=2,
    )
    p(
        gasket,
        [(119, 90.66, 91.56), (141, 92.87, 93.86), (161, 94.64, 95.73), (179.55, 96.25, 96.95)],
        0.68,
        0.12,
        bone="hips",
        rows=2,
    )
    # Belt and flank latches
    p(
        carbon,
        [(1, 104, 108), (28, 104, 108), (57, 104.4, 109), (123, 104.6, 109), (178, 104.8, 108)],
        0.39,
        0.15,
        bone="hips",
    )
    p(
        iron,
        [(3, 99, 103.5), (39, 100, 104.8), (87, 100.5, 105.45), (145, 101, 105.5), (179, 100, 105)],
        0.66,
        0.19,
        bone="hips",
    )
    p(gasket, [(25, 100.5, 104.1), (55, 101.2, 104.4), (100, 101.3, 104.7)], 0.96, 0.12, bone="hips")
    for a in (32, 50, 78, 95, 112, 135, 151):
        p(iron, [(a, 99.7, 105.8), (a + 12, 100.15, 106.4)], 1.32, 0.18, 0.22, "hips", rows=3)
        if a in (50, 112):
            p(ruby, [(a + 1, 101, 105.3), (a + 11, 101.2, 105.7)], 1.75, 0.08, bone="hips")
    p(carbon, [(0.7, 87, 97.8), (20, 88.8, 98.3), (46, 93.2, 99), (80, 96.8, 99.4)], 0.27, 0.16, 0.18, "hips")
    p(gasket, [(2, 94, 95), (27, 96.5, 97.8), (63, 97.8, 98.5)], 0.69, 0.055, bone="hips", rows=1)

# Chest signature. The double magnetic chevron echoes the city emblem.
core.panel(
    gasket,
    [
        (-13, 139.56, 144.13),
        (-9, 138.35, 144.12),
        (0, 135.77, 141.88),
        (9, 138.35, 144.12),
        (13, 139.56, 144.13),
    ],
    2.14,
    0.12,
    rows=5,
    cols=4,
)
core.panel(
    red,
    [
        (-12, 140.91, 143.36),
        (-9, 139.87, 143.33),
        (0, 137.18, 140.56),
        (9, 139.87, 143.33),
        (12, 140.91, 143.36),
    ],
    2.42,
    0.12,
    cols=4,
)
core.panel(
    gasket, [(-12, 141.17, 141.8), (0, 137.74, 138.43), (12, 141.17, 141.8)], 2.72, 0.05, cols=4, rows=1
)
core.panel(
    heat,
    [
        (-11, 142.47, 142.94),
        (-8.5, 142.35, 142.91),
        (0, 139.71, 140.24),
        (8.5, 142.35, 142.91),
        (11, 142.47, 142.94),
    ],
    2.84,
    0.05,
    cols=4,
    rows=1,
)
core.panel(
    iron,
    [(-17, 101.1, 104.6), (-10, 99, 104.75), (10, 99, 104.75), (17, 101.1, 104.6)],
    1.39,
    0.21,
    0.18,
    "hips",
    edge=steel,
)
core.panel(ruby, [(-10, 101, 103.5), (0, 100.1, 102.65), (10, 101, 103.5)], 1.9, 0.1, bone="hips")
core.panel(heat, [(-7, 102.2, 102.8), (0, 101.5, 102), (7, 102.2, 102.8)], 2.08, 0.04, bone="hips", rows=2)
core.panel(gasket, [(166.7, 105, 147), (180, 105, 151), (193.3, 105, 147)], 1.12, 0.18, rows=20)
for i in range(9):
    h = 106 + i * 5
    core.panel(
        iron,
        [(170, h + 1, h + 4.8), (180, h - 0.35, h + 3.6), (190, h + 1, h + 4.8)],
        1.68,
        0.17,
        0.37,
        edge=steel if i % 3 == 2 else iron,
    )
    core.panel(
        heat if i in (4, 6, 7) else ruby,
        [(176, h + 1, h + 2), (180, h + 0.72, h + 1.76), (184, h + 1, h + 2)],
        2.31,
        0.09,
        rows=1,
    )
core.panel(
    steel, [(169, 145.1, 149.5), (178, 140, 149), (182, 140, 149), (191, 145.1, 149.5)], 2.25, 0.15, rows=5
)
core.panel(
    gasket,
    [(171, 145.6, 148.7), (178, 141.6, 148.4), (182, 141.6, 148.4), (189, 145.6, 148.7)],
    2.6,
    0.1,
    rows=5,
)
core.panel(heat, [(173, 146, 147.6), (179, 143.2, 147.3), (181, 143.2, 147.3), (187, 146, 147.6)], 2.87, 0.12)

# A single fitted helmet, with separate optical housings, bezels and jaw filters.
mask_start = len(mesh.verts)


def helmet_contour(a, z, u, v):
    a = abs((a + 180) % 360 - 180)
    return (
        0.99 * field(a, z, 0, 170, 14, 5.1)
        + 0.6 * field(a, z, 44, 170, 13, 2.6)
        - 0.45 * field(a, z, 34, 173.7, 23, 1.7)
        + 0.39 * field(a, z, 62, 165.3, 18, 1.9)
    )


helm = Sleeve(
    [
        (160.5, 1.7, 2.5, 1.4, 0, 7),
        (161.2, 3.4, 5.1, 2.9, 0, 5.8),
        (162.6, 5.1, 7.7, 5.1, 0, 3.7),
        (164, 6.23, 9.41, 7.1, 0, 1.9),
        (166.5, 7.53, 10.1, 9.27, 0, 1.12),
        (169, 8.1, 10.45, 10.07, 0, 0.89),
        (172.1, 8.3, 10.34, 10.66, 0, 0.71),
        (174.3, 8.54, 10.42, 10.69, 0, 0.56),
        (177.4, 8.9, 10.04, 10.19, 0, 0.57),
        (180.2, 8.34, 9.32, 9.32, 0, 0.54),
        (182.5, 7.16, 8.02, 8.2, 0, 0.44),
        (184.2, 5.68, 6.11, 6.27, 0, 0.31),
        (185.3, 3.39, 3.81, 3.65, 0, 0.3),
        (185.88, 0.2, 0.2, 0.2, 0, 0.29),
    ],
    "head",
    sculpt=helmet_contour,
    roundness=0.885,
)
helm.tube(iron, 56, 2)
# Crown
helm.panel(
    red,
    [
        (-179.8, 179.1, 185.36),
        (-132, 180.1, 185.36),
        (-96, 179.4, 185.36),
        (-65, 180.1, 185.36),
        (-32, 177.35, 185.36),
        (0, 175, 185.36),
        (32, 177.35, 185.36),
        (65, 180.1, 185.36),
        (96, 179.4, 185.36),
        (132, 180.1, 185.36),
        (179.8, 179.1, 185.36),
    ],
    0.34,
    0.11,
    rows=10,
)
oval(red, (0, 0.28, 185.0), (4.42, 4.94, 1.16), "head", 30, 10)
helm.panel(gasket, [(-16, 174, 178.1), (0, 171.84, 176), (16, 174, 178.1)], 0.67, 0.09)
helm.panel(candy, [(-6, 174.5, 176), (0, 172.68, 175.93), (6, 174.5, 176)], 0.88, 0.07)
helm.panel(
    gasket,
    [(-40, 165, 168.2), (-21, 162.9, 169.6), (0, 161.05, 170.44), (21, 162.9, 169.6), (40, 165, 168.2)],
    0.49,
    0.08,
    rows=5,
)
helm.panel(
    iron,
    [(-29, 163, 166), (-12, 161.7, 165.2), (0, 161.3, 164.45), (12, 161.7, 165.2), (29, 163, 166)],
    0.94,
    0.11,
    0.22,
    rows=4,
)
helm.panel(
    ruby,
    [(-20, 162.1, 163), (-8, 161.16, 162.36), (0, 160.85, 162.15), (8, 161.16, 162.36), (20, 162.1, 163)],
    1.31,
    0.12,
    rows=3,
)
helm.panel(steel, [(-9, 161.8, 162.1), (0, 161.42, 161.65), (9, 161.8, 162.1)], 1.49, 0.047, rows=1)
helm.panel(ruby, [(-6, 168.8, 171.84), (0, 169.1, 174.23), (6, 168.8, 171.84)], 0.72, 0.11, 0.29)
for shell in (helm, mirrored(helm)):
    p = shell.panel
    # Helmet shell access locks and split crown.
    p(gasket, [(32, 178.67, 179.07), (46, 180.43, 180.83), (67, 181.37, 181.68)], 0.88, 0.067, rows=2)
    p(
        ruby,
        [(8.34, 177.66, 178.04), (14, 178.34, 179.06), (18, 180.11, 182.71), (24, 183.64, 184.27)],
        0.59,
        0.067,
        rows=3,
    )
    p(gasket, [(72, 174.23, 176.71), (80, 174.36, 176.49), (93, 174.76, 176.01)], 1.53, 0.068, rows=2)
    # Each eye has a machined black socket, red reflector, cool luminous slit
    # and a small stack of external optical range finders.
    p(
        gasket,
        [
            (2.6, 170.44, 173.2),
            (12, 169.37, 174.3),
            (37, 170.41, 176.25),
            (56, 172, 177.88),
            (85, 174.64, 177.39),
        ],
        0.69,
        0.18,
        0.21,
        rows=6,
    )
    p(
        obsidian,
        [
            (4.8, 171.3, 172.97),
            (13, 170.05, 173.96),
            (36, 171.2, 175.72),
            (60, 173.5, 177.29),
            (79, 175.7, 176.9),
        ],
        1,
        0.13,
        0.26,
        rows=6,
    )
    p(
        ruby,
        [(6.3, 171.37, 172.67), (16, 170.96, 173.68), (35, 172.05, 175.37), (65, 175.23, 176.89)],
        1.43,
        0.08,
        0.07,
        rows=4,
    )
    p(
        heat,
        [(7.6, 171.69, 172.52), (17, 171.36, 173.17), (38, 172.92, 175), (58, 175.25, 176.21)],
        1.63,
        0.07,
        rows=4,
    )
    p(
        optic,
        [
            (8.8, 172.04, 172.45),
            (18, 171.73, 172.92),
            (31, 172.54, 174.04),
            (48, 174.56, 175.29),
            (57, 175.48, 176.04),
        ],
        1.81,
        0.048,
        rows=3,
    )
    for i in range(3):
        a = 60 + i * 4.4
        p(
            heat,
            [(a, 174.51 + i * 0.41, 175.13 + i * 0.41), (a + 2.38, 174.9 + i * 0.39, 175.38 + i * 0.39)],
            1.43,
            0.035,
            rows=1,
        )
    # Floating brow and front carapace. The break continues into the ear.
    p(
        red,
        [
            (1, 173.54, 175.33),
            (16, 174.56, 176.66),
            (36, 176, 179.16),
            (58, 177.55, 180.82),
            (80, 177.6, 180.4),
            (105, 176.4, 179.45),
        ],
        1.04,
        0.15,
        0.28,
        rows=6,
    )
    p(
        candy,
        [
            (0.93, 173.4, 173.83),
            (14.8, 174.06, 174.68),
            (35.9, 175.82, 176.35),
            (58.5, 177.4, 177.89),
            (79, 177.4, 177.8),
        ],
        1.37,
        0.089,
        rows=2,
    )
    p(
        ruby,
        [
            (22, 177.78, 178.09),
            (42, 179.82, 180.62),
            (63, 181.15, 182.27),
            (92, 180.45, 181.78),
            (112, 179.84, 180.81),
        ],
        0.64,
        0.07,
        0.09,
    )
    p(
        gasket,
        [(41, 181.12, 181.36), (63, 182.79, 183.4), (90, 182.4, 183.05), (111, 181.48, 181.81)],
        0.59,
        0.065,
        rows=2,
    )
    p(iron, [(63, 183, 183.2), (85, 182.76, 182.92), (101, 182.04, 182.27)], 0.72, 0.04, rows=1)
    # Lower mask rails and overlapping vent lamellae.
    p(
        iron,
        [
            (3, 168.88, 170.34),
            (12, 167, 169.23),
            (31, 166.63, 169.72),
            (51, 169.49, 171.51),
            (74, 171.36, 174.51),
        ],
        0.94,
        0.12,
        0.2,
    )
    p(
        red,
        [
            (20, 164.2, 166.66),
            (37, 165.86, 170.4),
            (51, 168.39, 171.58),
            (80, 171.6, 174.21),
            (93, 173.1, 173.7),
        ],
        1.36,
        0.14,
        0.16,
    )
    p(candy, [(36.6, 169.79, 170.32), (51, 171.1, 171.6), (72, 173, 173.18)], 1.68, 0.08, rows=2)
    p(gasket, [(38, 165, 165.53), (61, 167.54, 169.05), (79, 168.58, 171.17)], 1.07, 0.079, rows=3)
    p(
        ruby,
        [(20, 162.13, 163.56), (36, 163.7, 165.41), (65, 165.94, 167.42), (80, 167.68, 168.72)],
        1.24,
        0.091,
        0.15,
    )
    for k in range(4):
        z = 164.2 + k * 1.08
        p(
            iron,
            [(1.6, z + 0.67, z + 1.22), (12, z + 0.02, z + 0.62), (25, z + 0.78, z + 1.68)],
            1.38 + 0.05 * k,
            0.087,
            rows=2,
        )
        p(
            steel if k in (1, 3) else carbon,
            [(6, z + 0.51, z + 0.68), (13, z + 0.12, z + 0.25), (21, z + 0.58, z + 0.69)],
            1.64 + 0.05 * k,
            0.042,
            rows=1,
        )
    p(iron, [(47, 166.49, 167.3), (62, 167.93, 169.13), (72, 169.9, 170.24)], 1.38, 0.08)
    p(gasket, [(30, 165.88, 166.29), (34, 167.46, 168.38), (45, 169.26, 169.5)], 1.74, 0.073, rows=2)
    # Side-mounted transducer and its recessed indicators.
    p(
        ruby,
        [(83, 168, 174), (92, 166, 176.7), (109, 166.65, 176.29), (131, 168, 177.5), (145, 170.5, 177.45)],
        0.82,
        0.14,
        0.11,
        rows=7,
    )
    p(
        iron,
        [(86, 169.55, 174.84), (95, 167, 176.53), (112, 167.13, 176), (124, 169.68, 174.37)],
        1.32,
        0.15,
        0.18,
        rows=6,
    )
    p(
        gasket,
        [(91, 169, 174.27), (97, 167.86, 175.96), (111, 168.1, 175.45), (118, 169.56, 174.41)],
        1.78,
        0.096,
        rows=5,
    )
    for k in range(4):
        z = 169.41 + k * 1.14
        p(
            heat if k == 2 else steel,
            [(96, z - 0.46, z - 0.18), (111, z + 0.59, z + 0.88)],
            2.03,
            0.051,
            rows=1,
        )
    for a, h in ((104, 175), (103, 168.66), (51, 166.3), (19, 175.87)):
        rivet(shell, a, h, 1.97 if a > 100 else 1.52, "head", 0.2)
    # Overlapping occipital panels seen in flight.
    p(
        red,
        [(110, 177.15, 179.3), (134, 175.36, 179.79), (154, 172.4, 179.5), (179, 171.64, 178.82)],
        0.65,
        0.17,
        0.27,
        rows=6,
    )
    p(
        iron,
        [(121, 171.7, 174), (138, 169.8, 174), (158, 166, 171.47), (179, 165.6, 170.95)],
        0.83,
        0.123,
        0.22,
        rows=5,
    )
    p(red, [(122, 169.08, 170.09), (147, 165.65, 167.5), (179, 164.71, 165.08)], 0.98, 0.13)
    p(heat, [(144, 171.58, 172), (164, 169.55, 170.04), (174, 169.36, 169.7)], 1.25, 0.07, rows=2)
    p(iron, [(118, 178.1, 178.4), (142, 176.12, 176.74), (169, 174.44, 175.09)], 1.08, 0.06, rows=2)
helm.panel(gasket, [(174, 168.43, 176.49), (180, 167.83, 176.97), (186, 168.43, 176.49)], 1, 0.06, rows=5)
helm.panel(heat, [(178.6, 170.4, 174.5), (181.4, 170.4, 174.5)], 1.21, 0.06, rows=2)

for i in range(mask_start, len(mesh.verts)):
    px, py, pz = mesh.verts[i]
    mesh.verts[i] = (px, py + 0.006, pz - 0.014)


# Arm and hand. There is a single blended sleeve over each elbow. The hard
# bracers and wrist nozzles keep fixed registration to the forearm in flight.
def musculature(a, h, u, v):
    t = abs((a + 180) % 360 - 180)
    return (
        1.03 * field(t, h, 16, 128.3, 31, 6.9)
        + 0.84 * field(t, h, 165, 132.4, 32, 7.7)
        + 0.89 * field(t, h, 78, 147.3, 31, 6)
        + 0.42 * field(t, h, 91, 110, 26, 5.7)
        - 0.54 * field(t, h, 46, 116, 31, 3)
    )


for s, l in ((1, "R"), (-1, "L")):
    arm, fore = "arm" + l, "fore" + l

    def arm_bind(a, h, pos, arm=arm, fore=fore):
        if h > 141:
            # Only the inner face of the axilla tracks the latissimus.
            tether = (1 - fade(16, 21, abs(pos[0]))) * fade(141, 151, h)
            return blend(arm, "body", tether * 0.55)
        return blend(fore, arm, fade(110, 122, h))

    sleeve = Sleeve(
        [
            (85.2, 2.72, 3.47, 3.22, 24),
            (88, 3.34, 4.4, 3.98, 24),
            (90.6, 3.48, 4.36, 4.02, 24),
            (99.6, 4.7, 5.08, 4.98, 24),
            (106, 5.27, 5.23, 5.15, 24),
            (110, 5.36, 5.21, 5.11, 24),
            (114, 4.67, 4.27, 5.41, 24),
            (116, 4.72, 3.68, 5.25, 24),
            (119, 4.55, 4.22, 4.97, 24),
            (124.4, 5.01, 6.18, 5.44, 24.1),
            (129.9, 5.47, 6.38, 6.49, 24.3),
            (134.8, 5.86, 5.47, 6.75, 24.25),
            (138.9, 6.11, 5.86, 7.06, 24.1),
            (144, 7.22, 7.76, 7.85, 23.58),
            (148, 7.45, 7.86, 7.67, 23.19),
            (151, 6.68, 7.35, 7.13, 22.82),
            (153.43, 5.23, 5.68, 5.36, 22.4),
            (154.82, 3.4, 3.75, 3.48, 22.12),
            (155.6, 0.57, 0.58, 0.59, 22),
        ],
        arm_bind,
        s,
        musculature,
    )
    sleeve.tube(suit, 30, 2)
    p = sleeve.panel
    # Three overlapping components at the deltoid, with titanium under-rails.
    p(
        ruby,
        [
            (-17, 143, 149),
            (-1, 140.8, 151.6),
            (46, 136.53, 154.66),
            (80, 135.5, 154.85),
            (136, 138.8, 154.5),
            (177, 142, 151.2),
            (191, 144.8, 147),
        ],
        0.56,
        0.17,
        0.26,
        arm,
        rows=10,
    )
    p(
        red,
        [
            (-15, 145.2, 148.89),
            (0, 143.19, 151.1),
            (35, 141.4, 153.45),
            (69, 139.94, 154.45),
            (115, 140.56, 154.33),
            (159, 142.65, 152.5),
            (185, 145.43, 149.25),
        ],
        1.03,
        0.25,
        0.33,
        arm,
        rows=8,
    )
    p(
        iron,
        [(17, 139.56, 141.61), (63, 136.55, 139.3), (97, 136.04, 138.89), (146, 139.37, 141.5)],
        0.87,
        0.16,
        0.16,
        arm,
        rows=3,
    )
    p(steel, [(33, 138.79, 139.3), (76, 136.82, 137.34), (122, 138.02, 138.39)], 1.14, 0.08, bone=arm, rows=1)
    p(
        candy,
        [
            (6, 147.46, 148.21),
            (29, 149.67, 150.56),
            (61, 151.04, 152.15),
            (107, 150.84, 151.65),
            (158, 147.67, 148.02),
        ],
        1.49,
        0.084,
        bone=arm,
        rows=2,
    )
    p(
        iron,
        [(38, 142.92, 145.81), (79, 141.54, 144.74), (98, 141.35, 145.59), (139, 143.08, 147.46)],
        1.56,
        0.12,
        0.08,
        arm,
    )
    p(
        gasket,
        [(51, 143.69, 144.96), (79, 142.42, 143.99), (103, 142.41, 144.52), (131, 143.77, 146.14)],
        1.89,
        0.08,
        bone=arm,
        rows=2,
    )
    for i in range(7):
        a = 70 + i * 7.6
        z = 143.03 + 0.0012 * (a - 83) ** 2
        p(
            heat if i in (2, 3, 4) else red,
            [(a, z - 0.39, z + 0.56), (a + 3.65, z - 0.31, z + 0.67)],
            2.04,
            0.055,
            bone=arm,
            rows=1,
        )
    for a, z in ((22, 144), (125, 149.6)):
        rivet(sleeve, a, z, 1.65, arm, 0.3)
    p(
        carbon,
        [
            (24, 122.87, 125.82),
            (47, 120.64, 132.93),
            (74, 120.23, 135.14),
            (99, 123.04, 133.78),
            (133, 129.43, 135.73),
            (145, 135.12, 137.1),
        ],
        0.43,
        0.14,
        0.21,
        arm,
        rows=6,
    )
    p(
        iron,
        [(57, 124.32, 131.2), (68, 122.41, 132.43), (78, 124.96, 133.39), (105, 130.71, 133.21)],
        0.71,
        0.14,
        0.16,
        arm,
    )
    p(ruby, [(64, 125.58, 129.19), (78, 128.47, 131.54), (104, 131.72, 132.22)], 1.02, 0.08, bone=arm, rows=2)
    p(
        iron,
        [(129, 123.43, 127.54), (157, 121.37, 136.81), (178, 126.43, 138.44), (190, 133.23, 138.46)],
        0.49,
        0.14,
        0.15,
        arm,
    )
    p(
        iron,
        [(-38, 123.56, 126.41), (-29, 123.01, 134.05), (-22, 130.46, 138.71), (-11, 136.83, 139.03)],
        0.24,
        0.12,
        bone=arm,
    )
    for i in range(4):
        z = 128.82 + i * 1.52
        p(
            iron,
            [(17, z - 0.57, z - 0.32), (36, z + 0.29, z + 1.08), (54, z + 1.61, z + 2.32)],
            0.82,
            0.076,
            bone=arm,
            rows=1,
        )
    p(
        gasket,
        [(159, 127.73, 137.31), (166, 129.16, 137.85), (172, 135.47, 137.12)],
        0.86,
        0.067,
        bone=arm,
        rows=3,
    )
    # The elbow cup slides under the upper arm as the arm is flexed.
    p(
        iron,
        [(111, 112, 115), (139, 109, 118), (173, 107, 120), (190, 109, 118), (223, 111, 115)],
        0.79,
        0.24,
        0.43,
        arm_bind,
        rows=6,
    )
    p(ruby, [(129, 113, 114), (169, 110, 117), (196, 112.25, 115.12)], 1.49, 0.12, 0.21, arm_bind)
    for h in (113.9, 115.3, 116.7, 118.1):
        p(
            gasket,
            [(-64, h, h + 0.54), (-16, h - 0.44, h + 0.15), (68, h, h + 0.66)],
            0.16,
            0.09,
            rows=1,
            cols=16,
        )

    # Wrist-mounted dispenser. Layered casing with recessed channels,
    # magnet coils, rails running to the muzzle and a luminous feed gauge.
    band(sleeve, iron, 87.37, 91.7, 0.73, fore, 0.22)
    band(sleeve, ruby, 87.89, 89.21, 1.12, fore, 0.15)
    band(sleeve, steel, 91.91, 92.39, 0.53, fore, 0.09)
    p(
        iron,
        [
            (-80, 90.42, 105.74),
            (-34, 89.52, 107.61),
            (45, 88.53, 109.72),
            (98, 88.94, 111.46),
            (143, 90, 108.7),
            (191, 91.42, 105.28),
            (280, 90.42, 105.74),
        ],
        0.73,
        0.21,
        0.31,
        fore,
        cols=13,
        rows=6,
    )
    p(
        red,
        [
            (2, 93, 106.27),
            (38, 90, 109.1),
            (76, 90, 110.76),
            (105, 94.28, 112.4),
            (137, 98.25, 109.27),
            (168, 101, 105.64),
        ],
        1.28,
        0.26,
        0.38,
        fore,
        rows=8,
    )
    p(
        ruby,
        [(112, 91.32, 94.47), (144, 91.55, 98.02), (178, 93.41, 101.76), (192, 97.16, 102)],
        1.18,
        0.13,
        0.22,
        fore,
    )
    p(
        carbon,
        [(-142, 93.58, 103.74), (-109, 92.61, 105.46), (-52, 93.2, 104.65), (-26, 96.21, 103.17)],
        1.06,
        0.21,
        0.15,
        fore,
    )
    p(
        gasket,
        [(32, 94, 105.41), (52, 92.58, 107.29), (83, 93.13, 108.91), (111, 98.72, 109.84)],
        1.99,
        0.16,
        0.15,
        fore,
        rows=6,
    )
    p(
        iron,
        [(40, 94.97, 103.82), (53, 93.68, 106.25), (77, 94.43, 108.04), (104, 99.77, 108.71)],
        2.32,
        0.13,
        0.12,
        fore,
        rows=6,
    )
    p(obsidian, [(50, 95.43, 103.62), (68, 95.27, 106.39), (93, 99.63, 107.47)], 2.67, 0.11, bone=fore)
    for i in range(6):
        z = 95.7 + 1.6 * i
        a = 57 + i * 1.77
        p(
            heat if i < 5 else steel,
            [(a, z, z + 0.54), (a + 12, z + 0.42, z + 0.99), (a + 21, z + 1, z + 1.6)],
            2.87,
            0.052,
            bone=fore,
            rows=1,
        )
    p(
        steel,
        [(111, 99.26, 104), (123, 102.32, 109.45), (133, 102.84, 108.57), (142, 104.7, 106.69)],
        1.82,
        0.13,
        bone=fore,
    )
    for a, z in ((23, 103), (126, 104), (61, 91.8), (140, 94)):
        rivet(sleeve, a, z, 2.01 if a == 126 else 1.72, fore)
    p(
        iron,
        [(-29, 87.12, 106.6), (-18, 85.95, 108.2), (16, 85.95, 108.22), (30, 87.12, 106.6)],
        2.28,
        0.42,
        0.34,
        fore,
        rows=7,
    )
    for side in (-1, 1):
        # Mirror the rail around the limb axis.
        p(
            steel,
            sorted([(side * 8, 88.36, 106.74), (side * 15, 87.42, 106.02), (side * 19, 88.43, 105.56)]),
            2.89,
            0.15,
            bone=fore,
            rows=5,
        )
    p(obsidian, [(-8, 89.07, 105.36), (8, 89.07, 105.36)], 2.74, 0.09, bone=fore, rows=4)
    p(heat, [(-2, 90.83, 104.45), (2, 90.83, 104.45)], 2.91, 0.05, bone=fore, rows=3)
    oval(gasket, (s * 24, 5.81, 87.79), (1.87, 1.84, 2.46), fore, 16, 7)
    oval(steel, (s * 24, 5.81, 86.17), (1.72, 1.65, 1.39), fore, 16, 7)
    oval(obsidian, (s * 24, 5.81, 85.31), (1.49, 1.44, 0.77), fore, 16, 6)
    oval(heat, (s * 24, 5.81, 84.99), (1.07, 1.08, 0.57), fore, 16, 6)

    # Armoured glove. Fingers tuck back towards the palm and the thumb crosses
    # them from the front. Their underside cradles the blade at z=77.
    palm = Sleeve(
        [
            (75.2, 1.63, 3.57, 3.74, 24),
            (77, 2.41, 4.3, 4.69, 24),
            (80.3, 2.84, 4.58, 4.42, 24),
            (84, 2.65, 4.08, 3.92, 24),
            (87.9, 2.82, 3.69, 3.56, 24),
        ],
        fore,
        s,
        roundness=0.81,
    )
    palm.tube(gasket, 18, 2)
    palm.panel(
        iron,
        [(14, 78.46, 82.81), (49, 77.28, 84.71), (111, 77.1, 84.51), (159, 78.69, 82.46)],
        0.44,
        0.16,
        0.16,
    )
    palm.panel(ruby, [(41, 79.96, 81.54), (72, 78.81, 83.58), (129, 80.4, 83.34)], 0.78, 0.08)
    for i in range(4):
        y0 = 3.09 - i * 2.13
        length = (4.28, 4.66, 4.41, 3.62)[i]
        z = 77.23 + 0.21 * i
        oval(
            gasket,
            (s * 25.34, y0, z - length * 0.34),
            (1.74, 1.24, length * 0.72),
            fore,
            10,
            7,
            (0.12 * s, 0, 1),
        )
        oval(iron, (s * 26.41, y0, z - 0.06), (1.11, 1.14, 1.53), fore, 10, 6, (0.22 * s, 0, 1))
        oval(carbon, (s * 23.81, y0, z - length * 0.82), (2.18, 1.08, 1.44), fore, 10, 6, (0.18 * s, 0, 1))
        oval(gasket, (s * 22.15, y0, z - length * 0.56), (1.32, 1.08, 1.73), fore, 10, 6, (-0.32 * s, 0, 1))
    oval(gasket, (s * 21.82, 3.08, 80.01), (1.94, 1.68, 3.74), fore, 12, 8, (0.47 * s, 0.07, 1))
    oval(carbon, (s * 20.97, 2.02, 77.01), (1.41, 1.37, 2.49), fore, 12, 8, (0.09 * s, 0.73, 1))


# A rising outer quadriceps and shorter, higher calf on the lateral side.
def leg_form(a, h, u, v):
    angle = (a + 180) % 360 - 180
    return (
        1.19 * field(angle, h, 45, 76, 26, 11.1)
        + 0.87 * field(angle, h, 4, 71, 18, 12.7)
        + 0.94 * field(angle, h, -34, 63, 23, 6.3)
        + 0.68 * field(abs(angle), h, 154, 79, 39, 13.7)
        + 0.83 * field(angle, h, 147, 37.1, 35, 8.5)
        + 1.06 * field(angle, h, -146, 34.5, 33, 6.8)
        + 0.22 * field(angle, h, 18, 29, 12, 10.3)
    )


for s, l in ((1, "R"), (-1, "L")):
    thigh, shin, foot = "leg" + l, "shin" + l, "foot" + l

    def boot_bind(a, h, p, foot=foot, shin=shin):
        return blend(foot, shin, fade(7.8, 15.78, h))

    def leg_bind(a, h, p, thigh=thigh, shin=shin, boot_bind=boot_bind):
        if h < 16:
            return boot_bind(a, h, p)
        if h > 82:
            return blend(thigh, "hips", fade(84, 102, h) * 0.83)
        return blend(shin, thigh, fade(44.8, 59.2, h))

    leg = Sleeve(
        [
            (6, 3.21, 3.85, 4.38, 9.7),
            (10.3, 3.69, 4.28, 5.16, 9.7),
            (17.4, 3.77, 4.06, 5.46, 9.66),
            (24.2, 4.97, 4.43, 7.14, 9.69),
            (34.9, 6.21, 4.98, 8.57, 9.74),
            (38.7, 6.41, 5.12, 8.23, 9.68),
            (44.8, 5.34, 5.88, 5.98, 9.7),
            (48.46, 5.01, 6.05, 5.51, 9.62),
            (51.2, 5.41, 6.22, 5.43, 9.69),
            (54.31, 5.87, 6.14, 5.79, 9.78),
            (59.66, 6.29, 6.59, 6.99, 10.04),
            (66.3, 7.59, 8.18, 8.71, 10.28),
            (76, 8.73, 9.39, 10.05, 10.17),
            (82, 9.29, 9.69, 10.87, 9.73),
            (89.4, 9.47, 9.62, 11.46, 9.12),
            (95.2, 8.62, 8.95, 10.81, 8.66),
            (98.41, 6.39, 7.24, 8.54, 8.38),
            (100.12, 3, 3.49, 4.96, 7.64),
        ],
        leg_bind,
        s,
        leg_form,
    )
    leg.tube(suit, 32, 2)
    p = leg.panel
    # Flexible on the inner leg, rigid on the outside. Each plate is
    # separately anchored to avoid stretching across a bent knee.
    p(
        carbon,
        [
            (-30, 66, 74),
            (-23, 61.63, 78.28),
            (-0.86, 61.31, 85.72),
            (22.6, 64.36, 88.32),
            (35.27, 71.43, 88.65),
            (53, 81.9, 90.57),
        ],
        0.39,
        0.16,
        0.34,
        thigh,
        rows=8,
    )
    p(gasket, [(-17, 67.21, 70.23), (-9, 63.23, 76.7), (-5.8, 64.21, 78)], 0.71, 0.12, bone=thigh)
    p(
        iron,
        [
            (29, 62.8, 69.21),
            (50, 59.37, 81.96),
            (66, 62.37, 87.08),
            (83, 66.8, 90.59),
            (116, 77.27, 86.94),
            (143, 79, 82),
        ],
        0.62,
        0.19,
        0.25,
        thigh,
        rows=9,
    )
    p(
        ruby,
        [(38, 65.39, 68.16), (57, 62.81, 81.56), (71, 65.16, 86.7), (84, 73.26, 89.21), (97, 82.14, 87.55)],
        1.12,
        0.17,
        0.24,
        thigh,
        rows=9,
    )
    p(
        red,
        [(46, 67.57, 71.18), (58, 65.91, 76.49), (77, 77.27, 86.34), (84, 82.98, 87.13)],
        1.53,
        0.12,
        0.11,
        thigh,
        rows=6,
    )
    p(candy, [(51, 67.55, 70.15), (62, 69.59, 73.76), (74, 79.04, 81.57)], 1.86, 0.063, bone=thigh, rows=3)
    p(steel, [(76, 66.96, 68.15), (99, 74.1, 75.84), (126, 78.52, 79.23)], 0.98, 0.084, bone=thigh, rows=2)
    p(
        carbon,
        [
            (102, 63.08, 67.72),
            (123, 61.84, 73.67),
            (145, 64.83, 78.81),
            (169, 70.64, 82.72),
            (186, 73, 82.36),
        ],
        0.55,
        0.17,
        0.22,
        thigh,
        rows=7,
    )
    p(iron, [(122, 66.3, 68.34), (145, 70.87, 72.65), (171, 76.34, 77.41)], 0.98, 0.114, bone=thigh, rows=2)
    for a, h, r in ((68, 78.45, 1.92), (106, 81.77, 1.05), (40, 65.2, 1.28)):
        rivet(leg, a, h, r, thigh)
    # Kneecap and articulated gaskets.
    for z in (47, 49.14, 51.28, 53.42, 55.56):
        p(
            gasket,
            [(85, z, z + 0.94), (151, z - 1.4, z - 0.49), (190, z - 1.6, z - 0.72), (249, z - 0.4, z + 0.54)],
            0.27,
            0.12,
            rows=1,
            cols=17,
        )
    p(
        iron,
        [(-78, 48.74, 54), (-47, 44.26, 57.31), (0, 41.31, 59.68), (47, 44.26, 57.31), (78, 48.74, 54)],
        0.81,
        0.26,
        0.21,
        leg_bind,
        rows=6,
    )
    p(
        red,
        [
            (-51, 49.16, 54.52),
            (-35, 46.34, 56.36),
            (-12, 44.82, 58.02),
            (12, 44.82, 58.02),
            (35, 46.34, 56.36),
            (51, 49.16, 54.52),
        ],
        1.29,
        0.22,
        0.56,
        leg_bind,
        rows=6,
    )
    p(ruby, [(-46, 49.47, 51.23), (0, 45.17, 49.23), (46, 49.47, 51.23)], 1.98, 0.13, 0.15, leg_bind)
    p(steel, [(-39, 52.44, 53.16), (0, 50.52, 51.24), (39, 52.44, 53.16)], 2.08, 0.09, bone=leg_bind, rows=1)
    for a in (-64, 64):
        rivet(leg, a, 51, 1.11, blend(shin, thigh, 0.43), 0.42)
    # Calf and shin strike surfaces.
    p(
        carbon,
        [
            (-109, 17.21, 32.76),
            (-66, 14.91, 40.2),
            (-5, 14.25, 43.62),
            (52, 15.25, 43.06),
            (93, 18.64, 40.37),
            (123, 23.65, 37.88),
        ],
        0.48,
        0.2,
        0.17,
        shin,
        rows=8,
    )
    p(
        iron,
        [
            (-53, 17.27, 40.46),
            (-32, 16.21, 42),
            (1, 16.02, 44.15),
            (32, 18.63, 43.71),
            (71, 28.64, 42.41),
            (92, 36.43, 41.31),
        ],
        0.91,
        0.19,
        0.32,
        shin,
        rows=7,
    )
    p(
        red,
        [(18, 20.15, 28.37), (36, 24.43, 38.33), (67, 35.67, 41.21), (72, 39.8, 41)],
        1.41,
        0.17,
        bone=shin,
        rows=5,
    )
    p(gasket, [(-32, 20.64, 33.51), (-11, 16.73, 41.76), (5, 19.83, 41.97)], 1.54, 0.1, bone=shin, rows=6)
    p(ruby, [(-14, 21.96, 38.34), (-8, 20.09, 40.18), (0.53, 24.39, 38.15)], 1.76, 0.097, bone=shin, rows=6)
    p(
        iron,
        [
            (102, 19.21, 39.83),
            (152, 16.91, 35.48),
            (174, 16.71, 34.44),
            (209, 17.16, 35.44),
            (252, 20.65, 36.76),
        ],
        0.69,
        0.19,
        0.22,
        shin,
        rows=6,
    )
    p(
        ruby,
        [
            (112, 27.67, 37.46),
            (146, 25.81, 33.59),
            (181, 19.26, 31.81),
            (205, 23.24, 31.18),
            (226, 28.13, 34.3),
        ],
        1.12,
        0.14,
        0.25,
        shin,
        rows=4,
    )
    p(gasket, [(157, 23.73, 33.05), (179, 20.47, 31.76), (198, 24, 32.68)], 1.57, 0.15, 0.08, shin)
    p(heat, [(176, 25.18, 30.49), (182, 25.18, 30.49)], 1.91, 0.08, bone=shin, rows=3)
    for z in (11.53, 13.16, 14.82):
        band(leg, iron, z, z + 1.06, 0.79, boot_bind, 0.17)

    # Form-fitting boots with replaceable toe caps, high backs and tread blocks.
    boot = Sleeve(
        [
            (0.19, 5.01, 13.41, 12.72, 9.7, 5.11),
            (0.81, 5.36, 13.63, 12.96, 9.7, 5.11),
            (2.61, 5.56, 14.22, 12.87, 9.7, 5.14),
            (4.58, 5.4, 14.18, 12.87, 9.7, 5.14),
            (6.07, 5.12, 13.32, 12.59, 9.7, 4.93),
            (7.86, 4.74, 11.39, 11.73, 9.7, 4.36),
            (10.06, 4.23, 8.23, 8.52, 9.7, 1.98),
            (12.56, 3.81, 4.91, 5.46, 9.7, 0.21),
            (15.79, 3.72, 4.35, 5.36, 9.7),
        ],
        boot_bind,
        s,
        roundness=0.71,
    )
    boot.tube(gasket, 28, 2)
    band(boot, iron, 0.63, 2.31, 0.45, foot, 0.18)
    band(boot, ruby, 2.64, 3.37, 0.3, foot, 0.11)
    boot.panel(
        iron, [(-59, 4.14, 5.8), (-22, 3.68, 7.49), (22, 3.68, 7.49), (59, 4.14, 5.8)], 0.44, 0.14, 0.31
    )
    boot.panel(
        red,
        [(53, 4.13, 5.23), (90, 4.6, 7.63), (128, 6.17, 10.25), (175, 7.78, 10.18), (215, 7.96, 9.98)],
        0.63,
        0.13,
        0.17,
    )
    boot.panel(
        iron,
        [(99, 3.62, 5.16), (135, 4, 7.14), (170, 3.48, 7.87), (209, 3.63, 7.5), (244, 4, 5.7)],
        0.74,
        0.18,
    )
    for i in range(4):
        h = 7.88 + 0.98 * i
        boot.panel(
            carbon,
            [(-61, h, h + 0.78), (-20, h - 0.18, h + 0.51), (32, h - 0.16, h + 0.43), (68, h, h + 0.67)],
            0.59,
            0.11,
            cols=14,
            rows=1,
        )
    for i in range(9):
        a = 43 + 12 * i
        boot.panel(gasket, [(a, 0.61, 2.46), (a + 6, 0.67, 2.63)], 0.69, 0.11, rows=1)


# The blade is a separate object attached to foreR at runtime. Its long axis
# is Blender's Y, so scaling the Three.js Z axis assembles it from the hilt.
def blade():
    global mesh
    body = mesh
    mesh = Batch()

    def extrusion(slices, mats):
        # Sections are in the X/Z plane, arranged CCW around the centre.
        prev = None
        for y, points in slices:
            row = [mesh.vert((x, y, z), (x / 13, y / 13), "foreR") for (x, z) in points]
            if prev:
                for i in range(len(row)):
                    mesh.face((prev[i - 1], row[i - 1], row[i], prev[i]), mats[(i - 1) % len(mats)])
            else:
                mesh.face(row, mats[0])
            prev = row
        mesh.face(prev, mats[0], True)

    def grip(a, b, w, m, zscale=1):
        ring = [(cos(k * pi / 6) * w, sin(k * pi / 6) * w * zscale) for k in range(12)]
        extrusion([(a, ring), (b, ring)], [m])

    grip(-10.7, 9, 1.53, gasket)
    grip(-11.82, -9.62, 1.87, iron)
    grip(-11.12, -10.62, 2.02, heat)
    grip(6.5, 7.8, 2.56, steel, 2.66)
    grip(7.8, 10.74, 2.21, ruby, 2.91)
    grip(10.74, 11.47, 2.29, heat, 2.9)
    grip(11.47, 12.46, 2.04, iron, 2.53)
    cross = [
        (1.2, 0.11),
        (1.18, 1.3),
        (0.84, 2.6),
        (0.01, 3.3),
        (-0.84, 2.6),
        (-1.18, 1.3),
        (-1.2, 0.11),
        (-1.16, -0.51),
        (-1, -1.8),
        (0, -3.6),
        (1, -1.8),
        (1.16, -0.51),
    ]
    extrusion(
        [
            (y, [(x * w, z * w + offset) for x, z in cross])
            for y, w, offset in (
                (12, 1.24, 0),
                (18, 1.23, 0),
                (31, 1.05, 0.33),
                (81, 0.92, 2.6),
                (109, 0.81, 5.61),
                (121, 0.51, 9.83),
                (127, 0.012, 14.26),
            )
        ],
        [iron, red, steel, steel, red, iron, heat, iron, optic, optic, iron, heat],
    )
    mesh.emit("Ironblade", False)
    mesh = body


blade()


def bake_occlusion(obj):
    """Trace short cosine-weighted rays near interlocking plates and seams.
    A small local radius avoids baking a shadow from one moving limb to another.
    """
    from mathutils.bvhtree import BVHTree

    geom = obj.data
    bvh = BVHTree.FromPolygons(mesh.verts, mesh.faces)
    coords = np.array(mesh.verts, dtype=np.float32)
    nz = np.zeros_like(coords)
    geom.vertices.foreach_get("normal", nz.ravel())
    ref = np.zeros_like(coords)
    ref[:, 0] = 1
    ref[np.abs(nz[:, 0]) > 0.8] = (0, 1, 0)
    nx = np.cross(nz, ref)
    nx /= np.maximum(1e-6, np.linalg.norm(nx, axis=1, keepdims=True))
    ny = np.cross(nz, nx)
    offset = (coords + nz * 0.00043).tolist()
    rays = 20
    ao = np.zeros(len(coords))
    for i in range(rays):
        azimuth = i * 2.399963
        r = sqrt((i + 0.5) / rays)
        normals = nx * (r * cos(azimuth)) + ny * (r * sin(azimuth)) + nz * sqrt(1 - r * r)
        for j, (p, n) in enumerate(zip(offset, normals.tolist())):
            dist = bvh.ray_cast(p, n, 0.027)[3]
            if dist is not None:
                ao[j] += 1 - fade(0.003, 0.027, dist)
    rgb = 1 - 0.72 * ao / rays
    color = geom.color_attributes.new(name="Contact", type="BYTE_COLOR", domain="POINT")
    rgba = np.column_stack((rgb, rgb, rgb, np.ones(len(rgb)))).astype(np.float32)
    color.data.foreach_set("color", rgba.ravel())
    geom.color_attributes.active_color = color


bake_occlusion(mesh.emit("Magna-Man"))
bpy.ops.export_scene.gltf(
    filepath=str(OUT),
    export_format="GLB",
    export_materials="EXPORT",
    export_yup=True,
    export_animations=False,
    export_skins=True,
    export_def_bones=False,
    export_tangents=False,
    export_texcoords=True,
    export_vertex_color="ACTIVE",
    export_normals=True,
    export_cameras=False,
    export_lights=False,
)
print(OUT, OUT.stat().st_size)
