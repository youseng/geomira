@version 2
@writeup "## Iran TST 2017 P7\n\n$ABCD$ is a trapezoid with $AB\\parallel CD$. Suppose that the diagonals intersect at $P$. Let $\\omega_1$ be a circle passing through $B$ and tangent to $AC$ at $A$. Let $\\omega_2$ be a circle passing through $C$ and tangent to $BD$ at $D$. $\\omega_3$ is the circumcircle of triangle $BPC$. Prove that the common chord of circles $\\omega_1,\\omega_3$ and the common chord of circles $\\omega_2,\\omega_3$ intersect each other on $AD$.\n"
@title "Iran TST 2017 P7 · Test the midpoint with power differences"
@layer diagonal [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer both [visible=false]
@layer answer [visible=false]
@view start [layers=main,-diagonal,-first,-second,-both,-answer] [ask="Each common chord line is a radical axis. Which point of AD is worth testing, and why might a difference of powers help?"] [note="Try the midpoint M. The power of a point Z in a circle is |Z|² plus an affine function, so a difference of powers is affine. Its value at M is the average of its values at A and D. It suffices to produce opposite values at these endpoints."]
@view first [layers=main,diagonal,-first,-second,-both,-answer] [ask="Let f be power in ω₁ minus power in ω₃. What are f(B), f(P) and f(A)?"] [note="B is on both circles, so f(B) = 0. The tangent at A gives f(P) = PA². Since the line through A meets ω₃ at P,C, we get f(A) = −AP·AC."]
@view extend [layers=main,-diagonal,first,-second,-both,-answer] [ask="Use affinity on B,P,D to find f(D). Which ratio from the parallel bases will make it equal to −f(A)?"] [note="We have f(D) = PA²·BD/BP. Similarity of PAB and PCD gives AP/PC = BP/PD. Adding 1 to the reciprocal ratios yields AC/AP = BD/BP. Thus f(D) = PA·AC = −f(A). Hence M lies on the first radical axis."]
@view second [layers=main,-diagonal,-first,second,-both,-answer] [ask="Repeat with g equal to power in ω₂ minus power in ω₃. Which point now plays the role of B?"] [note="Here g(C) = 0, g(P) = PD² by tangency, and g(D) = −DP·DB by the secant DB. Extend affinely from C through P to get g(A) = PD²·CA/CP."]
@view cancel [layers=main,-diagonal,-first,second,both,-answer] [ask="Why is CA/CP = DB/DP? What does this imply about g(M)?"] [note="Again AP/PC = BP/PD. Add 1 on both sides. It follows that g(A) = PD·DB = −g(D), hence g(M) = 0. Both differences vanish at the same midpoint."]
@view finish [layers=main,-diagonal,-first,-second,both,answer] [ask="How can you locate the common chord lines? Does their intersection belong to the chord segments?"] [note="Their supporting lines are BM and CM, since B and C are already known common points of the respective pairs. They meet at M on AD. The segments themselves cannot reach M. With P as origin the power in ω₃ is |Z|²−ℓ(Z) for a linear function ℓ. We have ℓ(B) = PB² and ℓ(C) = PC², so ℓ(D) = −PD·PB and ℓ(A) = −PA·PC on the opposite rays. Thus ℓ(M) < 0, giving positive power at M. The argument uses the radical axes, including the limiting case of a tangent."]
# Three circles on the diagonals of a trapezoid
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 1, problem 1.

# 2017 Team Selection Test, p. 14.

A = (-4, 0)
B = (4, 0)
D = (-2.75, 9)
C = translate(D, A, divide(A, B, 59/64))
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)
U = intersect(perp_bisector(A, B), perpendicular(A, line(A, C))) [hidden]
V = intersect(perp_bisector(C, D), perpendicular(D, line(B, D))) [hidden]
w_1 = circle(U, A) [color=teal, label="ω_1", label_angle=250, label_dist=21]
w_2 = circle(V, D) [color=blue, label="ω_2"]
w_3 = circumcircle(B, P, C) [color=purple, label="ω_3"]
E = intersect(w_1, w_3, other(B)) [label="E", layers=answer]
F = intersect(w_2, w_3, other(C)) [label="F", layers=answer]

ac1 = segment(A, C) [color=orange, width=2, layers=diagonal]

bd1 = segment(B, D) [color=orange, width=2, layers=first]
pab = polygon(P, A, B) [color=teal, layers=first]
pcd = polygon(P, C, D) [color=blue, layers=first]

pd1 = segment(P, D) [color=orange, width=2, layers=second]
ac2 = segment(A, C) [color=orange, width=2, layers=second]

M = midpoint(A, D) [color=orange, layers=both]
am = segment(A, M) [color=orange, width=2, layers=both]
md = segment(M, D) [color=orange, width=2, layers=both]

bm = line(B, M) [color=teal, layers=answer]
cm = line(C, M) [color=blue, layers=answer]
