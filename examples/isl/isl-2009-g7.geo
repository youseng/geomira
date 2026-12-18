@version 2
@writeup "## ISL 2009 G7\n\nLet $ABC$ be a triangle with incenter $I$ and let $X$, $Y$ and $Z$ be the incenters of the triangles $BIC$, $CIA$ and $AIB$, respectively. Let the triangle $XYZ$ be equilateral.\n\nProve that $ABC$ is equilateral too.\n"
@title "ISL 2009 G7"
# Three incentres forming an equilateral triangle

B = (-4, 0)
C = (4, 0)
# A is a numerical placement. Recheck after dragging.
# Move A such that XY = YZ and YZ = ZX
A = (0, 6.92820323027551)
abc = polygon(A, B, C)
I = incenter(A, B, C)
s_1 = segment(A, I) [color=gray]
s_2 = segment(B, I) [color=gray]
s_3 = segment(C, I) [color=gray]
X = incenter(B, I, C)
Y = incenter(C, I, A)
Z = incenter(A, I, B)
q = polygon(X, Y, Z) [color=teal]

claim ∠ABC = 60°
claim ∠BCA = 60°
