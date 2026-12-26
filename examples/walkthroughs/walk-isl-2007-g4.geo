@version 2
@writeup "## ISL 2007 G4\n\nConsider five points $A$, $B$, $C$, $D$, $E$ such that $ABCD$ is a parallelogram and $BCED$ is a cyclic quadrilateral. Let $\\ell$ be a line passing through $A$, and let $\\ell$ intersect segment $DC$ and line $BC$ at points $F$ and $G$, respectively. Suppose that $EF=EG=EC$.\n\nProve that $\\ell$ is the bisector of angle $DAB$.\n"
@title "ISL 2007 G4 · Comparing the two half-chords"
@layer shape [visible=false]
@layer chords [visible=false]
@layer right [visible=false]
@layer compare [visible=false]
@layer result [visible=false]
@view reduce [layers=main,-shape,-chords,-right,-compare,-result] [ask="Since AD ∥ CG and AB ∥ CF, which equality in triangle CFG would make ℓ the angle bisector at A?"] [note="Take the named intersections F and G as distinct. The endpoint F = C would make F = G and the equalities empty, while F = D would make ℓ parallel to BC. The line crosses DC internally, so G is beyond C from B. The two angles at A correspond to the angles at F and G of triangle CFG. It therefore suffices to get CF = CG."]
@view similar [layers=main,shape,-chords,-right,-compare,-result] [ask="We want CF = CG. Set CF = 2u and CG = 2v. Which ratio do similar triangles ADF and GCF give?"] [note="Since AD ∥ GC and DF is on CF, we have DF/AD = CF/CG = u/v. This converts the question to DF = AD. To use E, halve both chords of the circle centred there."]
@view feet [layers=main,shape,chords,-right,-compare,-result] [ask="We have DF/AD = u/v. Let K and L bisect CF and CG. Can you express DK/BL using u and v?"] [note="DK = DF + u and BL = BC + v = AD + v. Therefore DK = AD · u/v + u = (u/v)(AD + v), so DK/BL = u/v. Since E is the circumcentre of CFG, EK ⟂ CF and EL ⟂ CG."]
@view cyclic [layers=main,-shape,chords,right,-compare,-result] [ask="DK/BL = u/v. Why are the two right triangles DKE and BLE similar?"] [note="On the given circle BCED, ∠EDC = ∠EBC since both subtend EC. These are the angles at D and B in the two right triangles. Hence EK/EL = DK/BL = u/v."]
@view scale [layers=main,-shape,chords,-right,compare,-result] [ask="Now EK/EL = u/v = KF/LC. How do the right triangles EKF and ELC turn this ratio into 1?"] [note="Their legs are in the same ratio, so they are similar with EF/EC = u/v. The given equal distances give EF/EC = 1. Hence u = v."]
@view finish [layers=main,shape,-chords,-right,-compare,result] [ask="Thus CF = CG, and also DF = AD. How can either isosceles triangle finish the argument?"] [note="Triangle CFG gives ∠GFC = ∠FGC. Equivalently triangle ADF gives ∠DAF = ∠AFD, and DF ∥ AB gives ∠AFD = ∠FAB. Since F lies between D and C, ℓ bisects the internal angle."]
# A transversal of a parallelogram and a cyclic quadrilateral

A = (0, 0)
B = (8, 0)
D = (1.5, 4)
C = translate(D, A, B)
q = polygon(A, B, C, D)
w = circumcircle(B, C, D) [color=blue]
# The given incidences hold in the numerical placement shown.
F = (5.77200187265876, 4)
l = line(A, F) [color=teal, label="ℓ", label_angle=300, label_dist=17]
G = intersect(l, line(B, C))
E = circumcenter(F, G, C)
s_1 = segment(C, G) [color=gray]
s_2 = segment(E, D) [color=gray]
s_3 = segment(E, C) [color=gray]
s_4 = segment(E, F) [color=purple]
s_5 = segment(E, G) [color=purple]

adf = polygon(A, D, F) [color=orange, layers=shape]
gcf = polygon(G, C, F) [color=teal, layers=shape]

K = midpoint(C, F) [layers=chords]
L = midpoint(C, G) [layers=chords]
ek = segment(E, K) [color=orange, layers=chords]
el = segment(E, L) [color=orange, layers=chords]
rk = mark_right(E, K, F) [layers=chords]
rl = mark_right(E, L, G) [layers=chords]

dke = polygon(D, K, E) [color=orange, layers=right]
ble = polygon(B, L, E) [color=teal, layers=right]

ekf = polygon(E, K, F) [color=orange, layers=compare]
elc = polygon(E, L, C) [color=teal, layers=compare]

cf = mark_segment(C, F) [layers=result]
cg = mark_segment(C, G) [layers=result]
df = mark_segment(D, F, 2) [layers=result]
ad = mark_segment(A, D, 2) [layers=result]
