@version 2
@writeup "## ISL 2025 G1\n\nLet $ABC$ be a triangle such that $\\angle A$ is obtuse. Let $D$ and $E$ be points on sides $AB$ and $AC$, respectively, such that $BDEC$ is cyclic. Suppose the circumcircle of triangle $ADE$ intersects side $BC$ at two points $X$ and $Y$, where $B$, $X$, $Y$ and $C$ lie in that order. Let the circumcircles of triangles $BDX$ and $CEY$ be $\\Omega$ and $\\Gamma$, respectively. Let $P$ be a point such that $PD$ is tangent to $\\Omega$ and $PE$ is tangent to $\\Gamma$. Let $Q$ be a point such that $QB$ is tangent to $\\Omega$ and $QC$ is tangent to $\\Gamma$.\n\nProve that points $A$, $P$ and $Q$ are collinear.\n"
@title "ISL 2025 G1 · Equal powers from paired tangents"
@layer ring [visible=false]
@layer upper [visible=false]
@layer joins [visible=false]
@layer equalP [visible=false]
@layer equalQ [visible=false]
@layer axis [visible=false]
@view locus [layers=main,-ring,-upper,-joins,-equalP,-equalQ,-axis] [ask="P and Q each send tangents to two circles. What single locus would put both points on a line with A?"] [note="Look for equal powers to Ω and Γ. On this radical axis the squared tangent lengths agree, so the targets become PD = PE and QB = QC. A has two useful secants instead of tangents."]
@view secants [layers=main,ring,-upper,-joins,-equalP,-equalQ,-axis] [ask="The radical axis is the equal-power locus. Which two products give the powers of A, and why are they equal?"] [note="AB·AD is the power of A to Ω and AC·AE its power to Γ. The orange circle through B,D,E,C makes those products equal by the secant theorem. Thus A is on the axis. We need a way to compare tangents drawn to different circles."]
@view directions [layers=main,ring,upper,-joins,-equalP,-equalQ,-axis] [ask="AB·AD = AC·AE puts A on the axis. Write d(UV) for line direction modulo 180°. Why is d(BD)+d(CE) = d(DE)+d(BC)?"] [note="Angles standing on BE give d(DE)−d(DB) = d(CE)−d(CB). Rearrange. This opposite-side direction sum is useful because a tangent can also be expressed by three chord directions."]
@view bridge [layers=main,-ring,upper,joins,-equalP,-equalQ,-axis] [ask="Opposite-side sums agree on BDEC. Use the same rule on DXYE. What does d(DX)+d(EY) equal?"] [note="D,E,X,Y lie on the circle through A. Their sum d(DX)+d(EY) is d(DE)+d(XY). Since XY and BC are the same line, d(DX)+d(EY) = d(DE)+d(BC) = d(BD)+d(CE). Keep both substitutions."]
@view upperPair [layers=main,-ring,upper,joins,-equalP,-equalQ,-axis] [ask="Both sums equal d(DE)+d(BC). By the tangent–chord theorem, what is d(PD)+d(PE)?"] [note="At D we have d(PD)−d(DB) = d(DX)−d(BX). Similarly d(PE)−d(EC) = d(EY)−d(CY). Adding and substituting the two sums gives d(PD)+d(PE) = 2d(DE), since BX and CY have direction d(BC). The tangents cannot coincide along DE. That would give DX ∥ AC and EY ∥ AB by the same formulas. The cyclic trapezoid ADXE with obtuse A then gives DX > AE by projection onto AE, since the projection of D lies before A and that of X beyond E. The parallelogram on AD and AE would place DX ∩ EY inside ABC, contrary to the order B,X,Y,C."]
@view lowerPair [layers=main,-ring,-upper,joins,equalP,-equalQ,-axis] [ask="d(PD)+d(PE) = 2d(DE) gives equal base angles, so PD = PE. How does the tangent calculation change at B and C?"] [note="Now d(QB) = d(BD)+d(BC)−d(DX) and d(QC) = d(CE)+d(BC)−d(EY). The two opposite-side sums cancel. Thus d(QB)+d(QC) = 2d(BC). As at P, the two base angles agree modulo 180° and hence agree as interior angles."]
@view axis [layers=main,-ring,-upper,-joins,equalP,equalQ,axis] [ask="QB = QC places Q on the same equal-power locus as P and A. Why must that locus be a line here?"] [note="The circles differ because no circle contains B,X,Y,C on one line. Distinct concentric circles could have no equal-power point, yet A is one. For different centers, subtracting the two squared center distances minus the squared radii leaves a nonconstant linear expression. Its zero set is the displayed line through A, P and Q."]
# Tangents to two circumcircles

A = (-1, 3)
B = (-5, 0)
C = (5, 0)
ab = segment(A, B)
bc = segment(B, C)
ca = segment(C, A)
D = on(ab, 3/5)
E = intersect(line(A, C), circumcircle(B, C, D), other(C))
w = circumcircle(A, D, E) [color=gray]
X = intersect(line(B, C), w, near(B)) [label_angle=250, label_dist=9]
Y = intersect(line(B, C), w, other(X))
Ω = circumcircle(B, D, X) [color=blue, label="Ω"]
Γ = circumcircle(C, E, Y) [color=teal, label="Γ"]
P = intersect(tangent(D, Ω), tangent(E, Γ))
Q = intersect(tangent(B, Ω), tangent(C, Γ))
s_1 = segment(D, P) [color=blue]
s_2 = segment(B, Q) [color=blue]
s_3 = segment(E, P) [color=teal]
s_4 = segment(C, Q) [color=teal]

aux = circle(B, D, E) [color=orange, dash=dashed, layers=ring]

de = segment(D, E) [color=orange, width=2.5, layers=upper]

dx = segment(D, X) [color=purple, width=2, layers=joins]
ey = segment(E, Y) [color=purple, width=2, layers=joins]

md = mark_segment(P, D) [color=orange, layers=equalP]
me = mark_segment(P, E) [color=orange, layers=equalP]

mb = mark_segment(Q, B, 2) [color=orange, layers=equalQ]
mc = mark_segment(Q, C, 2) [color=orange, layers=equalQ]

axis = radical_axis(Ω, Γ) [color=purple, width=2, layers=axis]
