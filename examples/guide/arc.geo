@version 1
@title "The midpoint of the arc"
A = (-1, 4)
B = (-4, 0)
C = (3, 0)
abc = polygon(A, B, C)
g = circumcircle(A, B, C) [color=blue]
I = incenter(A, B, C)
l = line(A, I) [color=gray]
D = intersect(l, g, other(A)) [color=orange]
k = circle(D, I) [color=red]
