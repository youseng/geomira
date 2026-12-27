@version 2
@writeup "## ISL 2019 G8\n\nLet $\\mathcal{L}$ be the set of all lines in the plane and let $f$ be a function that assigns to each line $\\ell\\in\\mathcal{L}$ a point $f(\\ell)$ on $\\ell$. Suppose that for any point $X$, and for any three lines $\\ell_1$, $\\ell_2$, $\\ell_3$ passing through $X$, the points $f(\\ell_1)$, $f(\\ell_2)$, $f(\\ell_3)$ and $X$ lie on a circle.\n\nProve that there is a unique point $P$ such that $f(\\ell)=P$ for any line $\\ell$ passing through $P$.\n"
@title "ISL 2019 G8"
# Two triples of lines
# Use one assignment on every line by projecting U. Both triples reuse the foot on XY. This illustrates one possible function. Keep the displayed feet distinct.

U = (-0.3, 3.5)
X = (-4, 0)
Y = (4, 0) [label_angle=0, label_dist=10]
a = line(X, Y) [color=gray]
b = rotate(a, X, 24) [color=blue]
c = rotate(a, X, 103) [color=blue]
d = rotate(a, Y, -23) [color=teal]
e = rotate(a, Y, 60) [color=teal]
F_1 = foot(U, a)
F_2 = foot(U, b)
F_3 = foot(U, c)
F_4 = foot(U, d)
F_5 = foot(U, e)
w = diameter_circle(U, X) [color=blue]
v = diameter_circle(U, Y) [color=teal]

claim concyclic(X, F_1, F_2, F_3)
claim concyclic(Y, F_1, F_4, F_5)
