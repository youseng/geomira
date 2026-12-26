@version 2
@writeup "## IGO 2020 Elementary P3\n\nAccording to the figure, three equilateral triangles with side lengths $a$, $b$, $c$ have one common vertex and do not have any other common point. The lengths $x$, $y$ and $z$ are defined as in the figure. Prove that $3(x+y+z)>2(a+b+c)$.\n"
@title "IGO 2020 Elementary P3 · Unfold three gaps into one path"
@layer diam [visible=false]
@layer turn [visible=false]
@layer join [visible=false]
@layer focus [visible=false]
@view start [layers=main,-diam,-turn,-join,-focus] [ask="The dashed gaps are x, y, z. To compare their sum with twice one side a, what distance could serve as a ruler?"] [note="Two opposite radii of length a give a straight distance 2a. Try to set the three gaps end to end from one end of that diameter. Choose the blue vertex where z starts, and call the common vertex O."]
@view diameter [layers=main,diam,-turn,-join,-focus] [ask="Call the start of z U and its opposite point V. How far must a walk from U to V travel?"] [note="At least UV = 2a. Start along z. Its far end and the start of x are the two outer vertices of the teal equilateral triangle. One rotation around O identifies these endpoints."]
@view turn [layers=main,diam,turn,-join,-focus] [ask="Rotate the x gap 60° clockwise about O. Which two pieces now form a path from U?"] [note="The start of x moves to the end of z because the two teal radii differ by exactly 60°. The orange segment is the rotated copy of x. It has the same length. Its far end is one clockwise turn away from the original end of x."]
@view join [layers=main,diam,turn,join,-focus] [ask="How far should y turn to follow the copy of x? Why does its other end reach V?"] [note="Rotate y clockwise by 120°. One turn closes the purple gap between consecutive pieces and one follows the previous turn. The blue endpoint of y was already 60° clockwise from U. It now lies 180° from U, at V."]
@view strict [layers=main,diam,turn,join,focus] [ask="Could the three pieces traverse UV in a straight line, in order, without overlapping any original sides?"] [note="Call the two joints W and Z, in that order. Equality would put U,W,Z,V in order on the diameter. W cannot lie on OU because its original teal radius would overlap blue, so W must lie on OV. Then Z is on OV too. Undo the 120° turn at Z. Its original purple radius now lies on the other outer blue radius, also impossible. Thus x+y+z > 2a."]
@view cycle [layers=main,-diam,-turn,-join,-focus] [ask="Which part of the reasoning used a specifically? How do you obtain both coefficients in the question?"] [note="Start at either of the other colours in turn. The same sum exceeds 2b and 2c. Adding those inequalities and the one for 2a gives 3(x+y+z) > 2(a+b+c). Each term on the left reappears once in each walk."]
# Three equilateral triangles at a common vertex

O = (0, 0)
A = (0.3, 4.1) [label=""]
B = (-3.7, -1) [label="W"]
C = (2.7, -2.4) [label=""]
A' = rotate(A, O, 60) [label="U"]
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

V = reflect(A', O) [color=orange, layers=diam]
diameter = segment(A', V) [color=gray, dash=dashed, layers=diam]

Z = rotate(C, O, -60) [color=orange, layers=turn]
zx = segment(B, Z) [color=orange, width=2, layers=turn]

zy = segment(Z, V) [color=orange, width=2, layers=join]

ow = segment(O, B) [color=teal, width=2, layers=focus]
oz = segment(O, Z) [color=purple, dash=dashed, layers=focus]

claim BZ = B'C
claim ZV = C'A
