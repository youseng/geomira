@version 2
@writeup "## ISL 2019 G8\n\nLet $\\mathcal{L}$ be the set of all lines in the plane and let $f$ be a function that assigns to each line $\\ell\\in\\mathcal{L}$ a point $f(\\ell)$ on $\\ell$. Suppose that for any point $X$, and for any three lines $\\ell_1$, $\\ell_2$, $\\ell_3$ passing through $X$, the points $f(\\ell_1)$, $f(\\ell_2)$, $f(\\ell_3)$ and $X$ lie on a circle.\n\nProve that there is a unique point $P$ such that $f(\\ell)=P$ for any line $\\ell$ passing through $P$.\n"
@title "ISL 2019 G8"
# Three concurrent lines and their assigned points

# One triple of lines illustrating the hypothesis.
X = (-4, 0)
O = (0, 0) [hidden]
w = circle(O, X) [color=gray]
F_1 = on(w, 108) [color=blue, label="f(ℓ₁)"]
F_2 = on(w, 15) [color=teal, label="f(ℓ₂)", label_angle=90, label_dist=10]
F_3 = on(w, -80) [color=purple, label="f(ℓ₃)"]
a = line(X, F_1) [color=blue, label="ℓ₁", label_angle=135, label_dist=9]
b = line(X, F_2) [color=teal, label="ℓ₂"]
c = line(X, F_3) [color=purple, label="ℓ₃"]
