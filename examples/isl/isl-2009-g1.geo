@version 2
@writeup "## ISL 2009 G1\n\nLet $ABC$ be a triangle with $AB=AC$. The angle bisectors of $A$ and $B$ meet the sides $BC$ and $AC$ in $D$ and $E$, respectively. Let $K$ be the incenter of triangle $ADC$. Suppose that $\\angle BEK=45^\\circ$.\n\nFind all possible values of $\\angle BAC$.\n"
@title "ISL 2009 G1"
# An angle of 45 degrees at the end of a bisector

B = (-4, 0)
C = (4, 0)
# A is a numerical placement. Recheck after dragging.
# Move A such that AB = AC and angle(B, E, K) = 45
A = (0, 4)
abc = polygon(A, B, C)
D = intersect(bisector(B, A, C), segment(B, C))
E = intersect(bisector(A, B, C), segment(A, C))
K = incenter(A, D, C)
s_1 = segment(A, D) [color=teal]
s_2 = segment(B, E) [color=teal]
s_3 = segment(E, K) [color=blue]
