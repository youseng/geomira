@version 2
@writeup "## IGO 2025 Intermediate P4\n\nIn the convex hexagon $ABCYXD$ we have\n\n$$\n\\begin{gathered}\n\\angle ACY = \\angle BDX = 90^\\circ \\\\\n\\angle BAC = 2\\angle CAY,\\quad \\angle ABD = 2\\angle DBX \\\\\nXY = DX + CY\n\\end{gathered}\n$$\n\nProve that\n\n$$\n\\sqrt{(CD-DX)(CD-CY)} \\le \\frac{AC+BD-AB}{2}\n$$\n"
@title "IGO 2025 Intermediate P4"
# Two right angles in a convex hexagon

A = (-4, 0)
B = (4, 0)
C = (7, 6.5)
α = angle(B, A, C) / 2
Y = intersect(rotate(ray(A, C), A, α), perp(C, line(A, C)))
β = param(19, 25, 21)
H = rotate(A, B, -3 * β) [hidden]
# Choose BD on its ray so that XY equals DX + CY.
q = dist(C, Y)
p = dist(B, Y)
b = p * cos(angle(H, B, Y)) / cos(β) + q * tan(β)
d = b + sqrt(b * b + q * q - p * p)
D = rotate(divide(B, A, d / dist(A, B)), B, -2 * β)
X = intersect(ray(B, H), perp(D, line(B, D)))
hexagon = polygon(A, B, C, Y, X, D)
ac = segment(A, C) [color=blue]
ay = segment(A, Y) [color=blue]
bd = segment(B, D) [color=teal]
bx = segment(B, X) [color=teal]
cd = segment(C, D) [color=gray, dash=dashed]
r = mark_right(A, C, Y)
s = mark_right(B, D, X)
