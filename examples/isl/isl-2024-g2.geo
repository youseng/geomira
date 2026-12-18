@version 2
@writeup "## ISL 2024 G2\n\nLet $ABC$ be a triangle with $AB<AC<BC$, incentre $I$ and incircle $\\omega$. Let $X$ be the point in the interior of side $BC$ such that the line through $X$ parallel to $AC$ is tangent to $\\omega$. Similarly, let $Y$ be the point in the interior of side $BC$ such that the line through $Y$ parallel to $AB$ is tangent to $\\omega$. Let $AI$ intersect the circumcircle of triangle $ABC$ again at $P\\ne A$. Let $K$ and $L$ be the midpoints of $AB$ and $AC$, respectively.\n\nProve that $\\angle KIL+\\angle YPX=180^\\circ$.\n"
@title "ISL 2024 G2"
# Parallels touching the incircle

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
w = circumcircle(A, B, C) [color=blue]
P = intersect(line(A, I), w, other(A))
s_1 = segment(A, P) [color=gray, dash=dashed]
K = midpoint(A, B)
L = midpoint(A, C)
s_2 = segment(I, K) [color=purple]
s_3 = segment(I, L) [color=purple]
s_4 = segment(P, X) [color=purple]
s_5 = segment(P, Y) [color=purple]

claim ∠KIL + ∠YPX = 180°
