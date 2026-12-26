@version 1
@title "Inversion · Predict the line"
@layer image = image(f, main) [visible=false]
@view predict [layers=main,-image] [ask="Which two points determine the new line?"]
@view reveal [layers=main,image]
O = (0, 0)
B = (-3, 3)
C = (4, 2)
w = circle(O, 3) [color=gray]
g = circumcircle(O, B, C) [color=blue]
l = line(B, C) [color=red]
f = inversion(w)
M = midpoint(B*, C*) [color=orange, layers=image]
