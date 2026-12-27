@version 2
@writeup "## ISL 2016 G4\n\nLet $ABC$ be a triangle with $AB=AC\\ne BC$ and let $I$ be its incentre. The line $BI$ meets $AC$ at $D$, and the line through $D$ perpendicular to $AC$ meets $AI$ at $E$.\n\nProve that the reflection of $I$ in $AC$ lies on the circumcircle of triangle $BDE$.\n"
@title "ISL 2016 G4"
# A reflected incentre in an isosceles triangle

B = (-4, 0)
C = (4, 0)
h_0 = perp_bisector(B, C) [hidden]
A = on(h_0, 1/2)
abc = polygon(A, B, C)
I = incenter(A, B, C)
s_0 = line(A, C) [hidden]
D = intersect(line(B, I), s_0)
E = intersect(perp(D, s_0), h_0) [label_angle=0, label_dist=10]
s_1 = segment(B, D) [color=gray]
s_2 = segment(D, E) [color=gray]
s_3 = segment(A, E) [color=gray]
J = reflect(I, s_0)
s_4 = segment(I, J) [color=teal]
w = circumcircle(B, D, E) [color=blue]

claim J on w
