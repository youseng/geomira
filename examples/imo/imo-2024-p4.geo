@version 2
@writeup "## IMO 2024 P4\n\nThe sides of triangle $ABC$ satisfy $AB<AC<BC$. Write $I$ for its incentre and $\\omega$ for its incircle.\n\nChoose $X$ on the line $BC$, with $X\\ne C$, so that the parallel to $AC$ through $X$ touches $\\omega$. On the same line choose $Y\\ne B$ so that the parallel to $AB$ through $Y$ touches $\\omega$.\n\nLet $P$ be where $AI$ meets the circumcircle of $ABC$ apart from $A$. Mark the midpoints $K$ of $AC$ and $L$ of $AB$.\n\nShow that $\\angle KIL+\\angle YPX=180^\\circ$.\n"
@title "IMO 2024 P4"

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
