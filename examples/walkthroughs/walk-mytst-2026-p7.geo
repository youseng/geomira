@version 2
@writeup "## Malaysian IMO TST 2026 P7\n\nLet $ABC$ be an acute triangle with $\\angle A<\\angle B<\\angle C$ and circumcenter $O$. Points $X$ and $Y$ lie on segments $AB$ and $AC$ respectively such that\n$$\\angle OXA=\\angle OYA=90^\\circ+\\angle A.$$\nShow that the line $XY$ is perpendicular to the Euler line of triangle $ABC$.\n"
@title "Malaysian IMO TST 2026 P7 · Make the two projections trade places"
@layer feet [visible=false]
@layer rise [visible=false]
@layer euler [visible=false]
@layer xyGoal [visible=false]
@view start [layers=main,-feet,-rise,-euler,-xyGoal] [ask="To test perpendicularity without finding the intersection, which two projections could we compare?"] [note="With A as origin write X = x u, Y = y v, where u and v are unit vectors towards B and C. A normal to XY must have the same dot product with X and Y. If its components along u and v are proportional to y and x, respectively, we are done. Keep that reversal on the board."]
@view mid [layers=main,feet,-rise,-euler,-xyGoal] [ask="Drop perpendiculars from O. Where are their feet, and on which side of X does the first foot fall?"] [note="The two feet M and N are the midpoints of AB and AC. Since ∠OXA is obtuse, M is beyond X towards B. Likewise N is beyond Y towards C. Write b = AB, c = AC, α = ∠BAC. In triangle XMO, ∠OXM = 90° − α, so MX = OM tan α."]
@view height [layers=main,feet,rise,-euler,-xyGoal] [ask="What are the two contributions to the projection of AO onto AC when we travel via M?"] [note="Let k = cos α. Since O is inside the triangle, the projection is c/2 = bk/2 + OM sin α. Thus MX = (c − bk)/(2k), and x = b/2 − MX = b − c/(2k). Ask students to get the companion expression for y without repeating the calculation."]
@view swap [layers=main,feet,-rise,-euler,xyGoal] [ask="We have x = b − c/(2k), y = c − b/(2k). Which vector has projections ky and kx?"] [note="The target projections are ck − b/2 and bk − c/2. The terms ck and bk suggest the two sides. Their sum as vectors projects to b + ck and c + bk. Subtracting three times AO removes 3b/2 and 3c/2. Can the class recognise AB + AC − 3AO as a vector?"]
@view euler [layers=main,-feet,-rise,euler,-xyGoal] [ask="What makes the vector AB + AC − 3AO point along the Euler line?"] [note="Using O as origin, the orthocentre H has vector OA + OB + OC. Indeed the vector from A to this point is OB + OC, perpendicular to BC because OB and OC have equal length, and similarly at B. Hence AB + AC − 3AO = OH. The triangle is scalene, so this is a nonzero vector."]
@view finish [layers=main,-feet,-rise,euler,xyGoal] [ask="Why does the reversal of x and y force the required right angle?"] [note="We have OH·u = ky and OH·v = kx. Hence OH·AX = xky and OH·AY = ykx. Their difference is zero, giving OH perpendicular to XY. As a check, b/c = sin C / sin B = cos α + sin α cot B < 2k since A < B, so y > 0. Likewise c/b < 2k since A < C."]
# Two angles at the sides and the Euler line
# Source: https://nghia71.github.io/contests/malaysia-tst-2026#p7
# Day 3, Problem 1.

A = (-0.7, 8.14)
B = (4, 0)
C = (-4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
H = orthocenter(A, B, C) [color=teal, layers=euler]
t = 90 - angle(B, A, C)
bx = rotate(parallel(O, line(A, B)), O, -t) [hidden]
cy = rotate(parallel(O, line(A, C)), O, t) [hidden]
X = intersect(segment(A, B), bx) [color=blue]
Y = intersect(segment(A, C), cy) [color=blue, label_angle=207, label_dist=10]
ox = segment(O, X) [color=blue]
oy = segment(O, Y) [color=blue]
mx = mark_angle(O, X, A) [color=blue]
my = mark_angle(O, Y, A) [color=blue]
e = line(O, H) [color=teal, layers=euler]
xy = line(X, Y) [color=purple, width=2, layers=xyGoal]

M = midpoint(A, B) [color=orange, layers=feet]
N = midpoint(A, C) [color=orange, layers=feet]
om = segment(O, M) [color=orange, layers=feet]
on1 = segment(O, N) [color=orange, layers=feet]

sAO = segment(A, O) [color=teal, layers=rise]
sAN = segment(A, N) [color=teal, layers=rise]

claim perpendicular(xy, e)
