@version 2
@writeup "## ISL 2016 G2\n\nLet $ABC$ be a triangle with circumcircle $\\Gamma$ and incentre $I$. Let $M$ be the midpoint of side $BC$. Denote by $D$ the foot of perpendicular from $I$ to side $BC$. The line through $I$ perpendicular to $AI$ meets sides $AB$ and $AC$ at $F$ and $E$ respectively. Suppose the circumcircle of triangle $AEF$ intersects $\\Gamma$ at a point $X$ other than $A$.\n\nProve that lines $XD$ and $AM$ meet on $\\Gamma$.\n"
@title "ISL 2016 G2 · Comparing where two chords cross the base"
@layer given [visible=true]
@layer point [visible=false]
@layer lengths [visible=false]
@layer chord [visible=false]
@layer similar [visible=false]
@layer angles [visible=false]
@layer final [visible=false]
@view step_1 [layers=main,given,-point,-lengths,-chord,-similar,-angles,-final] [ask="Let Y be the second meeting of AM and Γ. Why must X and Y lie on opposite sides of BC?"] [note="M is inside Γ and lies between A and Y, so Y is across BC from A. Both F and E are inside Γ. Hence they lie on the same arc AX of the teal circle, so B and C lie on the same side of AX. Thus X is on the arc BC containing A. Now XY crosses segment BC at an interior point."]
@view step_2 [layers=main,given,point,lengths,-chord,-similar,-angles,-final] [ask="For chords AY and BC through M, compare areas of ABY and ACY in two ways. What is BY/CY?"] [note="The two triangles have the same base AY and their heights are in ratio BM/CM = 1. They also have areas in ratio AB·BY to AC·CY, since the opposite angles at B,C are supplementary. Therefore BY/CY = AC/AB. The same area argument applies when X replaces A."]
@view step_3 [layers=main,-given,point,lengths,chord,-similar,-angles,-final] [ask="Let T = XY ∩ BC. We know BY/CY = AC/AB. What must we compute to compare BT/TC with BD/DC?"] [note="Areas of XBY and XCY give BT/TC = XB·BY/(XC·CY) = (XB/XC)(AC/AB). If this equals BD/DC, the two interior division points coincide. Now seek XB/XC from the circle through A,E,F,X. In this step T denotes the candidate for D."]
@view step_4 [layers=main,-given,point,-lengths,chord,similar,-angles,-final] [ask="To find XB/XC, compare XBF with XCE. Which pair of circles supplies two matching angles?"] [note="Read directed angles modulo 180°. We have ∠XBF = ∠XBA = ∠XCA = ∠XCE on Γ. Also ∠XFB = ∠XFA = ∠XEA = ∠XEC on the teal circle. Therefore XBF and XCE are similar and XB/XC = BF/CE."]
@view step_5 [layers=main,-given,-point,-lengths,-chord,-similar,angles,-final] [ask="Write β = ∠IBC and γ = ∠ICB. Since IF = IE, how does the sine rule give BF/CE?"] [note="The line AI bisects ∠FAE and is perpendicular to FE, so FI = IE. We have ∠FIB = ∠AIB − 90° = γ and ∠FBI = β. Thus BF/FI = sin γ / sin β. Similarly CE/EI = sin β / sin γ. Division gives BF/CE = (sin γ / sin β)²."]
@view step_6 [layers=main,-given,point,lengths,-chord,-similar,angles,-final] [ask="BT/TC = (sin γ / sin β)² · AC/AB. What happens when AC/AB is written using the full angles at B,C?"] [note="By the sine rule in ABC, AC/AB = sin(2β)/sin(2γ). The double-angle formula reduces the product to tan γ / tan β. The tangent ratio has a geometric reading because ID is perpendicular to BC."]
@view step_7 [layers=main,given,point,-lengths,-chord,-similar,angles,final] [ask="We have BT/TC = tan γ / tan β. How do the two right triangles at D identify T and settle the question?"] [note="Since tan γ = ID/CD and tan β = ID/BD, their quotient is BD/DC. The division ratio on a segment determines its interior point, so T = D. Thus XD passes through Y on the median AM and Γ, as required. The midpoint condition made the first area comparison an equality."]
# A chord through the incentre

A = (-2.5, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
I = incenter(A, B, C)
M = midpoint(B, C)
D = foot(I, B, C)
u = perp(I, line(A, I)) [color=gray]
F = intersect(u, segment(A, B))
E = intersect(u, segment(A, C))
s_1 = segment(A, I) [color=gray]
s_2 = segment(I, D) [color=gray]
w = circumcircle(A, E, F) [color=teal]
X = intersect(Γ, w, other(A))
x = line(X, D) [color=purple, layers=final]
y = line(A, M) [color=purple, layers=given]

Y = intersect(Γ, y, other(A)) [color=purple, layers=point]

c_BY = segment(B, Y) [color=orange, layers=lengths]
c_CY = segment(C, Y) [color=orange, layers=lengths]

c_XY = segment(X, Y) [color=purple, layers=chord]
c_XB = segment(X, B) [color=purple, layers=chord]
c_XC = segment(X, C) [color=purple, layers=chord]

c_XF = segment(X, F) [color=orange, layers=similar]
c_XE = segment(X, E) [color=orange, layers=similar]

c_BI = segment(B, I) [color=blue, layers=angles]
c_CI = segment(C, I) [color=blue, layers=angles]
m_IBC = mark_angle(I, B, C) [color=orange, layers=angles]
m_ICB = mark_angle(I, C, B) [color=orange, layers=angles]
r_BID = mark_right(B, D, I) [color=teal, layers=angles]
