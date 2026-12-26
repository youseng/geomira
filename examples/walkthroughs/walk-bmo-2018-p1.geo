@version 2
@writeup "## BMO 2018 P1\n\nA quadrilateral $ABCD$ is inscribed in a circle $k$, where $AB>CD$ and $AB$ is not parallel to $CD$. Point $M$ is the intersection of the diagonals $AC$ and $BD$ and the perpendicular from $M$ to $AB$ intersects the segment $AB$ at the point $E$. If $EM$ bisects the angle $CED$, prove that $AB$ is a diameter of the circle $k$.\n"
@title "BMO 2018 P1 · Use the two heights twice"
@layer feet [visible=false]
@layer base [visible=false]
@layer circlecheck [visible=false]
@layer result [visible=false]
@view start [layers=main,-feet,-base,-circlecheck,-result] [ask="Put E at the origin, A = (−a,0), B = (b,0) and M = (0,m) above AB. How does the angle bisector constrain C and D?"] [note="The diagonals cross internally, so C,D lie above AB. E cannot equal A or B, since then a diagonal would coincide with the bisector and one half-angle would vanish. Symmetry of the rays in EM gives C = (tc,c), D = (−td,d) with c,d,t positive. The heights c,d are different because CD is not parallel to AB."]
@view cross [layers=main,feet,-base,-circlecheck,-result] [ask="On AC the height at x = 0 is m = ac/(a+tc). Find the corresponding formula on BD. Why take reciprocals?"] [note="On BD, m = bd/(b+td). Taking reciprocals gives 1/c+t/a = 1/d+t/b. Thus ab(1/c−1/d) = t(a−b). We will look for that same reciprocal difference in the circle condition."]
@view circle [layers=main,-feet,base,-circlecheck,-result] [ask="The circle through A,B has equation x²+y²+(a−b)x+wy−ab = 0. What value of w makes AB a diameter?"] [note="The x-axis intercepts determine the quadratic (x+a)(x−b). Completing the two squares shows that the center has height −w/2. So we want w = 0. Divide the equations at C,D by their respective heights to give w coefficient 1."]
@view subtract [layers=main,feet,base,-circlecheck,-result] [ask="The two equations are (1+t²)c+t(a−b)+w = ab/c and (1+t²)d−t(a−b)+w = ab/d. Subtract them."] [note="The difference on the right is t(a−b) by the diagonal calculation. Therefore (1+t²)(c−d)+t(a−b) = 0. Eliminating t(a−b) gives (c−d)[1+t²−ab/(cd)] = 0."]
@view product [layers=main,-feet,-base,circlecheck,-result] [ask="Since c ≠ d, ab = (1+t²)cd. Why does this force w = 0?"] [note="Replace ab/c in the equation at C by (1+t²)d. This gives w = −(1+t²)(c−d)−t(a−b), exactly zero by the previous difference. Thus the center belongs to AB and AB is a diameter."]
@view check [layers=main,-feet,-base,-circlecheck,result] [ask="What goes wrong for a parallel chord CD? Did the argument need the length comparison?"] [note="If c = d, symmetry also gives a = b and the subtracted equation is automatic. A symmetric trapezoid can have its center off AB. With the nonparallel hypothesis the argument only used distinct heights, so no further appeal to AB > CD was needed."]
# A perpendicular that bisects an angle

A = (-5, 0)
B = (5, 0)
C = (1.4, 4.8)
k = circumcircle(A, B, C) [color=blue, label="k"]
O = circumcenter(A, B, C) [color=purple, layers=result]
D = on(k, 144)
q = polygon(A, B, C, D)
a = segment(A, C) [color=gray]
b = segment(B, D) [color=gray]
M = intersect(a, b)
E = foot(M, A, B)
h = segment(M, E) [color=purple]
c = segment(C, E) [color=teal]
d = segment(D, E) [color=teal]

U = foot(C, A, B) [color=orange, layers=feet]
V = foot(D, A, B) [color=orange, layers=feet]
cu = segment(C, U) [color=orange, dash=dashed, layers=feet]
dv = segment(D, V) [color=orange, dash=dashed, layers=feet]

ab = line(A, B) [color=purple, layers=base]
cd = line(C, D) [color=teal, layers=base]

ce = segment(C, E) [color=orange, width=2, layers=circlecheck]
de = segment(D, E) [color=orange, width=2, layers=circlecheck]
ae = segment(A, E) [color=blue, width=2, layers=circlecheck]
be = segment(B, E) [color=blue, width=2, layers=circlecheck]

oc = segment(O, C) [color=orange, layers=result]
od = segment(O, D) [color=orange, layers=result]
right = mark_right(A, C, B) [color=purple, layers=result]
