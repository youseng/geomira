@version 2
@writeup "## ISL 2007 G3\n\nThe diagonals of a trapezoid $ABCD$ intersect at point $P$. Point $Q$ lies between the parallel lines $BC$ and $AD$ such that $\\angle AQD=\\angle CQB$, and line $CD$ separates points $P$ and $Q$.\n\nProve that $\\angle BQP=\\angle DAQ$.\n"
@title "ISL 2007 G3"
# Equal-angle circles
# Drag Z and keep Q in the strip across CD from P. The extra views cover rectangles if allowed.

@layer rectangle [visible=false]
@layer arcside [visible=false]
@layer midline [visible=false]
@view usual [layers=main,-rectangle,-arcside,-midline] [note="Move Z to select a pair of equal-angle circles. Q must remain in the open strip, across CD from P."]
@view oncircle [layers=-main,rectangle,arcside,-midline] [note="If rectangles count, the two circles can coincide. Move Q on their open arc CD across CD from P."]
@view halfway [layers=-main,rectangle,-arcside,midline] [note="In a rectangle Q may also move along the half-line from the midpoint of CD away from P. Exclude the endpoint."]

A = (-3, 4)
B = (-4, 0)
C = (2, 0)
D = on(parallel(A, line(B, C)), 26/37)
q = polygon(A, B, C, D)
P = intersect(line(A, C), line(B, D))
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=gray]
# Vary the centre Z of the first equal-angle locus on the perpendicular bisector.
# Reverse the parallel chord direction to match the opposite interior half-plane.
# Keep ABCD convex with Q between the parallel lines and across CD from P.
Z = on(perp_bisector(A, D), -19/12) [color=gray]
guide = segment(Z, divide(Z, midpoint(A, D), 1/4)) [color=gray, dash=dashed, opacity=0.45]
W = spiral(Z, A, D, C, B) [hidden]
Q = intersect(circle(Z, A), circle(W, C), opposite_side(P, line(C, D)), same_side(B, line(A, D)), same_side(A, line(B, C)))
s_3 = segment(Q, A) [color=teal]
s_4 = segment(Q, D) [color=teal]
s_5 = segment(Q, B) [color=teal]
s_6 = segment(Q, C) [color=teal]
s_7 = segment(Q, P) [color=purple]

claim ∠AQD = ∠CQB
claim ∠BQP = ∠DAQ

# Rectangles under the inclusive trapezoid convention.
B_2 = (-3,0) [label="B", layers=rectangle]
C_2 = (3,0) [label="C", layers=rectangle]
A_2 = on(perp(B_2,line(B_2,C_2)),2/3) [label="A", layers=rectangle]
D_2 = translate(C_2,B_2,A_2) [label="D", layers=rectangle]
P_2 = intersect(line(A_2,C_2),line(B_2,D_2)) [label="P", layers=rectangle]
q_2 = polygon(A_2,B_2,C_2,D_2) [layers=rectangle]
s_8 = segment(A_2,C_2) [color=gray, layers=rectangle]
s_9 = segment(B_2,D_2) [color=gray, layers=rectangle]

k = circle(P_2,C_2) [color=gray, dash=dashed, layers=arcside]
Q_2 = on(arc(C_2,arc_midpoint(k,C_2,D_2),D_2),0) [label="Q", layers=arcside]
T_2 = midpoint(C_2,D_2) [hidden]
Q_3 = on(ray(T_2,reflect(P_2,T_2)),1) [label="Q", layers=midline]
q2A = segment(Q_2,A_2) [color=teal, layers=arcside]
q2B = segment(Q_2,B_2) [color=teal, layers=arcside]
q2C = segment(Q_2,C_2) [color=teal, layers=arcside]
q2D = segment(Q_2,D_2) [color=teal, layers=arcside]
q2P = segment(Q_2,P_2) [color=purple, layers=arcside]
claim angle(A_2,Q_2,D_2) = angle(C_2,Q_2,B_2)
claim angle(B_2,Q_2,P_2) = angle(D_2,A_2,Q_2)
q3A = segment(Q_3,A_2) [color=teal, layers=midline]
q3B = segment(Q_3,B_2) [color=teal, layers=midline]
q3C = segment(Q_3,C_2) [color=teal, layers=midline]
q3D = segment(Q_3,D_2) [color=teal, layers=midline]
q3P = segment(Q_3,P_2) [color=purple, layers=midline]
claim angle(A_2,Q_3,D_2) = angle(C_2,Q_3,B_2)
claim angle(B_2,Q_3,P_2) = angle(D_2,A_2,Q_3)
