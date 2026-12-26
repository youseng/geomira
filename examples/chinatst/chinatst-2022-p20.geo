@version 2
@writeup "## China TST 2022 P20\n\nAs shown, in convex quadrilateral $ABCD$, the incenters of $\\triangle ABC$ and $\\triangle ADC$ are $I$ and $J$, respectively. It is known that $IJ$, $AC$, and $BD$ meet at one point $P$. The line through $P$ perpendicular to $BD$ meets the external angle bisector of $\\angle BAD$ at $E$ and the external angle bisector of $\\angle BCD$ at $F$. Prove that $PE=PF$.\n"
@title "China TST 2022 P20"
# Concurrent diagonals and the line through two incenters
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=85
# Test 4, Day 1, Problem 2. English translation from Chinese.

B = (3.8, 2.2)
D = (-3.8, -2.2)
P = on(segment(divide(B, D, 0.2), divide(B, D, 0.8)), 0.32)
s = param(1.25, 2.45, 1.65)
t = param(0.33, 0.71, 0.487)
x = (1-t*t)/(1+t*t)
y = 2*t/(1+t*t)
H = midpoint(B, D) [hidden]
R = translate(P, H, D) [hidden]
V = translate(homothety(R, P, x), P, homothety(rotate(R, P, -90), P, y)) [hidden]
p = (dist(P, B)-dist(P, D))/dist(B, D)
h = 1 + y*y/(s*s-1)
u = p*x
z = sqrt(u*u+(s*s-p*p)*h)
k = (1-p*p)*h
A = homothety(V, P, k/(u+z))
C = homothety(V, P, k/(u-z))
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
