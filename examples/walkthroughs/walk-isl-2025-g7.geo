@version 2
@writeup "## ISL 2025 G7\n\nLet $ABCD$ be a cyclic quadrilateral with circumcircle $\\Omega$ such that $CD>BD>BC$. The tangents to $\\Omega$ at $B$ and $C$ meet at a point $S$. A line $\\ell$ is called coastal if:\n\n- $\\ell$ does not pass through $A$,\n\n- $\\ell$ intersects ray $SD$ at a point $X_\\ell$ beyond $D$, and\n\n- there is a circle tangent to line $\\ell$, line $X_\\ell A$, segment $SB$ and segment $SC$.\n\nProve that there is a circle that is tangent to $\\Omega$ and all coastal lines.\n"
@title "ISL 2025 G7 · A fixed ratio for a moving pair of tangents"
@layer axes [visible=false]
@layer feet [visible=false]
@layer distance [visible=false]
@layer fixed [visible=false]
@layer answer [visible=false]
@layer touch [visible=false]
@view scale [layers=main,-axes,-feet,-distance,-fixed,-answer,-touch] [ask="Call the coastal circle ω, with center I and radius ρ. Why does a positive dilation about S take Ω to ω?"] [note="Both circles touch the rays SB and SC. Since the contacts lie on the segments, their centers are on the same internal angle bisector and the radii scale with distance from S. Take SD as horizontal axis and put O, the center of Ω of radius r, above it. If O has height kr, then every I has height kρ."]
@view axes [layers=main,axes,-feet,-distance,-fixed,-answer,-touch] [ask="The height-to-radius ratio k is fixed. Why is 0 < k < 1 and why does A = (a,b) have b ≠ 0?"] [note="SD cuts Ω since D is neither tangency point. It cannot contain O, or symmetry gives BD = CD. Thus 0 < k < 1. Also BC is the shortest side of BCD, so ∠BDC < 60° and D is on the major BC arc. By cyclic order A is on that arc too. The chord BC separates the major arc from S. A secant from S through D enters Ω on the minor arc and exits at D, so A cannot lie on SD."]
@view normals [layers=main,axes,feet,-distance,-fixed,-answer,-touch] [ask="At X = Xℓ, let (I−X)/ρ = (p,k). What equation do the inward unit normals n = (u,v) to XA and m = (w,z) to ℓ satisfy?"] [note="Take each normal toward I. The signed distances from I to both lines are ρ, so pu+kv = pw+kz = 1. The same linear equation describes the two normals, and unit length is a second equation. Eliminating the vertical component will pair the two tangents without solving for I."]
@view roots [layers=main,axes,feet,-distance,-fixed,-answer,-touch] [ask="Set c=p²+k² and d=1−k². From pt+ky=1 and t²+y²=1, which quadratic has roots u,w? What is their product?"] [note="Substitute y = (1−pt)/k. With c = p²+k² and d = 1−k², obtain ct²−2pt+d = 0. The lines are distinct because ℓ avoids A. Since k ≠ 0, their horizontal components differ and are both roots. Thus uw = d/c > 0."]
@view distance [layers=main,axes,feet,distance,-fixed,-answer,-touch] [ask="With uw = d/c, find the signed distance h = m·(A−X) from A to ℓ. Why is kh/b = 1 − w/u?"] [note="A−X has vertical component b and is perpendicular to n, so A−X = (−bv/u,b). Hence kh/b = kz−(w/u)kv = (1−pw)−(w/u)(1−pu) = 1−w/u. Now w/u = cw²/d = (2pw−d)/d using the quadratic. Substituting pw = 1−kz gives kh/b = 2k(z−k)/d."]
@view candidate [layers=main,axes,-feet,distance,fixed,-answer,-touch] [ask="Thus h = s(z−k) with fixed s = 2b/(1−k²). Where should we move A to give constant distance from every ℓ?"] [note="The vertical component of m is z, so shifting A vertically by −s subtracts sz from its signed distance. The fixed point Z = (a,b−s) now has signed distance −sk from every coastal line. Draw the circle centered at Z with radius |sk|. It remains to establish tangency to Ω."]
@view contact [layers=main,axes,-feet,-distance,fixed,answer,-touch] [ask="The circle at Z with radius |sk| touches every coastal line. How does OA = r determine OZ²?"] [note="The vertical component of OA is b−kr. Thus OZ² = r²−2s(b−kr)+s² = (r+sk)², using 2b = s(1−k²). Also b ≥ kr−r gives r+sk ≥ r(1−k)/(1+k) > 0. Therefore OZ = r+sk. The radius |sk| is positive since b and k are nonzero."]
@view check [layers=main,axes,-feet,-distance,fixed,answer,touch] [ask="OZ = r+sk. Which sign of b gives internal tangency? What does CD > BD tell us about the sign here?"] [note="When b > 0, the center distance is the sum r+|sk|, giving external tangency. When b < 0 it is r−|sk|, giving internal tangency. Here CD > BD puts D on B’s side of SO, the perpendicular bisector of BC. Thus ray SD lies between SO and SB. The arc from D to B containing A never crosses SD again, so A and B are on the side opposite O. Hence b < 0. The contact is on ray OZ. The center and radius depend only on A, Ω and SD."]
# A coastal line and its tangent circle

O = (0, 0) [color=blue, layers=axes]
Ω = circle(O, 5) [color=blue, label="Ω"]
A = on(Ω, 52)
B = on(Ω, 30)
C = on(Ω, -30)
D = on(Ω, 141) [label_angle=250, label_dist=10]
q = polygon(A, B, C, D)
S = intersect(tangent(B, Ω), tangent(C, Ω))
s_1 = segment(S, B) [color=teal]
s_2 = segment(S, C) [color=teal]
baseRay = ray(S, D) [color=gray]
X = on(baseRay, 6/5) [color=purple, label="X_ℓ"]

a = line(A, X) [color=gray]
L = intersect(a, line(S, B)) [hidden]
I = intersect(line(S, O), bisector(S, L, X)) [color=teal, layers=axes]
w = circle(I, foot(I, line(S, B))) [color=teal]
ell = tangent_from(X, w, orient(-)) [color=purple, label="ℓ"]

H = foot(A, line(S, D)) [color=orange, layers=axes]
ah = segment(A, H) [color=orange, dash=dashed, layers=axes]
j = segment(O, foot(O, line(S, D))) [color=blue, layers=axes]
i = segment(I, foot(I, line(S, D))) [color=teal, layers=axes]

E = foot(I, a) [color=teal, layers=feet]
F = foot(I, ell) [color=teal, layers=feet]
ie = segment(I, E) [color=teal, layers=feet]
iff = segment(I, F) [color=teal, layers=feet]
ix = segment(I, X) [color=gray, dash=dashed, layers=feet]

J = foot(A, ell) [color=purple, layers=distance]
aj = segment(A, J) [color=purple, dash=dashed, layers=distance]

k = dist(O, line(S, D)) / radius(Ω) [layers=fixed]
Z = homothety(A, H, 1 - 2 / (1 - k * k)) [color=orange, layers=fixed]
az = segment(A, Z) [color=orange, layers=fixed]

Γ = circle(Z, 2 * dist(A, H) * k / (1 - k * k)) [color=orange, width=2, layers=answer]
W = foot(Z, ell) [color=orange, layers=answer]
ow = segment(Z, W) [color=orange, layers=answer]

U = homothety(Z, O, radius(Ω) / dist(O, Z)) [color=blue, layers=touch]
ou = segment(O, U) [color=blue, dash=dashed, layers=touch]
