@version 2
@writeup "## Iran TST 2017 P16\n\nThere are 6 points on the plane such that no three of them are collinear. We know that among every 4 points of them, there exists a point that its power with respect to the circle passing through the other three points is a constant value $k$ (power of a point in the interior of a circle has a negative value). Prove that $k=0$ and all 6 points lie on a circle.\n"
@title "Iran TST 2017 P16"
# Power of a point for each quartet
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 2, problem 4.

# 2017 Team Selection Test, p. 16.

# Show the circle through A, B and C in Layers to examine one choice of three points.
@layer through_ABC [visible=false]
A = (-5, 1)
B = (2, 4)
C = (4, -2)
w = circumcircle(A, B, C) [color=blue, layers=through_ABC]
D = on(w, 262) [color=purple]
E = on(w, 207) [color=purple]
F = on(w, 115) [color=purple]
