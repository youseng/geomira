@version 2
@writeup "## ISL 2020 G7\n\nLet $P$ be a point on the circumcircle of an acute-angled triangle $ABC$. Let $D$, $E$, and $F$ be the reflections of $P$ in the midlines of triangle $ABC$ parallel to $BC$, $CA$, and $AB$, respectively. Denote by $\\omega_A$, $\\omega_B$, and $\\omega_C$ the circumcircles of triangles $ADP$, $BEP$, and $CFP$, respectively. Denote by $\\omega$ the circumcircle of the triangle formed by the perpendicular bisectors of segments $AD$, $BE$ and $CF$.\n\nShow that $\\omega_A$, $\\omega_B$, $\\omega_C$, and $\\omega$ have a common point.\n"
@title "ISL 2020 G7 · From three reflected circles to a Simson line"
@layer mid [visible=true]
@layer rings [visible=true]
@layer axes [visible=false]
@layer circle [visible=false]
@layer feet [visible=false]
@layer line [visible=false]
@layer point [visible=false]
@layer reflected [visible=false]
@layer joins [visible=false]
@layer straight [visible=false]
@layer aligned [visible=false]
@view step_1 [layers=main,mid,rings,-axes,-circle,-feet,-line,-point,-reflected,-joins,-straight,-aligned] [ask="First look at the three circles through P. Reflecting P to D preserves (ADP). Where does this reflection send A?"] [note="The midline parallel to BC is the perpendicular bisector of PD. It therefore passes through the center of (ADP), so reflection preserves that circle. This line lies halfway between A and BC, and A reflects to its altitude foot U. Likewise the feet V from B and W from C belong to (BEP) and (CFP) respectively."]
@view step_2 [layers=main,mid,rings,-axes,-circle,feet,-line,-point,-reflected,-joins,-straight,-aligned] [ask="U,V,W are the altitude feet. How do the two right angles at U,V compare the powers of the orthocenter H?"] [note="The points A,U,B,V lie on the circle with diameter AB. Because ABC is acute, H lies inside each altitude segment. Intersecting chords give HA·HU = HB·HV. Similarly HB·HV = HC·HW. The negatives of these products are the powers of H in the three colored circles."]
@view step_3 [layers=main,-mid,rings,-axes,-circle,feet,line,-point,-reflected,-joins,-straight,-aligned] [ask="The three powers at H agree. Draw PH. Why must its second intersection Q with the blue circle belong to all three?"] [note="On each circle the second point lies on the ray opposite HP, as H is interior. Its distance from H is HA·HU / HP, the same for every circle. This gives a common point Q distinct from P. Now the remaining problem is to locate Q relative to the triangle of perpendicular bisectors."]
@view step_4 [layers=main,-mid,-rings,axes,circle,-feet,-line,point,-reflected,-joins,-straight,-aligned] [ask="Let X,Y,Z be the corners formed by the perpendicular bisectors. How could reflections of Q test for Q on (XYZ)?"] [note="By the converse of the Simson line theorem, Q belongs to the circumcircle of XYZ if its three perpendicular feet on the sidelines are collinear. Those feet are the midpoints between Q and its reflections in the sidelines. Thus it suffices to show those reflections are collinear. These mirrors also preserve the three original circles."]
@view step_5 [layers=main,-mid,rings,axes,-circle,-feet,-line,point,reflected,-joins,-straight,-aligned] [ask="Reflect Q to R in the bisector of AD, and to S,T in those of BE,CF. How is ∠APR related to ∠QPD?"] [note="Use directed angles modulo 180°. Reflection in ZX swaps A,D and sends Q to R, preserving the blue circle. Hence ∠APR = ∠ADR by cyclicity, ∠ADR = ∠QAD by reflection, and ∠QAD = ∠QPD by cyclicity again. Similarly ∠BPS = ∠QPE and ∠CPT = ∠QPF. The same reasoning applies whenever the angles are defined, and the resulting collinearity extends by continuity."]
@view step_6 [layers=main,-mid,-rings,-axes,-circle,-feet,-line,point,reflected,joins,-straight,-aligned] [ask="We have ∠APR = ∠QPD and ∠BPS = ∠QPE. How do PD ⟂ BC and PE ⟂ CA make P,R,S collinear?"] [note="Add directed angles at P. We get ∠RPS = −∠QPD + ∠APB + ∠QPE = ∠DPE + ∠ACB, since P is on (ABC). The first angle is the turn from BC to CA, while the second is the turn from CA to CB. Thus the sum is zero modulo 180°. Cycling the labels puts T on the same line."]
@view step_7 [layers=main,-mid,-rings,axes,-circle,-feet,-line,point,reflected,-joins,straight,aligned] [ask="P,R,S,T are collinear. What does a dilation by one half about Q do to R,S,T?"] [note="Their images are the three perpendicular feet from Q to ZX, XY, YZ respectively. The images lie on a line, so the converse Simson criterion gives Q on (XYZ). This step uses reflection a second time, first to control angles and now to recover feet."]
@view step_8 [layers=main,-mid,rings,axes,circle,-feet,-line,point,-reflected,-joins,-straight,aligned] [ask="All four circles now contain Q. Can you justify the Simson criterion using just two circles with right angles?"] [note="Call the feet on ZX, XY, YZ respectively L,M,N. The right angles give cyclic QLXM and QMYN. If L,M,N are collinear, then ∠LQX = ∠LMX = ∠NMY = ∠NQY modulo 180°. Hence ∠XQY = ∠LQN = ∠XZY by perpendicularity, giving cyclic XQYZ. This angle argument is for distinct points. Coincident feet at a vertex already give the claim, and other limiting positions follow by continuity wherever the original circles are defined."]
# Reflections across the three midlines

A = (2, 6)
B = (-4, 0)
C = (4, 0) [label_angle=335, label_dist=6]
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
P = on(w, 344)
a = line(midpoint(A, B), midpoint(A, C)) [color=gray, dash=dashed, layers=mid]
b = line(midpoint(B, C), midpoint(A, B)) [color=gray, dash=dashed, layers=mid]
c = line(midpoint(A, C), midpoint(B, C)) [color=gray, dash=dashed, layers=mid]
D = reflect(P, a)
E = reflect(P, b)
F = reflect(P, c)
ω_A = circumcircle(A, D, P) [color=blue, layers=rings]
ω_B = circumcircle(B, E, P) [color=teal, layers=rings]
ω_C = circumcircle(C, F, P) [color=orange, layers=rings]
u = perp_bisector(A, D) [color=gray, layers=axes]
v = perp_bisector(B, E) [color=gray, layers=axes]
z = perp_bisector(C, F) [color=gray, layers=axes]
X = intersect(u, v) [layers=axes]
Y = intersect(v, z) [layers=axes]
Z = intersect(z, u) [layers=axes]
ω = circumcircle(X, Y, Z) [color=purple, layers=circle]
Q = intersect(ω_A, ω_B, other(P)) [color=purple, layers=line,point]

U = foot(A, B, C) [color=blue, layers=feet]
V = foot(B, C, A) [color=teal, layers=feet]
W = foot(C, A, B) [color=orange, label_angle=295, label_dist=11, layers=feet]
H = orthocenter(A, B, C) [color=purple, label_angle=245, label_dist=11, layers=feet]
au = segment(A, U) [color=blue, layers=feet]
bv = segment(B, V) [color=teal, layers=feet]
cw = segment(C, W) [color=orange, layers=feet]

ph = line(P, H) [color=purple, layers=line]

R = reflect(Q, u) [color=blue, layers=reflected]
S = reflect(Q, v) [color=teal, layers=reflected]
T = reflect(Q, z) [color=orange, layers=reflected]
qr = segment(Q, R) [color=blue, dash=dashed, layers=reflected]
qs = segment(Q, S) [color=teal, dash=dashed, layers=reflected]
qt = segment(Q, T) [color=orange, dash=dashed, layers=reflected]

c_PD = segment(P, D) [color=blue, layers=joins]
c_PA = segment(P, A) [color=blue, layers=joins]
c_PR = segment(P, R) [color=blue, layers=joins]
c_PE = segment(P, E) [color=teal, layers=joins]
c_PB = segment(P, B) [color=teal, layers=joins]
c_PS = segment(P, S) [color=teal, layers=joins]

rst = line(R, S) [color=gray, dash=dashed, layers=straight]

L = foot(Q, u) [color=blue, layers=aligned]
M = foot(Q, v) [color=teal, label_angle=310, label_dist=11, layers=aligned]
N = foot(Q, z) [color=orange, label_angle=160, label_dist=8, layers=aligned]
simson = line(L, M) [color=purple, layers=aligned]
ql = segment(Q, L) [color=blue, layers=aligned]
qm = segment(Q, M) [color=teal, layers=aligned]
qn = segment(Q, N) [color=orange, layers=aligned]
