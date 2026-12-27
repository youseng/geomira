@version 2
@writeup "## ISL 2011 G8\n\nLet $ABC$ be an acute triangle with circumcircle $\\omega$. Let $t$ be a tangent line to $\\omega$. Let $t_a$, $t_b$, and $t_c$ be the lines obtained by reflecting $t$ in the lines $BC$, $CA$, and $AB$, respectively.\n\nShow that the circumcircle of the triangle determined by the lines $t_a$, $t_b$, and $t_c$ is tangent to the circle $\\omega$.\n"
@title "ISL 2011 G8"
# Reflections of a tangent in three sidelines

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
T = on(ω, 44)
t = tangent(T, ω) [color=gray, label="t", label_angle=180, label_dist=9]
t_a = reflect(t, line(B, C)) [color=teal]
t_b = reflect(t, line(C, A)) [color=teal]
t_c = reflect(t, line(A, B)) [color=teal]
X = intersect(t_b, t_c)
Y = intersect(t_c, t_a)
Z = intersect(t_a, t_b)
w = circumcircle(X, Y, Z) [color=purple]

claim tangent(w, ω)
