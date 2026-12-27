@version 2
@writeup "## ISL 2015 G8\n\nA triangulation of a convex polygon $\\Pi$ is a partitioning of $\\Pi$ into triangles by diagonals having no common points other than the vertices of the polygon. We say that a triangulation is a Thaiangulation if all triangles in it have the same area.\n\nProve that any two different Thaiangulations of a convex polygon $\\Pi$ differ by exactly two triangles.\n\n(In other words, prove that it is possible to replace one pair of triangles in the first Thaiangulation with a different pair of triangles so as to obtain the second Thaiangulation.)\n"
@title "ISL 2015 G8"
# Equal-area triangulations
# Move D parallel to CE, keeping the pentagon strictly convex. This example preserves both triangulations.

# Switch between the two triangulations in Layers.
@layer first
@layer second [visible=false]
A = (-2, 0)
B = (2, 0)
E = (-2, 3)
C = translate(B, A, E)
D = on(segment(translate(C, A, E), translate(E, A, E)), 1/2)
q = polygon(A, B, C, D, E)
s_1 = segment(C, E) [color=gray]
s_2 = segment(A, C) [color=blue, layers=first]
s_3 = segment(B, E) [color=teal, layers=second]
