@version 2
@writeup "## IMO 2015 P3\n\nLet $ABC$ be an acute triangle with $AB > AC$. Let $\\Gamma$ be its circumcircle, $H$ its orthocentre, and $F$ the foot of the altitude from $A$. Let $M$ be the midpoint of $BC$. Let $Q$ be the point on $\\Gamma$ such that $\\angle HQA = 90^\\circ$, and let $K$ be the point on $\\Gamma$ such that $\\angle HKQ = 90^\\circ$. Assume that the points $A$, $B$, $C$, $K$ and $Q$ are all different, and lie on $\\Gamma$ in this order.\n\nProve that the circumcircles of triangles $KQH$ and $FKM$ are tangent to each other.\n"
@title "IMO 2015 P3 · Transporting a tangent along a radical axis"
@layer antipodes [visible=false]
@layer opposite [visible=false]
@layer reflected [visible=false]
@layer pointS [visible=false]
@layer lines [visible=false]
@layer diameter [visible=false]
@layer legs [visible=false]
@layer finish [visible=false]
@view antipode [layers=main,-antipodes,-opposite,-reflected,-pointS,-lines,-diameter,-legs,-finish] [ask="The circle KQH has diameter HQ. If A′ is opposite A on Γ, why must Q, H, M and A′ lie on one line?"] [note="∠AQA′ = ∠AQH = 90° gives Q, H, A′ on one line. Since BA′ ∥ CH and CA′ ∥ BH by perpendicularity, BHCA′ is a parallelogram. Its diagonals BC and HA′ have the same midpoint M."]
@view mirror [layers=main,antipodes,opposite,-reflected,-pointS,-lines,-diameter,-legs,-finish] [ask="M bisects HA′. Reflect H in BC to E. Why is E on Γ, and which diameter circle contains H, E and A′?"] [note="The orthocentre gives ∠BHC = 180° − ∠BAC, so reflection puts E on Γ. As F and M are midpoints of HE and HA′, EA′ ∥ BC. Hence HE ⟂ EA′. Thus E lies on the circle with diameter HA′."]
@view axis [layers=main,antipodes,opposite,reflected,-pointS,-lines,-diameter,-legs,-finish] [ask="E lies on Γ and on the circle of diameter HA′. This circle shares tangent t at H with KQH. Where do their axes with Γ meet?"] [note="Their axes with Γ are A′E and QK from the shared points. The two diameter circles have radical axis t because they are tangent at H. Therefore R = t ∩ A′E has equal powers to all three circles and lies on QK. The intersection is finite since t ⟂ MH and F ≠ M."]
@view mid [layers=main,antipodes,-opposite,reflected,pointS,lines,-diameter,-legs,-finish] [ask="R = t ∩ EA′ lies on QK. Put S = t ∩ BC. Why does S bisect HR, and how does the right angle HKQ help?"] [note="In triangle HER, F bisects HE and FS ∥ ER. Hence S bisects HR. Since ∠HKR = 90°, K lies on the circle with diameter HR, giving SK = SH. The same conclusion is immediate if R = K."]
@view first [layers=main,-antipodes,-opposite,-reflected,pointS,lines,diameter,-legs,-finish] [ask="SK = SH, and SH is tangent to KQH. Why is SK a tangent as well?"] [note="The power of S with respect to KQH is SH². On the line SK its two directed intersection distances multiply to SK², so the second intersection must also be K."]
@view second [layers=main,-antipodes,-opposite,-reflected,pointS,-lines,-diameter,legs,-finish] [ask="To make SK tangent to KFM too, we need SF · SM = SK². Which right triangle supplies the missing product?"] [note="Triangle SHM is right at H since SH ⟂ MH. Its altitude HF falls on SM, so SF · SM = SH² by similarity. Thus the power of S with respect to KFM is also SK², and SK is tangent at K to both circles."]
@view check [layers=main,-antipodes,-opposite,-reflected,pointS,-lines,-diameter,legs,finish] [ask="The two circles share a tangent at K. Why can we be sure they are distinct?"] [note="M lies inside Γ and strictly between H and A′, so M differs from Q and H. The line HQ cuts circle KQH only at H and Q. Hence M is off that circle but on KFM. So the common tangent gives genuine tangency."]
# Two circles through K

A = (1.8, 8.05)
B = (-4, 0)
C = (4, 0) [label_angle=22.5, label_dist=7]
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
H = orthocenter(A, B, C)
F = foot(A, B, C) [label_angle=202.5, label_dist=14]
M = midpoint(B, C)
af = segment(A, F) [color=gray]
Q on circle Γ such that angle HQA = 90, closest to A
K on circle Γ such that angle HKQ = 90, closest to C
aq = segment(A, Q) [color=gray]
qh = segment(Q, H) [color=gray]
qk = segment(Q, K) [color=gray]
kh = segment(K, H) [color=gray]
r = mark_right(H, Q, A)
s = mark_right(H, K, Q)
u = circumcircle(K, Q, H) [color=teal]
v = circumcircle(F, K, M) [color=purple]

A_1 = reflect(A, center(Γ)) [label="A′", layers=antipodes]

aa = segment(A, A_1) [color=gray, dash=dashed, layers=opposite]
ba = segment(B, A_1) [color=orange, layers=opposite]
ca = segment(C, A_1) [color=orange, layers=opposite]
bh = segment(B, H) [color=orange, layers=opposite]
ch = segment(C, H) [color=orange, layers=opposite]
qa = segment(Q, A_1) [color=teal, layers=opposite]

E = reflect(H, line(B, C)) [layers=reflected]
he = segment(H, E) [color=orange, layers=reflected]
ha = segment(H, A_1) [color=teal, layers=reflected]
aux = diameter_circle(H, A_1) [color=orange, layers=reflected]
t = perp(H, line(H, M)) [color=purple, layers=reflected]
ea = line(E, A_1) [color=gray, layers=reflected]

S = intersect(t, line(B, C)) [label_angle=292.5, label_dist=14, layers=pointS]

R = intersect(t, ea) [layers=lines]
qr = segment(Q, R) [color=teal, layers=lines]
hr = segment(H, R) [color=purple, layers=lines]

d = diameter_circle(H, R) [color=orange, layers=diameter]
ks = segment(K, S) [color=orange, layers=diameter]

sh = segment(S, H) [color=purple, layers=legs]
mh = segment(M, H) [color=teal, layers=legs]
hf = segment(H, F) [color=blue, layers=legs]
sk = segment(S, K) [color=orange, layers=legs]
rr = mark_right(S, H, M) [layers=legs]
rf = mark_right(H, F, M) [layers=legs]

tanline = line(S, K) [color=orange, layers=finish]
