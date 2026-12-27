@version 2
@writeup "## IGO 2021 Elementary P4\n\nIn isosceles trapezoid $ABCD$ ($AB \\parallel CD$) points $E$ and $F$ lie on the segment $CD$ in such a way that $D, E, F$ and $C$ are in that order and $DE = CF$. Let $X$ and $Y$ be the reflection of $E$ and $C$ with respect to $AD$ and $AF$. Prove that circumcircles of triangles $ADF$ and $BXY$ are concentric.\n"
# Explore with E. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2021 Elementary P4 · Making two reflections share a point"
@layer common [visible=false]
@layer first [visible=false]
@layer mirror [visible=false]
@layer second [visible=false]
@layer centre [visible=false]
@layer middles [visible=false]
@layer finish [visible=false]
@view start [layers=main,-common,-first,-mirror,-second,-centre,-middles,-finish] [ask="Both reflections start on DC. Can you copy DE = FC onto line AB to make a parallelogram with D,E,A and another with F,C,A?"] [note="Place G on the extension past A away from B, with AG = DE = FC. Then GA, DE and FC are equal and parallel with the same direction. This produces the parallelograms DEAG and FCAG, with a shared side GA."]
@view first [layers=main,common,first,-mirror,-second,-centre,-middles,-finish] [ask="In DEAG let U be the midpoint of AD. What takes G to E? What takes E to X?"] [note="The diagonals of the parallelogram bisect each other. A half-turn about U sends G to E. Reflection in AD then sends E to X. We can replace these two motions by a single reflection."]
@view mirror [layers=main,common,first,mirror,-second,-centre,-middles,-finish] [ask="After a half-turn at U and a reflection in AD, where does G go? What line is the mirror of this combined motion?"] [note="Take AD as a horizontal axis through U. A point (x,y) goes to (−x,−y) and then to (−x,y). Thus reflection in the perpendicular bisector of AD sends G to X. In particular the centre O of circle ADF, which lies on that bisector, has OG = OX."]
@view second [layers=main,common,-first,-mirror,second,-centre,-middles,-finish] [ask="Use FCAG and the midpoint V of AF in the same way. What reflects G to Y?"] [note="The half-turn about V takes G to C. Reflection in AF takes C to Y. The composite reflects in the perpendicular bisector of AF, also through O, so OG = OY. Now only B remains to be placed at this distance."]
@view middle [layers=main,common,-first,-mirror,-second,centre,-middles,-finish] [ask="Let O be the centre of ADF, so OX = OG = OY. How far are the midpoints S of GB and T of DF from the trapezoid axis?"] [note="The perpendicular bisectors of AB and DC coincide by symmetry. Lengthening AB by AG on the left shifts its midpoint left by AG/2. Shortening DC by FC on the right shifts its midpoint left by FC/2. These shifts agree, so GB and DF also have the same perpendicular bisector."]
@view finish [layers=main,common,-first,-mirror,-second,centre,middles,finish] [ask="O lies on the perpendicular bisector of DF and hence of GB. What makes O the centre of both circles?"] [note="We have OB = OG = OX = OY, so O is the centre of BXY as well as ADF. The three images of G giving B,X,Y use distinct mirrors through O perpendicular to DF, AD, AF. Since G differs from B, G is not O, and distinct mirrors give distinct images. This argument works even when the trapezoid has a longer top base."]
# Two reflections in an isosceles trapezoid

D = (-4, 0)
C = (4, 0)
A = (-0.8, 4.4)
m = perp_bisector(C, D) [hidden]
B = reflect(A, m)
quad = polygon(A, B, C, D)
E = on(segment(D, C), 31/80)
F = reflect(E, m) [label_angle=150, label_dist=13]
af = segment(A, F)
X = reflect(E, line(A, D))
Y = reflect(C, af)
fy = segment(F, midpoint(C, Y)) [color=gray]
ex = segment(E, X) [color=gray, dash=dashed]
cy = segment(C, Y) [color=gray, dash=dashed]
u = circumcircle(A, D, F) [color=teal, layers=centre]
v = circumcircle(B, X, Y) [color=blue, layers=finish]
O = center(u) [layers=centre]
j = mark_segment(D, E)
k = mark_segment(F, C)

G = translate(A, E, D) [color=orange, layers=common]
ag = segment(A, G) [color=orange, width=2, layers=common]
de = segment(D, E) [color=orange, width=2, layers=common]
fc = segment(F, C) [color=orange, width=2, layers=common]

gd = segment(G, D) [color=blue, width=2, layers=first]
ae = segment(A, E) [color=blue, width=2, layers=first]
ge = segment(G, E) [color=blue, dash=dashed, layers=first]
U = midpoint(A, D) [color=blue, layers=first]

gu = perp_bisector(A, D) [color=blue, dash=dashed, layers=mirror]
gx = segment(G, X) [color=orange, width=2, layers=mirror]

gf = segment(G, F) [color=teal, width=2, layers=second]
ac = segment(A, C) [color=teal, width=2, layers=second]
gc = segment(G, C) [color=teal, dash=dashed, layers=second]
V = midpoint(A, F) [color=teal, layers=second]
gv = perp_bisector(A, F) [color=teal, dash=dashed, layers=second]
gy = segment(G, Y) [color=orange, width=2, layers=second]

og = segment(O, G) [color=orange, width=2, layers=centre]
ox = segment(O, X) [color=blue, width=2, layers=centre]
oy = segment(O, Y) [color=teal, width=2, layers=centre]

S = midpoint(G, B) [color=purple, layers=middles]
T = midpoint(D, F) [color=purple, layers=middles]
st = line(S, T) [color=purple, dash=dashed, layers=middles]
ob = segment(O, B) [color=purple, width=2, layers=middles]
