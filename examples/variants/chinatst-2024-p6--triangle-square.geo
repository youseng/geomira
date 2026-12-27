@version 2
@writeup "## China TST 2024 P6\n\nLet $m,n>2$ be integers. A closed regular $n$-gon region $\\mathcal T$ in the plane contains a closed regular $m$-gon region with side length $1$. Prove that any closed regular $m$-gon region $\\mathcal S$ in the plane with side length $\\cos\\frac{\\pi}{\\operatorname{lcm}(m,n)}$ can be translated into $\\mathcal T$. In other words, there exists a vector $\\vec\\alpha$ such that every point of $\\mathcal S$, translated by $\\vec\\alpha$, lies in $\\mathcal T$.\n\n(Polygonal regions include both the interior and the boundary.)\n"
@title "China TST 2024 P6"
# Triangles in a square
# Use controls for the unit triangle and container, then translate the smaller triangle with K and check both excesses.
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.2.6

@layer controls [visible=false]
@layer translation [visible=false]
O = (-0.9, 0) [hidden]
J = on(ray(O, translate(O, (0, 0), (1, 0))), 0.9) [color=blue, layers=controls]
H = (-0.9, 0) [color=purple, layers=controls]
A = on(circle(O, J), 12) [label="", color=blue]
B = rotate(A, O, 90) [label="", color=blue]
C = rotate(A, O, 180) [label="", color=blue]
D = rotate(A, O, 270) [label="", color=blue]
T = polygon(A, B, C, D) [color=blue, width=2]
name = text(midpoint(B, C), "T") [color=blue, label_angle=102, label_dist=17]
P = on(circle(H, 1/sqrt(3)), 64) [label=""]
Q = rotate(P, H, 120) [label=""]
R = rotate(P, H, 240) [label=""]
p = polygon(P, Q, R)
unit = text(midpoint(Q, R), "1") [label_angle=109, label_dist=17]
V = (1, 0) [hidden]
k = cos(15)
X = on(circle(V, k/sqrt(3)), 32) [label="", color=teal]
Y = rotate(X, V, 120) [label="", color=teal]
Z = rotate(X, V, 240) [label="", color=teal]
S = polygon(X, Y, Z) [color=teal, width=2]
name_2 = text(midpoint(X, Y), "S") [color=teal, label_angle=77, label_dist=17]
s = text(midpoint(Y, Z), "cos(π/12)") [color=teal, label_angle=257, label_dist=25]

K = (-0.87, 0.02) [color=teal, layers=translation]
X' = translate(X, V, K) [label="", color=teal, layers=translation]
Y' = translate(Y, V, K) [label="", color=teal, layers=translation]
Z' = translate(Z, V, K) [label="", color=teal, layers=translation]
target = polygon(X', Y', Z') [color=teal, dash=dashed, layers=translation]

# The triangles joining a point inside T to its edges partition T. An exterior point gives positive excess.
command excess(x: point, a: point, b: point, c: point, d: point)
  result gap = area(x, a, b) + area(x, b, c) + area(x, c, d) + area(x, d, a) - area(a, b, c, d)
end
given = excess(P, A, B, C, D) + excess(Q, A, B, C, D) + excess(R, A, B, C, D)
trial = excess(X', A, B, C, D) + excess(Y', A, B, C, D) + excess(Z', A, B, C, D)
