@version 2
@writeup "## Iran TST 2018 P18\n\nConsider quadrilateral $ABCD$ inscribed in circle $\\omega$. $P$ is the intersection point of $AC,BD$. Points $E,F$ lie on sides $AB,CD$ respectively such that $\\angle APE=\\angle DPF$. Circles $\\omega_1,\\omega_2$ are tangent to $\\omega$ at $X,Y$ respectively and also both tangent to the circumcircle of triangle $PEF$ at $P$. Prove that $$\\frac{EX}{EY}=\\frac{FX}{FY}.$$\n"
@title "Iran TST 2018 P18 · Make the tangencies parallel"
@layer anchor [visible=true]
@layer given [visible=true]
@layer lines [visible=false]
@layer pair [visible=false]
@layer radii [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer result [visible=false]
@view start [layers=main,anchor,given,-lines,-pair,-radii,-first,-second,-result] [ask="Which inversion centered at P preserves ω and straightens the three circles through P?"] [note="Use signed inversion of power k = −PA·PC = −PB·PD. It sends Z to Z* on the opposite ray with PZ·PZ* = |k|. It swaps A,C and B,D, so preserves ω. Every circle through P becomes a line parallel to its tangent at P."]
@view images [layers=main,anchor,-given,lines,-pair,-radii,-first,-second,-result] [ask="Why do the two other circles become parallel tangents to ω, and where are X* and Y*?"] [note="If the two tangent circles coincide, X = Y gives equality directly. Otherwise all three circles share the tangent at P. The image of (PEF) is E*F*. Tangency away from P is preserved, so the other lines are tangents at X*,Y* parallel to E*F*. Thus X* and Y* are antipodes and their diameter is perpendicular to E*F*."]
@view ratio [layers=main,anchor,-given,lines,pair,-radii,-first,-second,-result] [ask="The inversion distance formula is U*V* = |k| UV/(PU·PV). Which symmetry in the image would prove the ratio identity?"] [note="All four distance factors cancel after cross multiplication. If E* and F* are equidistant from the center O, their perpendicular bisector is line X*Y*. Then E*X* = F*X* and E*Y* = F*Y*, which give the desired ratio after inversion."]
@view power [layers=main,anchor,-given,lines,-pair,radii,-first,-second,-result] [ask="Let f be power in ω. Put P at the origin. Why does f(Z*) = k f(Z)/PZ² reduce the goal to a ratio of segment products?"] [note="Write f(Z) = |Z|²−2O·Z+k. Substitute Z* = kZ/|Z|² to get the formula. For E and F the original powers are −EA·EB and −FD·FC. Thus f(E*) = f(F*) is equivalent to EA·EB/PE² = FD·FC/PF²."]
@view first [layers=main,anchor,given,-lines,-pair,-radii,first,-second,-result] [ask="Which angles certify the similarity of PAE and PDF? What ratio follows?"] [note="The angles at P agree by hypothesis. At A and D the angles CAB and BDC subtend the same chord BC. Therefore EA/PE = FD/PF. If E or F is an endpoint, equality of the given angles forces the paired endpoint, so both original powers vanish directly."]
@view second [layers=main,anchor,given,-lines,-pair,-radii,-first,second,-result] [ask="Subtract the given angles from the vertical angles APB and DPC. What other similarity completes the product?"] [note="Now ∠EPB = ∠FPC. Also ∠PBE = ∠PCF because DBA and ACD subtend AD. Thus PBE and PCF are similar, giving EB/PE = FC/PF. Multiplication proves equality of the two image powers."]
@view return [layers=main,anchor,given,-lines,-pair,-radii,-first,-second,result] [ask="Recover the original ratios. Why was a signed inversion convenient even though all distances in the answer are positive?"] [note="Reflection in the diameter exchanges E* and F* while fixing X*,Y*. The image ratios are equal, and both original ratios acquire the same factor PY/PX under inversion. The negative power preserved the given circumcircle by pairing opposite ends of each chord through P."]
# Two circles tangent at the diagonal intersection
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 2, problem 6.

# 2018 Team Selection Test, p. 16.

O = (0, 0) [hidden]
w = circle(O, 4) [color=gray, label="ω", layers=anchor]
A = on(w, 125) [layers=given]
B = on(w, 236) [layers=given]
C = on(w, 324) [layers=given]
D = on(w, 51) [label_angle=70, label_dist=7, layers=given]
abcd = polygon(A, B, C, D) [layers=given]
ac = segment(A, C) [color=gray, layers=given]
bd = segment(B, D) [color=gray, layers=given]
P = intersect(ac, bd) [layers=anchor]
E = on(segment(A, B), 2/3) [layers=given]
H = rotate(D, P, -angle(A, P, E)) [hidden]
F = intersect(line(P, H), segment(C, D)) [layers=given]
ep = segment(E, P) [layers=given]
pf = segment(P, F) [layers=given]
u = circumcircle(P, E, F) [color=purple, layers=given]
U = circumcenter(P, E, F) [hidden]
J = homothety(U, P, radius(w) / dist(P, U)) [hidden]
K = reflect(J, P) [hidden]
V = intersect(line(P, U), perp_bisector(O, J)) [hidden]
W = intersect(line(P, U), perp_bisector(O, K)) [hidden]
w_1 = circle(V, P) [color=blue, label="ω_1", label_angle=180, label_dist=8, layers=given]
w_2 = circle(W, P) [color=teal, label="ω_2", label_angle=70, label_dist=15, layers=given]
X = intersect(ray(O, V), w, near(V)) [layers=given]
Y = intersect(ray(O, W), w, near(W)) [layers=given]
ex = segment(E, X) [color=blue, dash=dashed, layers=result]
fx = segment(F, X) [color=blue, dash=dashed, layers=result]
ey = segment(E, Y) [color=teal, dash=dashed, layers=result]
fy = segment(F, Y) [color=teal, dash=dashed, layers=result]

O_1 = circumcenter(A, B, C) [label="O", color=orange, layers=lines]
k = -dist(P, A)*dist(P, C) [layers=lines]
E_1 = homothety(E, P, k/(dist(P, E)*dist(P, E))) [label="E*", color=orange, layers=lines]
F_1 = homothety(F, P, k/(dist(P, F)*dist(P, F))) [label="F*", color=orange, layers=lines]
X_1 = homothety(X, P, k/(dist(P, X)*dist(P, X))) [label="X*", color=blue, layers=lines]
Y_1 = homothety(Y, P, k/(dist(P, Y)*dist(P, Y))) [label="Y*", color=teal, layers=lines]
e1 = line(E_1, F_1) [color=purple, layers=lines]
x1 = tangent(X_1, w) [color=blue, layers=lines]
y1 = tangent(Y_1, w) [color=teal, layers=lines]
d1 = segment(X_1, Y_1) [color=orange, dash=dashed, layers=lines]

ex1 = segment(E_1, X_1) [color=blue, layers=pair]
fx1 = segment(F_1, X_1) [color=blue, layers=pair]
ey1 = segment(E_1, Y_1) [color=teal, layers=pair]
fy1 = segment(F_1, Y_1) [color=teal, layers=pair]

oe = segment(O_1, E_1) [color=orange, layers=radii]
of = segment(O_1, F_1) [color=orange, layers=radii]

ta = polygon(P, A, E) [color=blue, layers=first]
td = polygon(P, D, F) [color=teal, layers=first]

tb = polygon(P, B, E) [color=blue, layers=second]
tc = polygon(P, C, F) [color=teal, layers=second]
