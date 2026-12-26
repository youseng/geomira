@version 2
@writeup "## IGO 2018 Intermediate P1\n\nThere are three rectangles in the following figure. The lengths of some segments are shown.\nFind the length of the segment $XY$.\n"
@title "IGO 2018 Intermediate P1 · Project one displacement instead of two"
@layer names [visible=false]
@layer link [visible=false]
@layer walk [visible=false]
@layer result [visible=false]
@view start [layers=main,-names,-link,-walk,-result] [ask="If the blue diagonal were an axis, which single vector would have XY as its projection?"] [note="Use the vector VE from one corner to the next. Their feet are X,Y. Only the change in horizontal and vertical coordinates matters."]
@view grid [layers=main,names,-link,-walk,-result] [ask="Follow the sides of the middle rectangle. What are its width and height, and how far does the diagonal travel overall?"] [note="Use the original orientation, measuring right and down from the upper left corner A. The middle width is 4+6 = 10 and its height is 5. To reach the opposite corner C the total drop is 2+5+3 = 10. Thus the blue diagonal has direction (1,1)."]
@view distance [layers=main,names,link,-walk,-result] [ask="In this grid which coordinates belong to V and E? Which lengths can we now ignore?"] [note="V is at (4,2). E is two units left of the right edge and five below the middle top, so E = (8,7). Subtract to obtain VE = (4,5). The two bars off the ends only served to set the direction."]
@view components [layers=main,names,link,walk,-result] [ask="On a 45° line, how long is the projection of a four-unit horizontal step followed by a five-unit vertical step?"] [note="Each unit step projects to 1/√2 in the direction of the diagonal. Both contributions have the same sign. The projection length is (4+5)/√2."]
@view finish [layers=main,names,-link,-walk,result] [ask="What is XY? Why would measuring the slanted distance VE itself give a different answer?"] [note="XY = 9/√2 = 9√2/2. The original VE has length √41. Its component perpendicular to the diagonal has length 1/√2, so the squared lengths differ by 1/2, exactly as expected."]
# Two perpendiculars to the diagonal across three rectangles

A = (-5, 5) [width=2]
θ = param(-45, 45, 0)
U = rotate(translate(A, (0, 0), (4, 0)), A, θ) [label="", width=2]
W = homothety(rotate(U, A, -90), A, 1/2) [label="", width=2]
V = translate(U, A, W) [width=2]
R = homothety(V, W, 5/2) [label="", width=2]
T = homothety(A, W, -5/2) [label="", width=2]
S = translate(T, W, R) [label="", width=2]
E = homothety(T, S, 1/5) [width=2]
C = homothety(R, S, -3/5) [width=2]
F = translate(E, S, C) [label="", width=2]
q_1 = polygon(A, U, V, W)
q_2 = polygon(W, R, S, T)
q_3 = polygon(E, S, C, F)
g = segment(A, C) [color=blue]
X = foot(V, A, C)
Y = foot(E, A, C)
s_1 = segment(V, X) [color=teal]
s_2 = segment(E, Y) [color=teal]
r_1 = mark_right(V, X, A) [color=teal]
r_2 = mark_right(E, Y, C) [color=teal]
a = dist(A, U) [show, digits=0]
b = dist(W, A) [show, digits=0]
c = dist(T, W) [show, digits=0]
d = dist(V, R) [show, digits=0]
e = dist(S, C) [show, digits=0]
f = dist(C, F) [show, digits=0]

sAC = segment(A, C) [color=blue, width=2, layers=names]

sVE = segment(V, E) [color=orange, layers=link]

I = intersect(parallel(V, line(A, U)), parallel(E, line(A, W))) [label="", layers=walk]
vi = segment(V, I) [color=purple, layers=walk]
ie = segment(I, E) [color=purple, layers=walk]

xy = segment(X, Y) [color=orange, width=2, layers=result]

claim XY = dist(A, divide(A, C, 9/20))
