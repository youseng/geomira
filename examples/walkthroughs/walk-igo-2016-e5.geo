@version 2
@writeup "## IGO 2016 Elementary P5\n\nLet $ABCD$ be a convex quadrilateral with these properties: $\\angle ADC = 135^\\circ$ and $\\angle ADB - \\angle ABD = 2\\angle DAB = 4\\angle CBD$.\nIf $BC = \\sqrt2 CD$, prove that $AB = BC + AD$.\n"
@title "IGO 2016 Elementary P5 · Take one side off the other"
@layer cut [visible=false]
@layer pairs [visible=false]
@layer ratio [visible=false]
@layer lower [visible=false]
@layer result [visible=false]
@view start [layers=main,-cut,-pairs,-ratio,-lower,-result] [ask="Call ∠CBD θ. Using both the sum and the difference of the two other angles in triangle ABD, can you recover all three?"] [note="∠DAB=2θ. The angles at D and B have sum 180°−2θ and difference 4θ, so ∠ADB=90°+θ and ∠ABD=90°−3θ. In particular AB is the longest side of this triangle."]
@view cut [layers=main,cut,-pairs,-ratio,-lower,-result] [ask="Set AX=AD on AB. What angle at X comes from isosceles triangle AXD, and what length remains to be identified?"] [note="The point X lies strictly between A and B. Both base angles of AXD are 90°−θ. Hence ∠BXD=90°+θ=∠BDA. It remains to show BX=BC."]
@view similar [layers=main,cut,pairs,-ratio,-lower,-result] [ask="Triangles BXD and BDA share the angle at B. How can similarity turn BX/BD into a ratio of two sides of ABD?"] [note="The equal angles at X and D give BXD similar to BDA in that order. Thus BX/BD=BD/BA. We want BC/BD to have this same value."]
@view upper [layers=main,cut,pairs,ratio,-lower,-result] [ask="Apply the sine rule to BD/BA. How does sin(90°+θ) simplify the ratio?"] [note="BD/BA=sin(2θ)/sin(90°+θ)=2 sin θ. This suggests looking for the sine of θ in the other triangle, opposite CD."]
@view lower [layers=main,cut,-pairs,-ratio,lower,-result] [ask="Since ∠ADC=135°, what is ∠BCD? Use BC=√2 CD to find BC/BD."] [note="∠BDC=135°−(90°+θ)=45°−θ. Adding θ at B leaves 135° at C. The sine rule gives CD/BD=sin θ/sin 135°=√2 sin θ. Hence BC/BD=2 sin θ=BX/BD."]
@view finish [layers=main,cut,-pairs,-ratio,-lower,result] [ask="We found BX=BC. How does this finish the length identity, and why did we never need to solve for θ?"] [note="AB=AX+XB=AD+BC. Both routes to the ratio used the same factor 2 sin θ. The comparison eliminates the unknown angle directly."]
# An angle difference in a convex quadrilateral

D = (-4, 0)
B = (4, 0)
θ = angle((3, 0), (0, 0), (3, 1))
A = intersect(rotate(ray(D, B), D, 90 + θ), rotate(ray(B, D), B, 3 * θ - 90))
C = intersect(rotate(ray(D, B), D, θ - 45), rotate(ray(B, D), B, θ))
q = polygon(A, B, C, D)
s = segment(D, B) [color=teal]
u = angle(A, D, C) [show, digits=0, color=teal]

X = intersect(segment(A, B), circle(A, D), near(A)) [layers=cut]
dx = segment(D, X) [color=orange, layers=cut]
t_1 = mark_segment(A, X) [color=orange, layers=cut]
t_2 = mark_segment(A, D) [color=orange, layers=cut]

x1 = mark_angle(B, X, D) [color=purple, layers=pairs]
x2 = mark_angle(A, D, B) [color=purple, layers=pairs]

x3 = mark_angle(D, A, B) [color=blue, layers=ratio]

x4 = mark_angle(B, C, D) [color=blue, layers=lower]
x5 = mark_angle(C, B, D) [color=teal, layers=lower]

bx = segment(B, X) [color=purple, width=3, layers=result]
bc = segment(B, C) [color=purple, width=3, layers=result]

claim BX = BC
