@version 2
@writeup "## IMO 2001 P5\n\nIn a triangle $ABC$, let $AP$ bisect $\\angle BAC$, with $P$ on $BC$, and let $BQ$ bisect $\\angle ABC$, with $Q$ on $CA$.\n\nIt is known that $\\angle BAC = 60^\\circ$ and that $AB + BP = AQ + QB$.\n\nWhat are the possible angles of triangle $ABC$?\n"
@title "IMO 2001 P5"
# A sum of lengths involving two angle bisectors
# Slide C along its open ray. Check the length equation before reading the angles.

A = (-3, 0)
B = (3, 0)
# Move C on the open 60° ray. Only positions with residual zero qualify.
C = on(ray(A,rotate(B,A,60)), 1.532088886237956)
abc = polygon(A, B, C)
P = intersect(bisector(B, A, C), segment(B, C))
Q = intersect(bisector(A, B, C), segment(C, A))
ap = segment(A, P) [color=teal]
bq = segment(B, Q) [color=blue]
u = mark_angle(B, A, P) [color=teal]
v = mark_angle(P, A, C) [color=teal]
w = mark_angle(A, B, Q, 2) [color=blue]
z = mark_angle(Q, B, C, 2) [color=blue]

residual = dist(A,B) + dist(B,P) - dist(A,Q) - dist(Q,B)
β = angle(A,B,C)
γ = angle(A,C,B)
claim A = divide(A, B, residual/dist(A,B)) [name=hypothesis]
