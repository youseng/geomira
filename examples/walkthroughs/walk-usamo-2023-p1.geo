@version 2
@writeup "## USAMO 2023 P1\n\nIn an acute triangle $ABC$, let $M$ be the midpoint of $\\overline{BC}$. Let $P$ be the foot of the perpendicular from $C$ to $AM$. Suppose that the circumcircle of triangle $ABP$ intersects line $BC$ at two distinct points $B$ and $Q$. Let $N$ be the midpoint of $\\overline{AQ}$. Prove that $NB=NC$.\n"
@title "USAMO 2023 P1 · Turn a secant product into a projection"
@layer base [visible=false]
@layer height [visible=false]
@layer goal [visible=false]
@view start [layers=main,-base,-height,-goal] [ask="Let R be the foot of A on BC. What would it say about R and Q if N were on the perpendicular bisector of BC?"] [note="Since N bisects AQ, its projection bisects RQ. We therefore want M to bisect RQ. Directed lengths will account for either orientation of the triangle."]
@view power [layers=main,base,-height,-goal] [ask="Put M at the origin, writing a,b,c,p,q for the vectors to A,B,C,P,Q. Apply power at M to (ABP)."] [note="On each secant through the origin the product of directed lengths is the dot product of the two position vectors. Hence a·p = b·q. This equality also holds if M is itself one of the intersections, since both sides then vanish."]
@view project [layers=main,-base,height,-goal] [ask="Because CP ⟂ AM, which dot product equals a·p?"] [note="We have a·(c−p) = 0, so a·p = a·c. Equivalently both express the signed projection of MC onto MA multiplied by MA."]
@view sum [layers=main,base,height,-goal] [ask="Combine a·c = b·q with b = −c. What does the result mean for the midpoint of AQ?"] [note="We obtain (a+q)·c = 0. The vector to N is (a+q)/2, so MN is perpendicular to BC. In terms of projections this is precisely the desired midpoint relation for R and Q."]
@view finish [layers=main,base,-height,goal] [ask="Why does the argument work even when R coincides with M?"] [note="In that case a·c = 0, so b·q = 0 and Q = M. The perpendicular bisector still contains N, and NB = NC. There was no division by a projected length."]
# Two midpoints and a perpendicular to a median
# Source: https://web.evanchen.cc/exams/USAMO-2023-notes.pdf#page=2

A = (-2, 3.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(B, C)
P = foot(C, A, M)
ap = segment(A, P) [color=teal]
cp = segment(C, P) [color=teal]
m = mark_right(A, P, C) [color=teal]
w = circumcircle(A, B, P) [color=blue]
Q = intersect(w, line(B, C), other(B))
aq = segment(A, Q) [color=gray]
N = midpoint(A, Q) [label_angle=270, label_dist=10]
nb = segment(N, B) [color=purple, layers=goal]
nc = segment(N, C) [color=purple, layers=goal]

R = foot(A, B, C) [color=orange, layers=base]
ar = segment(A, R) [color=orange, dash=dashed, layers=base]
rq = segment(R, Q) [color=orange, layers=base]

ma1 = line(A, M) [color=teal, layers=height]
mc = segment(M, C) [color=orange, layers=height]

axis = perp_bisector(B, C) [color=orange, layers=goal]
