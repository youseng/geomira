@version 2
@writeup "## USA TST 2019 P6\n\nLet $ABC$ be a triangle with incenter $I$, and let $D$ be a point on line $BC$ satisfying $\\angle AID=90^\\circ$. Let the excircle of triangle $ABC$ opposite the vertex $A$ be tangent to $\\overline{BC}$ at point $A_1$. Define points $B_1$ on $\\overline{CA}$ and $C_1$ on $\\overline{AB}$ analogously, using the excircles opposite $B$ and $C$, respectively. Prove that if quadrilateral $AB_1A_1C_1$ is cyclic, then $\\overline{AD}$ is tangent to the circumcircle of $\\triangle DB_1C_1$.\n"
@title "USA TST 2019 P6 · Two tangencies at opposite ends of a segment"
@layer excircles [visible=false]
@layer sides [visible=false]
@layer bis [visible=false]
@layer direction [visible=false]
@layer cut [visible=false]
@layer mid [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-excircles,-sides,-bis,-direction,-cut,-mid,-result] [ask="If AD were tangent to the given circle at A, where should B₁C₁ cut AD to give another tangent at D?"] [note="Let R be their intersection. Tangency at A would give RB₁·RC₁ = RA² using directed lengths. To get RD² as well, aim for R to be the midpoint of AD. We will first establish the tangency by reflecting a direction, then use the cyclic assumption to locate R."]
@view step_2 [layers=main,-excircles,sides,-bis,-direction,-cut,-mid,-result] [ask="Let x,y,z be the incircle tangent lengths at A,B,C and s = x+y+z. What are the distances along the sides to the excircle contacts?"] [note="Thus AB = x+y = c, AC = x+z = b and BC = y+z = a. Equal external tangents give BA₁ = z and CA₁ = y since the lengths from A to the two external contacts are s. Cycling gives AB₁ = z, CB₁ = x, AC₁ = y and BC₁ = x. We need the direction of AD in these units."]
@view step_3 [layers=main,-excircles,sides,bis,-direction,-cut,-mid,-result] [ask="Use A as origin, unit vectors u,v along AB,AC and α = A/2. Why is the projection of D on the bisector equal to bc cos α/s?"] [note="Since ID ⟂ AI the projection length is AI = x/cos α. The cosine rule gives cos² α = sx/(bc), so AI = bc cos α/s. In the basis u,v the coefficients of D therefore sum to bc/s. Meanwhile each point λu + μv on BC satisfies λ/c + μ/b = 1."]
@view step_4 [layers=main,-excircles,-sides,bis,direction,-cut,-mid,-result] [ask="Check that D = bc(yv−zu)/[s(y−z)]. Which line appears when the direction yv−zu reflects across AI?"] [note="The coefficients sum to bc/s. For the second equation use cy−bz = (y−z)s. Here y ≠ z since in the symmetric case ID would be parallel to BC. Reflection exchanges u,v, so AD reflects to a line parallel to yu−zv = B₁C₁ in vectors. Thus ∠DAB₁ = ∠AC₁B₁ modulo 180°, and AD is tangent at A."]
@view step_5 [layers=main,-excircles,sides,-bis,-direction,cut,-mid,-result] [ask="Let the given circle meet BC at A₁ and W. What does power at B and C say about BW and CW?"] [note="Both second cuts lie on the same rays toward A₁, since the powers are positive. We have BW = cx/z and CW = bx/y. Their sum is a. Multiplying by yz gives x(cy+bz) = ayz. Substituting c = x+y, b = x+z reduces this to a·bc = 2syz."]
@view step_6 [layers=main,-excircles,sides,bis,-direction,cut,-mid,-result] [ask="The bisector AI cuts B₁C₁ at distance 2yz cos α/a from A. Why is that point I?"] [note="The angle bisector theorem divides the segment between zv and yu in ratio z/y. Its intersection with AI is therefore yz(u+v)/(y+z), at distance 2yz cos α/a. Using a·bc = 2syz gives bc cos α/s = AI. Thus I lies on B₁C₁."]
@view step_7 [layers=main,-excircles,-sides,-bis,direction,-cut,mid,-result] [ask="Reflect D in AI to E. We know AE ∥ B₁C₁ and I lies on B₁C₁. Where does this put R?"] [note="I is the midpoint of DE since ID ⟂ AI. In triangle ADE the line through I parallel to AE bisects AD. This line is B₁C₁, so R is the desired midpoint."]
@view step_8 [layers=main,-excircles,-sides,-bis,-direction,-cut,mid,result] [ask="We have RB₁·RC₁ = RA² = RD². Why does this prove tangency at D?"] [note="The product gives the power of R to the circle DB₁C₁. On the secant RD this equals RD times the directed distance to the other cut. Since it is RD², the two cuts coincide at D. Hence AD is tangent there. The midpoint transferred the earlier tangency from A to D."]
# A circle through three excircle contacts
# Source: https://web.evanchen.cc/exams/IMO-2019-TST.pdf

B = (-4, 0) [label_angle=205, label_dist=8]
C = (4, 0)
t = param(0.17, 0.37, 0.28125)
a = dist(B, C)
y = t*a
z = a-y
k = (y*y+z*z)/a
x = (sqrt(k*k+4*y*z)-k)/2
A = intersect(circle(B, x+y), circle(C, x+z), orient(+))
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=295, label_dist=8]
D = intersect(line(B, C), perp(I, line(A, I)))
ai = segment(A, I) [color=gray]
di = segment(D, I) [color=gray]
db = segment(D, B) [color=gray]
m = mark_right(A, I, D)
J = excenter(A, B, C) [layers=excircles]
K = excenter(B, C, A) [layers=excircles]
L = excenter(C, A, B) [layers=excircles]
A_1 = foot(J, B, C)
B_1 = foot(K, C, A) [label_angle=20, label_dist=8]
C_1 = foot(L, A, B) [label_angle=110, label_dist=7]
r = circle(J, A_1) [color=gray, layers=excircles]
s = circle(K, B_1) [color=gray, layers=excircles]
v = circle(L, C_1) [color=gray, layers=excircles]
w = circumcircle(A, B_1, C_1) [color=teal]
u = circumcircle(D, B_1, C_1) [color=blue, layers=result]
ad = segment(A, D) [color=purple]

len_AB_1 = segment(A, B_1) [color=orange, layers=sides]
len_AC_1 = segment(A, C_1) [color=orange, layers=sides]
len_BA_1 = segment(B, A_1) [color=orange, layers=sides]
len_CA_1 = segment(C, A_1) [color=orange, layers=sides]

bis_AI = segment(A, I) [color=teal, layers=bis]
bis_ID = segment(I, D) [color=teal, layers=bis]

E = reflect(D, line(A, I)) [color=purple, layers=direction]
dir_AE = segment(A, E) [color=purple, layers=direction]
dir_B_1C_1 = segment(B_1, C_1) [color=purple, layers=direction]

W = intersect(w, line(B, C), other(A_1)) [color=orange, label_angle=285, label_dist=8, layers=cut]
power_BW = segment(B, W) [color=orange, layers=cut]
power_CW = segment(C, W) [color=orange, layers=cut]

R = midpoint(A, D) [color=orange, layers=mid]
mid_AR = segment(A, R) [color=orange, layers=mid]
mid_RD = segment(R, D) [color=orange, layers=mid]
mid_RI = segment(R, I) [color=orange, layers=mid]
mid_B_1C_1 = segment(B_1, C_1) [color=orange, layers=mid]

end_AD = segment(A, D) [color=purple, layers=result]
