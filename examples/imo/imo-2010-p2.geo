@version 2
@writeup "## IMO 2010 P2\n\nLet $I$ be the incentre of triangle $ABC$ and let $\\Gamma$ be its circumcircle. Let the line $AI$ intersect $\\Gamma$ again at $D$. Let $E$ be a point on the arc $\\widehat{BDC}$ and $F$ a point on the side $BC$ such that\n\n$$\n\\angle BAF = \\angle CAE < \\frac{1}{2}\\angle BAC.\n$$\n\nFinally, let $G$ be the midpoint of the segment $IF$. Prove that the lines $DG$ and $EI$ intersect on $\\Gamma$.\n"
@title "IMO 2010 P2"
# Equal angles at A and the midpoint of IF

A = (-1.6, 5.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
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
