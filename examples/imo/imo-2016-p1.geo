@version 2
@writeup "## IMO 2016 P1\n\nTriangle $BCF$ has a right angle at $B$. Let $A$ be the point on line $CF$ such that $FA = FB$ and $F$ lies between $A$ and $C$. Point $D$ is chosen such that $DA = DC$ and $AC$ is the bisector of $\\angle DAB$. Point $E$ is chosen such that $EA = ED$ and $AD$ is the bisector of $\\angle EAC$. Let $M$ be the midpoint of $CF$. Let $X$ be the point such that $AMXE$ is a parallelogram (where $AM \\parallel EX$ and $AE \\parallel MX$).\n\nProve that lines $BD$, $FX$, and $ME$ are concurrent.\n"
@title "IMO 2016 P1"
# Three lines in a right triangle

B = (0, 0)
C = (5, 0)
F = on(perp(B, line(B, C)), 4/5)
bcf = polygon(B, C, F)
right = mark_right(C, B, F)
A = intersect(line(C, F), circle(F, B), far_from(C))
af = segment(A, F)
D = intersect(reflect(line(A, B), line(A, C)), perp_bisector(A, C))
E = intersect(reflect(line(A, C), line(A, D)), perp_bisector(A, D))
ab = segment(A, B)
ad = segment(A, D)
ae = segment(A, E)
dc = segment(D, C) [color=gray]
de = segment(D, E) [color=gray]
M = midpoint(C, F)
X = translate(M, A, E)
mx = segment(M, X) [color=gray]
ex = segment(E, X) [color=gray]
b = line(B, D) [color=blue]
f = line(F, X) [color=teal]
m = line(M, E) [color=purple]

claim BD, FX, ME concurrent
