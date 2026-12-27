@version 2
@writeup "## IGO 2025 Intermediate P4\n\nIn the convex hexagon $ABCYXD$ we have\n\n$$\n\\begin{gathered}\n\\angle ACY = \\angle BDX = 90^\\circ \\\\\n\\angle BAC = 2\\angle CAY,\\quad \\angle ABD = 2\\angle DBX \\\\\nXY = DX + CY\n\\end{gathered}\n$$\n\nProve that\n\n$$\n\\sqrt{(CD-DX)(CD-CY)} \\le \\frac{AC+BD-AB}{2}\n$$\n"
@title "IGO 2025 Intermediate P4"
# Two right angles in a convex hexagon
# Keep C left of AB and 0° < β < 60°. Only positions with an intersection and a convex hexagon are valid. Try β = 20° on both branches.

A = (-4, 0)
B = (4, 0)
C = (7, 6.5)
α = angle(B, A, C) / 2
Y = intersect(rotate(ray(A, C), A, α), perp(C, line(A, C)))
β = param(0, 60, 21)
H = rotate(A, B, -3 * β) [hidden]
# The directrix is CY beyond BD, so XY is the sum of DX and CY.
m = rotate(line(B, A), B, -2 * β) [hidden]
G = intersect(perp(B, m), circle(B, dist(C, Y)), opposite_side(H, m)) [hidden]
X = intersect(ray(B, H), parabola(Y, parallel(G, m)), far_from(B))
D = foot(X, m)
hexagon = polygon(A, B, C, Y, X, D)
ac = segment(A, C) [color=blue]
ay = segment(A, Y) [color=blue]
bd = segment(B, D) [color=teal]
bx = segment(B, X) [color=teal]
cd = segment(C, D) [color=gray, dash=dashed]
r = mark_right(A, C, Y)
s = mark_right(B, D, X)

assume convex(A, B, C, Y, X, D)
