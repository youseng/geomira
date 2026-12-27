@version 2
@writeup "## IGO 2024 Intermediate P5\n\nPoint $P$ is the intersection of diagonals $AC,BD$ of the trapezoid $ABCD$ with $AB \\parallel CD$. Reflections of the lines $AD$ and $BC$ into the internal angle bisectors of $\\angle PDC$ and $\\angle PCD$ intersects the circumcircles of $\\bigtriangleup APD$ and $\\bigtriangleup BPC$ at $D'$ and $C'$. Line $C'A$ intersects the circumcircle of $\\bigtriangleup BPC$ again at $Y$ and $D'C$ intersects the circumcricle of $\\bigtriangleup APD$ again at $X$. Prove that $P,X,Y$ are collinear.\n"
@title "IGO 2024 Intermediate P5"
# Reflected sidelines of a trapezoid

D = (-5, 0)
C = (5, 0)
A = (-1.5, 2.5)
B = on(parallel(A, line(D, C)), 7/20)
trapezoid = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)

u = circumcircle(A, P, D) [color=teal]
v = circumcircle(B, P, C) [color=blue]
D' = intersect(reflect(line(A, D), bisector(P, D, C)), u, other(D))
C' = intersect(reflect(line(B, C), bisector(P, C, D)), v, other(C))
dd = segment(D, D') [color=teal]
cc = segment(C, C') [color=blue]
Y = intersect(line(C', A), v, other(C'))
X = intersect(line(D', C), u, other(D')) [label_angle=120]
ac_1 = segment(A, C') [color=blue]
cx = segment(C, X) [color=teal]

claim collinear(P, X, Y)

# Compare the two reflected points with the reflected lines.
@layer mirrors [visible=false]
I = incenter(P, D, C) [color=orange, layers=mirrors]
U = reflect(A, line(D, I)) [color=orange, layers=mirrors]
V = reflect(B, line(C, I)) [color=orange, layers=mirrors]
