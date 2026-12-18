@version 2
@writeup "## ISL 2006 G10\n\nTo each side $a$ of a convex polygon we assign the maximum area of a triangle contained in the polygon and having $a$ as one of its sides.\n\nShow that the sum of the areas assigned to all sides of the polygon is not less than twice the area of the polygon.\n"
@title "ISL 2006 G10"
# Triangles based on the sides of a convex polygon

# One triangle per side of this pentagon. Switch sides in Layers.
# After changing the polygon, the maximizing vertices may change.
@layer side_AB
@layer side_BC [visible=false]
@layer side_CD [visible=false]
@layer side_DE [visible=false]
@layer side_EA [visible=false]
A = (-4, 0)
B = (3, 0)
C = (5, 4)
D = (-1, 6)
E = (-5, 3)
q = polygon(A, B, C, D, E)
u_1 = polygon(A, B, D) [color=blue, layers=side_AB]
u_2 = polygon(B, C, E) [color=teal, layers=side_BC]
u_3 = polygon(C, D, A) [color=purple, layers=side_CD]
u_4 = polygon(D, E, B) [color=orange, layers=side_DE]
u_5 = polygon(E, A, C) [color=red, layers=side_EA]
