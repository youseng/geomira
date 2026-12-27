@version 2
@writeup "## IGO 2017 Advanced P4\n\nThree circles $\\omega_1,\\omega_2,\\omega_3$ are tangent to line $l$ at points $A,B,C$ ($B$ lies between $A,C$) and $\\omega_2$ is externally tangent to the other two. Let $X,Y$ be the intersection points of $\\omega_2$ with the other common external tangent of $\\omega_1,\\omega_3$. The perpendicular line through $B$ to $l$ meets $\\omega_2$ again at $Z$. Prove that the circle with diameter $AC$ touches $ZX,ZY$.\n"
@title "IGO 2017 Advanced P4 · Use one parameter for both lines from Z"
@layer centres [visible=false]
@layer feet [visible=false]
@layer base [visible=false]
@layer lines [visible=false]
@layer distance [visible=false]
@view read [layers=main,-centres,-feet,-base,-lines,-distance] [ask="If we take BZ as the unit length, where are the centres of the two outer circles in terms of AB and BC?"] [note="Set B=(0,0), Z=(0,1), A=(−a,0), C=(c,0). The central circle has centre (0,1/2). The outer circles must be on the same side of the line as the central one, since opposite sides and distinct feet would prevent external contact."]
@view radii [layers=main,centres,-feet,-base,-lines,-distance] [ask="An outer circle above (e,0) has centre (e,r). Why does external contact give 2r=e² for e=−a or c?"] [note="Squaring the centre distance gives e²+(r−1/2)²=(r+1/2)². Thus the two centres are (−a,a²/2) and (c,c²/2). Use their signed distances to the second common tangent."]
@view normal [layers=main,centres,feet,-base,-lines,-distance] [ask="Write XY as ux+vy=w with unit normal and both centres below level w. Which quadratic in e has roots −a and c?"] [note="The distance from (e,e²/2) to the tangent is e²/2. Thus (1+v)e²/2+ue−w=0. The case v=−1 gives the original line. Put d=(a−c)/2. Comparing coefficients gives u=(1+v)d and 2w=(1+v)ac."]
@view chord [layers=main,-centres,feet,base,-lines,-distance] [ask="Using u²+v²=1, derive 2dx+(1−d²)y=ac. Why parametrize a line through Z by x+q(y−1)=0?"] [note="We have 2/(1+v)=1+d². The parametrization includes the vertical line and misses only the horizontal tangent at Z, which cannot be a secant. The central circle has equation x²+y²=y."]
@view cross [layers=main,-centres,-feet,base,lines,-distance] [ask="The second point of that line is (q,q²)/(1+q²). What quadratic selects the two points X,Y?"] [note="Substitution into the chord equation yields (1−d²−ac)q²+2dq−ac=0. Set R=(a+c)/2 and use R²=d²+ac. This becomes (1−R²)q²+2dq+d²−R²=0."]
@view touch [layers=main,-centres,-feet,base,lines,distance] [ask="Equivalently (q+d)²=R²(1+q²). How far is the midpoint M=(−d,0) from x+q(y−1)=0?"] [note="The distance is |q+d|/√(1+q²), exactly R. Since R is half of AC, this proves tangency to the diameter circle for both parameters."]
@view finish [layers=main,-centres,-feet,-base,lines,distance] [ask="Both lines meet the same distance test. What if the two outer circles have equal radii?"] [note="Then d=0 and the second tangent is horizontal. The two parameters are opposites and the two lines reflect across BZ. The argument never divided by d, so it includes this case whenever the given secants are defined."]
# Two common external tangents and a diameter circle

A = (-4, 0)
C = (4, 0) [label_angle=225]
l = line(A, C) [label="l"]
B = on(segment(A, C), 27/40)
u = diameter_circle(A, C) [color=purple, layers=distance]
# BU² = AB · BC. The other common tangent cuts the middle circle
# in two distinct points precisely when its radius is greater than BU/2.
U = intersect(perp(B, l), u, near(rotate(C, B, 90))) [hidden]
O_2 = on(ray(midpoint(B, U), U), 0.17427312790397242) [layers=centres]
r = dist(B, O_2)
ω_2 = circle(O_2, B) [color=teal, label="ω_2"]
k = 4 * r * r
O_1 = homothety(translate(A, B, O_2), A, dist(A, B) * dist(A, B) / k) [layers=centres]
O_3 = homothety(translate(C, B, O_2), C, dist(C, B) * dist(C, B) / k) [layers=centres]
ω_1 = circle(O_1, A) [color=blue, label="ω_1"]
ω_3 = circle(O_3, C) [color=blue, label="ω_3"]
t = tangent(ω_1, ω_3, along(-), far_from(A)) [color=gray]
X, Y = intersect(t, ω_2)
Z = reflect(B, O_2)
s = segment(B, Z) [color=teal]
m = mark_right(Z, B, A)
g = line(Z, X) [color=purple, layers=lines]
h = line(Z, Y) [color=purple, layers=lines]

a1 = segment(A, O_1) [color=blue, layers=centres]
c3 = segment(C, O_3) [color=blue, layers=centres]
ab = segment(O_1, O_2) [color=orange, layers=centres]
bc = segment(O_2, O_3) [color=orange, layers=centres]

af = segment(O_1, foot(O_1, t)) [color=orange, layers=feet]
cf = segment(O_3, foot(O_3, t)) [color=orange, layers=feet]

xy = segment(X, Y) [color=orange, layers=base]
ac = segment(A, C) [color=purple, layers=base]

M = midpoint(A, C) [color=purple, layers=distance]
mx = segment(M, foot(M, g)) [color=orange, layers=distance]
my = segment(M, foot(M, h)) [color=orange, layers=distance]
claim tangent(g, u)
claim tangent(h, u)
