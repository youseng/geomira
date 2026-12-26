@version 2
@writeup "## RMM 2017 P6\n\nLet $ABCD$ be any convex quadrilateral and let $P, Q, R, S$ be points on the segments $AB, BC, CD$, and $DA$, respectively. It is given that the segments $PR$ and $QS$ dissect $ABCD$ into four quadrilaterals, each of which has perpendicular diagonals. Show that the points $P, Q, R, S$ are concyclic.\n"
@title "RMM 2017 P6 · Make the four perpendicularities cancel"
@layer one [visible=false]
@layer two [visible=false]
@layer side [visible=false]
@layer adjacent [visible=false]
@layer opposite [visible=false]
@layer goal [visible=false]
@view read [layers=main,-one,-two,-side,-adjacent,-opposite,-goal] [ask="Let X=PR∩QS and x=XP, y=XQ, z=XR, w=XS. Which single equation would prove cyclicity?"] [note="We want xz=yw, the converse of the intersecting chords theorem. Put the origin at X and choose unit vectors p and q towards P and Q. Then P=xp, Q=yq, R=−zp and S=−wq. Denote p·q by k."]
@view projection [layers=main,one,-two,-side,-adjacent,-opposite,-goal] [ask="Since XA ⟂ PS, why is A·P=A·S positive? Name its reciprocal α, and define β, γ, δ at B,C,D likewise."] [note="The equality follows from A·(P−S)=0. In the convex cell XPAS, the diagonals XA and PS cross at a point J on the positive ray XA. Hence A·P=A·S=A·J>0. The identical reasoning applies at the other three corners."]
@view dual [layers=main,one,two,-side,-adjacent,-opposite,-goal] [ask="Use coordinates (u,v)=(V·p,V·q) for a point V. From A·P=1/α and A·S=1/α what are the coordinates of A and B?"] [note="The two dot products define an invertible linear map since p and q are independent. A has coordinates (1/(αx),−1/(αw)), B has (1/(βx),1/(βy)), and P has (x,kx). Collinearity survives this change of coordinates."]
@view line [layers=main,-one,-two,side,-adjacent,-opposite,-goal] [ask="The line AB has equation λu+μv=1. Insert A,B to obtain λ/x−μ/w=α and λ/x+μ/y=β. What does P give?"] [note="Solving gives λ=x(wα+yβ)/(w+y) and μ=yw(β−α)/(w+y). Substitute λx+μkx=1 and divide through by xyw after clearing w+y. The result is (x/y−k)α+(x/w+k)β=(1/y+1/w)/x."]
@view rotate [layers=main,-one,-two,-side,adjacent,-opposite,-goal] [ask="At P we have (x/y−k)α+(x/w+k)β=(1/y+1/w)/x. Cycle the letters. Why does k change sign?"] [note="The next pair of unit vectors is q,−p, whose dot product is −k. At Q we get (y/z+k)β+(y/x−k)γ=(1/z+1/x)/y. The other two equations come from swapping x with z, y with w, α with γ and β with δ in the first pair."]
@view cancel [layers=main,-one,-two,-side,-adjacent,opposite,-goal] [ask="Combine the four equations as P−Q+R−S. All reciprocal products on the right cancel. What factor remains beside α?"] [note="Its coefficient is (x/y−k)−(w/z−k)=(xz−yw)/(yz). The β coefficient is x/w−y/z, the γ coefficient is z/w−y/x, and the δ coefficient is z/y−w/x. Every k cancels and all four coefficients contain xz−yw."]
@view finish [layers=main,-one,-two,-side,-adjacent,-opposite,goal] [ask="We get (xz−yw)(α/(yz)+β/(wz)+γ/(wx)+δ/(xy))=0. Why can only the first factor vanish?"] [note="All lengths and all four reciprocal dot products are positive. Hence XP·XR=XQ·XS and the four points are concyclic. In particular the case PR ⟂ QS works without dividing by k or moving any of the points."]
# Four quadrilaterals with perpendicular diagonals

P = (4, 1)
Q = (-1, 4)
R = (-4, -2)
X = on(segment(P, R), 7/16) [label_angle=220, label_dist=13]
k = -dist(P, X) * dist(R, X) / (dist(Q, X) * dist(Q, X))
S = homothety(Q, X, k)
s_1 = segment(P, R)
s_2 = segment(Q, S)
H = rotate(translate(X, P, S), X, 90) [hidden]
A = on(line(X, H), 5/4)
B = intersect(line(A, P), perp(X, line(P, Q)))
C = intersect(line(B, Q), perp(X, line(Q, R)))
D = intersect(line(C, R), perp(X, line(R, S)))
q = polygon(A, B, C, D)
d_1 = segment(A, X) [color=teal, dash=dashed]
d_2 = segment(B, X) [color=teal, dash=dashed]
d_3 = segment(C, X) [color=teal, dash=dashed]
d_4 = segment(D, X) [color=teal, dash=dashed]
v = polygon(P, Q, R, S) [color=blue, dash=dashed]

ja = foot(X, P, S) [label="J", color=orange, layers=one]
sp = segment(S, P) [color=orange, layers=one]
xa = segment(X, A) [color=orange, layers=one]
r1 = mark_right(X, ja, P) [layers=one]
claim perpendicular(xa, sp)

pq = segment(P, Q) [color=purple, layers=two]
xb = segment(X, B) [color=purple, layers=two]
r2 = mark_right(X, foot(X, P, Q), P) [layers=two]
claim perpendicular(xb, pq)

ab = segment(A, B) [color=orange, layers=side]
xp = segment(X, P) [color=orange, layers=side]

bc = segment(B, C) [color=purple, layers=adjacent]
xq = segment(X, Q) [color=purple, layers=adjacent]

ab0 = segment(A, B) [color=orange, layers=opposite]
bc0 = segment(B, C) [color=purple, layers=opposite]
cd0 = segment(C, D) [color=orange, layers=opposite]
da0 = segment(D, A) [color=purple, layers=opposite]

omega = circumcircle(P, Q, R) [color=orange, layers=goal]
claim on(S, omega)
claim dist(P, X) * dist(R, X) = dist(Q, X) * dist(S, X)
