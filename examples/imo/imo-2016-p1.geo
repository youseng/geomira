@version 2
@writeup "## IMO 2016 P1\n\nStart with a triangle $BCF$ right-angled at $B$. Extend $CF$ past $F$ to $A$ so that $FA=FB$.\n\nChoose $D$ with $DA=DC$ such that $AC$ bisects $\\angle DAB$. Then choose $E$ with $EA=ED$ such that $AD$ bisects $\\angle EAC$.\n\nMark $M$ halfway along $CF$. Complete the parallelogram $AMXE$, with $AM\\parallel EX$ and $AE\\parallel MX$.\n\nShow that $BD$, $FX$ and $ME$ pass through one point.\n"
@title "IMO 2016 P1"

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
