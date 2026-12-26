@version 2
@writeup "## IGO 2024 Advanced P4\n\nPoint $P$ is inside the acute triangle $\\bigtriangleup ABC$ such that $\\angle BPC=90^{\\circ}$ and $\\angle BAP=\\angle PAC$. Let $D$ be the projection of $P$ onto the side $BC$. Let $M$ and $N$ be the incenters of the triangles $\\bigtriangleup ABD$ and $\\bigtriangleup ADC$ respectively. Prove that the quadrilateral $BMNC$ is cyclic.\n"
@title "IGO 2024 Advanced P4"
# An angle bisector through a right angle

A = (-1.5, 8.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = intersect(bisector(B, A, C), diameter_circle(B, C), same_side(A, line(B, C)))
ap = segment(A, P) [color=blue]
bp = segment(B, P) [color=blue]
cp = segment(C, P) [color=blue]
r = mark_right(B, P, C)
D = foot(P, B, C)
pd = segment(P, D) [color=gray]
s = mark_right(P, D, C)
ad = segment(A, D) [color=teal]
M = incenter(A, B, D)
N = incenter(A, D, C) [label_angle=135]
q = polygon(B, M, N, C) [color=purple, dash=dashed]

claim BMNC cyclic
