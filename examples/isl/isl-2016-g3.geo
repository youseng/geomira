@version 2
@writeup "## ISL 2016 G3\n\nLet $B=(-1,0)$ and $C=(1,0)$ be fixed points on the coordinate plane. A nonempty, bounded subset $S$ of the plane is said to be nice if\n\n(i) there is a point $T$ in $S$ such that for every point $Q$ in $S$, the segment $TQ$ lies entirely in $S$; and\n\n(ii) for any triangle $P_1P_2P_3$, there exists a unique point $A$ in $S$ and a permutation $\\sigma$ of the indices $\\{1,2,3\\}$ for which triangles $ABC$ and $P_{\\sigma(1)}P_{\\sigma(2)}P_{\\sigma(3)}$ are similar.\n\nProve that there exist two distinct nice subsets $S$ and $S'$ of the set $\\{(x,y):x\\ge0,y\\ge0\\}$ such that if $A\\in S$ and $A'\\in S'$ are the unique choices of points in (ii), then the product $BA\\cdot BA'$ is a constant independent of the triangle $P_1P_2P_3$.\n"
@title "ISL 2016 G3"
# Similar triangles with a fixed base

# Drag a vertex of the input triangle to vary the example in (ii). B and C stay fixed.
@layer base [locked]
B = (-1, 0) [layers=base]
C = (1, 0) [layers=base]
x = line(B, C) [color=gray]
y = perp_bisector(B, C) [color=gray]
P_1 = (4, 2)
P_2 = (2, -0.5)
P_3 = (5, -0.5)
p = polygon(P_1, P_2, P_3) [color=teal]
A = spiral(P_1, P_2, P_3, B, C)
q = polygon(A, B, C) [color=blue]
