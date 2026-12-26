@version 1
@title "Inversion · Image layer"
@layer image = image(f, main)
O = (0, 0)
B = (-3, 3)
C = (4, 2)
w = circle(O, 3) [color=gray]
g = circumcircle(O, B, C) [color=blue]
l = line(B, C) [color=red]
f = inversion(w)
M = midpoint(B*, C*) [color=orange, layers=image]
