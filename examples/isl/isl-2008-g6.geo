@version 2
@writeup "## ISL 2008 G6\n\nThere is given a convex quadrilateral $ABCD$.\n\nProve that there exists a point $P$ inside the quadrilateral such that $\\angle PAB+\\angle PDC$ $=\\angle PBC+\\angle PAD$ $=\\angle PCD+\\angle PBA$ $=\\angle PDA+\\angle PCB=90^\\circ$ if and only if the diagonals $AC$ and $BD$ are perpendicular.\n"
@title "ISL 2008 G6"
# Four pairs of complementary angles

A = (-4, 0)
B = (0, -3)
C = (3, 0)
D = (0, 6)
q = polygon(A, B, C, D)
# P is a numerical placement. Recheck after dragging.
# Move P such that angle(P, A, B) + angle(P, D, C) = 90 and angle(P, B, C) + angle(P, A, D) = 90 and angle(P, C, D) + angle(P, B, A) = 90 and angle(P, D, A) + angle(P, C, B) = 90
P = (-0.6, 1.2)
s_1 = segment(P, A) [color=teal]
s_2 = segment(P, B) [color=teal]
s_3 = segment(P, C) [color=teal]
s_4 = segment(P, D) [color=teal]
s_5 = segment(A, C) [color=gray, dash=dashed]
s_6 = segment(B, D) [color=gray, dash=dashed]
