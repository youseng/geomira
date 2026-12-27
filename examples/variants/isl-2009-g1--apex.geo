@version 2
@writeup "## ISL 2009 G1\n\nLet $ABC$ be a triangle with $AB=AC$. The angle bisectors of $A$ and $B$ meet the sides $BC$ and $AC$ in $D$ and $E$, respectively. Let $K$ be the incenter of triangle $ADC$. Suppose that $\\angle BEK=45^\\circ$.\n\nFind all possible values of $\\angle BAC$.\n"
@title "ISL 2009 G1"
# Movable apex
# Slide A on the perpendicular bisector away from BC and check the condition at E.

B = (-4, 0)
C = (4, 0)
A = on(perp_bisector(B, C), 1/2)
abc = polygon(A, B, C)
D = midpoint(B, C)
E = intersect(bisector(A, B, C), segment(A, C))
K = incenter(A, D, C)
s_1 = segment(A, D) [color=teal]
s_2 = segment(B, E) [color=teal]
s_3 = segment(E, K) [color=blue]
a = mark_angle(B, E, K) [color=blue]

α = angle(C, A, B)
β = angle(B, E, K)
claim ∠BEK = 45° [name=hypothesis]
