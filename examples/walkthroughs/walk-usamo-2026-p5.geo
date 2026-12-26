@version 2
@writeup "## USAMO 2026 P5\n\nLet $ABC$ be a triangle. Points $D$, $E$, and $F$ lie on sides $BC$, $CA$, and $AB$, respectively, such that\n\n$$\n\\angle AFE = \\angle BDF = \\angle CED.\n$$\n\nLet $O_A$, $O_B$, and $O_C$ be the circumcenters of triangles $AFE$, $BDF$, and $CED$, respectively. Let $M$, $N$, and $O$ be the circumcenters of triangles $ABC$, $DEF$, and $O_AO_BO_C$, respectively. Prove that $OM = ON$.\n"
@title "USAMO 2026 P5 · A similarity carries all three centers"
@layer angles [visible=false]
@layer local [visible=false]
@layer pair [visible=false]
@layer radii [visible=false]
@layer result [visible=false]
@view start [layers=main,-angles,-local,-pair,-radii,-result] [ask="Let θ be the common angle. Split the straight angle CEA using rays ED and EF. What is ∠DEF?"] [note="In AFE we have ∠FEA = 180°−∠A−θ. Subtract this and ∠CED = θ from 180° to get ∠DEF = ∠A. Likewise ∠EFD = ∠B and ∠FDE = ∠C. The cyclic order of interior side points E,F,D agrees with that of A,B,C."]
@view similar [layers=main,angles,-local,-pair,-radii,-result] [ask="A direct similarity f sends A,B,C to E,F,D. Which point does it send M to?"] [note="Equal distances are multiplied by the same factor, so f(M) is N. We now want a second direct similarity that sends A,B,C to the three small circumcenters."]
@view local [layers=main,-angles,local,-pair,-radii,-result] [ask="In complex coordinates oriented so ABC is counterclockwise, write O_A = A+s(E−A). Why does s only depend on θ?"] [note="The center lies on the perpendicular bisector of AE. Normalize A = 0 and E = 1. Then F lies below the real axis and sees AE under angle θ, so the center has real part 1/2 and signed height −cot θ/2. Indeed the radius is 1/(2 sin θ), and the center is on the side of F for acute θ, opposite for obtuse θ. Thus s = (1−i cot θ)/2 and |s| = |1−s|."]
@view cycle [layers=main,-angles,local,pair,-radii,-result] [ask="The cyclic order gives the same s for O_B and O_C. Which map g takes A,B,C to these centers?"] [note="Write g(Z) = Z+s(f(Z)−Z). We have g(A) = O_A, g(B) = O_B and g(C) = O_C. Since f(Z) = aZ+b, the map g is also complex affine. Its linear coefficient cannot vanish because the three centers form a triangle. Thus g is a direct similarity."]
@view centers [layers=main,-angles,-local,pair,radii,-result] [ask="Consequently g(M) = O. Evaluate g(M) using f(M) = N."] [note="The formula gives O = M+s(N−M), just as O_A = A+s(E−A). Thus OM = |s|·MN and ON = |1−s|·MN. The equal moduli give the claim, including the case M = N."]
@view check [layers=main,-angles,-local,-pair,radii,result] [ask="What property of circumcenters made this argument work? Would the corresponding three centroids do the same?"] [note="We only used that a direct similarity carries the chosen center to the corresponding center. Centroids have this property by the vector average formula. Thus the same equality of distances also holds for the three centroids."]
# Six circumcenters from three equal angles
# Source: https://web.evanchen.cc/exams/USAMO-2026-notes.pdf#page=2

A = (-3.25, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
θ = param(20, 42, 30)
a = dist(B, C)
b = dist(C, A)
c = dist(A, B)
x = sin(θ)/sin(θ+angle(B, A, C))
y = sin(θ)/sin(θ+angle(C, B, A))
z = sin(θ)/sin(θ+angle(A, C, B))
d = (a-z*b+z*x*c)/(1+z*x*y)
f = c-y*d
e = b-x*f
D = divide(B, C, d/a)
E = divide(C, A, e/b)
F = divide(A, B, f/c)
p = polygon(D, E, F) [color=teal]
u = mark_angle(A, F, E) [color=teal]
v = mark_angle(B, D, F) [color=teal]
w = mark_angle(C, E, D) [color=teal]
O_A = circumcenter(A, F, E)
O_B = circumcenter(B, D, F)
O_C = circumcenter(C, E, D)
q = polygon(O_A, O_B, O_C) [color=blue]
M = circumcenter(A, B, C)
N = circumcenter(D, E, F)
O = circumcenter(O_A, O_B, O_C)
om = segment(O, M) [color=purple, layers=result]
on = segment(O, N) [color=purple, layers=result]

de = segment(D, E) [color=orange, width=2, layers=angles]
ef = segment(E, F) [color=orange, width=2, layers=angles]
al = mark_angle(D, E, F) [color=orange, layers=angles]

c1 = circumcircle(A, E, F) [color=blue, layers=local]
ra = segment(O_A, A) [color=blue, layers=local]
re = segment(O_A, E) [color=blue, layers=local]

c2 = circumcircle(B, D, F) [color=teal, layers=pair]
c3 = circumcircle(C, D, E) [color=orange, layers=pair]
rb = segment(O_B, B) [color=teal, layers=pair]
rf = segment(O_B, F) [color=teal, layers=pair]
rc = segment(O_C, C) [color=orange, layers=pair]
rd = segment(O_C, D) [color=orange, layers=pair]

mn = segment(M, N) [color=orange, layers=radii]
oa = segment(O, O_A) [color=blue, layers=radii]
ob = segment(O, O_B) [color=blue, layers=radii]
