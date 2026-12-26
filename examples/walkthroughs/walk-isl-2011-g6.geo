@version 2
@writeup "## ISL 2011 G6\n\nLet $ABC$ be a triangle with $AB=AC$, and let $D$ be the midpoint of $AC$. The angle bisector of $\\angle BAC$ intersects the circle through $D$, $B$, and $C$ in a point $E$ inside the triangle $ABC$. The line $BD$ intersects the circle through $A$, $E$, and $B$ in two points $B$ and $F$. The lines $AF$ and $BE$ meet at a point $I$, and the lines $CI$ and $BD$ meet at a point $K$.\n\nShow that $I$ is the incenter of triangle $KAB$.\n"
@title "ISL 2011 G6 · From a symmetric arc to a second angle bisector"
@layer mirror [visible=false]
@layer equal [visible=false]
@layer ratio [visible=false]
@layer similar [visible=false]
@layer result [visible=false]
@view symmetric [layers=main,-mirror,-equal,-ratio,-similar,-result] [ask="Reflect D across AE to D′. Why does the circle BCD contain D′, and what does that say about BE?"] [note="The line AE perpendicularly bisects BC, so it passes through the centre of circle BCD. Thus D′ is on the circle and lies on BA. E is the midpoint of arc D′D away from B, giving ∠ABE = ∠EBD. Hence BE bisects ∠ABD."]
@view predict [layers=main,mirror,-equal,-ratio,-similar,-result] [ask="BE bisects ∠ABD. To locate F on BD, take X between B and D with DX = DA. Why does such a point exist?"] [note="D is the midpoint of AC. The median formula gives BD² = (AB² + BC²)/2 − AC²/4 = AD² + BC²/2. Thus BD > AD. The isosceles triangle ADX now gives ∠DXA = ∠BDC/2."]
@view recognise [layers=main,mirror,equal,-ratio,-similar,-result] [ask="BD² = AD² + BC²/2 gives X, with ∠DXA = ∠BDC/2. Let M bisect BC. Why is ∠BEM also half of ∠BDC? What follows about X?"] [note="E and D are on the same arc over BC. Thus ∠BEC = ∠BDC, and EM bisects this angle by symmetry. Taking supplements gives ∠BXA = ∠BEA. Since E and X lie on the same side of AB, X lies on circle ABE and so X = F."]
@view divide [layers=main,-mirror,equal,ratio,-similar,-result] [ask="Now DF = DA and B,F,D occur in that order. In triangle ABF the bisector BI gives FI/IA = BF/AB. What does Menelaus add?"] [note="I is inside AF. The line CI crosses FD at K because C is beyond D on ray AD. Menelaus in ADF gives (AC/CD)(DK/KF)(FI/IA) = 1. Since AC/CD = 2 and AB = 2AD, we have DK/KF = AD/BF."]
@view product [layers=main,-mirror,-equal,ratio,-similar,-result] [ask="We have KF/DK = BF/AD. Add 1 and use DF = DA. Which product of lengths now equals DA²?"] [note="The result is DF/DK = BD/AD, or DK · DB = DA². Therefore DA/DB = DK/DA, with the angle at D common to triangles DAK and DBA."]
@view angles [layers=main,-mirror,-equal,-ratio,similar,-result] [ask="Triangles DAK and DBA are similar, so ∠DAK = ∠DBA. How can we use the exterior angle AFD in triangle ABF?"] [note="∠BAF = ∠AFD − ∠ABD. Since DA = DF and ∠ABD = ∠DAK, this equals ∠DAF − ∠DAK = ∠KAF. Thus AF is the internal bisector at A of triangle ABK."]
@view check [layers=main,-mirror,-equal,-ratio,-similar,result] [ask="AF and BE bisect the angles at A and B of ABK. How can we check both are internal bisectors?"] [note="F lies on segment BK, so AF bisects internally. The first step gave the internal bisector at B as well. Their intersection I is therefore the incentre."]
# An isosceles triangle and two successive intersections

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 9/10)
abc = polygon(A, B, C)
D = midpoint(A, C)
u = circumcircle(D, B, C) [color=blue]
E = intersect(bisector(B, A, C), u, same_side(A, line(B, C)))
w = circumcircle(A, E, B) [color=teal]
F = intersect(line(B, D), w, other(B))
I = intersect(line(A, F), line(B, E)) [label_angle=195, label_dist=9]
K = intersect(line(C, I), line(B, D))
s_1 = segment(A, E) [color=gray, dash=dashed]
b = line(B, D) [color=blue]
f = line(A, F) [color=teal]
s_2 = segment(B, E) [color=purple]
s_3 = segment(C, K) [color=purple]

D_1 = reflect(D, line(A, E)) [label="D′", layers=mirror]
ed = segment(E, D) [color=orange, layers=mirror]
ed1 = segment(E, D_1) [color=orange, layers=mirror]
dd = segment(D, D_1) [color=gray, dash=dashed, layers=mirror]

M = midpoint(B, C) [layers=equal]
am = segment(A, M) [color=gray, dash=dashed, layers=equal]
ec = segment(E, C) [color=orange, layers=equal]
ad = mark_segment(A, D) [color=orange, layers=equal]
df = mark_segment(D, F) [color=orange, layers=equal]

afd = polygon(A, F, D) [color=orange, layers=ratio]
ic = segment(I, C) [color=purple, layers=ratio]

dak = polygon(D, A, K) [color=orange, layers=similar]
dba = polygon(D, B, A) [color=purple, layers=similar]

ak = segment(A, K) [color=orange, layers=result]
bk = segment(B, K) [color=orange, layers=result]
ins = incircle(A, B, K) [color=teal, layers=result]
