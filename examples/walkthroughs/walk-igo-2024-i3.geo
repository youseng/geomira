@version 2
@writeup "## IGO 2024 Intermediate P3\n\nLet $\\bigtriangleup ABC$ be an acute triangle with a point $D$ on side $BC$. Let $J$ be a point on side $AC$ such that $\\angle BAD = 2\\angle ADJ$, and $\\omega$ be the circumcircle of triangle $\\bigtriangleup CDJ$. The line $AD$ intersects $\\omega$ again at a point $P$, and $Q$ is the feet of the altitude from $J$ to $AB$. Prove that if $JP = JQ$, then the line perpendicular to $DJ$ through $A$ is tangent to $\\omega$.\n"
@title "IGO 2024 Intermediate P3 · Use the chord to measure a radius"
@layer chord [visible=false]
@layer axis [visible=false]
@layer altitude [visible=false]
@layer centre [visible=false]
@layer finish [visible=false]
@view read [layers=main,-chord,-axis,-altitude,-centre,-finish] [ask="Write θ=∠ADJ. In the circle through D,J,P, which chord can express the circumradius R using sin θ?"] [note="The chord is JP. Since P is on AD, ∠JDP is θ or its supplement. Both have sine sin θ. The extended sine rule gives JP=2R sin θ. The given equality asks us to find this same sine in the altitude JQ."]
@view extend [layers=main,chord,-axis,-altitude,-centre,-finish] [ask="We know JP=2R sin θ. Reflect D in the perpendicular to DJ through A to get K. What are the base angles of ADK?"] [note="As θ is half the acute angle BAD, the projection of A onto DJ lies on ray DJ. Thus K is also on this ray. Reflection gives AD=AK and ∠ADK=∠AKD=θ."]
@view straight [layers=main,-chord,axis,-altitude,-centre,-finish] [ask="Now ∠DAK=180°−2θ. Why must B,A,K be collinear? Pay attention to which side of AD contains K."] [note="J and B lie on opposite sides of AD, so K and B do too. The angles ∠BAD=2θ and ∠DAK=180°−2θ are then adjacent and supplementary. Hence AK continues BA beyond A."]
@view sine [layers=main,-chord,axis,altitude,-centre,-finish] [ask="The lines KJ and KA make angle θ. How can you express the distance JQ to AB? Compare with JP=2R sin θ."] [note="Since K lies on AB and on DJ, JQ=JK sin θ, irrespective of the order on those lines. Using JP=JQ and sin θ>0, we obtain JK=2R."]
@view mid [layers=main,-chord,axis,-altitude,centre,-finish] [ask="Now JK=2R. The centre O of ω projects onto midpoint M of DJ. Where does A project? Why are the two projections R apart?"] [note="The projection N of A is the midpoint of DK by reflection. The two midpoints satisfy MN=JK/2=R. This argument uses only the common endpoint D, so it does not require a guess about the position of J on ray DK."]
@view check [layers=main,-chord,axis,-altitude,centre,finish] [ask="We found MN=R. How far is O from the perpendicular through A to DJ? What does the perpendicular foot from O tell us?"] [note="The required line is the perpendicular to DJ at N. Its distance from O equals MN=R, since M is the projection of O onto DJ. Therefore the perpendicular foot T from O lies on ω, and the line is tangent at T."]
# An altitude and a double angle at a cevian

A = (0, 6)
D = (0, 0)
J = (1.1, 4.1)
ab = rotate(line(A, D), A, -2 * angle(A, D, J)) [hidden]
Q = foot(J, ab)
P = intersect(line(A, D), circle(J, Q), near(D))
ω = circumcircle(D, J, P) [color=blue, label="ω", label_angle=225, label_dist=7]
C = intersect(line(A, J), ω, other(J))
B = intersect(ab, line(C, D))
abc = polygon(A, B, C)
ad = segment(A, D) [color=gray]
dj = segment(D, J) [color=teal]
jp = segment(J, P) [color=blue]
jq = segment(J, Q) [color=blue]
r = mark_right(J, Q, B)
s = mark_segment(J, Q)
t = mark_segment(J, P)
h = perp(A, line(D, J)) [color=purple, layers=axis]

pj = segment(P, J) [color=orange, width=2, layers=chord]
dp = line(D, P) [color=gray, dash=dashed, layers=chord]

K = reflect(D, h) [color=orange, layers=axis]
dk = segment(D, K) [color=orange, layers=axis]
ak = segment(A, K) [color=orange, layers=axis]
claim AD = AK
claim collinear(A, B, K)

kq = segment(K, Q) [color=blue, layers=altitude]
kjq = polygon(K, J, Q) [color=teal, layers=altitude]

O = center(ω) [color=purple, layers=centre]
M = midpoint(D, J) [color=teal, label_angle=0, label_dist=12, layers=centre]
N = midpoint(D, K) [color=orange, layers=centre]
om = segment(O, M) [color=purple, layers=centre]
mn = segment(M, N) [color=purple, width=2, layers=centre]
claim MN = OJ

T = foot(O, h) [color=purple, layers=finish]
ot = segment(O, T) [color=purple, layers=finish]
claim on(T, ω)
claim tangent(h, ω)
