@version 2
@writeup "## ISL 2012 G2\n\nLet $ABCD$ be a cyclic quadrilateral whose diagonals $AC$ and $BD$ meet at $E$. The extensions of the sides $AD$ and $BC$ beyond $A$ and $B$ meet at $F$. Let $G$ be the point such that $ECGD$ is a parallelogram, and let $H$ be the image of $E$ under reflection in $AD$.\n\nProve that $D$, $H$, $F$, $G$ are concyclic.\n"
@title "ISL 2012 G2"
# A cyclic quadrilateral and a parallelogram

O = (0, 0) [hidden]
w = circle(O, 5) [color=gray]
A = on(w, 121)
B = on(w, 66)
C = on(w, -30)
D = on(w, -135)
q = polygon(A, B, C, D)
E = intersect(line(A, C), line(B, D))
F = intersect(line(A, D), line(B, C))
s_1 = segment(F, A) [color=gray]
s_2 = segment(F, B) [color=gray]
s_3 = segment(A, C) [color=gray]
s_4 = segment(B, D) [color=gray]
G = translate(C, E, D)
s_5 = segment(C, G) [color=blue]
s_6 = segment(D, G) [color=blue]
H = reflect(E, line(A, D))
s_7 = segment(E, H) [color=teal, dash=dashed]

claim DHFG cyclic
