@version 2
@writeup "## ISL 2009 G3\n\nLet $ABC$ be a triangle. The incircle of $ABC$ touches the sides $AB$ and $AC$ at the points $Z$ and $Y$, respectively. Let $G$ be the point where the lines $BY$ and $CZ$ meet, and let $R$ and $S$ be points such that the two quadrilaterals $BCYR$ and $BCSZ$ are parallelograms.\n\nProve that $GR=GS$.\n"
@title "ISL 2009 G3"
# Two parallelograms from incircle contacts

A = (-1.3, 6.6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = incircle(A, B, C) [color=gray]
Z = foot(center(w), line(A, B))
Y = foot(center(w), line(A, C))
G = intersect(line(B, Y), line(C, Z))
R = translate(Y, C, B)
S = translate(Z, B, C)
s_1 = segment(B, Y) [color=gray]
s_2 = segment(C, Z) [color=gray]
s_3 = segment(Y, R) [color=blue]
s_4 = segment(R, B) [color=blue]
s_5 = segment(Z, S) [color=teal]
s_6 = segment(S, C) [color=teal]
s_7 = segment(G, R) [color=purple]
s_8 = segment(G, S) [color=purple]

claim GR = GS
