@version 2
@writeup "## IGO 2018 Intermediate P5\n\nSuppose that $ABCD$ is a parallelogram such that $\\angle DAC = 90^\\circ$. Let $H$ be the foot of perpendicular from $A$ to $DC$, also let $P$ be a point along the line $AC$ such that the line $PD$ is tangent to the circumcircle of the triangle $ABD$. Prove that $\\angle PBA = \\angle DBH$.\n"
@title "IGO 2018 Intermediate P5 · Compare two angles without inverse trigonometry"
@layer circle [visible=false]
@layer line [visible=false]
@layer foot [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@view start [layers=main,-circle,-line,-foot,-first,-second] [ask="Take A as origin and set AD = 1. What coordinates use both the right angle and the parallelogram at once?"] [note="Rotate or reflect so C = (t,0) for t > 0 and D = (0,1). The parallelogram gives B = (t,−1). We need just the directions of the four rays from B."]
@view foot [layers=main,-circle,-line,foot,-first,-second] [ask="Line DC has equation x+ty = t. What is its normal direction and where is H?"] [note="Its normal is (1,t), so the perpendicular foot from A is H = t(1,t)/(1+t²). Hence a positive multiple of BH is (−t³,2t²+1). We can discard positive factors in an angle calculation."]
@view circle [layers=main,circle,-line,-foot,-first,-second] [ask="A and D lie on the blue circle. Why can we write its equation x²+y²−ux−y = 0? Find u from B."] [note="The origin makes the constant term zero and D fixes the y coefficient. Substituting (t,−1) gives u = (t²+2)/t. Use the normal at D to avoid finding a tangent slope."]
@view tangent [layers=main,circle,line,-foot,-first,-second] [ask="The normal at D is (−u,1). Where does the tangent meet the x-axis, and which vector now points along BP?"] [note="The tangent is −ux+y−1 = 0. Hence P = (−1/u,0). Multiply BP by the positive factor t²+2 to get (−t(t²+3), t²+2)."]
@view left [layers=main,-circle,line,-foot,first,-second] [ask="For the scaled BP and BA = (−t,1), compute the dot product and the absolute determinant. What do they measure?"] [note="The dot product is t⁴+4t²+2. The determinant is −t, with magnitude t. The dot product is positive, so the angle is acute and its tangent is t/(t⁴+4t²+2)."]
@view right [layers=main,-circle,-line,foot,-first,second] [ask="Use BD = (−t,2) and scaled BH = (−t³,2t²+1). Do the same two numbers reappear?"] [note="The dot product is t⁴+4t²+2 and the determinant is again −t. Thus ∠DBH is acute with the same tangent."]
@view finish [layers=main,-circle,line,foot,first,second] [ask="Why was it safe to rescale BP and BH but important to keep the factors positive?"] [note="A positive scale preserves the ray and cancels from the determinant-to-dot ratio. A negative one could replace an angle by its supplement. Here both are acute and have equal tangents, so ∠PBA = ∠DBH."]
# A tangent and a perpendicular in a parallelogram

A = (-2, 0) [label_angle=150, label_dist=10]
C = (3, 0)
D = on(perp(A, line(A, C)), 9/10)
B = translate(A, D, C)
q = polygon(A, B, C, D)
H = foot(A, D, C) [layers=foot]
u = circumcircle(A, B, D) [color=blue, layers=circle]
t = tangent(D, u) [color=teal, layers=line]
P = intersect(t, line(A, C)) [layers=line]
s_1 = segment(P, C) [color=gray, layers=line]
s_2 = segment(A, H) [color=gray, layers=foot]
s_3 = segment(P, B) [color=purple, layers=first]
s_4 = segment(D, B) [color=purple, layers=second]
s_5 = segment(B, H) [color=purple, layers=second]
r_1 = mark_right(D, A, C)
r_2 = mark_right(A, H, D) [layers=foot]

pa = mark_angle(P, B, A) [color=teal, layers=first]

dh = mark_angle(D, B, H) [color=teal, layers=second]

claim ∠PBA = ∠DBH
