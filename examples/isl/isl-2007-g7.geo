@version 2
@writeup "## ISL 2007 G7\n\nGiven an acute triangle $ABC$ with angles $\\alpha$, $\\beta$ and $\\gamma$ at vertices $A$, $B$ and $C$, respectively, such that $\\beta>\\gamma$. Point $I$ is the incenter, and $R$ is the circumradius. Point $D$ is the foot of the altitude from vertex $A$. Point $K$ lies on line $AD$ such that $AK=2R$, and $D$ separates $A$ and $K$. Finally, lines $DI$ and $KI$ meet sides $AC$ and $BC$ at $E$ and $F$, respectively.\n\nProve that if $IE=IF$ then $\\beta\\le3\\gamma$.\n"
@title "ISL 2007 G7"
# A diameter length on the altitude through A

B = (-4, 0)
C = (4, 0)
# A is a numerical placement. Recheck after dragging.
# Move A such that IE = IF
A = (-2.45, 5.1729108194117)
abc = polygon(A, B, C)
I = incenter(A, B, C)
w = circumcircle(A, B, C) [hidden]
R = radius(w)
D = foot(A, B, C)
K = intersect(ray(A, D), circle(A, 2*R), far_from(A))
E = intersect(line(D, I), segment(A, C))
F = intersect(line(K, I), segment(B, C))
s_1 = segment(A, K) [color=gray]
s_2 = segment(D, E) [color=gray]
s_3 = segment(K, I) [color=gray]
s_4 = segment(I, E) [color=teal]
s_5 = segment(I, F) [color=teal]
