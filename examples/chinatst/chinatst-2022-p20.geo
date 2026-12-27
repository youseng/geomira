@version 2
@writeup "## China TST 2022 P20\n\nAs shown, in convex quadrilateral $ABCD$, the incenters of $\\triangle ABC$ and $\\triangle ADC$ are $I$ and $J$, respectively. It is known that $IJ$, $AC$, and $BD$ meet at one point $P$. The line through $P$ perpendicular to $BD$ meets the external angle bisector of $\\angle BAD$ at $E$ and the external angle bisector of $\\angle BCD$ at $F$. Prove that $PE=PF$.\n"
@title "China TST 2022 P20"
# Concurrent diagonals and the line through two incenters
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=85
# Test 4, Day 1, Problem 2. English translation from Chinese.

# Choose P strictly between B and D and A off BD. Keep the two incenters distinct and the external-bisector cuts finite.

B = (3.8, 2.2)
D = (-3.8, -2.2)
P = on(segment(B, D), 49/125)
A = (-2.148783676113527, 1.6667729766140926)
inv = inversion_swap(P, B, D)
A_1 = apply(inv, A) [hidden]
ell = ellipse(B, D, A_1) [hidden]
C_1 = intersect(ell, line(P, A_1), other(A_1)) [hidden]
C = apply(inv, C_1)
q = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
I = incenter(A, B, C) [color=teal]
J = incenter(A, D, C) [color=teal]
ij = segment(I, J) [color=teal, width=2]
g = perp(P, bd) [hidden]
E = intersect(g, ext_bisector(B, A, D)) [color=purple]
F = intersect(g, ext_bisector(B, C, D)) [color=purple]
ae = segment(A, E) [dash=dashed]
cf = segment(C, F) [dash=dashed]
ef = segment(E, F) [color=purple, width=2]

claim PE = PF
