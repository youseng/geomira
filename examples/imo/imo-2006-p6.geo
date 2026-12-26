@version 2
@writeup "## IMO 2006 P6\n\nAssign to each side $b$ of a convex polygon $P$ the maximum area of a triangle that has $b$ as a side and is contained in $P$. Show that the sum of the areas assigned to the sides of $P$ is at least twice the area of $P$.\n"
@title "IMO 2006 P6"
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
P = polygon(A, B, C, D, E)
u_1 = polygon(A, B, D) [color=blue, layers=side_AB]
u_2 = polygon(B, C, E) [color=teal, layers=side_BC]
u_3 = polygon(C, D, A) [color=purple, layers=side_CD]
u_4 = polygon(D, E, B) [color=orange, layers=side_DE]
u_5 = polygon(E, A, C) [color=red, layers=side_EA]
