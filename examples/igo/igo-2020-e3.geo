@version 2
@writeup "## IGO 2020 Elementary P3\n\nAccording to the figure, three equilateral triangles with side lengths $a$, $b$, $c$ have one common vertex and do not have any other common point. The lengths $x$, $y$ and $z$ are defined as in the figure. Prove that $3(x+y+z)>2(a+b+c)$.\n"
@title "IGO 2020 Elementary P3"
# Three equilateral triangles at a common vertex

O = (0, 0) [label=""]
A = (0.3, 4.1) [label=""]
B = (-3.7, -1) [label=""]
C = (2.7, -2.4) [label=""]
A' = rotate(A, O, 60) [label=""]
B' = rotate(B, O, 60) [label=""]
C' = rotate(C, O, 60) [label=""]
p = polygon(O, A, A') [color=blue]
q = polygon(O, B, B') [color=teal]
r = polygon(O, C, C') [color=purple]
a = segment(A, A') [color=blue, label="a", label_angle=120]
b = segment(B, B') [color=teal, label="b", label_angle=225]
c = segment(C, C') [color=purple, label="c", label_angle=350]
x = segment(B', C) [dash=dashed, label="x", label_angle=285]
y = segment(C', A) [dash=dashed, label="y", label_angle=45]
z = segment(A', B) [dash=dashed, label="z", label_angle=170]
