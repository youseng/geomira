@version 2
@writeup "## ISL 2008 G7\n\nLet $ABCD$ be a convex quadrilateral with $AB\\ne BC$. Denote by $\\omega_1$ and $\\omega_2$ the incircles of triangles $ABC$ and $ADC$. Suppose that there exists a circle $\\omega$ inscribed in angle $ABC$, tangent to the extensions of line segments $AD$ and $CD$.\n\nProve that the common external tangents of $\\omega_1$ and $\\omega_2$ intersect on $\\omega$.\n"
@title "ISL 2008 G7"
# Incircles and a circle touching two side extensions

B = (-6, 0)
ω = circle((6, 0), 3.4) [color=gray, label="ω"]
D = (1.4, 0.42)
a = tangent_from(B, ω, orient(+)) [color=gray, dash=dashed]
b = tangent_from(B, ω, orient(-)) [color=gray, dash=dashed]
c = tangent_from(D, ω, orient(+)) [color=gray, dash=dashed]
d = tangent_from(D, ω, orient(-)) [color=gray, dash=dashed]
A = intersect(a, d)
C = intersect(b, c)
q = polygon(A, B, C, D)
ac = segment(A, C)
ω_1 = incircle(A, B, C) [color=blue]
ω_2 = incircle(A, D, C) [color=teal]
l = tangent(ω_1, ω_2, along(-), orient(+)) [color=purple]
m = tangent(ω_1, ω_2, along(-), orient(-)) [color=purple]
X = exsimilicenter(ω_1, ω_2)

claim X on ω
