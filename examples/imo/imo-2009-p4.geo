@version 2
@writeup "## IMO 2009 P4\n\nLet $ABC$ be a triangle with $AB = AC$. The angle bisectors of $\\angle CAB$ and $\\angle ABC$ meet the sides $BC$ and $CA$ at $D$ and $E$, respectively. Let $K$ be the incentre of triangle $ADC$. Suppose that $\\angle BEK = 45^\\circ$. Find all possible values of $\\angle CAB$.\n"
@title "IMO 2009 P4"
# An angle of 45 degrees at the end of a bisector

B = (-4, 0)
C = (4, 0)
A = rotate(C, midpoint(B, C), 90)
abc = polygon(A, B, C)
D = intersect(bisector(B, A, C), segment(B, C))
E = intersect(bisector(A, B, C), segment(A, C))
K = incenter(A, D, C)
s_1 = segment(A, D) [color=teal]
s_2 = segment(B, E) [color=teal]
s_3 = segment(E, K) [color=blue]
a = mark_angle(B, E, K) [color=blue]
