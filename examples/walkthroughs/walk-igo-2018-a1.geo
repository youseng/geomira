@version 2
@writeup "## IGO 2018 Advanced P1\n\nTwo circles $\\omega_1,\\omega_2$ intersect each other at points $A,B$. Let $PQ$ be a common tangent line of these two circles with $P \\in \\omega_1$ and $Q \\in \\omega_2$. An arbitrary point $X$ lies on $\\omega_1$. Line $AX$ intersects $\\omega_2$ for the second time at $Y$. Point $Y'\\ne Y$ lies on $\\omega_2$ such that $QY = QY'$. Line $Y'B$ intersects $\\omega_1$ for the second time at $X'$. Prove that $PX = PX'$.\n"
@title "IGO 2018 Advanced P1 · Pass parallel chords through two circles"
@layer chord [visible=false]
@layer second [visible=false]
@layer first [visible=false]
@layer answer [visible=false]
@view read [layers=main,-chord,-second,-first,-answer] [ask="What is the perpendicular bisector of YY′? Which of the given lines should be parallel to this chord?"] [note="Q is equidistant from Y and Y′, as is the centre of ω₂. Thus the radius through Q is the perpendicular bisector of YY′. The common tangent PQ is perpendicular to this radius."]
@view parallel [layers=main,chord,-second,-first,-answer] [ask="So YY′ ∥ PQ. What would XX′ ∥ YY′ imply about the radius through P?"] [note="The radius would perpendicularly bisect XX′, making P equidistant from its ends. Aim for that parallelism. If X=X′ no work is needed. Use directed angles modulo 180° in what follows."]
@view second [layers=main,chord,second,-first,-answer] [ask="The lines AY and AX agree. On ω₂, which angle at B equals ∠Y′YA?"] [note="Both ∠Y′YA and ∠Y′BA subtend Y′A, so they are equal. Replace BY′ by BX′. This moves the angle entirely onto ω₁."]
@view first [layers=main,chord,second,first,-answer] [ask="We have ∠Y′YA = ∠X′BA. Which angle based at X reads the same chord X′A?"] [note="The angle ∠X′XA equals ∠X′BA. Since XA and YA are the same line, the equality of directed angles forces XX′ ∥ YY′. The intermediate line BA was the shared chord that enabled the switch."]
@view finish [layers=main,chord,-second,first,answer] [ask="Now XX′ ∥ YY′ ∥ PQ, so PX = PX′. Which part would still hold if the two circles had no common tangent?"] [note="The transfer from YY′ to XX′ uses only the two cyclic quadrilaterals and the collinear triples. The common tangent identifies the two perpendicular bisectors through P and Q. Degenerate auxiliary chords can be treated by continuity where the stated construction exists."]
# A common tangent and two pairs of equal chords

O_1 = (-2, 0) [hidden]
O_2 = (2, 0) [hidden]
A = (-0.4, 1.7)
ω_1 = circle(O_1, A) [color=blue, label="ω_1", label_angle=118, label_dist=36]
ω_2 = circle(O_2, A) [color=teal, label="ω_2"]
B = intersect(ω_1, ω_2, other(A))
t = tangent(ω_1, ω_2, along(-), orient(+)) [color=gray]
P = foot(O_1, t)
Q = foot(O_2, t)
X = on(ω_1, 359)
Y = intersect(line(A, X), ω_2, other(A)) [label_angle=303, label_dist=14]
Y' = reflect(Y, line(Q, O_2))
assume 0 < dist(Y, Y')
X' = intersect(line(Y', B), ω_1, other(B))
s_1 = segment(A, Y)
s_2 = segment(Y', X')
s_3 = segment(Q, Y) [color=teal]
s_4 = segment(Q, Y') [color=teal]
s_5 = segment(P, X) [color=purple, layers=answer]
s_6 = segment(P, X') [color=purple, layers=answer]
m_1 = mark_segment(Q, Y, 2)
m_2 = mark_segment(Q, Y', 2)

yy = segment(Y, Y') [color=orange, layers=chord]
qy = segment(Q, midpoint(Y, Y')) [color=purple, layers=chord]
pq = segment(P, Q) [color=orange, layers=chord]

ab = segment(A, B) [color=purple, layers=second]
ya = segment(Y, A) [color=teal, layers=second]
by = segment(B, Y') [color=teal, layers=second]

xx = segment(X, X') [color=orange, layers=first]
xa = segment(X, A) [color=blue, layers=first]
bx = segment(B, X') [color=blue, layers=first]

pm = segment(P, midpoint(X, X')) [color=purple, layers=answer]
claim parallel(yy, pq)
claim parallel(xx, pq)
claim PX = PX'
