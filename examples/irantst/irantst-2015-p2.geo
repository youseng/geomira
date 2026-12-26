@version 2
@writeup "## Iran TST 2015 P2\n\nPoint $I_b$ is the $B$-excenter of triangle $ABC$. If we denote by $M$ the midpoint of arc $BC$ of the circumcircle of triangle $ABC$ (the one that does not contain vertex $A$), and $MI_b$ intersects the circumcircle of triangle $ABC$ at $T$, prove that $TI_b^2=TB\\times TC$.\n"
@title "Iran TST 2015 P2"
# An arc midpoint and an excenter
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 1, problem 2.

# 2015 Team Selection Test, p. 20.

B = (-4, 0)
C = (4, 0)
A = (-0.25, 12.375)
abc = polygon(A, B, C)

w = circumcircle(A, B, C) [color=gray]
I_b = excenter(B, C, A)
bi = segment(B, I_b) [color=gray, dash=dashed]
M = intersect(perp_bisector(B, C), w, opposite_side(A, line(B, C)))
T = intersect(line(M, I_b), w, other(M))
mi = segment(M, I_b) [color=teal]
bt = segment(B, T) [color=blue]
ct = segment(C, T) [color=purple]
