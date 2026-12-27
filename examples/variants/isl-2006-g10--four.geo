@version 2
@writeup "## ISL 2006 G10\n\nTo each side $a$ of a convex polygon we assign the maximum area of a triangle contained in the polygon and having $a$ as one of its sides.\n\nShow that the sum of the areas assigned to all sides of the polygon is not less than twice the area of the polygon.\n"
@title "ISL 2006 G10"
# Four sides
# Drag the vertices in convex order. Switch sides in Layers and compare total with twice areaP.

@layer side_AB
@layer side_BC [visible=false]
@layer side_CD [visible=false]
@layer side_DA [visible=false]
A = (-4, 0)
B = (3, 0)
C = (5, 4)
D = (-1, 6)
q = polygon(A, B, C, D)
# Compare heights on the same side of AB by projecting Q onto the altitude from P.
# The parallel through Q cuts this altitude segment exactly when P is at least as high.
command higher(A, B, P, Q)
  l = line(A, B)
  H = foot(P, l)
  result T = otherwise(foot(P, perp(intersect(segment(P, H), parallel(Q, l)), l)), Q)
end
command largest(A, B, P, Q)
  result g = polygon(A, B, higher(A, B, P, Q))
end
u_1 = largest(A, B, C, D) [color=blue, layers=side_AB]
u_2 = largest(B, C, D, A) [color=teal, layers=side_BC]
u_3 = largest(C, D, A, B) [color=purple, layers=side_CD]
u_4 = largest(D, A, B, C) [color=orange, layers=side_DA]
areaP = area(q)
total = area(u_1) + area(u_2) + area(u_3) + area(u_4)
