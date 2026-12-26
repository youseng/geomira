@version 2
@writeup "## USAMO 2021 P1\n\nRectangles $BCC_1B_2$, $CAA_1C_2$, and $ABB_1A_2$ are erected outside an acute triangle $ABC$. Suppose that\n\n$$\n\\angle BC_1C + \\angle CA_1A + \\angle AB_1B = 180^\\circ.\n$$\n\nProve that lines $B_1C_2$, $C_1A_2$, and $A_1B_2$ are concurrent.\n"
@title "USAMO 2021 P1 · An intersection shared by three rectangles"
@layer pair [visible=false]
@layer spokes [visible=false]
@layer circles [visible=false]
@layer diagonals [visible=false]
@layer result [visible=false]
@view start [layers=main,-pair,-spokes,-circles,-diagonals,-result] [ask="Call the three given acute angles α,β,γ in order. Which circle lets us read α from a point other than C₁?"] [note="All four corners of a rectangle lie on the circle with a diagonal as diameter. Let Γ₁,Γ₂,Γ₃ be the rectangle circles on BC,CA,AB. With ABC counterclockwise, ∠BC₁C is −α as a directed angle since the rectangle faces outward. The cyclic counterparts are −β and −γ."]
@view pair [layers=main,pair,-spokes,-circles,-diagonals,-result] [ask="Γ₁ and Γ₂ pass through C. Could they have the same tangent there? Use directed angles modulo 180°."] [note="If a tangent were shared, the tangent–chord rule would give a turn of −α from CB to the tangent and −β from the tangent to CA. Thus −∠BCA ≡ −α−β ≡ γ. This contradicts acuteness of both ∠BCA and γ. Therefore a second intersection T exists. It cannot equal A or B since the opposite exterior circle would require an obtuse triangle angle there."]
@view sum [layers=main,pair,spokes,-circles,-diagonals,-result] [ask="At T we have ∠BTC ≡ −α and ∠CTA ≡ −β. What is ∠ATB, and what does that imply?"] [note="Adding and reversing the turn gives ∠ATB ≡ α+β ≡ −γ. This is ∠AB₁B, so T belongs to Γ₃ as well."]
@view diameters [layers=main,pair,spokes,circles,-diagonals,-result] [ask="In the first two rectangles, which diameters start at C? What right angles follow at T?"] [note="CB₂ and CA₁ are diameters of Γ₁ and Γ₂. Thus TB₂ and TA₁ are both perpendicular to TC, placing T on A₁B₂. If T is an endpoint, incidence is immediate."]
@view repeat [layers=main,pair,spokes,circles,diagonals,-result] [ask="At A and B repeat the same diameter test. Where is the common point of the three requested lines?"] [note="At A, the diameters AC₂ and AB₁ put T on B₁C₂. At B the diameters BC₁ and BA₂ put T on C₁A₂. Thus the second intersection found from Γ₁ and Γ₂ is the required point."]
@view finish [layers=main,-pair,-spokes,-circles,-diagonals,result] [ask="Separate the roles of the angle sum and the rectangles. Which part of the argument needed each?"] [note="The sum put the same point on all three circles. The rectangles then supplied two diameters at each vertex, turning membership of that point into three collinearities."]
# A triangle with three external rectangles
# Source: https://web.evanchen.cc/exams/USAMO-2021-notes.pdf#page=2

A = (-2.25, 5.5)
B = (-4, 0)
C = (4, 0)
α = param(55, 77, 69)
β = param(48, 72, 62)
γ = 180 - α - β
C_1 = rotate(divide(C, B, cos(α)/sin(α)), C, 90)
B_2 = translate(B, C, C_1)
A_1 = rotate(divide(A, C, cos(β)/sin(β)), A, 90)
C_2 = translate(C, A, A_1)
B_1 = rotate(divide(B, A, cos(γ)/sin(γ)), B, 90)
A_2 = translate(A, B, B_1)
u = polygon(B, C, C_1, B_2) [color=blue]
v = polygon(C, A, A_1, C_2) [color=blue]
w = polygon(A, B, B_1, A_2) [color=blue]
abc = polygon(A, B, C)
bc = segment(B, C_1) [color=gray, dash=dashed]
ca = segment(C, A_1) [color=gray, dash=dashed]
ab = segment(A, B_1) [color=gray, dash=dashed]
a = mark_angle(B, C_1, C) [color=teal]
b = mark_angle(C, A_1, A) [color=teal]
c = mark_angle(A, B_1, B) [color=teal]
l = line(B_1, C_2) [color=purple, layers=result]
m = line(C_1, A_2) [color=purple, layers=result]
n = line(A_1, B_2) [color=purple, layers=result]
T = intersect(l, m) [color=purple, layers=result]

g1 = circumcircle(B, C, C_1) [color=blue, layers=pair]
g2 = circumcircle(C, A, A_1) [color=teal, layers=pair]

P = intersect(g1, g2, other(C)) [label="T", color=orange, layers=spokes]
tb = segment(P, B) [color=orange, layers=spokes]
tc = segment(P, C) [color=orange, layers=spokes]
ta = segment(P, A) [color=orange, layers=spokes]

g3 = circumcircle(A, B, B_1) [color=purple, layers=circles]

cb = segment(C, B_2) [color=orange, layers=diagonals]
ac = segment(A, C_2) [color=orange, layers=diagonals]
ba = segment(B, A_2) [color=orange, layers=diagonals]
