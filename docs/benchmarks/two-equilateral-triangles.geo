@version 2
@writeup "Move any of A, B or C. Run What is special? to check the angles between the teal and purple lines."
@title "Two equilateral triangles"
A = (-3, -1)
B = (3, -1)
C = (-1, 3)
abc = polygon(A, B, C)
a = polygon(B, C, rotate(C, B, -60)) [color=gray]
b = polygon(C, A, rotate(A, C, -60)) [color=gray]
l = line(A, rotate(C, B, -60)) [color=teal]
m = line(B, rotate(A, C, -60)) [color=purple]
