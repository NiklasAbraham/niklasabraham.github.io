"""Maps of the post: Natural Earth via the map kit's projection, own themed classes."""
import sys, os, json, glob, html
K = os.path.expanduser('~/code/ConceptsPlots/100_code/020_maps'); sys.path.insert(0, K)
import geodata, shapely
from mapkit import Map, path_d
from proj import equal_earth, laea
from themes import theme
DATA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data')
E = lambda s: html.escape(str(s), quote=False)
_c = {}
def layer(n, s):
    if (n, s) not in _c: _c[n, s] = geodata.natural_earth(n, s)
    return _c[n, s]

class M:
    def __init__(s, proj, bbox, size, scale='50m', tol=.3, fit='contain', rand=0.0):
        s.m = Map(proj, bbox=bbox, size=size, theme=theme('ember'), fit=fit, rand=rand); s.w, s.h = size; s.o = []; s.scale = scale; s.tol = tol
    def geom(s, g):
        p = s.m.project(g)
        return p.simplify(s.tol) if p is not None and not p.is_empty else None
    def base(s, fills=None, key='ISO_A2_EH'):
        fills = fills or {}
        for p, g in layer('admin_0_countries', s.scale):
            q = s.geom(g)
            if q is None or q.is_empty: continue
            c = p.get(key) if p.get(key) not in (None, '-99') else p.get('ISO_A2')
            if p.get('ADM0_A3') == 'ATA': continue
            s.o.append(f'<path class="land {fills.get(c,"")}" d="{path_d(q)}"/>')
        return s
    def path(s, g, cls):
        q = s.geom(g)
        if q is not None and not q.is_empty: s.o.append(f'<path class="{cls}" d="{path_d(q)}"/>')
    def dot(s, lon, lat, r=5, cls='f-ink'):
        x, y = s.m.xy(lon, lat); s.o.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}" class="dot {cls}"/>')
    def text(s, lon, lat, t, dx=0, dy=0, a='start', cls='', lh=14):
        x, y = s.m.xy(lon, lat)
        for i, l in enumerate(t.split('\n')):
            s.o.append(f'<text x="{x+dx:.1f}" y="{y+dy+i*lh:.1f}" text-anchor="{a}" class="halo {cls if i==0 or not cls.startswith("b") else "m"}">{E(l)}</text>')
    def place(s, lon, lat, t, dx=9, dy=4, a='start', r=5, cls='f-ink', tc='b'):
        s.dot(lon, lat, r, cls); s.text(lon, lat, t, dx, dy, a, tc)
    def arrow(s, a, b, bend=.2, cls='s-warm', w=3, via=None):
        (x0, y0), (x1, y1) = s.m.xy(*a), s.m.xy(*b)
        if via: cx, cy = s.m.xy(*via); cx, cy = 2*cx-(x0+x1)/2, 2*cy-(y0+y1)/2
        else: cx, cy = (x0+x1)/2 + (y1-y0)*bend, (y0+y1)/2 - (x1-x0)*bend
        import math
        L = math.hypot(x1-cx, y1-cy); ux, uy = (x1-cx)/L, (y1-cy)/L; k = 5 + 2*w
        ex, ey = x1-ux*k*.8, y1-uy*k*.8
        s.o.append(f'<path class="flow {cls}" style="stroke-width:{w}" d="M{x0:.1f} {y0:.1f} Q{cx:.1f} {cy:.1f} {ex:.1f} {ey:.1f}"/>')
        s.o.append(f'<path class="{cls.replace("s-","f-")}" d="M{x1:.1f} {y1:.1f} L{x1-ux*k-uy*k*.5:.1f} {y1-uy*k+ux*k*.5:.1f} L{x1-ux*k+uy*k*.5:.1f} {y1-uy*k-ux*k*.5:.1f}Z"/>')
    def svg(s, label, cls=''):
        return f'<svg class="oc map {cls}" viewBox="0 0 {s.w} {s.h}" role="img" aria-label="{html.escape(label)}">{"".join(s.o)}</svg>'

def cocaine():
    m = M(equal_earth(-30), (-128, -38, 55, 62), (980, 545), scale='110m')
    m.base({'CO':'p3','PE':'p2','BO':'p1','EC':'t1','MX':'t1','BR':'t1','US':'c1','ES':'c1','BE':'c1','NL':'c1','GB':'c1','DE':'c1','FR':'c1','IT':'c1','PT':'c1','SL':'t1','GW':'t1'})
    m.arrow((-76,4),(-103,21),-.25,w=5); m.arrow((-103,24),(-97,38),0,w=5)
    m.arrow((-73,5),(-79.5,-2),0,w=3)
    m.arrow((-80,-2.5),(2.5,51.5),0,w=5,via=(-50,36)); m.arrow((-46,-24),(-9,41),0,w=4,via=(-24,8))
    m.arrow((-65,-17),(-48,-22.5),.15,w=2); m.arrow((-38,-9),(-14,8),.15,w=3); m.arrow((-13,10),(-6.5,37),.25,w=3)
    m.text(-73,4,'Colombia\n261,000 ha of coca',10,-2,cls='b'); m.text(-75,-10,'Peru\n89,800 ha',-14,8,'end','b'); m.text(-64,-17,'Bolivia\n34,000 ha',4,18,cls='b')
    m.text(-80,-1,'Ecuador\n306 t* bound for EU ports',-14,-6,'end','b'); m.text(-46,-24,'Santos, Brazil\n97 t* bound for EU ports',12,8,cls='b')
    m.text(-103,22,'Mexico\nland border wholesale',-16,2,'end','b'); m.text(-98,42,'United States',0,-10,'middle','b')
    m.text(-13,9,'West Africa\nstorage and onward shipping',12,8,cls='b'); m.text(3,52,'Antwerp, Rotterdam, Hamburg',10,-10,cls='b'); m.text(-7,39,'Spain, Portugal',-10,-6,'end','b')
    return m.svg('Map of the main cocaine routes from the Andes to the United States and Europe')

def others():
    m = M(equal_earth(60), (-20, -40, 158, 62), (980, 600), scale='110m')
    m.base({'AF':'p3','MM':'p3','MA':'p2','SY':'p1','TR':'t1','IR':'t1','PK':'t1','TH':'t1','MY':'t1','CN':'t1','AU':'c1','SA':'c1','GB':'c1','DE':'c1','NL':'c1','FR':'c1','JP':'c1','ZA':'t1','MZ':'t1'})
    m.arrow((65,33),(35,39),.12,'s-warm',5); m.arrow((33,40),(9,49),.12,'s-warm',5); m.arrow((65,30),(40,-13),-.15,'s-warm',3); m.arrow((39,-14),(29,-26),-.1,'s-warm',2)
    m.arrow((67,37),(68,50),.1,'s-warm',2)
    m.arrow((98,21),(101,15),0,'s-accent',5); m.arrow((101,14),(102,4),0,'s-accent',4); m.arrow((103,2),(133,-17),.15,'s-accent',4); m.arrow((99,22),(139,35),.25,'s-accent',2)
    m.arrow((37,34),(45,24),.1,'s-green',4); m.arrow((-5,34),(-4,39),0,'s-ink',4)
    m.text(66,34,'Afghanistan\nopium 1,466 t in 2026',12,-10,cls='b'); m.text(96,23,'Myanmar\nopium 976 t, and the\nregion’s main meth source',-12,2,'end','b')
    m.text(102,15,'Thailand\nmeth $3,000/kg',12,0,cls='b'); m.text(103,3,'Malaysia\n$15,000/kg',14,2,cls='b'); m.text(134,-24,'Australia\n$30,000/kg',0,0,'middle','b')
    m.text(36,35,'Syria: captagon',-8,8,'end','b'); m.text(-6,32,'Morocco\ncannabis resin',0,14,'middle','b')
    m.text(35,39,'Türkiye',0,-12,'middle','b'); m.text(40,-14,'Mozambique',12,8,cls='b'); m.text(8,53,'Western Europe',0,-6,'middle','b'); m.text(45,22,'Gulf states',0,16,'middle','b')
    m.text(140,37,'Japan',8,-10,cls='b')
    return m.svg('Map of heroin, methamphetamine, captagon and cannabis resin routes')

def mexico():
    d = json.load(open(DATA + '/mexico_states.json'))
    st = [(p['name'], g) for p, g in layer('admin_1_states_provinces', '10m') if p.get('adm0_a3') == 'MEX']
    names = {n for n, _ in st}; al = {'Estado de México': 'México', 'Ciudad de México': 'Distrito Federal'}
    out = []
    for nm, short in [('Cártel de Sinaloa','Sinaloa'),('Cártel Jalisco Nueva Generación','CJNG'),('Cártel del Golfo','Gulf'),('Cártel del Noreste','Noreste (ex-Zetas)'),('La Familia Michoacana','La Familia umbrella'),('Cárteles Unidos','Cárteles Unidos')]:
        x = d[nm]; m = M(laea(-102, 24), (-117.2, 14.4, -86.6, 32.8), (320, 215), tol=.5)
        f = {}
        for k, c in (('presence','t1'),('significant_presence','p3')):
            for s in x[k]:
                s = al.get(s, s)
                if s not in names:
                    c2 = [n for n in names if n and (n.startswith(s[:7]))]; assert c2, (s, sorted(filter(None, names))); s = c2[0]
                f[s] = c
        for n, g in st: m.path(g, 'land ' + f.get(n, ''))
        m.o.append(f'<text x="312" y="24" text-anchor="end" class="b big">{short}</text>')
        out.append(m.svg(f'Mexican states where the DEA places {short}'))
    return '<div class="multi">' + ''.join(out) + '</div>'

def italy():
    m = M(laea(15, 40), (11.3, 36.5, 19.2, 42.4), (760, 700), scale='10m', tol=.4)
    m.base({'IT': 'c0'})
    reg = {'Sicily':'r1','Calabria':'r2','Campania':'r3','Apulia':'r4'}
    done = {}
    for p, g in layer('admin_1_states_provinces', '10m'):
        if p.get('adm0_a3') == 'ITA' and p.get('region') in reg: done.setdefault(p['region'], []).append(g)
    assert len(done) == 4, done.keys()
    for r, gs in done.items(): m.path(shapely.unary_union(gs), 'land ' + reg[r])
    P = m.place
    m.text(14.1,37.42,'COSA NOSTRA',0,0,'middle','cap'); m.text(13.1,40.45,'CAMORRA',0,0,'middle','cap'); m.text(16.1,39.75,'’NDRANGHETA',-88,0,'end','cap'); m.text(17.15,41.45,'SACRA CORONA\nUNITA',0,0,'start','cap')
    P(13.36,38.12,'Palermo\nPorta Nuova, Pagliarelli, Brancaccio',0,-26,'middle'); P(12.79,37.68,'Castelvetrano\nMessina Denaro',-8,16,'end'); P(13.3,37.81,'Corleone',0,17,'middle'); P(14.24,37.07,'Gela: Stidda',0,18,'middle')
    P(14.27,40.85,'Naples\nMazzarella; Secondigliano\nAlliance; Di Lauro',-12,4,'end'); P(14.13,41.01,'Casal di Principe\nCasalesi',-10,-22,'end')
    P(15.9,38.43,'Gioia Tauro, Rosarno\nPiromalli, Molè, Bellocco, Pesce',-12,-12,'end'); P(15.96,38.56,'Limbadi: Mancuso',-10,-26,'end'); P(15.66,38.11,'Reggio Calabria\nDe Stefano, Tegano, Condello',-12,20,'end')
    P(16.07,38.15,'San Luca\nPelle–Vottari, Nirta–Strangio',14,2); P(16.13,38.05,'Africo: Morabito',12,24); P(16.3,38.27,'Siderno: Commisso',12,-6); P(16.99,39.03,'Cutro: Grande Aracri',10,4)
    P(18.17,40.35,'Lecce',-4,20,'middle'); P(15.55,41.46,'Foggia\nSocietà foggiana',10,-14)
    return m.svg('Map of southern Italy with the home towns of the main mafia clans')

def andes():
    m = M(laea(-72, 0), (-91, -21, -57, 16.5), (760, 860), scale='50m', tol=.4)
    m.base({'CO':'p3','PE':'p2','BO':'p1','EC':'t1','VE':'t1'})
    P = m.place
    P(-76.63,7.88,'Urabá\nClan del Golfo, 10,268',-12,-4,'end'); P(-70.76,7.09,'Arauca\nELN, 7,123',10,0); P(-72.07,2.55,'Guaviare\nEMC (Mordisco), 4,480',10,0); P(-75.61,1.61,'Caquetá\nEMBF (Calarcá), 2,958',10,14)
    P(-78.76,1.81,'Tumaco\nSegunda Marquetalia',-10,-4,'end'); P(-75.57,6.25,'Medellín\nLa Oficina',12,12); P(-76.52,3.43,'Cali',-10,4,'end','4' and 4); P(-80.72,-.95,'Manta\nLos Choneros',-10,-8,'end'); P(-79.89,-2.2,'Guayaquil\nLos Lobos, brokers',-12,12,'end')
    P(-67.6,10.25,'Aragua\nTren de Aragua',10,-14); P(-73.83,-12.52,'VRAEM valley\nMPCP, family clans',12,2); P(-63.18,-17.79,'Santa Cruz\nMarset’s base',-4,24,'middle')
    m.text(-88,12.6,'to Mexico',0,0,'middle','it'); m.arrow((-77.5,8.6),(-86,14.2),-.1,w=3); m.arrow((-81,-3.6),(-88,-5.4),.1,w=3); m.text(-88,-5.4,'to Europe\nand the US',0,18,'middle','it')
    return m.svg('Map of the Andes with the base regions of the main armed groups and gangs')

def voyages():
    m = M(equal_earth(-95), (-207, -40, 8, 53), (980, 470), scale='110m'); m.m.geo_box = shapely.box(-180, -89, 180, 89)
    m.base({'CO':'p3','PE':'p2','BO':'p1','EC':'t1','BR':'t1','GY':'t1','AU':'c1','NZ':'c1','ES':'c1','PT':'c1'})
    m.arrow((-50,1),(-10.2,42),0,w=3.5,via=(-34,27)); m.arrow((-79.5,1.6),(-107,9.6),.06,w=3); m.arrow((-111,10),(162.5,-7),.1,'s-mid',2); m.arrow((166,-12),(154,-26),-.15,'s-mid',2)
    def ring(lon, lat, t, dx, dy, a='start'):
        x, y = m.m.xy(lon, lat); m.o.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="5" class="ring"/>'); m.text(lon, lat, t, dx, dy, a, 'b')
    m.place(-8.8,42.3,'Galicia\n2019: 3.1 t\n2025: 3.6 t suspected\n2023, 2025: empty',10,-24)
    ring(-33,38.5,'Near the Azores\n2026: about 9 t',-10,-14,'end'); ring(-26,29.4,'South of the Azores\n2025: 6.6 t',10,4); ring(-31,34.2,'2025: 1.7 t',-10,5,'end')
    ring(-60.2,11.6,'Off Trinidad\n2025: 5 t',-9,-16,'end'); m.place(-13.2,8.4,'Sierra Leone\n2025: empty',10,2)
    m.place(-58.6,6.6,'',0,0,r=4,cls='f-accent'); m.place(-48.6,-1.2,'Yards found in\nGuyana and Pará',12,2,r=4,cls='f-accent')
    ring(-83,-.6,'Near Ecuador\n2024: 4.1 t',-9,8,'end'); ring(-109.2,10.3,'Near Clipperton\n2024: 5 t',0,-24,'middle')
    m.place(159.35,-5.27,'Ontong Java\n2024: empty',4,-24); m.place(159.18,-8.03,'',0,0); m.place(160.95,-9.02,'Santa Isabel, Malaita\n2025: empty',11,8); m.place(177.8,-17.5,'Fiji\n2026: 2 t suspected',9,10)
    m.text(142,-25,'Australia',0,0,'middle','b')
    return m.svg('Map of semi-submersibles stopped or found on the way across the Atlantic and the Pacific, 2019 to 2026')
