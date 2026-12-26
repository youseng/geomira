@version 2
@writeup "## China TST 2019 P11\n\nLet $M$ be the midpoint of $BC$ of triangle $ABC$. The circle with diameter $BC$, $\\omega$, meets $AB,AC$ at $D,E$ respectively. $P$ lies inside $\\triangle ABC$ such that $\\angle PBA=\\angle PAC, \\angle PCA=\\angle PAB$, and $2PM\\cdot DE=BC^2$. Point $X$ lies outside $\\omega$ such that $XM\\parallel AP$, and $\\frac{XB}{XC}=\\frac{AB}{AC}$. Prove that $\\angle BXC +\\angle BAC=90^{\\circ}$.\n"
@title "China TST 2019 P11"
# Two angle conditions and a point outside a circle on a diameter
# Source: https://artofproblemsolving.com/community/c6h1800015p11945635
# Test 2, Day 2, Problem 5.

B = (-4, 0)
C = (4, 0) [label_angle=0]
M = midpoint(B, C)
ω = diameter_circle(B, C) [color=blue]
name = text(rotate(B, M, 123), "ω") [color=blue, label_angle=303, label_dist=15]
h = param(7.85, 8.27, 8.04)
y = (h-1)*(h-1)/(2*(h+1))
x = sqrt(h-y*y)
U = homothety(C, M, x) [hidden]
A = translate(U, M, homothety(rotate(C, M, 90), M, y))
abc = polygon(A, B, C)
D = intersect(ω, line(A, B), other(B)) [color=blue]
E = intersect(ω, line(A, C), other(C)) [color=blue]
de = segment(D, E) [color=blue]
P = midpoint(A, reflect(homothety(A, M, 1/h), line(B, C))) [color=teal, label_angle=340, label_dist=7]
ap = segment(A, P) [color=teal]
bp = segment(B, P) [color=teal]
cp = segment(C, P) [color=teal]
pm = segment(P, M) [dash=dashed, color=teal]
W = homothety(C, M, (h+1)/(2*x)) [hidden]
X = intersect(circle(W, A), parallel(M, line(A, P)), far_from(M)) [color=purple]
xb = segment(X, B) [color=purple]
xc = segment(X, C) [color=purple]
xm = segment(X, M) [color=purple, dash=dashed]

claim ∠BXC + ∠BAC = 90°
