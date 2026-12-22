"""New Meridian skyline. Run Blender 5.3 with -b -P art/blender/landmarks.py.

Model-space dimensions are metres, Y up, consistent with the gameplay volumes.
Each landmark becomes one GLB node, then one instanced batch in district.js.
"""
from math import cos, pi, sin, tau
from pathlib import Path
from random import Random

import bpy
from mathutils import Vector as V

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path(__file__).resolve().parents[2] / 'public/models/landmarks.glb'
out.parent.mkdir(exist_ok=True, parents=True)

X, Y, Z = V((1, 0, 0)), V((0, 1, 0)), V((0, 0, 1))
rng = Random(92089)
materials = {}


def tint(name, value, light=0):
    mat = bpy.data.materials.new(name)
    if bpy.app.version < (5, 0):
        mat.use_nodes = True
    shader = mat.node_tree.nodes['Principled BSDF']
    rgba = tuple((v / 255)**2.2 for v in bytes.fromhex(value)) + (1,)
    shader.inputs['Base Color'].default_value = rgba
    if light:
        shader.inputs['Emission Color'].default_value = rgba
        shader.inputs['Emission Strength'].default_value = light
    materials[name] = mat
    return name


black = tint('Carbon', '0d1726')
steel = tint('Gunmetal', '445667')
alloy = tint('Zinc', '8da0ae')
white = tint('Ivory', 'c9d1ce')
brass = tint('Gilt', 'f1a642')
copper = tint('Copper', 'ba5828')
teal = tint('Laminated', '1f5d71')
prism = tint('Blue', '182e4b')
slate = tint('Smoked', '324356')
ice = tint('Ice', 'baddff', .96)
warm = tint('Warm', 'ffcf9e', .88)
blue = tint('Cool', '11cfff', 2.75)
amber = tint('Sodium', 'ff8518', 4)
lemon = tint('Solar', 'ffce61', 5.2)
red = tint('Marker', 'ff1744', 4.5)
rose = tint('Amplifier', 'ff2875', 2.35)
mint = tint('Crystal', '33ffce', 1.9)

verts, faces, slots = [], [], []


def samples(n):
    return [i / n for i in range(n+1)]


def profile(n):
    return [(cos(i*tau/n), sin(i*tau/n)) for i in range(n)]


def rect(cut=0):
    if not cut:
        return [(-1,-1), (1,-1), (1,1), (-1,1)]
    a = 1-cut
    return [(-a,-1),(a,-1),(1,-a),(1,a),(a,1),(-a,1),(-1,a),(-1,-a)]


def face(ids, mat):
    faces.append(ids)
    slots.append(mat)


def loft(mat, outline, sections, close=False):
    """A sweep with handed cross-sections. U cross V points along its axis."""
    n = len(outline)
    first = len(verts)
    for center, u, v in sections:
        for a,b in outline:
            x,y,z = V(center) + u*a + v*b
            verts.append((x,-z,y))
    if not close:
        face([first+i for i in reversed(range(n))], mat)
        last = first+n*(len(sections)-1)
        face([last+i for i in range(n)], mat)
    for j in range(len(sections)-1+close):
        a = first+n*j
        b = first+n*((j+1)%len(sections))
        for k in range(n):
            i = (k+1)%n
            face([a+k,a+i,b+i,b+k], mat)


def panel(mat, points, normal):
    p = list(map(V, points))
    if (p[1]-p[0]).cross(p[2]-p[0]).dot(normal) < 0:
        p.reverse()
    first = len(verts)
    verts.extend((x,-z,y) for x,y,z in p)
    face(list(range(first,len(verts))), mat)


def beam(mat, start, end, width, depth=None):
    a,b = V(start),V(end)
    tangent = (b-a).normalized()
    u = tangent.cross(Z if abs(tangent.z)<.85 else X).normalized()
    v = tangent.cross(u)
    loft(mat, rect(), [(p,u*width*.5,v*(depth or width)*.5) for p in (a,b)])


def mast(x, y, z, h, r=.28):
    loft(steel, profile(6), [((x,y+a,z), X*b, -Z*b) for a,b in
        [(0,r*2), (h*.21,r*1.7), (h*.22,r), (h,r*.51)]])
    beam(red, (x,y+h,z), (x,y+h+.58,z), r*1.86)


def podium(mat, y, h, w, d, cut=.18):
    loft(mat, rect(cut), [((0,p,0),X*w*.5,-Z*d*.5) for p in (y,y+h)])


def band(mat, r, y, height, n=18):
    loft(mat, profile(n), [((0,p,0),X*r,-Z*r) for p in (y,y+height)])


def strip(mat, a, b, low, high):
    panel(mat, [a+Y*low,b+Y*low,b+Y*high,a+Y*high], (a+b)*.5)


def windows(a, b, low, height, count, chance=.36, lights=(ice, warm)):
    """Irregular patches of occupied rooms behind a continuous spandrel."""
    for i in range(count):
        if rng.random() < chance:
            strip(rng.choice(lights), a.lerp(b,(i+.07)/count), a.lerp(b,(i+.94)/count),
                  low, low + height*rng.choice([.5,1.,1.]))


def export(name):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    keys = list(dict.fromkeys(slots))
    for key in keys:
        mesh.materials.append(materials[key])
    mesh.polygons.foreach_set('material_index', [keys.index(s) for s in slots])
    mesh.validate()
    mesh.update()
    bpy.context.collection.objects.link(bpy.data.objects.new(name,mesh))
    print(name, len(verts), 'vertices,', sum(len(f)-2 for f in faces), 'triangles')
    verts.clear()
    faces.clear()
    slots.clear()


# Solar observatory. A hollow astrolabe and an offset second ring run between
# two inclined pylons. The opening remains clear in both the mesh and gameplay.
podium(steel, 0, 1.23, 23.2, 13.5, .23)
podium(black, 1.23, 3.35, 22.2, 12.3, .21)
podium(alloy, 4.55, .61, 23.25, 13, .23)
podium(brass, 5.16, .21, 21.8, 12.3, .23)
for s in (-1,1):
    for i in range(2):
        windows(V((-8.66,0,s*6.18)), V((8.66,0,s*6.18)), 1.47+i*1.45, .96, 11, .72)
        windows(V((s*11.14,0,-4.69)), V((s*11.14,0,4.69)), 1.47+i*1.45, .96, 7, .54)
    for x in [-8.34,-4.17,0,4.17,8.34]:
        beam(steel,(x,1.17,s*6.26),(x,4.7,s*6.26),.22)
    for side in [-1,1]:
        path = [V((s*x,y,side*z)) for x,y,z in [(9.2,.3,4.8),(10.52,7,3.61),(10.32,15.8,2.2)]]
        for a,b in zip(path,path[1:]):
            beam(black,a,b,1.12)
            beam(brass,a+Z*side*.59,b+Z*side*.59,.48,.17)
        beam(steel,(s*5.7,5,side*4.2),path[-1],.65)
        beam(amber,(s*8.9,5,side*4.31),(s*9.71,8.3,side*3.79),.14)
    mast(s*11.1, 5.1, 0, 6.15)
    # Four nested cylinders at each trunnion.
    for sign in (-1,1):
        for i,(r,m) in enumerate([(1.63,steel),(1.29,brass),(.92,black),(.59,lemon)]):
            loft(m, profile(12), [((s*10.32,15.8,sign*(2.3+i*.24)+dz),X*r,Y*r)
                                  for dz in (-.16,.16)])


def arch(mat, radius, width, dz, depth, a=0, b=tau, n=44):
    angles = [a+(b-a)*i/n for i in range(n+(b-a<tau))]
    rows = []
    for t in angles:
        u = X*cos(t)+Y*sin(t)
        rows.append((Y*15.8+u*radius+Z*dz,u*width*.5,-Z*depth*.5))
    loft(mat, rect(), rows, close=b-a>=tau)


arch(black,9.83,2.07,0,3.64)
arch(brass,10.68,.86,0,1.58)
arch(copper,8.85,.45,0,3.72)
arch(amber,8.54,.16,0,1.96)
for s in [-1,1]:
    arch(brass,10.54,.51,s*1.87,.26)
    arch(lemon,9.26,.43,s*1.924,.22)
    arch(amber,8.75,.12,s*1.876,.22)
    for j in range(28):
        t = j*tau/28
        u = X*cos(t)+Y*sin(t)
        p = Y*15.8+Z*s*1.86
        beam(white if j%7==0 else brass, p+u*9.59, p+u*10.23, .24 if j%7 else .44, .23)
    for j in range(4):
        a = (.5+j)*pi/2
        arch(copper,11.35,.64,s*.69,1.3,a-.53,a+.53,9)
        arch(lemon,11.45,.17,s*1.368,.12,a-.41,a+.41,7)
        arch(black,7.91,.52,s*.92,.64,a-.4,a+.4,7)
        arch(amber,7.89,.18,s*1.28,.11,a-.37,a+.37,6)
        for k in [-.25,.25]:
            u=X*cos(a+k)+Y*sin(a+k)
            beam(alloy,Y*15.8+u*7.93+Z*s*.98,Y*15.8+u*8.89+Z*s*.98,.34)
export('Solar')


# Spinnaker. The high tensile mast sweeps outward as the atrium recedes.
podium(black, 0, 3.25, 23.6, 20.5)
podium(alloy, 3.25, .4, 23.99, 20.9)
podium(blue, 3.65, .16, 22.92, 19.94)
podium(steel, 3.81, .62, 21.48, 18.24)


def sail(t):
    left = -10.1+2.24*t+1.64*sin(pi*t)
    right = 10.34-16.32*t**1.56
    d = 8.66-1.57*t-4.46*t*t
    return V(((left+right)*.5,3.99+t*39,0)), X*((right-left)*.5), -Z*d


def glass_point(t,u,s):
    p,w,d = sail(t)
    return p + w*u - s*d*1.012


loft(teal, rect(.15), [sail(t) for t in samples(20)])
for i in range(14):
    u = i/14
    loft(steel if i%3 else white, rect(.15), [
        (p,x*1.045,z*1.054) for p,x,z in (sail(u),sail(u+.01))
    ])
    for s in [-1,1]:
        # Each strip leans and narrows with the glass.
        for j in range(9):
            a,b = -.83+j*.185,-.67+j*.185
            top = u+.055
            corners = [glass_point(t,x,s) for t,x in
                       ((u+.024,a),(u+.024,b),(top,b),(top,a))]
            panel(rng.choice([prism,prism,slate,teal,ice,warm,teal]), corners, s*Z)
        # Wrap both ends with alternating glazed panels and mullions.
        for j in range(6):
            a = -.806 + .27*j
            corners = []
            for t,v in ((u+.023,a),(u+.023,a+.236),(top,a+.236),(top,a)):
                p,x,z = sail(t)
                corners.append(p+(x+X*.068)*s+z*v)
            panel(rng.choice([slate,prism,teal,teal,slate,prism,ice,warm]), corners, s*X)
for s in [-1,1]:
    for j in (-1,1):
        # Sweeping external ribs carry the glazed curtain to the cut roof.
        path = [glass_point(t,j*.824,s)+Z*s*.33 for t in samples(16)]
        for a,b in zip(path,path[1:]):
            beam(white,a,b,.48,.6)
            beam(blue,a+Z*s*.332,b+Z*s*.332,.177,.102)
    for j in range(7):
        a = glass_point(j/7,(-1)**j*.815,s)
        b = glass_point((j+1)/7,(-1)**(j+1)*.815,s)
        beam(alloy,a+s*Z*.182,b+s*Z*.182,.27,.22)
    # A deep open frame above the receding facade has real negative space.
    path=[V((10.67-17.73*t**2.59,2.98+46*t,s*(6.62-5.49*t))) for t in samples(17)]
    for i,(a,b) in enumerate(zip(path,path[1:])):
        beam(alloy,a,b,1.04,.97)
        beam(mint,a+X*.54,b+X*.54,.23,.88)
        if i%2==1:
            anchor=glass_point(i/17,.818,s)
            beam(steel,anchor,a,.32)
    beam(white,path[-1],(-8.52,42,s*2.11),.85)
    for y in (1.15,2.15):
        windows(V((-9.52,0,s*10.28)), V((9.52,0,s*10.28)), y,.66,16,.73)
beam(steel,(-7.1,42.48,0),(-7.1,48.98,0),1.15,2.6)
mast(-7.1,48.98,0,7.11)
export('Spinnaker')


# Vortex. A deep triangular ribbon winds around a cylindrical elevator core.
# The six principal ribs turn continuously rather than revolving the entire tower.
podium(steel, 0, 1.62, 21.54, 21.54, .48)
podium(rose, 1.62, .19, 21.57, 21.57, .48)
podium(black, 1.81, 1.21, 19.79, 19.79, .41)


def rotate(t, radius, a=0):
    a += 2.96*t - .34
    return V((cos(a)*radius, 2.68+42.8*t, -sin(a)*radius))


def rib(t):
    return 9.75-2.33*sin(t*pi)-1.72*t


def tri(t, outside):
    r = rib(t)+outside
    return rotate(t,0), rotate(t,r)-rotate(t,0), rotate(t,r,pi/2)-rotate(t,0)


triangular = [(cos(a)*r,sin(a)*r) for j in range(3) for a,r in
              ((j*tau/3-.17,1),(j*tau/3+.17,1),(j*tau/3+pi/3,.79))]
loft(prism, triangular, [tri(t,0) for t in samples(32)])
for j in range(16):
    t = j/16
    loft(steel if j%4 else alloy, triangular, [tri(t,.28),tri(t+.012,.28)])
    for k,corner in enumerate(triangular):
        a,b = corner,triangular[(k+1)%9]
        if rng.random()<.23:
            continue
        low,high = tri(t+.017,.254),tri(t+.05,.254)
        # Split each twisting bay by its mullions so that nonplanar sections
        # stay clear of the concrete core. Occupancy varies per room.
        panes = 2 if k%3==0 else 3
        for p in range(panes):
            l = (p+.042)/panes
            r = (p+.958)/panes
            corners = []
            for (o,u,v),f in [(low,l),(low,r),(high,r),(high,l)]:
                corners.append(o+u*(a[0]+(b[0]-a[0])*f)+v*(a[1]+(b[1]-a[1])*f))
            panel(rng.choice((warm,slate,teal,slate,ice)),corners,corners[0]-low[0])
for i in range(3):
    for offset in [-.193,.193]:
        path = [rotate(t,rib(t)+.57,i*tau/3+offset) for t in samples(24)]
        for a,b in zip(path,path[1:]):
            beam(white if offset<0 else black,a,b,.59)
    path = [rotate(t,rib(t)+.925,i*tau/3+.115) for t in samples(24)]
    for a,b in zip(path,path[1:]):
        beam(rose,a,b,.362)
    for j in range(15):
        t=j/15
        beam(brass,rotate(t,rib(t)+.67,i*tau/3-.19),
             rotate(t,rib(t)+.65,i*tau/3+.188),.2)
for m,y,h,r in [(black,45.22,1.03,6.12),(alloy,46.25,.52,6.53),(rose,46.77,.34,5.6),
              (black,47.11,2.24,4.58),(ice,49.35,.18,4.66),(alloy,49.53,.75,4.35)]:
    band(m,r,y,h)
for a in [0,tau/3,2*tau/3]:
    mast(2.89*cos(a), 50.28, 2.89*sin(a),4.47)
mast(0,50.28,0,10.62,.376)
export('Vortex')


# Meridian. Tiered sky gardens with chamfered corners, flying buttresses and
# oversailing eaves. Each stepped silhouette picks up the width of its host roof.
for j in range(4):
    w = 21.2 - 3.6*j
    d = w*.885
    y = 7.2*j
    podium(black,y,1.18,w+1.43,d+.92)
    podium(copper,y+1.18,.24,w+1.63,d+1.08)
    podium(slate,y+1.42,4.9,w,d)
    podium(black,y+6.32,.88,w+1.34,d+1.37)
    loft(brass,rect(.18),[
        ((0,y+5.52,0),X*w*.5,-Z*d*.5),
        ((0,y+6.48,0),X*(w*.5+1.62),-Z*(d*.5+1.55)),
        ((0,y+6.91,0),X*(w*.5+1.55),-Z*(d*.5+1.53))
    ])
    podium(amber if j%2==0 else warm,y+6.79,.19,w+3.39,d+3.29)
    for a in [0,pi/2,pi,3*pi/2]:
        along = V((cos(a),0,-sin(a)))
        outwards = V((sin(a),0,cos(a)))
        length,depth = (w,d) if abs(cos(a))>.5 else (d,w)
        p = outwards*(depth*.5+.039)
        half = length*.398
        for h in [y+1.74,y+3.76]:
            windows(p-along*half,p+along*half,h,1.32,9-j,.69,(warm,warm,ice,prism))
            beam(steel,p-along*half+Y*(h-.15),p+along*half+Y*(h-.15),.18)
        for s in [-1,1]:
            leg = p+along*half*s
            beam(black,leg+Y*(y+1),leg+Y*(y+5.85),.52)
            beam(alloy,leg+Y*(y+1.21),leg+Y*(y+6.46)+outwards*1.62,.36)
            beam(amber,leg+Y*(y+1.33)+outwards*.385,leg+Y*(y+5.42)+outwards*1.61,.117)
podium(steel,28.8,2.61,8.74,6.8)
podium(warm,31.41,.17,8.84,6.92)
podium(black,31.58,1.73,7.9,6.1)
for s in [-1,1]:
    mast(s*3.38,33.31,.71,7.8,.38)
mast(0,33.31,0,17.1,.54)
export('Meridian')

bpy.context.view_layer.update()
bpy.ops.export_scene.gltf(filepath=str(out), export_format='GLB', export_yup=True,
                          export_cameras=False, export_animations=False)
print('Built',out)
