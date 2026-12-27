@version 2
@writeup "## IMO 2008 P6\n\nLet $ABCD$ be a convex quadrilateral with $|BA| \\ne |BC|$. Denote the incircles of triangles $ABC$ and $ADC$ by $\\omega_1$ and $\\omega_2$ respectively. Suppose that there exists a circle $\\omega$ tangent to the ray $BA$ beyond $A$ and to the ray $BC$ beyond $C$, which is also tangent to the lines $AD$ and $CD$. Prove that the common external tangents of $\\omega_1$ and $\\omega_2$ intersect on $\\omega$.\n"
@title "IMO 2008 P6"
# Incircles and a circle touching two side extensions

B = (-6, 0)
ω = circle((6, 0), 3) [color=gray, label="ω"]
D = (1.125, 0.3)
a = tangent_from(B, ω, orient(+)) [color=gray, dash=dashed]
b = tangent_from(B, ω, orient(-)) [color=gray, dash=dashed]
c = tangent_from(D, ω, orient(+)) [color=gray, dash=dashed]
d = tangent_from(D, ω, orient(-)) [color=gray, dash=dashed]
A = intersect(a, d)
C = intersect(b, c)
q = polygon(A, B, C, D)
ac = segment(A, C)
ω_1 = incircle(A, B, C) [color=blue, label="ω_1", label_angle=225, label_dist=6]
ω_2 = incircle(A, D, C) [color=teal, label="ω_2", label_angle=225, label_dist=5]
l = tangent(ω_1, ω_2, along(-), orient(+)) [color=purple]
m = tangent(ω_1, ω_2, along(-), orient(-)) [color=purple]
X = exsimilicenter(ω_1, ω_2)

claim X on ω
