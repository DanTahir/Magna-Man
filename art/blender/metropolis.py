"""Street life, planting and rooftop fittings for the curved city.

Run with Blender 5.3: blender -b --factory-startup -P art/blender/metropolis.py
Coordinates are the game's: metres, Y up. Free-standing modules sit on y = 0 and
face -Z. Wall fittings have their back at z = 0 and stick out towards +Z. Lines
strung between buildings run 10 m along X and are stretched to fit.
"""
import sys
from math import cos, pi, sin, tau
from pathlib import Path
from random import Random

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from parts import Part, V, clean, export, group, mat, module  # noqa: E402

clean()
carbon = mat('Carbon', '11161f', rough=.42, metal=.6)
gun = mat('Gunmetal', '3b4654', rough=.38, metal=.85)
steel = mat('Steel', '8593a0', rough=.3, metal=.9)
white = mat('Ceramic', 'cfd3d2', rough=.35)
stone = mat('Stone', '77756f', rough=.8)
rust = mat('Oxide', '7c3b22', rough=.8, metal=.3)
bronze = mat('Bronze', 'a56f3c', rough=.4, metal=.8)
lacquer = mat('Lacquer', 'b3271c', rough=.35)
amber = mat('Amber', 'f0a02a', rough=.4)
crimson = mat('Crimson', 'b3122b', rough=.35, metal=.3)
teal = mat('Teal', '14606c', rough=.35, metal=.4)
glass = mat('Canopy', '0c1a26', rough=.06, metal=.5)
wood = mat('Teak', '7a4a2a', rough=.7)
bark = mat('Bark', '3d2d24', rough=.9)
soil = mat('Planter', '2c2a2c', rough=.9)
leaf = mat('Leaf', '3f7a45', rough=.8)
moss = mat('Moss', '7da346', rough=.85)
pine = mat('Pine', '24523a', rough=.85)
gold = mat('Ginkgo', 'e9b13a', rough=.8)
honey = mat('Honey', 'c9822a', rough=.8)
lime = mat('Lime', 'b9b43c', rough=.8)
petal = mat('Petal', 'e8648c', rough=.8)
blush = mat('Blush', 'f29ab4', rough=.8)
pale = mat('Pale', 'ffd0dc', rough=.8)
cane = mat('Cane', '7f9a4a', rough=.6)
cream = mat('Cream', 'd9cfb8', rough=.8)
denim = mat('Denim', '35507c', rough=.9)
headlamp = mat('Headlamp', 'dff1ff', 5)
tail = mat('Tail', 'ff1830', 5)
jet = mat('Jet', '49c8ff', 4.2)
sodium = mat('Sodium', 'ff9a35', 4)
paper = mat('Paper', 'ffb060', 3.2)
ember = mat('Ember', 'ff4a26', 3.6)
mint = mat('Mint', '4dffd0', 3.6)
rose = mat('Rose', 'ff2f78', 4)
warm = mat('Glow', 'ffd59a', 1.9)
screen = mat('Screen', '7fe9ff', 2)
# Lit from behind, but dim enough to keep their colour.
frost = mat('Frost', '4f7885', rough=.1)
shelf = mat('Shelf', 'ff8f38', .12)
panel = [mat('Panel%d' % i, h, .15) for i, h in enumerate(('1497ff', 'ff1f62', 'ff7412'))]


# --- Planting ----------------------------------------------------------------
def tree(name, palette, seed, high=7.2, spread=2.2, blobs=11, cards=74):
    """A street tree: bent trunk, forked limbs and layered masses of leaves.

    The far version keeps the same silhouette with a tenth of the leaves."""
    r = Random(seed)
    g = module(name)
    wood_ = Part('tmp')
    knee = V((r.uniform(-.18, .18), high * .22, r.uniform(-.18, .18)))
    fork = V((r.uniform(-.28, .28), high * .42, r.uniform(-.28, .28)))
    wood_.tube((0, 0, 0), knee, .19, bark, .14, n=9)
    wood_.tube(knee, fork, .14, bark, .11, n=9)
    wood_.turned([(.62, 0), (.62, .16), (.5, .2), (.3, .2), (.2, .06)], stone, 14)
    wood_.ring((0, .1, 0), .635, .022, sodium, n=22, k=5)
    centres = []
    for i in range(blobs):
        a = i * 2.4 + r.uniform(-.3, .3)
        t = (i + .5) / blobs
        ring = spread * (.35 + .62 * sin(t * pi)) * r.uniform(.8, 1.05)
        centres.append(V((cos(a) * ring, high * (.52 + .40 * t), sin(a) * ring)))
    for i, c in enumerate(centres):
        bend = fork.lerp(c, .5) + V((0, -.25, 0))
        wood_.tube(fork, bend, .075, bark, .05, n=6)
        wood_.tube(bend, c, .05, bark, .018, n=5)
    foliage = Part(name + 'Leaves', g.parent)
    for i, c in enumerate(centres):
        size = r.uniform(.82, 1.12) * spread / 2.2
        for _ in range(cards):
            d = V((r.gauss(0, 1), r.gauss(0, .8), r.gauss(0, 1))).normalized()
            p = c + V((d.x, d.y * .62, d.z)) * size * r.uniform(.72, 1.08)
            foliage.leaf(p, d, r.uniform(.24, .44), palette[min(len(palette) - 1, int(r.random() ** 1.5 * len(palette)))], r)
    foliage.done(20, recalc=False)
    g.merge(wood_)
    g.done()
    crown(name + 'Far', centres, palette, spread / 2.2, 12, 1.15, r, fork)


def crown(name, centres, palette, size, cards, leaf_size, r, fork, pot=False):
    g = module(name)
    if pot:
        g.turned([(.95, 0), (1.28, .5), (1.18, .56), (.2, .5)], bronze, 10)
        g.turned([(1.29, .40), (1.31, .46)], paper, 10)
    g.tube((0, 0, 0), fork, .17, bark, .1, n=5, cap=False)
    for c in centres:
        g.tube(fork, c, .06, bark, .03, n=3, cap=False)
    g.done()
    foliage = Part(name + 'Leaves', g.parent)
    for c in centres:
        for _ in range(cards):
            d = V((r.gauss(0, 1), r.gauss(0, .8), r.gauss(0, 1))).normalized()
            p = c + V((d.x, d.y * .62, d.z)) * size * r.uniform(.6, .95)
            foliage.leaf(p, d, leaf_size * r.uniform(.75, 1.1), palette[min(len(palette) - 1, int(r.random() ** 1.5 * len(palette)))], r)
    foliage.done(20, recalc=False)


def blossom():
    """Stands in for the market kit's cherry tree beyond 60 m."""
    r = Random(6)
    fork = V((.1, 2.5, 0))
    centres = [V((cos(i * 2.4) * 2.0 * (.4 + .6 * sin((i + .5) / 9 * pi)), 3.4 + 1.9 * (i + .5) / 9, sin(i * 2.4) * 2.0 * (.4 + .6 * sin((i + .5) / 9 * pi)))) for i in range(9)]
    crown('SakuraFar', centres, [blush, blush, petal, pale], 1.0, 14, .9, r, fork, True)


def bamboo():
    r = Random(8)
    g = module('Bamboo')
    g.box((0, .24, 0), (2.5, .48, 1.0), stone, .1)
    g.box((0, .05, 0), (2.56, .06, 1.06), mint, .1)
    blades = Part('BambooLeaves', g.parent)
    for i in range(13):
        base = V((r.uniform(-1.05, 1.05), .4, r.uniform(-.34, .34)))
        lean = V((r.uniform(-.8, .8), 0, r.uniform(-.7, .7)))
        high = r.uniform(5.2, 8.2)
        path = [base + V((0, high * t, 0)) + lean * t ** 2.2 for t in (0, .3, .6, .85, 1)]
        for k, (a, b) in enumerate(zip(path, path[1:])):
            g.tube(a, b, .052 - .009 * k, cane, .043 - .009 * k, n=6, cap=False)
        for _ in range(17):
            t = r.uniform(.38, 1)
            k = min(3, next(j for j, q in enumerate((.3, .6, .85, 1.01)) if t < q))
            p = path[k].lerp(path[k + 1], r.random())
            a = r.uniform(0, tau)
            d = V((cos(a), r.uniform(-.7, .15), sin(a))) * r.uniform(.5, .95)
            w = V((-sin(a), 0, cos(a))) * .07
            blades.poly([p, p + d * .45 + w, p + d, p + d * .45 - w], [moss, leaf, lime][r.randrange(3)], both=True)
    blades.done(20, recalc=False)
    g.done()


def meadow():
    """Three metres of grasses and flowers for the raised beds."""
    r = Random(21)
    g = module('Meadow')
    for i in range(9):
        s = r.uniform(.17, .32)
        g.orb((r.uniform(-1.35, 1.35), .05 + s * .4, r.uniform(-.2, .2)), (s * 1.1, s * .8, s * .9), pine, 7, 4)
    g.done(60)
    blades = Part('MeadowBlades', g.parent)
    for i in range(150):
        p = V((r.uniform(-1.48, 1.48), 0, r.uniform(-.3, .3)))
        a = r.uniform(0, tau)
        d = V((cos(a), 0, sin(a)))
        high = r.uniform(.4, .95)
        w = V((-d.z, 0, d.x)) * .035
        mid = p + V((0, high * .62, 0)) + d * .07
        blades.poly([p - w, p + w, mid + w * .8, p + V((0, high, 0)) + d * r.uniform(.14, .36), mid - w * .8],
                    [leaf, moss, lime, cane][r.randrange(4)], both=True)
    for i in range(34):
        p = V((r.uniform(-1.4, 1.4), r.uniform(.42, .86), r.uniform(-.3, .3)))
        blades.leaf(p, (0, 1, 0), .11, [petal, cream, amber, petal][i % 4], r)
    blades.done(20, recalc=False)


def hedge():
    """A trough of shrubs, grasses and trailing ivy for terraces and garden walks."""
    r = Random(26)
    g = module('Hedge')
    g.box((0, .35, 0), (5.2, .7, 1.7), stone, .07)
    g.box((0, .06, 0), (5.3, .07, 1.8), mint, .1)
    g.box((0, .69, 0), (4.94, .06, 1.44), soil, 0)
    clumps = []
    for i in range(6):
        x = -2.05 + i * .82 + r.uniform(-.14, .14)
        size = r.uniform(.42, .66)
        clumps.append((V((x, .72 + size * .72, r.uniform(-.22, .22))), size, [leaf, pine, moss][i % 3]))
    for c, size, m in clumps:
        g.orb(c, size * .6, pine, 6, 4)
    g.done(60)
    leaves = Part('HedgeLeaves', g.parent)
    for c, size, m in clumps:
        for _ in range(44):
            d = V((r.gauss(0, 1), r.gauss(.2, .8), r.gauss(0, 1))).normalized()
            p = c + V((d.x, d.y * .86, d.z)) * size * r.uniform(.66, 1.1)
            leaves.leaf(p, d, r.uniform(.24, .4), m if r.random() < .66 else [leaf, moss, pine, lime][r.randrange(4)], r)
    for i in range(34):
        p = V((r.uniform(-2.4, 2.4), .7, r.uniform(-.62, .62)))
        a = r.uniform(0, tau)
        d = V((cos(a), 0, sin(a)))
        high = r.uniform(.55, 1.15)
        w = V((-d.z, 0, d.x)) * .04
        mid = p + V((0, high * .62, 0)) + d * .1
        leaves.poly([p - w, p + w, mid + w * .8, p + V((0, high, 0)) + d * r.uniform(.2, .46), mid - w * .8],
                    [lime, moss, cane, cream][r.randrange(4)], both=True)
    for i in range(22):
        c, size, _ = clumps[r.randrange(6)]
        a = r.uniform(0, tau)
        leaves.leaf(c + V((cos(a) * size * .7, size * r.uniform(.55, .95), sin(a) * size * .7)), (0, 1, 0), .14, [petal, cream, blush, amber][i % 4], r)
    for i in range(26):
        s = 1 if i % 2 else -1
        leaves.leaf((r.uniform(-2.5, 2.5), r.uniform(.3, .72) ** .8, s * .88), (0, .2, s), r.uniform(.16, .28), [leaf, moss, pine][i % 3], r)
    leaves.done(20, recalc=False)


# --- Streets and squares -------------------------------------------------------
def bollard():
    g = module('Bollard')
    g.turned([(.13, 0), (.13, .05), (.085, .08), (.085, .74), (.1, .76)], carbon, 12)
    g.turned([(.085, .76), (.085, .86)], headlamp, 12)
    g.turned([(.1, .86), (.1, .92), (.03, .96)], carbon, 12)
    g.done()


def bench():
    g = module('Bench')
    for i in range(5):
        g.box((0, .46 + .012 * abs(i - 2), -.24 + i * .12), (2.6, .05, .1), wood, .2)
    for i in range(3):
        g.box((0, .62 + i * .12, .33 + i * .035), (2.6, .09, .04), wood, .2)
    for x in (-1.05, 1.05):
        g.box((x, .22, 0), (.09, .44, .5), gun, .2)
        g.box((x, .66, .37), (.07, .5, .06), gun, .2, {'x': .28})
    g.box((0, .40, 0), (2.0, .025, .06), sodium, .2)
    g.done()


def cafe():
    g = module('Cafe')
    g.turned([(.34, 0), (.34, .05), (.05, .09), (.035, 2.5)], gun, 10)
    rows = []
    for rad, y in ((1.62, 2.12), (1.56, 2.22), (.8, 2.52), (.05, 2.74)):
        rows.append([(cos(i / 8 * tau) * rad, y, sin(i / 8 * tau) * rad) for i in range(8)])
    g.grid(rows, lambda r, c: crimson if c % 2 else cream, cap=False)
    g.grid([[(p[0] * .985, p[1] - .03, p[2] * .985) for p in row] for row in reversed(rows)], bronze, cap=False)
    g.ring((0, 2.13, 0), 1.3, .025, paper, n=8, k=4)
    g.turned([(.42, .72), (.44, .75), (.42, .78)], wood, 16)
    for i in range(3):
        a = i / 3 * tau + .5
        x, z = cos(a) * .92, sin(a) * .92
        g.turned([(.17, .44), (.18, .47), (.16, .49)], wood, 12, (x, 0, z))
        g.tube((x, .02, z), (x, .44, z), .03, gun, n=6)
        g.turned([(.15, 0), (.15, .02), (.03, .04)], gun, 10, (x, 0, z))
    g.orb((0, .84, 0), (.06, .08, .06), paper, 8, 6)
    g.done()


def shelter():
    g = module('Shelter')
    rows = []
    for x in (-2.8, 2.8):
        rows.append([(x, y, z) for y, z in ((2.86, -.98), (3.02, -.4), (3.02, .4), (2.8, .92), (2.72, .92), (2.93, .4), (2.93, -.4), (2.78, -.98))])
    g.grid(rows, carbon)
    g.box((0, 2.78, -.98), (5.5, .05, .05), jet, .2)
    g.box((0, 2.86, .1), (4.8, .04, .1), headlamp, .2)
    g.box((0, 1.5, .8), (5.3, 2.3, .05), frost, .2)
    for i, m in enumerate(panel):
        g.box((-1.75 + i * 1.75, 1.75, .765), (1.3, .62, .02), carbon, 0)
        g.box((-1.75 + i * 1.75, 1.75, .75), (1.16, .48, .02), m, 0)
    for x in (-2.6, -.9, .9, 2.6):
        g.box((x, 1.45, .78), (.09, 2.9, .11), gun, .2)
    g.box((-2.62, 1.35, .05), (.13, 2.1, 1.35), carbon, .1)
    for s in (-1, 1):
        g.box((-2.62 + s * .075, 1.35, .05), (.01, 1.9, 1.18), screen, 0)
    for i in range(4):
        g.box((.4, .46, .36 + i * .1), (3.4, .05, .08), wood, .2)
    for x in (-1.0, 1.8):
        g.box((x, .22, .5), (.08, .44, .36), gun, .2)
    g.box((3.1, 1.7, -.3), (.12, 3.4, .5), carbon, .15)
    g.box((3.1, 2.7, -.3), (.15, 1.0, .4), jet, .1)
    g.done()


def kiosk():
    g = module('Kiosk')
    g.turned([(1.12, 0), (1.12, .18), (1.0, .22), (1.0, .98), (1.1, 1.0), (1.1, 1.08)], teal, 24)
    goods = [shelf, amber, shelf, crimson, cream, shelf, moss, shelf]
    g.turned([(1.0, 1.08), (1.0, 1.42), (1.02, 1.45), (1.02, 1.5), (1.0, 1.53), (1.0, 1.86), (1.02, 1.89), (1.02, 1.94), (1.0, 1.97), (1.0, 2.32)],
             lambda r, c: carbon if c % 6 == 0 or r % 4 in (1, 2, 3) else goods[(c * 5 + r * 3) % 8], 24)
    g.ring((0, 2.27, 0), 1.03, .03, paper, n=24, k=4)
    g.turned([(1.52, 2.32), (1.56, 2.4), (1.1, 2.62), (.3, 2.86), (.12, 3.3)], bronze, 24)
    g.ring((0, 2.36, 0), 1.55, .03, rose, n=24, k=5)
    g.turned([(.86, 2.62), (.86, 2.9), (.86, 3.2), (.86, 3.5)], lambda r, c: carbon if c % 6 == 0 else panel[c // 6 % 3] if (c + r) % 5 else cream, 24)
    g.ring((0, 3.52, 0), .88, .04, gun, n=24, k=5)
    g.tube((0, 3.2, 0), (0, 4.6, 0), .025, steel, n=6)
    g.orb((0, 4.62, 0), .07, tail, 8, 6)
    g.done()


def torii():
    g = module('Torii')
    for s in (-1, 1):
        g.tube((s * 4.3, 0, 0), (s * 4.06, 6.4, 0), .31, lacquer, .26, n=14)
        g.turned([(.46, 0), (.46, .5), (.36, .62)], carbon, 14, (s * 4.3, 0, 0))
        g.ring((s * 4.27, .78, 0), .33, .035, ember, n=18, k=5)
    g.box((0, 5.2, 0), (9.5, .42, .3), lacquer, .12)
    g.box((0, 5.72, 0), (.7, 1.0, .24), carbon, .1)
    g.box((0, 5.72, -.13), (.46, .74, .03), paper, .1)
    g.box((0, 5.72, .13), (.46, .74, .03), paper, .1)
    # The top beam lifts towards its ends.
    for y, h, d, m in ((6.55, .2, .42, lacquer), (6.86, .2, .62, carbon)):
        rows = []
        for i in range(13):
            x = -5.7 + 11.4 * i / 12
            up = .5 * abs(x / 5.7) ** 2.6
            tip = 1 + .04 * abs(x / 5.7)
            rows.append([(x * tip, y + up + h, -d / 2), (x * tip, y + up + h, d / 2), (x * tip, y + up - h, d / 2), (x * tip, y + up - h, -d / 2)])
        g.grid(rows, m)
    g.box((0, 4.95, 0), (7.6, .05, .12), ember, .2)
    g.done()


def scooter():
    """A low electric bike, parked on its stand."""
    g = module('Scooter')
    for z in (-.78, .74):
        g.ring((0, .33, z), .27, .07, carbon, 'x', 20, 7, 1.0)
        g.ring((0, .33, z), .20, .014, rose, 'x', 20, 5)
        g.tube((-.05, .33, z), (.05, .33, z), .09, steel, n=10)
    g.loft([(-.72, 0, .74, .06, .05), (-.5, 0, .72, .15, .15), (-.1, 0, .60, .17, .2), (.35, 0, .58, .16, .16), (.7, 0, .70, .13, .07), (.98, 0, .82, .05, .03)], crimson, 14)
    g.loft([(-.02, 0, .82, .12, .04), (.3, 0, .80, .15, .05), (.66, 0, .86, .13, .05)], carbon, 12)
    g.tube((0, .36, -.78), (0, .98, -.46), .045, steel, n=8)
    g.tube((-.32, 1.0, -.42), (.32, 1.0, -.42), .022, carbon, n=6)
    g.loft([(-.80, 0, .84, .03, .03), (-.68, 0, .88, .12, .1), (-.5, 0, .96, .1, .1)], glass, 10)
    g.box((0, .80, -.78), (.14, .05, .05), headlamp)
    g.box((0, .84, .97), (.14, .03, .03), tail)
    g.tube((.05, .50, .1), (.27, .02, .2), .018, steel, n=5)
    g.box((0, .40, .12), (.2, .3, .5), gun, .15)
    g.done()


def clutter():
    """What collects in a back lane."""
    r = Random(4)
    g = module('Clutter')
    g.box((-.6, .62, 0), (1.7, 1.12, .95), teal, .06)
    g.box((-.6, 1.21, -.03), (1.76, .08, 1.02), carbon, .2, {'x': .04})
    for x in (-1.2, 0):
        g.box((x, .62, -.5), (.08, .9, .05), gun, .2)
    for i, (x, y, z, s) in enumerate(((.75, .26, .1, .52), (1.32, .24, -.06, .48), (.98, .74, .06, .44))):
        g.box((x, y, z), (s * 1.1, s, s), [rust, amber, wood][i], .06, {'y': r.uniform(-.3, .3)})
    for i in range(4):
        s = r.uniform(.2, .3)
        g.orb((r.uniform(.4, 1.6), s * .8, -.5 - r.uniform(0, .2)), (s, s * .85, s), carbon, 8, 6)
    g.done()


# --- Lines strung across a street -------------------------------------------------
def sag(x, drop, high=0):
    return high - drop * (1 - (x / 5) ** 2)


def strings():
    # One lantern on a short cord, in two colours.
    for k, m in enumerate((ember, paper)):
        g = module('Lantern%d' % k)
        g.tube((0, 0, 0), (0, -.18, 0), .012, carbon, n=4)
        g.turned([(.09, -.18), (.24, -.25), (.31, -.44), (.30, -.6), (.21, -.76), (.09, -.8)], m, 12)
        for h in (-.17, -.81):
            g.turned([(.11, h - .02), (.11, h + .02)], carbon, 8)
        g.tube((0, -.82, 0), (0, -1.05, 0), .018, lacquer, .035, n=5)
        g.done()
    # A cord 10 m long that hangs 1 m. The game scales both.
    g = module('Cable')
    g.wire([V((-5 + i, sag(-5 + i, 1), 0)) for i in range(11)], .016, carbon, 4)
    g.done()

    r = Random(3)
    g = module('Wires')
    for k in range(5):
        drop, z, h = r.uniform(.5, 1.5), r.uniform(-.3, .3), r.uniform(-.4, .4)
        g.wire([V((-5 + i * 1.25, sag(-5 + i * 1.25, drop, h * (i / 8)), z)) for i in range(9)], r.uniform(.014, .03), carbon, 4)
    for x in (-3.1, 1.7):
        g.box((x, sag(x, .9) - .05, 0), (.34, .16, .2), gun)
    g.done()

    # Four metres of washing.
    for k, order in enumerate(([cream, denim, crimson, cream], [teal, cream, amber, petal, denim])):
        g = module('Laundry%d' % k)
        g.wire([V((-2 + i * .5, sag(-5 + i * 1.25, .16), 0)) for i in range(9)], .01, cream, 4)
        n = len(order)
        for i, m in enumerate(order):
            w = 3.5 / n - .1
            x, h = -1.75 + i * 3.5 / n, r.uniform(.6, 1.3)
            a, b = sag(x * 2.5, .16), sag((x + w) * 2.5, .16)
            sway = r.uniform(-.12, .12)
            for back in (0, 1):
                q = -.012 * back
                rows = [[(x, a, q), (x + w / 2, (a + b) / 2, .03 + q), (x + w, b, q)],
                        [(x + .02, a - h * .5, sway * .4 + q), (x + w / 2, (a + b) / 2 - h * .5, .06 + q), (x + w - .02, b - h * .5, sway * .5 + q)],
                        [(x + .03, a - h, sway + q), (x + w / 2, (a + b) / 2 - h, sway + .05 + q), (x + w - .03, b - h, sway + q)]]
                g.grid([row[::-1] for row in rows] if back else rows, m, wrap=False)
        g.done(60, recalc=False)


# --- Fittings that hang on a wall -------------------------------------------------
def fittings():
    g = module('Aircon')
    g.box((0, 0, .32), (.96, .72, .44), white, .08)
    g.ring((-.12, 0, .55), .25, .02, gun, 'z', 16, 5)
    g.tube((-.12, 0, .53), (-.12, 0, .55), .24, carbon, n=14)
    for i in range(3):
        g.box((-.12, 0, .565), (.46, .02, .01), steel, 0, {'z': i * pi / 3})
    g.box((.34, 0, .55), (.14, .56, .02), carbon, 0)
    for x in (-.34, .34):
        g.box((x, -.42, .26), (.05, .06, .56), rust, 0)
        g.tube((x, -.44, .5), (x, -.72, .02), .02, rust, n=5)
    g.wire([V((.44, -.2, .2)), V((.6, -.3, .12)), V((.6, -1.5, .08))], .025, cream, 6)
    g.done()

    # One storey of fire escape. Stack them 3.3 m apart.
    g = module('Escape')
    for i in range(9):
        g.box((0, 0, .14 + i * .12), (4.6, .03, .05), gun, 0)
    for z in (.1, 1.14):
        g.box((0, -.05, z), (4.7, .12, .05), rust, 0)
    for x in (-2.3, -.8, .8, 2.3):
        g.tube((x, 0, 1.12), (x, 1.02, 1.12), .024, gun, n=5)
        g.tube((x, -.06, 1.1), (x, -.7, .04), .03, rust, n=5)
    for y in (.52, 1.02):
        g.tube((-2.3, y, 1.12), (2.3, y, 1.12), .02, gun, n=5)
        for x in (-2.3, 2.3):
            g.tube((x, y, .1), (x, y, 1.12), .02, gun, n=5)
    for z in (.3, .82):
        g.box((.1, 1.65, z), (4.55, .13, .04), rust, 0, {'z': .815})
    for i in range(12):
        t = (i + .5) / 12
        g.box((-1.5 + 3.1 * t, 3.3 * t, .56), (.27, .03, .52), gun, 0)
    g.done()

    g = module('Capsule')
    rows = []
    for z, k in ((0, 1), (1.62, 1), (1.86, .93), (1.98, .8)):
        rows.append([(x * k, y * k, z) for x, y in ((1.24, 1.0), (1.02, 1.2), (-1.02, 1.2), (-1.24, 1.0), (-1.24, -1.0), (-1.02, -1.2), (1.02, -1.2), (1.24, -1.0))])
    g.grid(rows, white)
    g.ring((0, .06, 1.98), .62, .07, gun, 'z', 18, 5)
    g.tube((0, .06, 1.95), (0, .06, 2.0), .58, warm, n=18)
    g.box((0, .06, 2.0), (1.14, .05, .02), gun, 0)
    g.box((0, .06, 2.0), (.05, 1.14, .02), gun, 0)
    g.box((0, -.98, 2.0), (1.3, .16, .06), carbon, .2)
    g.box((.86, .86, 1.96), (.2, .06, .05), mint, .2)
    g.done()

    # A balcony given over to a small tree.
    r = Random(12)
    g = module('Bower')
    g.box((0, 0, 1.0), (5.2, .26, 2.2), white, .1)
    g.box((0, -.17, 2.04), (5.0, .05, .05), warm, 0)
    g.box((0, .56, 2.05), (5.1, .86, .05), glass, 0)
    g.box((0, 1.02, 2.05), (5.2, .06, .1), steel, 0)
    for s in (-1, 1):
        g.box((s * 2.55, .56, 1.1), (.05, .86, 1.9), glass, 0)
    g.box((-1.3, .34, 1.3), (1.9, .5, .9), stone, 0)
    g.box((1.5, .28, 1.4), (1.6, .4, .7), stone, 0)
    g.tube((-1.3, .5, 1.3), (-1.16, 2.0, 1.36), .06, bark, .04, n=6)
    for i in range(5):
        s = r.uniform(.26, .4)
        g.orb((.9 + i * .3, .56 + s * .5, 1.4 + r.uniform(-.1, .1)), (s, s * .9, s), [leaf, moss, pine][i % 3], 8, 5)
    foliage = Part('BowerLeaves', g.parent)
    for c, size in ((V((-1.6, 2.1, 1.2)), .8), (V((-.8, 2.5, 1.5)), .75), (V((-1.3, 3.0, 1.2)), .6)):
        for _ in range(30):
            d = V((r.gauss(0, 1), r.gauss(0, .8), r.gauss(0, 1))).normalized()
            foliage.leaf(c + d * size * r.uniform(.6, 1.05), d, r.uniform(.34, .52), [leaf, moss, pine, lime][r.randrange(4)], r)
    for i in range(26):
        x = r.uniform(-2.4, 2.4)
        y = r.uniform(.1, .5)
        foliage.leaf(V((x, y, 2.12)), (0, 0, 1), r.uniform(.14, .26), [leaf, moss][i % 2], r)
    foliage.done(20, recalc=False)
    g.done()
    g = module('BowerFar')
    g.box((0, 0, 1.0), (5.2, .26, 2.2), white, 0)
    g.box((0, .5, 2.05), (5.1, .95, .05), glass, 0)
    g.box((0, -.17, 2.04), (5.0, .05, .05), warm, 0)
    foliage = Part('BowerFarLeaves', g.parent)
    for i in range(16):
        d = V((r.gauss(0, 1), r.gauss(0, .8), r.gauss(0, 1))).normalized()
        foliage.leaf(V((-1.25, 2.4, 1.3)) + d * .75, d, r.uniform(.8, 1.05), [leaf, moss, pine, lime][i % 4], r)
    foliage.done(20, recalc=False)
    g.done()


# --- Rooftops ----------------------------------------------------------------------
def rooftops():
    g = module('Greenhouse')
    g.box((0, .2, 0), (8.2, .4, 5.4), stone, .06)
    # Panes differ a little, as if each bed had its own lamps.
    glow = [mat('Pane%d' % i, h, k) for i, (h, k) in enumerate((('8fb86a', .72), ('a9c977', .8), ('c8d48c', .9), ('6d9a5c', .85)))]
    tone = Random(17)
    for s in (-1, 1):
        for i in range(6):
            x0, x1 = -3.96 + i * 1.32, -2.64 + i * 1.32
            for low, high, m in ((.4, 1.4, tone.choice((0, 3))), (1.4, 2.4, tone.randrange(4))):
                g.poly([(x0, low, s * 2.55), (x1, low, s * 2.55), (x1, high, s * 2.55), (x0, high, s * 2.55)][::s], glow[m])
            for a, b in ((0, .5), (.5, 1)):
                y0, z0, y1, z1 = 2.4 + 1.5 * a, 2.6 * (1 - a), 2.4 + 1.5 * b, 2.6 * (1 - b)
                g.poly([(x0, y0, s * z0), (x1, y0, s * z0), (x1, y1, s * z1), (x0, y1, s * z1)][::s], glow[tone.randrange(1, 4)])
        for i in range(4):
            z0, z1 = -2.6 + i * 1.3, -1.3 + i * 1.3
            top = lambda z: 3.9 - 1.5 * abs(z) / 2.6
            g.poly([(s * 3.95, .4, z1), (s * 3.95, .4, z0), (s * 3.95, top(z0), z0), (s * 3.95, top(z1), z1)][::s], glow[tone.randrange(4)])
    for i in range(7):
        x = -3.96 + i * 1.32
        for s in (-1, 1):
            g.box((x, 1.4, s * 2.6), (.09, 2.1, .09), white, 0)
            g.tube((x, 2.42, s * 2.62), (x, 3.94, 0), .05, white, n=4)
    for y, z in ((2.42, 2.62), (2.42, -2.62), (3.96, 0), (3.2, 1.3), (3.2, -1.3), (1.4, 2.62), (1.4, -2.62)):
        g.box((0, y, z), (8.0, .09, .09), white, 0)
    for s in (-1, 1):
        for z in (-1.3, 0, 1.3):
            g.box((s * 3.98, 1.9, z), (.08, 3.0 if z == 0 else 2.6, .08), white, 0)
    r = Random(9)
    for i in range(30):
        z = r.choice((-2.6, 2.6))
        g.orb((r.uniform(-3.6, 3.6), r.uniform(.6, 1.5), z), (r.uniform(.3, .6), r.uniform(.35, .75), .05), [leaf, pine, moss][i % 3], 7, 4)
    g.done()

    # Frame for a rooftop screen 12 m wide and 6 m high. The game adds the picture.
    g = module('Hoarding')
    for i in range(5):
        x = -5.6 + i * 2.8
        g.tube((x, 0, 1.9), (x, 8.0, .3), .09, rust, n=6)
        g.box((x, 4.5, .2), (.16, 9.0, .16), gun, 0)
        g.tube((x, 1.4, .2), (x, 1.2, 1.7), .06, rust, n=5)
        g.tube((x, 5.0, .2), (x, 4.2, 1.1), .06, rust, n=5)
        if i < 4:
            for y in (0, 4):
                g.tube((x, y + .4, .2), (x + 2.8, y + 3.8, .2), .05, rust, n=5)
    for y in (2.55, 9.0):
        g.box((0, y, 0), (12.6, .22, .5), carbon, .1)
    for s in (-1, 1):
        g.box((s * 6.2, 5.8, 0), (.22, 6.6, .5), carbon, .1)
    g.box((0, 2.3, -.7), (12.4, .06, .9), gun, 0)
    g.tube((-6.2, 3.2, -1.1), (6.2, 3.2, -1.1), .025, gun, n=4)
    for i in range(6):
        x = -5 + i * 2
        g.tube((x, 2.35, -.4), (x, 2.7, -1.5), .035, gun, n=5)
        g.box((x, 2.72, -1.5), (.5, .1, .2), headlamp, .2, {'x': -.5})
    for x in (-6.1, 6.1):
        g.orb((x, 9.3, 0), .12, tail, 8, 6)
    g.done()

    g = module('TurbineMast')
    g.turned([(.7, 0), (.7, .3), (.24, .5), (.14, 3.2), (.1, 9.4)], white, 14)
    g.orb((0, 9.5, 0), .13, tail, 8, 6)
    g.done()
    g = module('TurbineRotor')
    for k in range(3):
        rows = []
        for i in range(15):
            t = i / 14
            a = k / 3 * tau + t * 1.9
            rad = 1.55 * (.42 + .58 * sin(pi * (.12 + .76 * t)))
            d, n = V((cos(a), 0, sin(a))), V((-sin(a), 0, cos(a)))
            c = d * rad + V((0, t * 5.2, 0))
            rows.append([c - n * .3, c + d * .05, c + n * .3, c - d * .05])
        g.grid(rows, lambda r, c: white if 1 < r < 12 else crimson)
        for y, t in ((.9, .17), (4.3, .83)):
            a = k / 3 * tau + t * 1.9
            rad = 1.55 * (.42 + .58 * sin(pi * (.12 + .76 * t)))
            g.tube((0, y, 0), (cos(a) * rad, y, sin(a) * rad), .05, steel, n=6)
    g.done(50)

    g = module('Crane')
    def lattice(a, b, half, bays, m, up=V((0, 1, 0))):
        a, b = V(a), V(b)
        d = (b - a).normalized()
        side = d.cross(up if abs(d.dot(up)) < .9 else V((0, 0, 1))).normalized()
        rise = side.cross(d)
        corner = [(side * x + rise * y) * half for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        for c in corner:
            g.tube(a + c, b + c, .08, m, n=5)
        for i in range(bays):
            p, q = a.lerp(b, i / bays), a.lerp(b, (i + 1) / bays)
            for k in range(4):
                g.tube(p + corner[k], q + corner[(k + 1) % 4], .04, m, n=4, cap=False)
    g.box((0, .3, 0), (4.4, .6, 4.4), stone, .06)
    lattice((0, .5, 0), (0, 21, 0), .8, 13, amber)
    g.turned([(1.5, 20.8), (1.5, 21.5)], carbon, 16)
    lattice((0, 22.3, 1.2), (0, 22.3, -27), .55, 17, amber)
    lattice((0, 22.3, 1.2), (0, 22.3, 9.4), .55, 5, amber)
    lattice((0, 21.5, 0), (0, 27.4, .5), .5, 4, amber)
    for z in (-11, -20, 8.6):
        g.tube((0, 27.4, .5), (0, 22.9, z), .035, steel, n=4)
    g.box((0, 21.4, 8.3), (2.0, 2.0, 2.0), stone, .08)
    g.box((1.35, 21.4, -.9), (1.3, 1.9, 1.9), white, .1)
    g.box((1.35, 21.7, -1.86), (1.1, 1.0, .05), glass, .1)
    g.box((0, 21.6, -17), (1.0, .3, 1.2), carbon, .1)
    for s in (-.3, .3):
        g.tube((s, 21.5, -17), (s * .4, 11.8, -17), .02, carbon, n=4)
    g.box((0, 11.5, -17), (.5, .7, .3), amber, .2)
    for p in ((0, 27.9, .5), (0, 23.1, -26.9), (0, 23.1, 9.3)):
        g.orb(p, .22, tail, 8, 6)
    g.box((0, 21.72, -14), (.1, .08, 24), sodium, 0)
    g.done()


# --- Set pieces ----------------------------------------------------------------------
def ferry():
    g = module('Ferry')
    g.loft([(-9.2, 0, 1.5, .12, .5, .7), (-7.4, 0, 1.2, 1.5, .85, .7), (-3, 0, 1.05, 2.5, .95, .7), (5.5, 0, 1.05, 2.6, .95, .7), (8.2, 0, 1.2, 2.3, .8, .7)], white, 22)
    g.loft([(-6.2, 0, 2.2, .5, .3, .6), (-4.4, 0, 2.7, 1.8, .85, .6), (-1, 0, 2.95, 2.15, 1.15, .6), (5.2, 0, 2.95, 2.15, 1.15, .6), (7.4, 0, 2.5, 1.7, .6, .6)],
           lambda r, c: glass if r < 2 and 1 < c < 10 else teal, 22)
    for s in (-1, 1):
        g.box((s * 2.14, 2.86, 1.9), (.06, .62, 7.0), warm, 0)
        for i in range(8):
            g.box((s * 2.18, 2.86, -1.5 + i * .98), (.06, .7, .12), teal, 0)
        g.box((s * 2.55, 1.42, .6), (.08, .1, 13), jet, .2)
    g.box((0, 4.2, 2), (2.6, .1, 5.4), glass, .2)
    g.tube((0, 4.1, 4.6), (0, 6.4, 5.2), .07, white, .03, n=8)
    g.box((0, 5.4, 4.95), (1.5, .08, .22), white, .2)
    g.orb((0, 6.5, 5.22), .12, tail, 8, 6)
    g.box((0, 2.1, -8.6), (.6, .16, .2), headlamp)
    g.box((0, 1.5, 8.25), (3.4, .1, .06), tail)
    g.done()


def armillary():
    """Rings for the sculpture under the Halo. The game turns each one."""
    for i, (R, m, lit) in enumerate(((9.2, bronze, sodium), (7.7, steel, jet), (6.3, bronze, rose))):
        g = module('Orrery%d' % i)
        rows = []
        n = 84
        for k in range(n + 1):
            a = k / n * tau
            d = V((cos(a), sin(a), 0))
            rows.append([d * (R - .3) + V((0, 0, -.42)), d * (R + .24) + V((0, 0, -.42)), d * (R + .24) + V((0, 0, .42)), d * (R - .3) + V((0, 0, .42))])
        g.grid(rows, m, cap=False)
        g.ring((0, 0, 0), R - .33, .07, lit, 'z', n, 5)
        for k in range(24):
            a = k / 24 * tau
            g.box((cos(a) * (R + .28), sin(a) * (R + .28), 0), (.12, .5 if k % 6 else 1.1, .9), gun, 0, {'z': a - pi / 2})
        for s in (-1, 1):
            g.orb((s * (R + .1), 0, 0), .52, gun, 12, 8)
        g.done(30)
    g = module('OrreryCore')
    g.orb((0, 0, 0), 2.3, glass, 28, 16)
    for ax in 'xyz':
        g.ring((0, 0, 0), 2.36, .06, warm, ax, 48, 5)
    for i in range(18):
        t, a = (i * .618) % 1 * 2 - 1, i * 2.4
        r = (1 - t * t) ** .5
        g.orb((cos(a) * r * 2.36, t * 2.36, sin(a) * r * 2.36), .13, paper, 8, 6)
    g.done()
    g = module('OrreryBase')
    g.turned([(6.4, 0), (6.4, .35), (6.0, .45), (6.0, .8), (3.2, 1.0), (1.3, 2.4), (.7, 4.6), (.55, 9.4)], stone, 36)
    g.ring((0, .42, 0), 6.25, .05, jet, n=48, k=5)
    g.ring((0, .9, 0), 4.6, .05, sodium, n=40, k=5)
    g.done()


tree('Ginkgo', [gold, gold, honey, lime], 31)
tree('Elm', [leaf, moss, pine, lime], 77, high=7.8, spread=2.4)
blossom()
bamboo()
meadow()
hedge()
bollard()
bench()
cafe()
shelter()
kiosk()
torii()
scooter()
clutter()
strings()
fittings()
rooftops()
ferry()
armillary()

export(Path(__file__).resolve().parents[2] / 'public/models/metropolis.glb')
