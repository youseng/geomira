@version 2
@writeup "## IMO 1991 P5\n\nLet $ABC$ be a triangle and $P$ an interior point of $ABC$. Show that at least one of the angles $\\angle PAB$, $\\angle PBC$, $\\angle PCA$ is less than or equal to $30^\\circ$.\n"
@title "IMO 1991 P5"
# Three angles determined by an interior point

B = (-4, 0)
C = (4, 0)
A = (-1.4, 5.6)
abc = polygon(A, B, C)
P = (-0.6, 2.5)
ap = segment(A, P) [color=blue]
bp = segment(B, P) [color=teal]
cp = segment(C, P) [color=purple]
a = mark_angle(P, A, B) [color=blue]
b = mark_angle(P, B, C) [color=teal]
c = mark_angle(P, C, A) [color=purple]
