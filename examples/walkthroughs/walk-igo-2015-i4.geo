@version 2
@writeup "## IGO 2015 Intermediate P4\n\nLet $ABC$ be an equilateral triangle with circumcircle $\\omega$ and circumcenter $O$. Let $P$ be the point on the arc $BC$ (the arc which $A$ doesn’t lie). Tangent to $\\omega$ at $P$ intersects extensions of $AB$ and $AC$ at $K$ and $L$ respectively. Show that $\\angle KOL > 90^\\circ$.\n"
@title "IGO 2015 Intermediate P4 · Measure both ways along a tangent"
@layer axis [visible=false]
@layer tangent [visible=false]
@layer arms [visible=false]
@layer goal [visible=false]
@view start [layers=main,-axis,-tangent,-arms,-goal] [ask="Use the radius as unit. Put O at the origin and A at (0,1). What coordinates do the other two vertices have?"] [note="The three central angles are 120°. With B to the left, B=(−√3/2,−1/2) and C=(√3/2,−1/2). The equations of lines AB and AC are therefore y=1+√3 x and y=1−√3 x respectively."]
@view arc [layers=main,axis,-tangent,-arms,-goal] [ask="Write P=(s,−c). What restrictions on c and s come from the open arc BC, and which unit vector follows the tangent?"] [note="We have 1/2<c≤1 and s²+c²=1. Turn OP through 90° to get the unit tangent vector u=(c,s). The endpoint cases would make the tangent parallel to one of the two side lines."]
@view slide [layers=main,axis,tangent,-arms,-goal] [ask="A point on the tangent has coordinates (s+tc,−c+ts). What signed t gives K? How does the formula change for L?"] [note="Set −c+ts=1+√3(s+tc) to get t_K=(1+c+√3 s)/(s−√3 c). Replacing √3 by −√3 gives t_L=(1+c−√3 s)/(s+√3 c). Neither denominator vanishes because 3c²−s²=4c²−1>0."]
@view product [layers=main,-axis,tangent,arms,-goal] [ask="Multiplying gives t_K t_L=((1+c)²−3s²)/(s²−3c²). What cancels when s²=1−c²?"] [note="The numerator becomes 2(2c−1)(c+1) and the denominator is −(2c−1)(2c+1). Thus t_K t_L=−2(c+1)/(2c+1). In particular P lies strictly between K and L."]
@view dot [layers=main,axis,-tangent,arms,-goal] [ask="In the perpendicular unit directions OP and u, OK and OL have coordinates (1,t_K) and (1,t_L). What is their dot product?"] [note="It is 1+t_K t_L=−1/(2c+1), strictly negative. Therefore the angle between rays OK and OL is greater than 90°."]
@view test [layers=main,-axis,-tangent,arms,goal] [ask="At the midpoint of arc BC we have s=0 and c=1. Can you check the sign by symmetry alone and a length calculation?"] [note="The tangent is y=−1. Substitution into the two side equations gives x=±2/√3. The common vertical component contributes 1, the horizontal components contribute −4/3 and the total is −1/3, as predicted."]
# A tangent to the circumcircle of an equilateral triangle

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = center(ω)
P = on(ω, 282)
t = tangent(P, ω) [color=teal]
K = intersect(t, line(A, B))
L = intersect(t, line(A, C))
s_1 = segment(B, K)
s_2 = segment(C, L)
s_3 = segment(K, O) [color=purple, layers=arms]
s_4 = segment(L, O) [color=purple, layers=arms]
a = mark_angle(K, O, L) [color=purple, layers=goal]

ao = segment(A, O) [color=gray, layers=axis]
op = segment(O, P) [color=orange, layers=axis]
q = mark_right(O, P, L) [color=orange, layers=axis]

kp = segment(K, P) [color=blue, layers=tangent]
lp = segment(L, P) [color=orange, layers=tangent]
