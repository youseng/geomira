@version 2
@writeup "## Malaysian Squad Selection Test 2025 P2\n\nLet $ABC$ be a triangle, and $M$ the midpoint of $BC$. A line perpendicular to $AC$ through $C$ intersects the perpendicular bisector of $BC$ at $D$. Suppose point $E$ lies on line $AD$, such that $BE$ is parallel $CD$. Prove that $\\angle ABC = \\angle BEM$.\n"
@title "Malaysian Squad Selection Test 2025 P2"
# A perpendicular bisector and a pair of parallels
# Source: https://artofproblemsolving.com/community/c4978959

# Day 1, August 23, 2025.

A = (-2, 5.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(B, C)
cd = perpendicular(C, line(A, C)) [color=blue]
md = perp_bisector(B, C) [color=gray, dash=dashed]
D = intersect(cd, md)
ad = line(A, D) [color=teal]
be = parallel(B, cd) [color=blue]
E = intersect(ad, be)
em = segment(E, M) [color=purple]

claim ∠ABC = ∠BEM
