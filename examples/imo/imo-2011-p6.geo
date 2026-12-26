@version 2
@writeup "## IMO 2011 P6\n\nLet $ABC$ be an acute triangle with circumcircle $\\Gamma$. Let $\\ell$ be a tangent line to $\\Gamma$, and let $\\ell_a$, $\\ell_b$ and $\\ell_c$ be the lines obtained by reflecting $\\ell$ in the lines $BC$, $CA$ and $AB$, respectively. Show that the circumcircle of the triangle determined by the lines $\\ell_a$, $\\ell_b$ and $\\ell_c$ is tangent to the circle $\\Gamma$.\n"
@title "IMO 2011 P6"
# Reflections of a tangent in three sidelines

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ", label_angle=45, label_dist=12]
T = on(Γ, 44)
l = tangent(T, Γ) [color=gray, label="ℓ"]
l_a = reflect(l, line(B, C)) [color=teal, label="ℓ_a", label_angle=12, label_dist=18]
l_b = reflect(l, line(C, A)) [color=teal, label="ℓ_b"]
l_c = reflect(l, line(A, B)) [color=teal, label="ℓ_c"]
X = intersect(l_b, l_c) [label_angle=205, label_dist=10]
Y = intersect(l_c, l_a)
Z = intersect(l_a, l_b)
w = circumcircle(X, Y, Z) [color=purple]

claim tangent(w, Γ)
