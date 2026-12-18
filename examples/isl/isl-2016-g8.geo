@version 2
@writeup "## ISL 2016 G8\n\nLet $A_1,B_1$ and $C_1$ be points on sides $BC,CA$ and $AB$ of an acute triangle $ABC$ respectively, such that $AA_1,BB_1$ and $CC_1$ are the internal angle bisectors of triangle $ABC$. Let $I$ be the incentre of triangle $ABC$, and $H$ be the orthocentre of triangle $A_1B_1C_1$.\n\nShow that $AH+BH+CH\\geqslant AI+BI+CI$.\n"
@title "ISL 2016 G8"
# The orthocentre of the angle bisector feet

A = (-2.3, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
A_1 = intersect(bisector(B, A, C), line(B, C))
B_1 = intersect(bisector(A, B, C), line(C, A))
C_1 = intersect(bisector(A, C, B), line(A, B))
t = polygon(A_1, B_1, C_1) [color=gray]
I = incenter(A, B, C) [color=teal]
H = orthocenter(A_1, B_1, C_1) [color=blue]
s_1 = segment(A, A_1) [color=teal]
s_2 = segment(B, B_1) [color=teal]
s_3 = segment(C, C_1) [color=teal]
s_4 = segment(A, H) [color=blue]
s_5 = segment(B, H) [color=blue]
s_6 = segment(C, H) [color=blue]
