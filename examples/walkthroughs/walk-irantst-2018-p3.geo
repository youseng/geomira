@version 2
@writeup "## Iran TST 2018 P3\n\nIn triangle $ABC$ let $M$ be the midpoint of $BC$. Let $\\omega$ be a circle inside of $ABC$ and tangent to $AB,AC$ at $E,F$, respectively. The tangents from $M$ to $\\omega$ meet this circle at $P,Q$ such that $P$ and $B$ lie on the same side of $AM$. Lines $PM,BF$ cut each other at $X$, and $Y$ is the intersection of $QM,CE$. If $2PM=BC$, prove that $XY$ is tangent to $\\omega$.\n"
@title "Iran TST 2018 P3 · Use both contact chords as polars"
@layer outer [visible=false]
@layer cross [visible=false]
@layer diameter [visible=false]
@layer radii [visible=false]
@layer common [visible=false]
@layer result [visible=false]
@view start [layers=main,-outer,-cross,-diameter,-radii,-common,-result] [ask="Which circle through B and C must also pass through P and Q? How does it meet ω?"] [note="Since MP = MQ = MB = MC, all four points lie on Γ, the circle centered at M with diameter BC. At P the two radii MP and IP are perpendicular, where I is the center of ω. Thus the circles are orthogonal, and the same holds at Q."]
@view cross [layers=main,outer,cross,-diameter,-radii,common,-result] [ask="Set R = BP ∩ CQ and S = BQ ∩ CP. What is the orthocenter of triangle RBC?"] [note="Since BC is a diameter, CP ⟂ BR and BQ ⟂ CR. Thus S is the orthocenter and RS ⟂ BC. Both P and Q lie above BC on the same semicircle, so the indicated lines from opposite endpoints have opposite slopes."]
@view identify [layers=main,outer,cross,diameter,-radii,common,-result] [ask="The circle with diameter RS contains P,Q. How does one dot product show it is ω?"] [note="Take M as origin. Since C = −B, the relation (S−B)·(R−C) = 0 reduces to S·R = MB² because S−R is perpendicular to B. This is the power of M in the diameter circle. As it equals MP² = MQ², both MP and MQ are tangent to that circle at P,Q. Its center must be I by the two normals, proving S lies on ω."]
@view polar [layers=main,-outer,-cross,-diameter,radii,-common,-result] [ask="Define the polar of U by (U−I)·(V−I) = r², with V variable and r the radius of ω. Why is BF the polar of C?"] [note="The relation is symmetric. The midpoint condition gives (B−I)·(C−I) = MI²−MB² = r². Also F is a point of tangency from C, so (F−I)·(C−I) = r². Thus B,F lie on the polar of C. Similarly CE is the polar of B."]
@view exchange [layers=main,-outer,-cross,-diameter,radii,common,-result] [ask="As X lies on BF and MP, which two points lie on its polar? What about Y?"] [note="Since MP is the tangent at P, it is the polar of P. Hence X is conjugate to both C and P, so CP is its polar. The same argument gives BQ as the polar of Y. Their intersection is S."]
@view finish [layers=main,-outer,-cross,-diameter,-radii,common,result] [ask="Use the symmetry of the dot product once more. Why is XY a tangent, and at which point?"] [note="Since S lies on the polars of X and Y, both X and Y lie on the polar of S. But S belongs to ω, so that polar is exactly the tangent at S. This explains why the midpoint length condition was needed at both ends of the argument."]
# Two equal tangent lengths from a midpoint
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 1, problem 3.

# 2018 Team Selection Test, p. 13.

B = (-4, 0)
C = (4, 0)
A = (-0.75, 6.75)
abc = polygon(A, B, C)

M = midpoint(B, C)
am = segment(A, M) [color=gray, dash=dashed]
a = dist(B, C)
b = dist(C, A)
c = dist(A, B)
t = (b + c - sqrt(2*a*a - (b-c)*(b-c))) / 2
E = homothety(B, A, t / c)
F = homothety(C, A, t / b) [label_angle=90, label_dist=9]
I = intersect(perpendicular(E, line(A, B)), perpendicular(F, line(A, C))) [color=orange]
w = circle(I, E) [color=blue, label="ω", label_angle=255, label_dist=12]
P = tangent_point(M, w, same_side(B, line(A, M)))
Q = tangent_point(M, w, other(P))
mp = segment(M, P) [color=teal]
mq = segment(M, Q) [color=teal]
bf = segment(B, F) [color=gray]
ce = segment(C, E) [color=gray]
X = intersect(line(P, M), line(B, F)) [label_angle=255, label_dist=15]
Y = intersect(line(Q, M), line(C, E)) [label_angle=30, label_dist=10]
xy = segment(X, Y) [color=purple, layers=result]

g = circle(M, P) [color=orange, layers=outer]
ip = segment(I, P) [color=orange, layers=outer]
iq = segment(I, Q) [color=orange, layers=outer]

R = intersect(line(B, P), line(C, Q)) [color=orange, layers=cross]
rb = segment(R, B) [color=blue, layers=cross]
rc = segment(R, C) [color=teal, layers=cross]

ie = segment(I, E) [color=orange, layers=radii]
if1 = segment(I, F) [color=orange, layers=radii]
ib = segment(I, B) [color=blue, layers=radii]
ic = segment(I, C) [color=teal, layers=radii]

S = intersect(line(C, P), line(B, Q)) [color=orange, layers=common]
cp = segment(C, P) [color=blue, layers=common]
bq = segment(B, Q) [color=teal, layers=common]

is1 = segment(I, S) [color=orange, layers=result]
s1 = mark_right(X, S, I) [color=orange, layers=result]

rs = segment(R, S) [color=orange, width=2, layers=diameter]
