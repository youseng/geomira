@version 2
@writeup "## IGO 2025 Elementary P5\n\nIn triangle $ABC$ with $\\angle{CAB} = 15^\\circ$ and $\\angle{CBA} = 30^\\circ$, points $X$ and $Y$ lie inside the angle $\\angle{BCA}$ such that $\\angle{BCX}=\\angle{ACY}=45^\\circ$ and $BC=CY$, $AC=CX$. Let the line $XY$ meet $AB$ at point $Z$. Prove that $AZ=BC$.\n"
@title "IGO 2025 Elementary P5"
# Two rays inside an obtuse angle

A = (-5, 0)
B = (5, 0)
C = intersect(rotate(ray(A, B), A, 15), rotate(ray(B, A), B, -30))
abc = polygon(A, B, C)
X = rotate(divide(C, B, dist(A, C) / dist(B, C)), C, -45)
Y = rotate(divide(C, A, dist(B, C) / dist(A, C)), C, 45)
cx = segment(C, X) [color=teal]
cy = segment(C, Y) [color=blue]
Z = intersect(line(X, Y), line(A, B))
zx = segment(Z, X) [color=purple]
u = mark_angle(B, C, X) [color=teal]
v = mark_angle(A, C, Y) [color=blue]

claim AZ = BC
