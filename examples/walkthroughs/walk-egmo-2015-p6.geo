@version 2
@writeup "## EGMO 2015 P6\n\nLet $H$ be the orthocentre and $G$ be the centroid of acute-angled triangle $\\triangle ABC$ with $AB \\neq AC$. The line $AG$ intersects the circumcircle of $\\triangle ABC$ at $A$ and $P$. Let $P^{\\prime}$ be the reflection of $P$ in the line $BC$. Prove that $\\angle CAB=60^{\\circ}$ if and only if $HG=GP^{\\prime}$.\n"
@title "EGMO 2015 P6 · Factoring the difference of squared lengths"
@layer median [visible=false]
@layer reflect [visible=false]
@layer altitudes [visible=false]
@layer compare [visible=false]
@layer anglecue [visible=false]
@view step_1 [layers=main,-median,-reflect,-altitudes,-compare,-anglecue] [ask="Set M, the midpoint of BC, at the origin. Put B=(−1,0), C=(1,0), A=(x,y), y > 0. Which hypothesis gives x ≠ 0?"] [note="AB² − AC² = 4x, so the unequal sides rule out x = 0. Write q = x² + y² = MA². Coordinates centred at M exploit both the centroid ratio and the chord product, since A,G,M,P all lie on one line."]
@view step_2 [layers=main,median,-reflect,-altitudes,-compare,-anglecue] [ask="What are G and P in terms of the vector A? Use the medians and MA·MP = MB·MC."] [note="The centroid G has vector A/3. The product MA·MP = 1 and the opposite directions from M give P = −A/q. Reflecting in BC gives P′ = (−x/q,y/q). Its squared distance from M is 1/q."]
@view step_3 [layers=main,median,reflect,-altitudes,-compare,-anglecue] [ask="With G = A/3 and P′ = (−x/q,y/q), how can GP′² be written in terms of q and x²?"] [note="Expand the squared difference. GP′² = q/9 + 1/q + 2(x² − y²)/(3q) = q/9 + 1/q − 2/3 + 4x²/(3q). Keeping q unexpanded will make the later cancellation shorter."]
@view step_4 [layers=main,-median,-reflect,altitudes,-compare,-anglecue] [ask="Write H=(x,h). What does BH ⟂ AC tell us about the vertical distance AH?"] [note="The dot product (x+1)(x−1) + hy vanishes, so h = (1−x²)/y and y − h = (q−1)/y. Thus the vector GH equals 2A/3 minus the vertical vector (0,(q−1)/y). This expresses HG² using the same q as before."]
@view step_5 [layers=main,-median,-reflect,altitudes,compare,-anglecue] [ask="We get HG² = 4q/9 − 4(q−1)/3 + (q−1)²/y². Subtract GP′². Where does 2 − q − 1/q help?"] [note="Subtraction leaves 2 − q − 1/q + (q−1)²/y² − 4x²/(3q). Since 2 − q − 1/q = −(q−1)²/q and 1/y² − 1/q = x²/(qy²), this factors as (x²/q) times ((q−1)²/y² − 4/3)."]
@view step_6 [layers=main,-median,-reflect,-altitudes,compare,anglecue] [ask="Since x ≠ 0, equality means (q−1)²/y² = 4/3. How do the dot product and area of AB,AC express cot ∠BAC?"] [note="The dot product is q−1 and the absolute cross product is 2y. Thus cot ∠BAC = (q−1)/(2y), so equality of lengths is equivalent to cot² ∠BAC = 1/3. Acuteness selects 60°. Conversely 60° makes the factored difference zero."]
@view step_7 [layers=main,median,-reflect,-altitudes,compare,anglecue] [ask="If AB = AC were allowed, what would the factor x²/q do to the equivalence?"] [note="Then x = 0, so HG and GP′ agree for every such acute isosceles triangle, regardless of the angle at A. This explains the unequal-side condition. The acute condition separately excludes the other angle with cotangent squared equal to 1/3."]
# The reflected end of a median chord

B = (-4, 0)
C = (4, 0)
R = rotate(C, B, 60) [hidden]
circ = circumcircle(B, C, R) [color=blue]
A = on(circ, 118)
abc = polygon(A, B, C)
M = midpoint(B, C) [color=orange, layers=median,altitudes,compare]
G = centroid(A, B, C)
H = orthocenter(A, B, C)

P = intersect(circ, line(A, G), other(A))
P' = reflect(P, line(B, C)) [color=purple]
s = segment(A, P) [color=gray]
h = segment(P, P') [color=gray, dash=dashed]
u = segment(H, G) [color=teal, layers=compare]
v = segment(G, P') [color=teal, layers=compare]

ax_BM = segment(B, M) [color=orange, layers=median]
ax_MC = segment(M, C) [color=orange, layers=median]
ax_AM = segment(A, M) [color=orange, layers=median]
ax_MP = segment(M, P) [color=orange, layers=median]

reflected = segment(M, P') [color=purple, layers=reflect]
c_MG = segment(M, G) [color=purple, layers=reflect]

D = foot(A, B, C) [color=teal, layers=altitudes]
c_BH = segment(B, H) [color=teal, layers=altitudes]
c_AH = segment(A, H) [color=teal, layers=altitudes]
c_HD = segment(H, D) [color=teal, layers=altitudes]
r_ADB = mark_right(A, D, B) [color=teal, layers=altitudes]

top_AB = segment(A, B) [color=teal, layers=anglecue]
top_AC = segment(A, C) [color=teal, layers=anglecue]
m_BAC = mark_angle(B, A, C) [color=orange, layers=anglecue]
