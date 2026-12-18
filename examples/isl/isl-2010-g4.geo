@version 2
@writeup "## ISL 2010 G4\n\nLet $I$ be the incenter of a triangle $ABC$ and $\\Gamma$ be its circumcircle. Let the line $AI$ intersect $\\Gamma$ at a point $D\\ne A$. Let $F$ and $E$ be points on side $BC$ and arc $BDC$ respectively such that $\\angle BAF=\\angle CAE<\\frac{1}{2}\\angle BAC$. Finally, let $G$ be the midpoint of the segment $IF$.\n\nProve that the lines $DG$ and $EI$ intersect on $\\Gamma$.\n"
@title "ISL 2010 G4"
# Equal angles at A and the midpoint of IF

A = (-1.6, 5.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
Γ = circumcircle(A, B, C) [color=blue]
D = intersect(line(A, I), Γ, other(A))
F = on(segment(B, C), 1/5)
E = intersect(line(A, reflect(F, line(A, I))), Γ, other(A))
s_1 = segment(A, D) [color=gray]
s_2 = segment(A, F) [color=gray]
s_3 = segment(A, E) [color=gray]
s_4 = segment(I, F) [color=gray]
G = midpoint(I, F)
l = line(D, G) [color=teal]
n = line(E, I) [color=purple]

claim on(intersect(DG, EI), Γ)
