@version 2
@writeup "## Malaysian IMO TST 2026 P12\n\nWe say a quadrilateral $P_1P_2P_3P_4$ is *trivial* with respect to triangle $ABC$ if:\n\n- no three of the points $P_1,P_2,P_3,P_4$ are collinear;\n- no point $P_i$ lies on the circle $(ABC)$ or on any side line of triangle $ABC$;\n- the isogonal conjugate of $P_{i+3}$ with respect to triangle $ABC$ lies on the circle $(P_iP_{i+1}P_{i+2})$ for every $i=1,2,3,4$, where indices are taken modulo $4$.\n\nLet $ABC$ be an acute triangle. Prove that there exists a point $D$ on the minor arc $BC$ of the circle $(ABC)$ such that there exist infinitely many trivial quadrilaterals $XYZT$ with respect to both triangles $ABC$ and $DBC$ satisfying:\n\n- in directed angles, $\\measuredangle BAX=\\measuredangle BAY=\\measuredangle ZAC=\\measuredangle TAC$; and\n- the midpoints of the segments $XZ$, $YT$ and $BC$ are collinear.\n"
@title "Malaysian IMO TST 2026 P12"
# An acute triangle and its minor arc
# Source: https://nghia71.github.io/contests/malaysia-tst-2026#p12
# Day 4, Problem 3.

A = (1.6, 6.1)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circle(A, B, C) [color=blue]
W = intersect(ω, perp_bisector(B, C), opposite_side(A, line(B, C))) [hidden]
minor = arc(B, W, C) [color=purple, width=2.5]
