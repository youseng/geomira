@version 2
@writeup "## Iran TST 2018 P11\n\nLet $\\omega$ be the circumcircle of isosceles triangle $ABC$ where $AB=AC$. Points $P$ and $Q$ lie on $\\omega$ and $BC$ respectively such that $AP=AQ$. Lines $AP$ and $BC$ intersect at $R$. Prove that the tangents from $B$ and $C$ to the incircle of triangle $AQR$ (different from $BC$) are concurrent on $\\omega$.\n"
@title "Iran TST 2018 P11"
# Tangents from the base of an isosceles triangle
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Keep the incircle contact D distinct from B and C and triangle AQR nondegenerate.

# Test 2, day 2, problem 5.

# 2018 Team Selection Test, p. 15.

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 5/8)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=blue, label="ω"]
Q = on(segment(B, C), 3/8)
P = intersect(w, circle(A, Q), same_side(B, line(A, midpoint(B, C))))
R = intersect(line(A, P), line(B, C))
ar = segment(A, R)
br = segment(B, R)
aq = segment(A, Q)
I = incenter(A, Q, R) [hidden]
D = foot(I, line(B, C)) [hidden]
i = circle(I, D) [color=teal]
T = intersect(reflect(line(B, C), line(B, I)), reflect(line(B, C), line(C, I))) [label="", color=purple]
bt = segment(B, T) [color=purple]
ct = segment(C, T) [color=purple]
E = foot(I, B, T) [hidden]
F = foot(I, C, T) [hidden]

claim T on w
