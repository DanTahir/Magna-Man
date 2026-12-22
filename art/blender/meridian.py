"""Blender 5.3 modular architecture and transport. Run with blender -b -P art/blender/meridian.py."""
import bpy
from math import pi, sin, cos, sqrt
from mathutils import Vector, Matrix
from pathlib import Path

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path(__file__).resolve().parents[2] / 'public/models/meridian.glb'
materials = {}
for key, col in dict(
    seam='0a101b', graphite='202737', steel='536474', zinc='9aa8ad', porcelain='bbc2c6',
    bronze='a7754d', brass='fd9629', glass='112133', ceramic='84231d',
    led='63f5ff', lamp='ffeac4', signal='ff2545', sodium='ff812b',
).items():
    mat = bpy.data.materials.new(key)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    rgb = tuple((x / 255)**2.2 for x in bytes.fromhex(col)) + (1,)
    shader.inputs['Base Color'].default_value = rgb
    if key in ('led', 'lamp', 'signal', 'sodium'):
        shader.inputs['Emission Color'].default_value = rgb
        shader.inputs['Emission Strength'].default_value = 3
    materials[key] = mat

# Modules use the same coordinates as the game, with local +Z pointing out from a wall.
verts, faces, slots = [], [], []
def section(profile, ends, color):
    first = len(verts)
    n = len(profile)
    for center, u, v in ends:
        for a, b in profile:
            x, y, z = Vector(center)+Vector(u)*a+Vector(v)*b
            verts.append((x,-z,y))
    faces.append([first+i for i in range(n-1,-1,-1)])
    for k in range(len(ends)-1):
        for i in range(n):
            a, b = first+k*n+i, first+k*n+(i+1)%n
            faces.append((a,b,b+n,a+n))
    faces.append([first+n*(len(ends)-1)+i for i in range(n)])
    slots.extend([color]*(n*(len(ends)-1)+2))

def square(bevel=0):
    if not bevel: return [(-1,-1),(1,-1),(1,1),(-1,1)]
    r = 1-bevel
    return [(-r,-1),(r,-1),(1,-r),(1,r),(r,1),(-r,1),(-1,r),(-1,-r)]

def box(c,x,y,z,w,h,d,b=0,r=0):
    u = (w*cos(r)/2, w*sin(r)/2, 0)
    v = (-h*sin(r)/2, h*cos(r)/2, 0)
    section(square(b), [((x,y,z+s*d/2),u,v) for s in [-1,1]], c)

def lathe(c,x,y,z,rows,count=12,axis='y'):
    profile=[(cos(i*2*pi/count),sin(i*2*pi/count)) for i in range(count)]
    if axis=='y':
        ends=[((x,y+h,z),(r,0,0),(0,0,-r)) for h,r in rows]
    else:
        ends=[((x,y,z+h),(r,0,0),(0,r,0)) for h,r in rows]
    section(profile,ends,c)

def tube(c,x,y,z,r,h,n=10,axis='y'):
    lathe(c,x,y,z,[(-h/2,r),(h/2,r)],n,axis)

def finish(name):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    keys = list(dict.fromkeys(slots))
    for key in keys: mesh.materials.append(materials[key])
    for face,key in zip(mesh.polygons,slots): face.material_index=keys.index(key)
    mesh.update()
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    verts.clear()
    faces.clear()
    slots.clear()

# Flared maintenance columns, copper fins, braced porcelain exoskeleton.
for i in range(3):
    shell=['steel','bronze','porcelain'][i]
    box('seam',0,5,.04,1.5,10,.21)
    for s in (-1,1):
        box(shell,s*.61,5,.27,.22,10,.51)
        box('graphite',s*.55,5,.55,.17,10,.08)
    if i==0:
        for x in (-.32,0,.32):
            box(shell,x,5,.32,.2,9.95,.47)
        for y in (1.4,8.6):
            box('graphite',0,y,.38,1.58,1,.59,.12)
            box('zinc',0,y+.33,.7,1.51,.1,.06)
            for j in range(3): box('seam',0,y-.25+j*.17,.69,1.06,.099,.1)
    if i==1:
        for x in (-.33,0,.33): box(shell,x,5,.4,.07,10,.62)
        box('sodium',0,5,.725,.042,9.6,.02)
    if i==2:
        box('steel',0,5,.44,.67,10,.51)
        box('graphite',0,5,.69,.52,10,.09)
        box('led',0,5,.76,.072,9.68,.045)
    finish('Pier'+str(i))

box('graphite',0,0,.14,10,.58,.65)
box('zinc',0,.33,.37,10,.12,.79)
box('seam',0,-.19,.43,10,.24,.16)
for x in [-4.85,-1.61,1.61,4.85]:
    box('steel',x,-.02,.49,.21,.65,.32,.12)
for i in range(5): box('lamp',-3.4+i*.38,.045,.486,.27,.061,.07)
finish('Sill')

# Balconies with cantilevered trusses and sun baffles.
box('seam',0,-.05,.53,7.6,.39,1.65)
box('steel',0,.14,.55,7.8,.1,1.8)
box('glass',0,.68,1.31,7.51,.98,.069)
for y in [.21,1.19]: box('zinc',0,y,1.36,7.72,.078,.14)
for x in [-3.7,-1.42,1.42,3.7]:
    box('graphite',x,.58,1.38,.12,1.24,.17)
for i in range(10): box('bronze',-3.46+i*.18,.71,1.49,.086,.92,.14)
box('lamp',1.46,-.22,1.17,3.2,.061,.18)
finish('Terrace')

# Signal crown and mast.
for s in [-1,1]:
    for t in [-1,1]:
        lathe('steel',s*4.4,0,t*4.4,[(0,1),(1,.9),(8,.26),(11,.15)],8)
        tube('signal',s*4.4,11,t*4.4,.14,.36)
for i in range(4):
    d=10-i*1.48
    box('graphite',0,i*1.9+.9,0,d,1.86,d,.18)
    box('steel',0,i*1.9+1.42,0,d+.4,.43,d+.4,.21)
    box('led' if i==3 else 'lamp',0,i*1.9+1.11,0,d+.21,.115,d+.21,.2)
lathe('graphite',0,7,0,[(0,2),(2,1.53),(2.7,.74),(7,.6),(8,.22),(22,.13)])
for y in (10,13.4,16.2,19.2,25):
    tube('zinc',0,y,0,1 if y<19 else .37,.32)
    tube('signal',0,y+.38,0,.47 if y<19 else .2,.44)
for s in [-1,1]:
    box('zinc',1.35*s,12,0,.52,3.82,.45,.16)
    box('steel',0,11,0,3.38,.26,.27)
tube('signal',0,29,0,.25,.74)
finish('Beacon')

# Paired HVAC fan, condenser slats and galvanized ductwork.
box('seam',0,.23,0,4.48,.46,2.61,.12)
box('steel',0,.91,0,4.24,1.34,2.45,.07)
for s in (-1,1):
    box('graphite',0,.92,s*1.23,3.75,.96,.075)
    for k in range(7): box('zinc',0,.52+.127*k,1.29*s,3.68,.043,.09)
    lathe('zinc',1.03*s,1.58,0,[(0,.95),(.17,.95),(.21,.86)],20)
    tube('seam',1.03*s,1.796,0,.8,.016,20)
    for i in range(9):
        a=i*2*pi/9
        section([(.07,0),(.23,-.17),(.72,-.2),(.76,.09),(.26,.08)],
         [((1.03*s,y,0),(cos(a),0,sin(a)),(sin(a),0,-cos(a))) for y in (1.81,1.836)],'steel')
    tube('graphite',1.03*s,1.88,0,.2,.17)
    box('brass',1.66*s,1.5,1.28,.46,.086,.13)
finish('Cooler')

# Modular tram. Tapered ends, sloping windscreen and passenger windows.
section(square(.3), [((0,1.9,z),(w,0,0),(0,h,0)) for z,w,h in
                      [(-8.74,1.21,.85),(-7.1,1.87,1.49),(7.1,1.87,1.49),(8.74,1.21,.85)]],'porcelain')
section(square(.32), [((0,2.15,z),(w,0,0),(0,h,0)) for z,w,h in
                  [(-8.81,1.26,.57),(-7.13,1.91,.81),(7.13,1.91,.81),(8.81,1.26,.57)]],'glass')
box('graphite',0,.48,0,2.9,.84,15.86)
box('steel',0,3.44,0,2.17,.32,12.25)
for s in (-1,1):
    box('ceramic',1.87*s,1.16,0,.095,.41,14.18)
    box('led',1.94*s,1.11,0,.08,.081,14.11)
    box('lamp' if s<0 else 'signal',0,1.61,s*8.82,2.29,.12,.068)
    for i in range(10):
        z=i*1.38-6.21
        box('lamp',s*1.923,2.62,z,.04,.115,1.18)
        box('steel',s*1.919,2.17,z+.63,.071,1.49,.098)
        if i%4==0: box('graphite',s*1.935,1.88,z,.05,2.55,1.1)
finish('Rail')

# Street-level furniture.
box('graphite',0,1.19,0,1.33,2.38,.73,.074)
box('zinc',0,2.3,.02,1.35,.2,.79)
box('lamp',0,2.26,.43,1.17,.086,.039)
box('seam',-.17,1.53,.39,.87,1.19,.069)
for row in range(3):
    for j in range(5):
        tube(['ceramic','zinc','brass','porcelain'][(j+row)%4],-.503+.165*j,1.2+row*.34,.487,.065,.232,6)
    box('led',-.17,1.074+row*.34,.51,.81,.026,.039)
box('glass',0,.53,.38,.9,.36,.067)
box('led',.44,1.61,.38,.18,.23,.048)
finish('Vend')
lathe('graphite',0,0,0,[(0,.188),(.11,.2),(1.61,.116),(1.64,.067),(5.89,.067)],8)
box('steel',0,5.86,.69,.25,.2,1.95,.17)
box('lamp',0,5.73,1.13,.202,.091,.93)
box('graphite',0,4,.11,.54,1.62,.43,.13)
for i, col in enumerate(['led','seam','ceramic']):
    tube(col,0,3.53+i*.46,.344,.17,.07,10,'z')
finish('Transit')
# Air couriers fly above the main concourses.
section(square(.46), [((0,0,z),(w,0,0),(0,h,0)) for z,w,h in
    [(-2.9,.41,.22),(-.94,1.14,.78),(1.9,1.12,.67),(2.32,.55,.32)]],'graphite')
box('glass',0,.32,-1.16,1.66,.65,1.27,.29)
box('steel',0,0,0,5.41,.32,1.03,.32)
for s in (-1,1):
    lathe('zinc',s*2.2,0,0,[(-.42,.6),(-.15,.85),(.26,.85)],12)
    tube('led',s*2.2,-.51,0,.56,.21)
    tube('graphite',s*2.2,.27,0,.63,.06)
    box('ceramic',s*.85,.52,1.52,.12,1.32,.86,.15)
    box('signal',s*.58,.14,2.17,.5,.12,.31)
box('lamp',0,0,-2.926,.76,.086,.075)
finish('Skiff')

# Split-tip broadcasting colonnade and circular observatory. The shafts are
# supported from the roof slab, with maintenance galleries around each array.
for s in (-1, 1):
    section(square(.22), [((s*x,y,0),(w,0,0),(0,0,-d)) for x,y,w,d in
            [(3.45,0,3,5), (3.45,7,3,5), (4.11,14,1.8,3.5), (4.38,26,.67,1.6)]], 'graphite')
    for j in (-1,1):
        box('zinc',4.52*s,9,2.14*j,.51,18,.42,.05,.056*s)
        box('sodium',5.61*s,9,2.14*j,.21,18,.21,.06,.055*s)
        box('zinc',4.38*s,22,j*1.54,.82,10,.17)
        box('lamp',4.38*s,22,j*1.68,.13,9,.07)
    tube('steel',4.4*s,28,0,.12,9)
    tube('signal',4.4*s,32,0,.17,.46)
box('graphite',0,8,0,9,1.51,2)
box('sodium',0,8,0,9,.15,2.1)
finish('Relay')
lathe('graphite',0,0,0,[(0,4),(3,4),(8,2.9),(10,4),(12,6.8),(15,5),(16,3),(20,2)],22)
for y,r,h,c in [(3,4.19,.73,'steel'), (4,3.87,.09,'signal'),(11,6.5,.39,'steel'),
                (12.3,7.19,.23,'led'),(13.4,6.69,1.9,'glass'),(14.46,7.45,.41,'porcelain'),
                (14.94,6.53,.26,'lamp'),(17.9,2.81,.46,'steel'),(20,2.26,.09,'led'),
                (24,.45,8,'graphite'),(29,.1,7,'steel'),(32.6,.21,.58,'signal')]:
    tube(c,0,y,0,r,h,24)
for i in range(18):
    a=i*pi/9
    tube('steel',cos(a)*6.75,13.47,sin(a)*6.75,.145,1.91,6)
finish('Orbit')

bpy.context.view_layer.update()
bpy.ops.export_scene.gltf(filepath=str(out), export_format='GLB', export_yup=True, export_cameras=False)
print('Built', out)
