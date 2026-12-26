@version 2
@writeup "## EGMO 2024 P2\n\nLet $ABC$ be a triangle with $AC > AB$, and denote its circumcircle by $\\Omega$ and incentre by $I$. Let its incircle meet sides $BC, CA, AB$ at $D, E, F$ respectively. Let $X$ and $Y$ be two points on minor arcs $\\widehat{DF}$ and $\\widehat{DE}$ of the incircle, respectively, such that $\\angle BXD = \\angle DYC$. Let line $XY$ meet line $BC$ at $K$. Let $T$ be the point on $\\Omega$ such that $KT$ is tangent to $\\Omega$ and $T$ is on the same side of line $BC$ as $A$. Prove that lines $TD$ and $AI$ meet on $\\Omega$.\n"
@title "EGMO 2024 P2 · A fixed intercept from two moving chords"
@layer sides [visible=false]
@layer ordinates [visible=false]
@layer angles [visible=false]
@layer cut [visible=false]
@layer tangent [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-sides,-ordinates,-angles,-cut,-tangent,-result] [ask="Let M be the midpoint of the arc BC opposite A. What must TD do in triangle BTC for its line to contain M?"] [note="The bisector from A reaches Ω again at M. As T is on the same side of BC as A, the internal bisector of BTC reaches that same arc midpoint. Thus we want TB/TC = BD/DC by the angle bisector theorem. We will get the ratio from the tangent once we locate K."]
@view step_2 [layers=main,sides,-ordinates,-angles,-cut,-tangent,-result] [ask="Put D at the origin with BC horizontal. Write B=(−b,0), C=(c,0), I=(0,r). Why is b < c?"] [note="The two tangent segments from A are equal. Similarly BF = BD and CE = CD. Subtracting AB from AC leaves c − b, positive by hypothesis. For X and Y use the ratios of horizontal displacement to height, since the two given angles involve the origin."]
@view step_3 [layers=main,-sides,ordinates,-angles,-cut,-tangent,-result] [ask="Write X=(−u h,h), Y=(v k,k), with u,v,h,k positive. How does the incircle equation simplify h and k?"] [note="The minor arcs lie on opposite sides of ID. The equation x² + y² = 2ry gives h = 2r/(1 + u²) and k = 2r/(1 + v²). For the angles, divide the dot product of the two rays by the magnitude of their cross product. This gives the cotangent, retaining the sign for an obtuse angle."]
@view step_4 [layers=main,-sides,ordinates,angles,-cut,-tangent,-result] [ask="Why is cot ∠BXD = 2r/b − u? What does equality with cot ∠DYC give?"] [note="The dot product of XB and XD is XD² − buh = (2r − bu)h. The absolute cross product is bh, twice the area of BXD. Likewise cot ∠DYC = 2r/c − v, so u − v = 2r(1/b − 1/c) > 0. This fixes a difference even though either parameter may vary."]
@view step_5 [layers=main,-sides,ordinates,-angles,cut,-tangent,-result] [ask="The fixed difference is u − v = 2r(1/b − 1/c). Where does the line through X and Y cross y = 0?"] [note="Linear interpolation gives x at height zero as (−uhk − vkh)/(k − h). Substitution for h and k reduces it to −2r/(u − v) = −bc/(c − b). Hence K lies beyond B, with KB = b²/(c − b) and KC = c²/(c − b)."]
@view step_6 [layers=main,sides,-ordinates,-angles,-cut,tangent,-result] [ask="We have KB/KC = (b/c)². Which similar triangles convert this ratio into TB/TC?"] [note="By tangency KT² = KB·KC. The common angle at K and KB/KT = KT/KC make KBT and KTC similar. Thus TB/TC = KB/KT = √(KB/KC) = b/c. This is the desired split of BC."]
@view step_7 [layers=main,-sides,-ordinates,-angles,-cut,tangent,result] [ask="TB/TC = BD/DC, so TD bisects BTC. Why does its second intersection with Ω also lie on AI?"] [note="That second point M is on the arc BC away from T. Equal inscribed angles cut off equal arcs BM and MC, so M is the midpoint of this arc. Since A and T see the same opposite arc, AM bisects BAC. Hence TD and AI meet at M on Ω. The key invariant was the intercept K."]
# Two minor arcs of the incircle

A = (-1.8, 6.7)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω"]
O = circumcenter(A, B, C) [hidden]
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=teal]
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B) [label_angle=100, label_dist=9]
X = on(ω, 206) [label_angle=40, label_dist=11]
# Transfer the equal angle using the two half-angle parameters at I.
J = foot(X, B, C) [color=teal, label_angle=295, label_dist=8, layers=ordinates]
r = radius(ω)
k = dist(D, J) / dist(X, J) + 2 * r / dist(D, C) - 2 * r / dist(D, B)
U = translate(homothety(C, D, r * k / dist(D, C)), D, I) [hidden]
Y = intersect(line(D, U), ω, other(D))
u = segment(B, X) [color=teal]
v = segment(D, X) [color=teal]
s = segment(D, Y) [color=teal]
t = segment(C, Y) [color=teal]
a = line(X, Y) [color=gray]
b = line(B, C) [color=gray, dash=dashed]
K = intersect(a, b)
T = intersect(Ω, circle(midpoint(K, O), K), same_side(A, b))
f = segment(K, T) [color=purple]
g = line(T, D) [color=orange, layers=result]
h = line(A, I) [color=orange, layers=result]
P = intersect(g, h) [hidden]

c_BD = segment(B, D) [color=orange, layers=sides]
c_DC = segment(D, C) [color=orange, layers=sides]

W = foot(Y, B, C) [color=teal, layers=ordinates]
c_XJ = segment(X, J) [color=purple, layers=ordinates]
c_YW = segment(Y, W) [color=purple, layers=ordinates]
c_ID = segment(I, D) [color=purple, layers=ordinates]

m_BXD = mark_angle(B, X, D) [color=orange, layers=angles]
m_DYC = mark_angle(D, Y, C) [color=orange, layers=angles]

pick_KB = segment(K, B) [color=orange, layers=cut]
pick_KC = segment(K, C) [color=orange, layers=cut]

c_TB = segment(T, B) [color=blue, layers=tangent]
c_TC = segment(T, C) [color=blue, layers=tangent]

M = intersect(line(A, I), Ω, other(A)) [color=orange, layers=result]
c_MB = segment(M, B) [color=orange, layers=result]
c_MC = segment(M, C) [color=orange, layers=result]
