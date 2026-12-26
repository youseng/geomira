@version 2
@writeup "## China TST 2019 P7\n\n$AB$ and $AC$ are tangents to a circle $\\omega$ with center $O$ at $B,C$ respectively. Point $P$ is a variable point on minor arc $BC$. The tangent at $P$ to $\\omega$ meets $AB,AC$ at $D,E$ respectively. $AO$ meets $BP,CP$ at $U,V$ respectively. The line through $P$ perpendicular to $AB$ intersects $DV$ at $M$, and the line through $P$ perpendicular to $AC$ intersects $EU$ at $N$. Prove that as $P$ varies, $MN$ passes through a fixed point.\n"
@title "China TST 2019 P7 · A moving line with a fixed intercept"
@layer tangentPair [visible=false]
@layer vertical [visible=false]
@layer left [visible=false]
@layer rightPair [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-tangentPair,-vertical,-left,-rightPair,-goal] [ask="Use the unit circle centred at O with OA horizontal. Take B=(c,s), C=(c,−s), P=(x,y). What direction does DV seem to have?"] [note="Choose B above the axis, so c,s > 0. The interior minor arc gives x > c and |y| < s. The tangent at B has equation cX+sY = 1 and the one at P has xX+yY = 1. We will show that the first coordinate of D also describes V."]
@view step_2 [layers=main,tangentPair,-vertical,-left,-rightPair,-goal] [ask="Let d be the first coordinate of D. How can we simplify d = (s−y)/(sx−cy) using the two unit lengths?"] [note="Multiply numerator and denominator by s+y. Since s²−y² = x²−c² = s²x²−c²y², we obtain d = (sx+cy)/(s+y). The line CP has this same horizontal intercept at V by linear interpolation. Thus DV is vertical. Likewise EU is vertical on replacing s by −s."]
@view step_3 [layers=main,-tangentPair,vertical,-left,-rightPair,-goal] [ask="M has first coordinate d. Since PM ∥ OB, what is its second coordinate?"] [note="It is m = y+(s/c)(d−x). Replace d by the first-coordinate formula. The identity (s+y)d = sx+cy gives s(d−x) = y(c−d), so m = y(2c−d)/c."]
@view step_4 [layers=main,-tangentPair,vertical,left,-rightPair,-goal] [ask="Thus M lies on cY = y(2c−X). How does the same line arise from N?"] [note="Write e for the first coordinate of E. Then (−s+y)e = −sx+cy. Because PN ∥ OC, the ordinate of N is y−(s/c)(e−x) = y(2c−e)/c. This is exactly the same equation."]
@view step_5 [layers=main,-tangentPair,-vertical,left,rightPair,-goal] [ask="As P varies, the factor y changes. Which point satisfies cY = y(2c−X) for every y?"] [note="Take X = 2c and Y = 0. The midpoint of BC is (c,0), so the fixed point K is the reflection of O across BC. This construction uses only the original circle and tangent points."]
@view step_6 [layers=main,-tangentPair,vertical,-left,-rightPair,goal] [ask="What happens at the arc midpoint y = 0? Does the formula still identify a limiting line?"] [note="If y = 0 then d = e = 1 and M = N = P. The line through those two labels is undefined at this one position. Its limit is the horizontal axis through K. For y ≠ 0, subtracting the intercept formulas gives d ≠ e since x > c, and the actual line MN always contains K."]
# A tangent moving along the minor arc between two contact points
# Source: https://artofproblemsolving.com/community/c6h1800001p11945476
# Test 2, Day 1, Problem 1.

O = (0, 0)
ω = circle(O, 5) [color=blue]
A = (0, 10.9)
B = tangent_point(A, ω, same_side(rotate(A, O, 90), line(A, O)))
C = reflect(B, line(A, O))
P = on(ω, 56) [color=teal]
name = text(rotate(B, O, 93), "ω") [color=blue, label_angle=245, label_dist=15]
ab = segment(A, B)
ac = segment(A, C)
ao = segment(A, O)
g = tangent(P, ω) [hidden]
D = intersect(g, line(A, B))
E = intersect(g, line(A, C))
de = segment(D, E) [color=teal, width=2]
U = intersect(line(A, O), line(B, P))
V = intersect(line(A, O), line(C, P))
bp = segment(B, P)
cp = segment(C, P)
pv = segment(P, V) [dash=dashed]
M = intersect(perp(P, line(A, B)), line(D, V)) [color=purple, label_angle=91]
N = intersect(perp(P, line(A, C)), line(E, U)) [color=purple]
pm = segment(P, M) [color=teal]
pn = segment(P, N) [color=teal]
mv = segment(M, V)
eu = segment(E, U)
mn = line(M, N) [color=purple, width=2, layers=goal]

rad_OB = segment(O, B) [color=orange, layers=tangentPair]
rad_OP = segment(O, P) [color=orange, layers=tangentPair]
rad_OC = segment(O, C) [color=orange, layers=tangentPair]
r_OBD = mark_right(O, B, D) [color=teal, layers=tangentPair]
r_OPD = mark_right(O, P, D) [color=teal, layers=tangentPair]

vert_DV = segment(D, V) [color=orange, layers=vertical]
vert_EU = segment(E, U) [color=orange, layers=vertical]

dir_PM = segment(P, M) [color=teal, layers=left]
dir_OB = segment(O, B) [color=teal, layers=left]

opp_PN = segment(P, N) [color=purple, layers=rightPair]
opp_OC = segment(O, C) [color=purple, layers=rightPair]

K = reflect(O, line(B, C)) [color=orange, layers=goal]
goal_BC = segment(B, C) [color=orange, layers=goal]
goal_OK = segment(O, K) [color=orange, layers=goal]
