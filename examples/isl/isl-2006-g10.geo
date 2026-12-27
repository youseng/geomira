@version 2
@writeup "## ISL 2006 G10\n\nTo each side $a$ of a convex polygon we assign the maximum area of a triangle contained in the polygon and having $a$ as one of its sides.\n\nShow that the sum of the areas assigned to all sides of the polygon is not less than twice the area of the polygon.\n"
@title "ISL 2006 G10"
# Triangles based on the sides of a convex polygon

# One triangle per side of this pentagon. Switch sides in Layers.
# Keep the five vertices convex and in order. The selected apex updates for each side.
# If several vertices give the maximum area, one of the tied triangles is shown.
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
# Compare heights on the same side of AB by projecting Q onto the altitude from P.
# The parallel through Q cuts this altitude segment exactly when P is at least as high.
command higher(A, B, P, Q)
  l = line(A, B)
  H = foot(P, l)
  result T = otherwise(foot(P, perp(intersect(segment(P, H), parallel(Q, l)), l)), Q)
end
command largest(A, B, P, Q, R)
  T = higher(A, B, P, Q)
  U = higher(A, B, T, R)
  result g = polygon(A, B, U)
end
u_1 = largest(A, B, C, D, E) [color=blue, layers=side_AB]
u_2 = largest(B, C, D, E, A) [color=teal, layers=side_BC]
u_3 = largest(C, D, E, A, B) [color=purple, layers=side_CD]
u_4 = largest(D, E, A, B, C) [color=orange, layers=side_DE]
u_5 = largest(E, A, B, C, D) [color=red, layers=side_EA]

areaP = area(q)
total = area(u_1) + area(u_2) + area(u_3) + area(u_4) + area(u_5)
