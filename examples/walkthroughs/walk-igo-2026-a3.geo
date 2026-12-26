@version 2
@writeup "## IGO 2026 Advanced P3\n\nLet $ABC$ be a triangle with circumcircle $\\omega$ and circumcenter $O$. The tangents to $\\omega$ at $B$ and $C$ intersect at $T$. The line through $T$ perpendicular to $AO$ meets the line $BC$ at $K$, and $D$ is the intersection of $AO$ and $BC$. Let $L$ be a point on the circumcircle of triangle $OTK$ such that $\\angle OLD = 90^\\circ$. Let $E$ be the foot of the perpendicular from $A$ to $BC$. Prove that the circumcircle of triangle $LED$ is tangent to $\\omega$.\n"
@title "IGO 2026 Advanced P3 · A tangent test on the unit circle"
@layer normal [visible=false]
@layer angle [visible=false]
@layer sides [visible=false]
@layer diameter [visible=false]
@layer target [visible=false]
@layer common [visible=false]
@view start [layers=main,-normal,-angle,-sides,-diameter,-target,-common] [ask="Take O = (0,0), A = (1,0) and T = (a,b). What is the equation of the chord of contact BC?"] [note="At each contact Z the radius is perpendicular to T−Z. Thus T·Z = |Z|² = 1, giving BC as ax+by = 1. We have a ≠ 0 because D exists and b ≠ 0 because TK meets BC in one point."]
@view tangents [layers=main,normal,-angle,-sides,-diameter,-target,-common] [ask="Then D = (1/a,0). Since TK is vertical, K = (a,k) with k = (1−a²)/b. What is the equation of (OTK)?"] [note="It has form x²+y² = f x + g y. At x = a the two y-values b,k are the roots of y²−gy+a²−af. Comparing their sum and product gives g = b+k and af = a²−bk = 2a²−1."]
@view slope [layers=main,normal,angle,-sides,-diameter,-target,-common] [ask="At L = (x,y), the right angle gives x²+y² = x/a. Put t = ay/x. Which linear relation follows for t?"] [note="Here x is nonzero since L ≠ O. Substitution into the circle just found gives gt = 1−af = 2(1−a²). Multiplication by b yields (b²+1−a²)t = 2b(1−a²). Keep this equation for the last step."]
@view circle [layers=main,-normal,angle,sides,-diameter,-target,-common] [ask="Write (LED) as w(x²+y²) − cx − dy + 1 = 0. Why can we do this, and what do D and L tell us?"] [note="O is not on the circle. Otherwise ∠OLD = 90° would put E on the circle with diameter OD, so OE and AE would be the same perpendicular to BC. This would put E on AO, forcing E = D. Substituting D gives w = ac−a². At L, x²+y² = x/a and y = tx/a give 1/x = a+t²/a. Substitution gives dt = t². Since L is off OD, d = t."]
@view foot [layers=main,-normal,-angle,sides,diameter,-target,-common] [ask="Now d = t. E lies on BC and the circle with diameter AD. How does E determine c?"] [note="At E we have x²+y² = (1+1/a)x−1/a and ax−1 = −by. Substitution in (LED) gives (c−a−1)(ax−1)−ty = 0. Since E ≠ D its height is nonzero. Thus c = 1+a−t/b."]
@view factor [layers=main,-normal,-angle,sides,-diameter,target,-common] [ask="On ω the second circle reduces to cx+ty = 1+w. How can the relation for t prove tangency?"] [note="The line is tangent precisely when its squared distance from O is 1. From w = ac−a² and c = 1+a−t/b we get 1+w = 1+a−at/b. Subtract the two squares to find c²+t²−(1+w)² = t[(b²+1−a²)t−2b(1−a²)]/b² = 0. This is exactly the relation from L."]
@view check [layers=main,-normal,-angle,-sides,-diameter,target,common] [ask="The circles are tangent. Which point does our line test identify as their contact?"] [note="The foot from O to the line is (c,t)/(1+w), since c²+t² = (1+w)² and t ≠ 0. This unit vector lies on both circles. The calculation never required extracting either of their radii."]
# Two tangents and a right angle on a second circle

A = (-2.1, 9.6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = circumcenter(A, B, C)
T = intersect(perp(B, line(B, O)), perp(C, line(C, O)))
b = segment(B, T)
c = segment(C, T)
K = intersect(perp(T, line(A, O)), line(B, C))
k = segment(T, K) [color=gray]
s = segment(C, K)
D = intersect(line(A, O), line(B, C))
d = segment(A, D) [color=gray]
u = circumcircle(O, T, K) [color=teal]
L = intersect(u, diameter_circle(O, D), other(O)) [label_angle=110, label_dist=11]
h = segment(O, L)
g = segment(D, L)
r = mark_right(O, L, D)
E = foot(A, B, C)
e = segment(A, E) [color=gray]
v = circumcircle(L, E, D) [color=purple, layers=target]

ob = segment(O, B) [color=orange, layers=normal]
oc = segment(O, C) [color=orange, layers=normal]
r1 = mark_right(T, B, O) [color=orange, layers=normal]
r2 = mark_right(T, C, O) [color=orange, layers=normal]

right = diameter_circle(O, D) [color=orange, dash=dashed, layers=angle]

le = segment(L, E) [color=purple, layers=sides]
ed = segment(E, D) [color=purple, width=2, layers=sides]

ad = diameter_circle(A, D) [color=orange, dash=dashed, layers=diameter]
r3 = mark_right(A, E, D) [color=orange, layers=diameter]

ax = radical_axis(v, ω) [color=orange, layers=common]
U = foot(O, ax) [color=orange, layers=common]
ou = segment(O, U) [color=orange, layers=common]
