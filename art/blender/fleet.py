"""Blender source for Apex R and Nova GT. Run with blender -b -P art/blender/fleet.py.

The transverse sections use metres and the game's coordinate system (nose at -Z).
Meshes are batched by finish. Each vehicle also has an independently tessellated
low-resolution exterior for street traffic.
"""
import bpy
from collections import defaultdict
from mathutils import Vector
from pathlib import Path
from math import pi, sin, cos, sqrt, exp

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path(__file__).resolve().parents[2] / 'public' / 'models' / 'fleet.glb'
out.parent.mkdir(exist_ok=True,parents=True)
V = Vector
X, Y, Z = V((1,0,0)), V((0,1,0)), V((0,0,1))
pi2 = 2*pi
finishes = {}


def finish(name, rgb, metallic, rough, glow=0):
    m = bpy.data.materials.new(name)
    if bpy.app.version < (5,0): m.use_nodes = True
    m.use_backface_culling = True
    bs = m.node_tree.nodes.get('Principled BSDF')
    rgb = tuple((v/255.)**2.2 for v in bytes.fromhex(rgb)) + (1,)
    bs.inputs['Base Color'].default_value = rgb
    bs.inputs['Metallic'].default_value = metallic
    bs.inputs['Roughness'].default_value = rough
    if glow:
        bs.inputs['Emission Color'].default_value = rgb
        bs.inputs['Emission Strength'].default_value = glow
    finishes[name] = m
    return name


paint = finish('Coachwork', 'fa4b08', .58, .235)
glass = finish('Glazing', '172534', .21, .088)
black = finish('Ceramic', '11141a', .39, .215)
carbon = finish('Carbon', '272932', .46, .382)
rubber = finish('Tire', '202127', .03, .73)
void = finish('Aperture', '09090c', .08, .77)
cut = finish('Aluminium', 'dde4ed', .97, .217)
alloy = finish('Forged', '575d6a', .78, .282)
steel = finish('Titanium', '8d8682', .81, .35)
brake = finish('Caliper', 'ee3807', .23, .27)
trim = finish('Upholstery','3f3836', .03, .52)
amber = finish('Indicator','ff7407', .21, .17, 3)
lamp = finish('Headlight','acdeff', .24, .19, 6)
drl = finish('Daylight','e5f8ff', .15, .1, 3.7)
tail = finish('Stop','ff0c29', .17, .125, 4.8)
red = finish('Lens','940026', .27,.18, .32)
ui = finish('Instruments','03c5ee', .2,.22, 1.8)



def lerp(a,b,t):
    return a+(b-a)*t


def steps(n):
    return [i/n for i in range(n+1)]


def curve(points):
    """Shape-preserving cubic through design sections."""
    slopes = [(q[1]-p[1])/(q[0]-p[0]) for p,q in zip(points,points[1:])]
    ds = [slopes[0]] + [(2*a*b/(a+b) if a*b>0 else 0) for a,b in zip(slopes,slopes[1:])] + [slopes[-1]]
    def sample(x):
        for i,((a,y),(b,z)) in enumerate(zip(points,points[1:])):
            if x <= b:
                t = max(0,(x-a)/(b-a))
                return lerp(y,z,t*t*(3-2*t)) + t*(1-t)*(b-a)*((1-t)*ds[i]-t*ds[i+1])
        return points[-1][1]
    return sample


parts = defaultdict(lambda: ([], []))


def patch(mat, rows, outward, wrap=False, join=False, smooth=True):
    """Loft rows along a surface, taking winding from its approximate outward vector."""
    rows = [[V(p) for p in row] for row in rows]
    verts, faces = parts[mat]
    n, m = len(rows), len(rows[0])
    start = len(verts)
    verts.extend(p for row in rows for p in row)
    i, j = (n-1)//2, (m-1)//2
    normal = (rows[i][j+1]-rows[i][j]).cross(rows[i+1][j]-rows[i][j])
    flip = normal.dot(outward)<0 if outward is not None else False
    for r in range(n-1+join):
        a,b = start+r*m, start+(r+1)%n*m
        for q in range(m-1+wrap):
            t=(q+1)%m
            f=(a+q,a+t,b+t,b+q)
            faces.append((f[::-1] if flip else f,smooth))


def save(name):
    """One indexed mesh with material groups per assembly."""
    verts, faces, ids, shading = [], [], [], []
    mesh = bpy.data.meshes.new(name)
    for i,(mat,(v,fs)) in enumerate(parts.items()):
        start = len(verts)
        mesh.materials.append(finishes[mat])
        verts.extend((x,-z,y) for x,y,z in v)
        for f,smooth in fs:
            faces.append(tuple(idx+start for idx in f))
            ids.append(i)
            shading.append(smooth)
    mesh.from_pydata(verts, [], faces)
    mesh.polygons.foreach_set('material_index',ids)
    mesh.polygons.foreach_set('use_smooth',shading)
    mesh.validate()
    mesh.update()
    obj = bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    print(name,len(verts),'vertices',len(mesh.polygons),'faces')
    parts.clear()


def trace(mat, pts, radius, n=6):
    pts=[V(p) for p in pts]
    axis = min((X,Y,Z),key=lambda d: abs(d.dot((pts[1]-pts[0]).normalized())))
    rings=[]
    for i,p in enumerate(pts):
        tangent=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized()
        side=tangent.cross(axis).normalized()
        axis=side.cross(tangent).normalized()
        w=radius(i/(len(pts)-1)) if callable(radius) else radius
        rings.append([p+w*(axis*cos(a*pi2/n)+side*sin(a*pi2/n)) for a in range(n)])
    patch(mat,rings,None,wrap=True)
    if (pts[-1]-pts[0]).length > .001:
        vertices, faces=parts[mat]
        i=len(vertices)-len(pts)*n
        faces.append((tuple(range(i+n-1,i-1,-1)),False))
        faces.append((tuple(range(len(vertices)-n,len(vertices))),False))


def panel(mat, pts, outside, depth=0, edge=None):
    pts=[V(p) for p in pts]
    p=sum(pts,V())/len(pts)
    vertices, faces = parts[mat]
    a=len(vertices)
    if (pts[1]-pts[0]).cross(p-pts[0]).dot(outside)<0: pts.reverse()
    vertices.extend(pts)
    vertices.append(p)
    for i in range(len(pts)):
        faces.append(((a+i,a+(i+1)%len(pts),a+len(pts)),False))
    if depth:
        back=[q-outside*depth for q in pts]
        patch(edge or mat,[back,pts],None,wrap=True,smooth=False)
        panel(edge or mat,back,-outside)


def oval(mat,c,d,lon=12,lat=7):
    rows=[]
    for i in range(lat+1):
        v=(i/lat-.5)*(pi-.001)
        rows.append([V(c)+V((d[0]*cos(v)*cos(a*pi2/lon),d[1]*sin(v),-d[2]*cos(v)*sin(a*pi2/lon))) for a in range(lon)])
    patch(mat,rows,None,wrap=True)


def revolution(mat, section,n=48,smooth=True):
    patch(mat,[[V((x,r*cos(i*pi2/n),r*sin(i*pi2/n))) for i in range(n)] for x,r in section],
          None,wrap=True,smooth=smooth)


def circular(mat,x,y,z,r,n=12):
    panel(mat,[(x,y+cos(i*pi2/n)*r,z+sin(i*pi2/n)*r) for i in range(n)],X)


def wheel(gt,lod):
    n=16 if lod else 56
    revolution(rubber,[(-.128,.012),(-.14,.28),(-.142,.34),(-.135,.365),(-.11,.377),(-.075,.38),(.073,.38),(.1,.379),(.126,.368),(.138,.35),(.14,.32),(.139,.308),(.13,.303)],n)
    revolution(black,[(.128,.307),(-.07,.307),(-.065,.001)],n)
    revolution(cut,[(.128,.314),(.14,.314),(.144,.309),(.142,.303),(.13,.301)],n)
    if not lod:
        for radius,x in [(.346,.14),(.339,.141),(.32,.141),(.289,.112)]:
            revolution(alloy if radius<.3 else rubber,[(x-.002,radius+.003),(x+.001,radius),(x-.002,radius-.003)],n)
        for a in [-.078,-.022,.022,.078]:
            revolution(void,[(a-.005,.3815),(a+.005,.3815)],n)
        # Directional tread grooves and three clusters of raised sidewall ribs.
        for i in range(60):
            angle=i*pi2/60
            def tread(x,t,r):
                return V((x,r*cos(angle+t),r*sin(angle+t)))
            patch(void,[[tread(x,t,r) for t in [v,v+.009]] for x,v,r in [
                (.036,.0,.3807),(.091,.027,.3804),(.118,.053,.3729),(.133,.062,.361)
            ]],V((0,cos(angle),sin(angle))))
            if i%20<5:
                patch(alloy,[[tread(.142,t,r) for t in [v,v+.019]] for v,r in [
                    (.015,.325),(.0,.339)
                ]],X)
        # Slotted ceramic disc with paired cross drillings.
        revolution(steel,[(.042,.24),(.047,.246),(.052,.24),(.052,.135),(.045,.134)],48)
        revolution(alloy,[(.046,.15),(.063,.125),(.064,.02)],36)
        for i in range(20):
            for j in range(3):
                a=i*pi2/20+j*.051
                r=.222-j*.028
                circular(void,.053,r*cos(a),r*sin(a),.005,6)
        for r in [.155,.186,.231]:
            revolution(alloy,[(.053,r+.001),(.053,r-.001)],48)
    else:
        revolution(alloy,[(.047,.24),(.048,.02)],n)
    # Twisted, tapered double spokes. Profile cuts catch a different highlight on each edge.
    count=8 if gt else 5
    for i in range(count):
        a=i*pi2/count
        for sign in ([1] if lod else [-1,1]):
            path=[]
            for t in steps(2 if lod else 5):
                r=.048+.255*t
                angle=a+t*(.19 if gt else -.3)+sign*(.09*t**.63 if gt else .24*t)
                h=.102+.039*t+.017*sin(3.2*t)
                w=(.041-.023*t) if lod else (.025-.012*t if gt else .031-.018*t)
                def blade(off,x):
                    return V((h+x,r*cos(angle)-off*sin(angle),r*sin(angle)+off*cos(angle)))
                path.append([blade(-w,-.035),blade(-w,-.006),blade(-.64*w,.0),blade(.7*w,.0),blade(w,-.006),blade(w,-.034)])
            for k,mat in enumerate([alloy,cut,alloy if gt or sign==1 else black,cut,black]):
                patch(mat,[[row[k],row[k+1]] for row in path],X if k in [1,2,3] else None)
    revolution(alloy,[(.074,.061),(.112,.078),(.12,.075),(.123,.012),(.122,.002)],n//2)
    if not lod:
        for i in range(5):
            a=i*2*pi/5
            circular(black,.124,cos(a)*.051,sin(a)*.051,.011,10)
            circular(cut,.126,cos(a)*.051,sin(a)*.051,.007,6)
        circular(black,.127,0,0,.032,24)
        panel(cut,[(.13,-.012,-.02),(.13,.019,0),(.13,-.012,.02),(.13,.005,0)],X)
        revolution(tail if not gt else lamp,[(.125,.033),(.128,.029)],24)
    save('WheelLOD' if lod else ('NovaWheel' if gt else 'ApexWheel'))


def brake_unit():
    panel(brake,[(.078,y,z) for y,z in [(-.145,.16),(-.12,.235),(-.052,.264),(.084,.25),(.143,.207),(.146,.165),(.075,.149),(-.09,.15)]],X,.083)
    for i in range(5):
        trace(black,[(.08,i*.026-.052,.178),(.08,i*.026-.045,.228)],.005)
    save('Brake')


def plate(gt):
    """Cut metal badging in the narrow space above the rear air extractor."""
    legend = 'NOVA GT' if gt else 'APEX R'
    font = {
        'A': [[(0,0),(.45,1),(.58,1),(1,0)],[(.22,.42),(.78,.42)]],
        'E': [[(1,0),(0,0),(0,1),(1,1)],[(0,.49),(.81,.49)]],
        'G': [[(.98,.79),(.8,1),(.22,1),(0,.81),(0,.24),(.23,0),(.75,0),(.98,.19),(.98,.51),(.56,.51)]],
        'N': [[(0,0),(0,1),(1,0),(1,1)]],
        'O': [[(.1,0),(0,.17),(0,.85),(.14,1),(.8,1),(1,.85),(1,.13),(.82,0),(.1,0)]],
        'P': [[(0,0),(0,1),(.83,1),(1,.82),(1,.62),(.81,.47),(0,.47)]],
        'R': [[(0,0),(0,1),(.83,1),(1,.82),(1,.62),(.81,.47),(0,.47)],[(.41,.47),(1,0)]],
        'T': [[(0,1),(1,1)],[(.5,1),(.5,0)]],
        'V': [[(0,1),(.46,0),(.53,0),(1,1)]],
        'X': [[(0,0),(1,1)],[(0,1),(1,0)]],
        ' ': []
    }
    h=.482 if gt else .432
    panel(black,[(x,h+y,2.38) for x,y in [(-.241,-.061),(.24,-.061),(.241,.061),(-.241,.061)]],Z,.055)
    for y in [-.055,.055]:
        trace(alloy,[(x,h+y,2.381) for x in (-.233,.233)],.003)
    for j,letter in enumerate(legend):
        a=(j-(len(legend)-1)*.5)*.059-.017
        for stroke in font[letter]:
            trace(cut if j<5 else tail,[(a+x*.037+y*.006,h+y*.052-.026,2.384) for x,y in stroke],.004,5)
    for s in [-1,1]:
        oval(cut,(s*.223,h+.03,2.382),(.006,.006,.003),6,4)


def car(gt,lod):
    # Longitudinal master sections shared by all adjoining patches.
    w = curve([(-2.35,.852 if gt else .802),(-2.08,.965),(-1.5,1.035),
               (-.92,.98),(-.24,.934),(.68,1.007),(1.46,1.062),(2.07,1.016),(2.35,.94)])
    shoulder = curve([(-2.35,.584 if gt else .472),(-2.16,.706 if gt else .584),(-1.88,.845),
                      (-1.5,.907),(-1.1,.842),(-.7,.811 if gt else .754),(-.12,.805 if gt else .712),
                      (.59,.859 if gt else .765),(1.39,.966 if gt else .931),(1.82,.923),
                      (2.21,.908 if gt else .813),(2.35,.848 if gt else .752)])
    waist=curve([(-2.35,.591 if gt else .473),(-2.05,.705 if gt else .54),(-1.81,.724 if gt else .58),
                 (-1.16,.779 if gt else .655),(-.76,.786 if gt else .714),(.0,.756 if gt else .665),
                 (.87,.806 if gt else .702),(1.48,.889 if gt else .776),(2.18,.874 if gt else .783),(2.35,.843 if gt else .733)])
    def fender_floor(z):
        off=abs(abs(z)-1.465)
        if off<.422:
            return .38+sqrt(max(0,.422**2-off**2))
        return .135+.245*max(0,1-(off-.422)/.036)
    def arch(z):
        return exp(-((abs(z)-1.465)/.64)**4)
    def front_sweep(z,t):
        return z+.215*t**2.68*max(0,(-z-1.90)/.45)**1.81-.163*t**3*max(0,(z-1.962)/.388)**2
    def deck(s,z,t):
        q=t*.966
        k=sin(q*pi/2)**(5.4 if gt else 4.9)
        y=lerp(waist(z),shoulder(z),k)+.026*(1-t**3)
        y+=.014*exp(-((t-.756)/.105)**2)*arch(z)
        return V((s*w(z)*q,y,front_sweep(z,t)))
    def side(s,z,t):
        p=deck(s,z,1)
        d=w(z)*(.966+.035*sin(min(t*4,1.61))-.086*t**2)
        d+=arch(z)*.112*t**2
        d-=.055*sin(t*pi)**3*(1-arch(z))*max(0,1-max(0,abs(z)-1.948)/.39)
        return V((s*d,lerp(p.y,fender_floor(z),t),p.z))
    def nose(s,b,t,u):
        z=b*2.35
        p=deck(s,z,t)
        # The outermost column is exactly shared by the fender and bumper.
        edge=side(s,z,u)
        span=1+.071*sin(u*pi)-u**4*.016
        x=p.x*span+t**5*(edge.x-s*w(z)*.966*span)
        depth=(.026*sin(u*pi)-.047*u**3)*(1-t**4)
        return V((x,lerp(p.y,.135,u),p.z+b*depth))
    # Wheel cuts are sampled in angular space to preserve their tangent at the sill.
    stations=[-2.35,-2.29,-2.16,-2.03,-1.923,-1.887,-1.043,-1.007,
              -.77,-.45,-.1,0,.27,.52,.736,1.007,1.043,1.887,1.923,2.047,2.18,2.35]
    for s in [-1,1]:
        stations.extend([s*(1.465+.422*cos(pi*t)) for t in steps(10 if lod else 26)])
    if not lod: stations.extend([-2.35+4.7*i/84 for i in range(85)])
    zs=sorted(set(round(x,6) for x in stations))
    cross=steps(6 if lod else 21)
    for s in [-1,1]:
        sx=s*X
        patch(paint,[[deck(s,z,t) for t in cross] for z in zs],Y)
        heights=([0,.18,.55,1] if lod else [0,.023,.072,.167,.274,.31,.35,.51,.65,.81,.955,1])
        patch(paint,[[side(s,z,t) for t in heights] for z in zs],sx)
        patch(carbon,[[side(s,z,1),side(s,z,1)-sx*.054-Y*.025] for z in zs],sx-Y)
        # Wheel wells, carbon return and tucked lip.
        for b in [-1,1]:
            wz=[z for z in zs if abs(z-1.465*b)<.46]
            path=[side(s,z,1) for z in wz]
            patch(void,[[p-Y*.013,p-sx*.365-Y*.032] for p in path],-Y)
            if not lod:
                trace(black,[p-Y*.008+sx*.003 for p in path],.012)
                trace(paint,[p+Y*.01+sx*.002 for p in path],.009)
        for b in [-1,1]:
            cols=cross
            patch(paint,[[nose(s,b,t,u) for t in cols] for u in heights],b*Z)
            # Curved carbon splitters wrapping around to the arch.
            path=[]
            for t in cols:
                p=nose(s,b,t,1)
                p.z+=b*(.104+.058*t**3)
                path.append(p)
            path.append(V((s*.98,.135,b*2.087)))
            path.append(V((s*1.014,.135,b*1.938)))
            panel(carbon,path+[V((0,.135,b*1.92))],Y,.044)
            # Rear face of the splitter meets the entire length of the wheel spat.
            edge=[z for z in zs if b*z>1.92]
            patch(carbon,[[side(s,z,1)-Y*.001,side(s,z,1)-Y*.044] for z in edge],sx)
            if not lod:
                trace(alloy,path,.006)
                # Wheel spat follows the chine into the splitter corner.
                louver=[]
                for i in steps(9):
                    z=b*(1.949+.298*i)
                    louver.append([side(s,z,t)+sx*.009 for t in [.687+.129*i,.922+.051*i]])
                patch(black,louver,sx)
                trace(alloy,[row[0]+sx*.005 for row in louver],.005)
                for h in [.39,.65]:
                    trace(carbon,[p.lerp(q,h)+sx*.006 for p,q in louver[1:-1]],.006)
        # Undercut side, forged carbon sill.
        path=[V((s*x,y,z)) for z,y,x in [(-1.015,.148,.958),(-.932,.193,1.012),(-.56,.147,1.004),
              (.59,.212,1.021),(.999,.319,1.033),(.971,.104,1.05),(-.987,.093,1.021)]]
        panel(carbon,path,sx,.23)
        trace(paint,[V((s*.99,.166,-.974)),path[1]+sx*.004,path[2]+sx*.009,path[3]+sx*.005,
                      path[4]+sx*.006,path[4]-sx*.06-Y*.024-Z*.024],.013)
        patch(carbon,[[path[k],side(s,z,.858)] for k,z in [(0,-1.015),(1,-.932),(2,-.56),(3,.59),(4,.991)]],Y)
        if not lod:
            trace(cut,[(s*1.04,.109,-.94),(s*1.05,.112,.968)],.004)
    # Taper the floor tray behind the returns of the front and rear bumpers.
    tray=[(-.625,-2.12),(-.8,-1.925),(-.8,1.925),(-.625,2.12),
          (.625,2.12),(.8,1.925),(.8,-1.925),(.625,-2.12)]
    panel(void,[(x,.11,z) for x,z in tray],-Y,.14)


    # Recessed vents follow the bumper curvature. Day lights are nested in a dark bezel.
    for s in [-1,1]:
        sx=s*X
        for b in [-1,1]:
            def at(t,u,d=.012):
                return nose(s,b,t,u)+Z*b*d
            def vent(m,uv,h=.016):
                pts=[at(t,u,h) for t,u in uv]
                center=sum((V(q) for q in uv),V((0,0)))/len(uv)
                rim=[]
                for a,c in zip(uv,uv[1:]+uv[:1]):
                    for k in range(1 if lod else 3):
                        rim.append(lerp(V(a),V(c),k/3))
                rings=[[at(*lerp(center,q,r),h) for q in rim] for r in (.0001,.5,1)]
                patch(m,rings,b*Z,wrap=True)
                if not lod:
                    trace(carbon,rings[-1]+[rings[-1][0]],.008)
            def led(m,line,r,h=.031):
                trace(m,[at(t,u,h) for t,u in line],r,4 if lod else 7)
            if b<0:
                if gt:
                    vent(void,[(0,.33),(.39,.323),(.504,.401),(.443,.873),(0,.905)])
                    vent(black,[(.549,.446),(.948,.369),(.983,.621),(.938,.888),(.495,.864)])
                    vent(black,[(0,.116),(.512,.083),(.975,.047),(.899,.305),(.498,.281),(0,.23)])
                    led(drl,[(0,.16),(.27,.155),(.539,.14),(.69,.129),(.85,.119),(.957,.112)],.011)
                    led(lamp,[(.563,.207),(.69,.205),(.82,.2),(.915,.192)],.015)
                    if not lod:
                        for i in range(6):
                            t=i*.067+.042
                            led(alloy,[(t,.38),(t+.034,.61),(t*.97,.859)],.009)
                        for i in range(3):
                            u=i*.121+.508
                            led(alloy,[(.565,u),(.723,u-.011),(.924,u-.046)],.011)
                        led(drl,[(.919,.12),(.891,.217),(.857,.278)],.009)
                else:
                    vent(void,[(0,.591),(.061,.574),(.363,.484),(.578,.923),(0,.931)])
                    vent(carbon,[(.402,.424),(.769,.365),(.977,.299),(.927,.876),(.631,.898)])
                    vent(void,[(.48,.475),(.74,.439),(.91,.39),(.859,.813),(.671,.841)])
                    vent(black,[(.33,.176),(.511,.105),(.986,.022),(.963,.235),(.75,.311),(.524,.309)])
                    led(drl,[(.367,.177),(.516,.162),(.646,.128),(.817,.097),(.97,.044)],.012)
                    for i in range(3):
                        u=i*.116
                        led(lamp,[(.558+u,.269-u*.11),(.652+u,.157-u*.18)],.014)
                    if not lod:
                        led(amber,[(.934,.121),(.916,.206)],.008)
                        for i in range(4):
                            u=i*.082+.483
                            led(alloy,[(.55+i*.04,u+.014),(.768,u),(.86,u-.033)],.008)
                        led(paint,[(0,.58),(.37,.459),(.587,.865)],.012)
                if not lod:
                    # Meshwork in the lower radiators.
                    for i in range(4):
                        u=i*.058+.664
                        led(carbon,[(0,u),(.17,u-.009),(.39,u-.015)],.004,.024)
                    led(cut,[(0,.244),(.052,.198)],.009,.037)
            else:
                vent(black,[(0,.129),(.646,.098),(.969,.061),(.963,.363),(.689,.408),(0,.372)])
                vent(void,[(0,.672),(.498,.642),(.746,.457),(.95,.489),(.992,1),(0,1)])
                led(red,[(0,.231),(.386,.224),(.592,.212),(.783,.18),(.966,.153)],.035,.012)
                led(tail,[(0,.187),(.47,.172),(.591,.161),(.731,.148),(.869,.122),(.966,.103)],.012,.046)
                if gt:
                    for i in range(7):
                        t=.426+i*.076
                        led(tail,[(t,.307),(t+.042,.21-.069*i/7)],.013,.045)
                else:
                    led(tail,[(.459,.267),(.71,.287),(.814,.279),(.958,.151)],.012,.044)
                if not lod:
                    # Ribbed vent and diffuser.
                    for i in range(6):
                        u=.725+i*.038
                        led(carbon,[(0,u),(.212,u),(.418,u-.031)],.005,.03)
                    for t in [.121,.319,.501,.589,.911]:
                        p=at(t,.797,.062)
                        panel(carbon,[(p.x,.23,p.z),(p.x,.099,p.z+.048),(p.x,.081,1.961),(p.x,.16,1.922)],sx,.023)
                    for i in range(5):
                        t=.495+.024*i
                        led(drl,[(t,.401),(t+.009,.401)],.009,.038)
                    # Slender dark bezel behind the stop lens, closed back to the bumper.
                    for u in [.151,.317]:
                        patch(black,[[at(t,u,.012),at(t,u,.048)] for t in steps(9) if t<1],Y if u<.2 else -Y)
                    # Exhausts. A single faceted outlet or twin rolled titanium tips.
                    for t in ([.661,.824] if gt else [.744]):
                        p=at(t,.702,.061)
                        rx,ry=(.072,.071) if gt else (.131,.077)
                        n=22 if gt else 6
                        def opening(r,z):
                            return [p+V((rx*r*cos(a*pi2/n),ry*r*sin(a*pi2/n),z)) for a in range(n)]
                        patch(steel,[opening(1,-.038),opening(1,.023),opening(.84,.026),opening(.72,-.012)],None,wrap=True)
                        panel(void,opening(.75,-.014),Z)
            # Corner marker wraps onto the wing.
            if not lod:
                line=[side(s,b*(2.35-k*.032),.175)+sx*.007 for k in range(7)]
                trace(tail if b>0 else amber,line,.009)
        if not lod:
            # Louver and directional cuts in the front fender.
            for i in range(4):
                z=-1.622+i*.071
                lip=[deck(s,z+.098*t,.788+.16*t)+Y*.005 for t in steps(5)]
                trace(black,lip,lambda q: .005+.012*sin(q*pi))
                trace(alloy,[p+Y*.009+Z*.012 for p in lip],.004)
            trace(black,[deck(s,-2.282+t*(1.472 if gt else 1.116),.607+.171*t)+Y*.003 for t in steps(27)],.004)
            trace(paint,[deck(s,-2.253+t*(1.434 if gt else 1.076),.571+.169*t)+Y*.002 for t in steps(21)],lambda q:.012*sin(pi*q)+.001)
        # Bonnet vents and contrasting aerodynamic tunnels.
        if gt:
            uv=[(-1.89,.18),(-1.749,.39),(-1.135,.418),(-1.026,.287)]
        else:
            uv=[(-2.15,.111),(-1.875,.419),(-1.529,.465),(-1.414,.251)]
        def hood(u,t):
            a,b,c,d=map(V,uv)
            z,r=lerp(lerp(a,b,u),lerp(d,c,u),t)
            return deck(s,z,r)+Y*.008
        patch(black,[[hood(u,t) for u in steps(3)] for t in steps(6)],Y)
        if not lod:
            for i in range(5):
                t=.43+i*.104
                trace(alloy,[hood(u,t)+Y*.007 for u in steps(4)],.007)
        # Functional side intake and door shuts.
        def flank(z,t,h=.011):
            return side(s,z,t)+sx*h
        def surf(m,uv,h):
            a,b,c,d=map(V,uv)
            def strip(t,u):return flank(*lerp(lerp(a,b,u),lerp(d,c,u),t),h)
            patch(m,[[strip(t,u) for u in steps(4 if lod else 10)] for t in steps(3 if lod else 7)],sx)
        if not gt:
            surf(carbon,[(-.491,.797),(.838,.156),(.996,.519),(.702,.883)],.019)
            surf(void,[(-.187,.734),(.814,.225),(.868,.542),(.656,.795)],.032)
            lip=[flank(-.491+1.334*t,.797-.642*t,.034) for t in steps(4 if lod else 14)]
            trace(paint,lip,lambda t: .009+.018*t)
            if not lod:
                for i in range(3):
                    trace(alloy,[flank(.71-i*.041,.343+i*.046,.051),flank(.564-i*.054,.731,.062)],.006)
        else:
            surf(black,[(-.978,.218),(-.13,.204),(-.808,.751),(-.967,.824)],.019)
            trace(cut,[flank(-.957+.823*t,.245,.032) for t in steps(8)],.009)
            if not lod:
                for i in range(3):
                    trace(alloy,[flank(-.911+.12*i,.291,.036),flank(-.926+.089*i,.669-.067*i,.031)],.007)
        if not lod:
            stroke=[]
            for a,b in zip([(-.894,.021),(-.792,.28),(-.651,.814),(.386,.757),(.678,.171)],
                           [(-.792,.28),(-.651,.814),(.386,.757),(.678,.171),(.708,.017)]):
                stroke.extend([flank(*lerp(V(a),V(b),t),.003) for t in steps(11)[:-1]])
            trace(void,stroke,.004)
            trace(black,[flank(.374+.199*t,.113,.008) for t in steps(4)],.014)
            trace(cut,[flank(.392+.171*t,.106,.017) for t in steps(4)],.006)

    # Canopy patches share the same four boundaries, giving a continuous
    # A-pillar rake into the roof and flying buttresses over the rear fenders.
    apex = 1.372 if gt else 1.2
    zf,zr = (-1.014,2.054) if gt else (-1.362,1.91)
    topF, topR = (-.133,.719) if gt else (-.295,.481)
    def base(s,b,t):
        z=zf+.241*t*t if b<0 else zr-.306*t*t
        return deck(s,z,.844*t)
    def roof(s,t,u):
        z=lerp(topF+.082*t*t,topR-.056*t*t,u)
        y=apex-.049*t**2.9-.064*(u-.465)**2*3
        return V((s*(.617+.033*sin(pi*u))*t,y,z))
    def wind(s,b,t,u):
        p,q=base(s,b,t),roof(s,t,0 if b<0 else 1)
        return lerp(p,q,u)+V((s*.012*t,.034 if b<0 else .038,b*.048))*sin(pi*u)
    for s in [-1,1]:
        sx=s*X
        for b in [-1,1]:
            def shield(t,u):
                return wind(s,b,t,u)
            bands=[(0,.941,glass),(.941,.975,black),(.975,1.,paint)]
            if b>0: bands=[(0,.686 if gt else .552,glass),(.686 if gt else .552,1.,paint)]
            for i,j,mat in bands:
                patch(mat,[[shield(lerp(i,j,t),u) for t in steps((4 if lod else 24) if mat==glass else 6)] for u in steps(4 if lod else 14)],b*Z+Y)
            trace(black,[shield(t,.007)+Y*.003 for t in steps(12)],.012)
            trace(paint,[shield(1,u) for u in steps(6 if lod else 20)],.024,6 if lod else 12)
            if not lod:
                trace(black,[shield(bands[0][1],u) for u in steps(10)],.014)
                trace(black,[shield(t,.991) for t in steps(24)],.008)
                if b>0 and not gt:
                    for i in range(6):
                        u=.122+i*.096
                        path=[shield(t*.552,u)+Y*.026 for t in steps(8)]
                        patch(carbon,[path,[p+V((0,-.019,.088)) for p in path]],Y)
                        trace(alloy,path,.006)
        for a,b,m in [(0,.819,black),(.819,1,paint)]:
            patch(m,[[roof(s,lerp(a,b,t),u) for t in steps(4 if lod else 10)] for u in steps(5 if lod else 12)],Y)
        def window(t,u):
            p=base(s,-1,1)
            q=base(s,1,1)
            w=deck(s,lerp(p.z,q.z,t),.844)
            v=lerp(w,roof(s,1,t),u)
            v+=lerp(wind(s,-1,1,u)-lerp(p,roof(s,1,0),u),wind(s,1,1,u)-lerp(q,roof(s,1,1),u),t)
            # Tint panels lean inward. The shoulder swells gently beneath the glass.
            return v+sx*.013*sin(pi*t)*sin(pi*u)
        def glass_line(t):
            return .065+.115*t**1.7
        def divider(u):
            return (.761 if gt else .69)+(.124 if gt else .211)*u
        ns=5 if lod else 22
        for k,m in enumerate([paint,glass,paint]):
            rows=[]
            for u in steps(5 if lod else 13):
                row=[]
                # Sample both adjoining edges at matching lateral coordinates.
                samples=steps(ns)
                if k==0:
                    samples=[q*divider(0) for q in steps(ns)[:-1]]+[lerp(divider(0),1,q) for q in steps(ns)]
                for q in samples:
                    v=glass_line(q)
                    t=q if k==0 else q*divider(u) if k==1 else lerp(divider(u),1,q)
                    row.append(window(t,u*v if k==0 else lerp(glass_line(t),1,u)))
                rows.append(row)
            patch(m,rows,sx)
        trace(black,[window(t*divider(0),glass_line(t*divider(0))) for t in steps(ns)],.014)
        trace(black,[window(divider(u),lerp(glass_line(divider(u)),1,u)) for u in steps(13)],.017)
        trace(paint,[window(t,1) for t in steps(ns)],.022,6 if lod else 12)
        if not lod:
            # Wrapped rail termination at the top of both windscreen pillars.
            for u in [0,1]:
                oval(paint,roof(s,1,u),(.024,.024,.024))
        if gt:
            trace(black,[window(.574+u*.021,.082+u*.869) for u in steps(9)],.026,10)
        if not lod:
            if not gt:
                for i in range(4):
                    q=.735+i*.034
                    path=[window(q+.045*t,.204+.174*t)+sx*.006 for t in steps(5)]
                    trace(black,path,.012)
                    trace(alloy,[p+Y*.008+sx*.003 for p in path],.003)
            trace(cut,[window(t*divider(0),glass_line(t*divider(0)))+sx*.014 for t in steps(ns)],.004)
            trace(black,[window(t*divider(1),.965)+sx*.01 for t in steps(ns)],.013)
            trace(cut,[window(t*divider(1),.958)+sx*.019 for t in steps(ns)],.003)
            # Bladed wing mirrors with inset tinted glass and an amber signal.
            p=window(.127,.211)
            q=p+V((s*.249,.017,.042))
            trace(carbon,[p,p+sx*.113-Y*.021,q],.024)
            oval(paint,q,(.131,.041,.086))
            oval(black,q+Y*.014+Z*.044,(.123,.044,.058))
            oval(alloy,q+Y*.016+Z*.076,(.102,.033,.035))
            trace(amber,[q-Z*.085,q+sx*.088-Z*.062],.006)
            # Inner door panel and an accent around the vent at each end of the dash.
            curve_under=[window(t,.02)-sx*.025 for t in steps(22)]
            patch(black,[[p,p-Y*.145-sx*.03] for p in curve_under],-sx)
            trace(alloy,[window(.13+t*.366,.071)-sx*.031 for t in steps(12)],.007)
            # Cabin with paired bolstered bucket seats, dashboard and display cowl.
            p=V((s*.349,apex-.391,.354 if gt else .206))
            oval(black,p,(.247,.212,.074))
            oval(trim,p-Z*.027,(.162,.195,.069))
            oval(black,p+Y*.193+Z*.046,(.14,.111,.067))
            for j in [-1,1]:
                oval(carbon,p+V((j*.155,-.057,-.062)),(.045,.192,.083))
                trace(paint,[p+X*j*.121+Y*.139-Z*.077,p+X*j*.142-Z*.107,p+X*j*.14-Y*.115-Z*.124],.006)
            dash=V((0,.911 if gt else .759,-.423 if gt else -.749))
            panel(carbon,[dash+V((s*x,y,z)) for x,y,z in [(0,0,-.332),(.552,0,-.237),(.677,.014,-.11),(.699,.022,.042),(.051,.026,.132),(0,.014,.131)]],Y,.082)
            trace(ui,[dash+V((s*.021,.033,.12)),dash+V((s*.523,.034,.076))],.006)
            if s<0:
                o=dash+V((-.346,.065,.195))
                trace(black,[o+V((.149*cos(t*pi2),.138*sin(t*pi2),.056*sin(t*pi2))) for t in steps(20)],.018)
                oval(black,o,(.058,.052,.04))
                trace(alloy,[o-X*.136,o-Y*.024,o+X*.136],.012)
                panel(black,[dash+V((x,y,.042)) for x,y in [(-.48,.029),(-.461,.117),(-.227,.117),(-.219,.03)]],Z,.023)
                for i in range(12):
                    x=-.456+i*.019
                    trace(ui if i<9 else tail,[dash+V((x,.042,.025)),dash+V((x,.061+i*.003,.025))],.004)
            # Close the underside of the windows with a deep shadow shelf.
            # Deep dashboard bucket follows the contour of the forward cowl.
            def carpet(t,u):
                p=lerp(zf+.241*t*t,zr-.306*t*t,u)
                return deck(s,p,.841*t)+Y*.008
            patch(void,[[carpet(t,u) for t in steps(12)] for u in steps(30)],Y)
            # Deep dashboard trim closes the cockpit behind the curved screen.
            for b in [-1,1]:
                # Roll the dashboard behind the glass so no straight seam
                # or bright patch can break the reflection on the windshield.
                foil=[base(s,b,t)+Y*.004 for t in steps(19)]
                patch(black,[[q,q+Z*(-b*.204)+Y*.038,q+Z*(-b*.422)+Y*.042,
                        q+Z*(-b*.475)+Y*.024] for q in foil],Y)
            # Inner returns of the quarter windows and headliner.
            patch(void,[[roof(s,t,u)-Y*.012 for t in steps(4)] for u in steps(5)],-Y)
            patch(void,[[window(q,u)-sx*.014 for q in steps(20)] for u in steps(8)],-sx)
        # GT lip versus high swept active wing.
        def wing(t,u):
            return V((s*(.874 if gt else 1.014)*t,
                    (.909 if gt else .952)+.036*t**3+.049*u**1.7,
                    2.199-.122*t*t+(.105 if gt else .213)*u))
        cols=steps(5 if lod else 10)
        for h in [0,.026]:
            patch(carbon if not gt else paint,[[wing(t,u)-Y*h for t in cols] for u in steps(3)],-Y if h else Y)
        if gt:
            patch(paint,[[wing(t,.1)-Y*.012, wing(t,.098)-Y*.102] for t in cols],-Z)
            patch(black,[[wing(t,.91)-Y*.012, wing(t,.91)-Y*.131] for t in cols],Z)
            q=wing(1,0)
            panel(paint,[q,wing(1,1),wing(1,1)-Y*.125,q-Y*.104],sx,.016)
        for u in [0,1]:
            path=[wing(t,u) for t in cols]
            patch(black,[[p,p-Y*.026] for p in path],Z*(2*u-1))
            if u==1: trace(tail if not gt else red,[p-Y*.013+Z*.002 for p in path],.007)
        a=wing(1,.5)
        if not gt:
            panel(carbon,[a+V((0,y,z)) for y,z in [(.027,-.144),(.048,.132),(-.056,.129),(-.08,.018)]],sx,.019)
            p=wing(.392,.5)
            panel(alloy,[p+V((0,y,z)) for y,z in [(-.019,-.051),(-.01,.04),(-.21,-.035),(-.21,-.192)]],sx,.034)
            if not lod: trace(black,[p+Z*.032-Y*.021,p-Z*.009-Y*.155],.013)
    if not lod: plate(gt)
    save(('Nova' if gt else 'Apex')+('LOD' if lod else ''))


for gt in (False,True):
    car(gt,False)
    car(gt,True)
    wheel(gt,False)
wheel(False,True)
brake_unit()
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',export_texcoords=False,
                          export_yup=True,export_animations=False,export_cameras=False,
                          export_extras=False,export_attributes=False)
