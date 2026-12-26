@version 2
@writeup "## IGO 2020 Advanced P3\n\nAssume three circles mutually outside each other with the property that every line separating two of them have intersection with the interior of the third one. Prove that the sum of pairwise distances between their centers is at most $2\\sqrt{2}$ times the sum of their radii. (A line separates two circles, whenever the circles do not have intersection with the line and are on different sides of it.) Note. Weaker results with $2\\sqrt{2}$ replaced by some other $c$ may be awarded points depending on the value of $c>2\\sqrt{2}$.\n"
@title "IGO 2020 Advanced P3"
# Three disjoint circles and a separating line

A = (-2.2, 0)
B = on(circle(A, 4.3), 0)
C = intersect(circle(A, 4.1), circle(B, 4.2), orient(+))
u = circle(A, 2) [color=blue]
v = circle(B, 2.1) [color=teal]
w = circle(C, 1.9) [color=purple]
abc = polygon(A, B, C) [color=gray, dash=dashed]
D = divide(A, B, 21/43) [hidden]
E = rotate(B, D, 79) [hidden]
l = line(D, E)
