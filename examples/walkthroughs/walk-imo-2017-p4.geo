@version 2
@writeup "## IMO 2017 P4\n\nLet $R$ and $S$ be different points on a circle $\\Omega$ such that $RS$ is not a diameter. Let $\\ell$ be the tangent line to $\\Omega$ at $R$. Point $T$ is such that $S$ is the midpoint of the line segment $RT$. Point $J$ is chosen on the shorter arc $RS$ of $\\Omega$ so that the circumcircle $\\Gamma$ of triangle $JST$ intersects $\\ell$ at two distinct points. Let $A$ be the common point of $\\Gamma$ and $\\ell$ that is closer to $R$. Line $AJ$ meets $\\Omega$ again at $K$.\n\nProve that the line $KT$ is tangent to $\\Gamma$.\n"
@title "IMO 2017 P4 · Two similarities and a second tangent"
@layer chords [visible=false]
@layer sides [visible=false]
@layer second [visible=false]
@layer answer [visible=false]
@view start [layers=main,-chords,-sides,-second,-answer] [ask="In the two circles, can you move ∠KRS first to J and then to T? Work with directed angles modulo 180°."] [note="R,S,J,K are cyclic, so ∠KRS = ∠KJS. Collinearity with A changes this to ∠AJS. On Γ that equals ∠ATS. Look for a pair of triangles with this common angle and another angle supplied by the tangent at R."]
@view chords [layers=main,chords,-sides,-second,-answer] [ask="∠KRS = ∠ATS. Which angle at K matches the angle between RS and the tangent RA?"] [note="By the tangent–chord theorem on Ω, ∠SRA = ∠SKR. Also ∠ATR = ∠KRS. In the triangles ART and SKR the corresponding angles agree with reversed orientation, so the triangles are oppositely similar."]
@view first [layers=main,chords,sides,-second,-answer] [ask="Triangles ART and SKR are oppositely similar. Find RT/RK, then replace one side of the ratio using the midpoint."] [note="Use the matching vertices A ↔ S, R ↔ K and T ↔ R. Thus RT/RK = AT/SR = AT/ST. Rewriting gives AT/RT = ST/RK. We can now reuse the first angle equality with these two pairs of sides."]
@view second [layers=main,-chords,sides,second,-answer] [ask="AT/RT = ST/RK and ∠ATS = ∠KRT. Which new pair of triangles does this compare?"] [note="The first similarity gives equal ordinary angles ATR and SRK. Since S lies between R and T, these are the included angles ATS and KRT. Their adjacent side ratios are AT/RT = ST/RK. By side–angle–side similarity, A ↔ T, S ↔ K and T ↔ R. Again the correspondence reverses orientation. This is the useful comparison because it involves the proposed tangent KT."]
@view finish [layers=main,-chords,-sides,second,answer] [ask="Triangles AST and TKR give ∠SAT = ∠RTK. How does that show tangency at T?"] [note="Since R,S,T are collinear, ∠STK = ∠RTK = ∠SAT. The angle between ST and TK equals the angle subtending ST on Γ. By the converse tangent–chord theorem KT is tangent at T."]
@view check [layers=main,chords,sides,-second,answer] [ask="Where did we need A to be the nearer intersection? Would the argument survive the other choice?"] [note="Only the incidences with Γ and the tangent at R entered the angle chase. Reversing rays preserves the directed angles modulo 180°, and the midpoint equality is unchanged. Thus the other intersection works too whenever the construction gives distinct points for the triangles."]
# A tangent from a second intersection

O = (0, 0) [hidden]
Ω = circle(O, 4) [color=blue, label="Ω", label_angle=250, label_dist=8]
R = on(Ω, 0) [label_angle=315, label_dist=9]
S = on(Ω, 102)
l = tangent(R, Ω) [color=gray, label="ℓ"]
T = reflect(R, S)
rt = segment(R, T) [color=gray]
J = on(Ω, 68) [label_angle=110, label_dist=6]
Γ = circumcircle(J, S, T) [color=teal, label="Γ"]
A = intersect(Γ, l, near(R))
a = line(A, J) [color=gray]
K = intersect(a, Ω, other(J))
k = line(K, T) [color=purple, layers=answer]

sk = segment(S, K) [color=orange, layers=chords]
kr = segment(K, R) [color=orange, layers=chords]
sj = segment(S, J) [color=orange, dash=dashed, layers=chords]

at = segment(A, T) [color=purple, layers=sides]
ra = segment(R, A) [color=purple, width=2, layers=sides]

sa = segment(S, A) [color=teal, layers=second]
rt2 = segment(R, K) [color=teal, layers=second]
ta2 = segment(T, A) [color=teal, layers=second]
