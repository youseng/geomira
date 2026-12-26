@version 2
@writeup "## IMO 2024 P4\n\nLet $ABC$ be a triangle with $AB < AC < BC$. Let the incentre and incircle of triangle $ABC$ be $I$ and $\\omega$, respectively. Let $X$ be the point on line $BC$ different from $C$ such that the line through $X$ parallel to $AC$ is tangent to $\\omega$. Similarly, let $Y$ be the point on line $BC$ different from $B$ such that the line through $Y$ parallel to $AB$ is tangent to $\\omega$. Let $AI$ intersect the circumcircle of triangle $ABC$ again at $P \\ne A$. Let $K$ and $L$ be the midpoints of $AC$ and $AB$, respectively.\n\nProve that $\\angle KIL + \\angle YPX = 180^\\circ$.\n"
@title "IMO 2024 P4"
# Midpoints and the incentre

A = (-7/5, 21/5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=teal, label="ω"]
x = reflect(line(A, C), I) [color=gray]
y = reflect(line(A, B), I) [color=gray]
X = intersect(line(B, C), x)
Y = intersect(line(B, C), y)
g = circumcircle(A, B, C) [color=blue]
P = intersect(line(A, I), g, other(A))
ap = segment(A, P) [color=gray, dash=dashed]
K = midpoint(A, C)
L = midpoint(A, B)
ik = segment(I, K) [color=purple]
il = segment(I, L) [color=purple]
px = segment(P, X) [color=purple]
py = segment(P, Y) [color=purple]

claim ∠KIL + ∠YPX = 180°
