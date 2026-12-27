@version 2
@writeup "## ISL 2015 G8\n\nA triangulation of a convex polygon $\\Pi$ is a partitioning of $\\Pi$ into triangles by diagonals having no common points other than the vertices of the polygon. We say that a triangulation is a Thaiangulation if all triangles in it have the same area.\n\nProve that any two different Thaiangulations of a convex polygon $\\Pi$ differ by exactly two triangles.\n\n(In other words, prove that it is possible to replace one pair of triangles in the first Thaiangulation with a different pair of triangles so as to obtain the second Thaiangulation.)\n"
@title "ISL 2015 G8"
# Four vertices
# Switch between the two diagonals in Layers. Keep the three inputs noncollinear. Compare the areas on either side of each diagonal.

@layer first
@layer second [visible=false]
A = (-3, 0)
B = (3, 0)
D = (-2, 4)
C = translate(B, A, D)
q = polygon(A, B, C, D)
u = segment(A, C) [color=blue, layers=first]
v = segment(B, D) [color=teal, layers=second]
