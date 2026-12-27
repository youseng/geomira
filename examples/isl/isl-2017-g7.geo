@version 2
@writeup "## ISL 2017 G7\n\nA convex quadrilateral $ABCD$ has an inscribed circle with center $I$. Let $I_a$, $I_b$, $I_c$, and $I_d$ be the incenters of the triangles $DAB$, $ABC$, $BCD$, and $CDA$, respectively. Suppose that the common external tangents of the circles $AI_bI_d$ and $CI_bI_d$ meet at $X$, and the common external tangents of the circles $BI_aI_c$ and $DI_aI_c$ meet at $Y$.\n\nProve that $\\angle XIY=90^\\circ$.\n"
@title "ISL 2017 G7"
# Common external tangents and four incentres

I = (0, 0)
w = circle(I, 3) [color=gray, dash=dashed]
A = (-3, 5)
C = (3.4, -1.5)
a = tangent_from(A, w, orient(-)) [hidden]
d = tangent_from(A, w, orient(+)) [hidden]
b = tangent_from(C, w, orient(+)) [hidden]
c = tangent_from(C, w, orient(-)) [hidden]
B = intersect(a, b)
D = intersect(c, d)
q = polygon(A, B, C, D)
I_a = incenter(D, A, B)
I_b = incenter(A, B, C)
I_c = incenter(B, C, D)
I_d = incenter(C, D, A)
u = circumcircle(A, I_b, I_d) [color=blue]
v = circumcircle(C, I_b, I_d) [color=blue]
s = circumcircle(B, I_a, I_c) [color=teal]
t = circumcircle(D, I_a, I_c) [color=teal]
x_1 = tangent(u, v, along(-), orient(+)) [color=blue, dash=dashed]
x_2 = tangent(u, v, along(-), orient(-)) [color=blue, dash=dashed]
y_1 = tangent(s, t, along(-), orient(+)) [color=teal, dash=dashed]
y_2 = tangent(s, t, along(-), orient(-)) [color=teal, dash=dashed]
X = exsimilicenter(u, v)
Y = exsimilicenter(s, t)
s_1 = segment(X, I) [color=purple]
s_2 = segment(I, Y) [color=purple]

claim ∠XIY = 90°
