@version 2
@writeup "## ISL 2017 G2\n\nLet $R$ and $S$ be distinct points on circle $\\Omega$, and let $t$ denote the tangent line to $\\Omega$ at $R$. Point $R'$ is the reflection of $R$ with respect to $S$. A point $I$ is chosen on the smaller arc $RS$ of $\\Omega$ so that the circumcircle $\\Gamma$ of triangle $ISR'$ intersects $t$ at two different points. Denote by $A$ the common point of $\\Gamma$ and $t$ that is closest to $R$. Line $AI$ meets $\\Omega$ again at $J$.\n\nShow that $JR'$ is tangent to $\\Gamma$.\n"
@title "ISL 2017 G2 · Two similarities and a second tangent"
@layer chords [visible=false]
@layer sides [visible=false]
@layer second [visible=false]
@layer answer [visible=false]
@view start [layers=main,-chords,-sides,-second,-answer] [ask="In the two circles, can you move ∠JRS first to I and then to R′? Work with directed angles modulo 180°."] [note="R,S,I,J are cyclic, so ∠JRS = ∠JIS. Collinearity with A changes this to ∠AIS. On Γ that equals ∠AR′S. Look for a pair of triangles with this common angle and another angle supplied by the tangent at R."]
@view chords [layers=main,chords,-sides,-second,-answer] [ask="∠JRS = ∠AR′S. Which angle at J matches the angle between RS and the tangent RA?"] [note="By the tangent–chord theorem on Ω, ∠SRA = ∠SJR. Also ∠AR′R = ∠JRS. In the triangles ARR′ and SJR the corresponding angles agree with reversed orientation, so the triangles are oppositely similar."]
@view first [layers=main,chords,sides,-second,-answer] [ask="Triangles ARR′ and SJR are oppositely similar. Find RR′/RJ, then replace one side of the ratio using the midpoint."] [note="Use the matching vertices A ↔ S, R ↔ J and R′ ↔ R. Thus RR′/RJ = AR′/SR = AR′/SR′. Rewriting gives AR′/RR′ = SR′/RJ. We can now reuse the first angle equality with these two pairs of sides."]
@view second [layers=main,-chords,sides,second,-answer] [ask="AR′/RR′ = SR′/RJ and ∠AR′S = ∠JRR′. Which new pair of triangles does this compare?"] [note="The first similarity gives equality of ordinary included angles too, since S lies between R and R′. In ASR′ and R′JR we have proportional sides about the equal angle at R′ and R. By side–angle–side similarity, A ↔ R′, S ↔ J and R′ ↔ R. Again the correspondence reverses orientation. This is the useful comparison because it involves the proposed tangent JR′."]
@view finish [layers=main,-chords,-sides,second,answer] [ask="Triangles ASR′ and R′JR give ∠SAR′ = ∠RR′J. How does that show tangency at R′?"] [note="Since R,S,R′ are collinear, ∠SR′J = ∠RR′J = ∠SAR′. The angle between SR′ and R′J equals the angle subtending SR′ on Γ. By the converse tangent–chord theorem JR′ is tangent at R′."]
@view check [layers=main,chords,sides,-second,answer] [ask="Where did we need A to be the nearer intersection? Would the argument survive the other choice?"] [note="Only the incidences with Γ and the tangent at R entered the angle chase. Reversing rays preserves the directed angles modulo 180°, and the midpoint equality is unchanged. Thus the other intersection works too whenever the construction gives distinct points for the triangles."]
# A reflected endpoint and an arc point

O = (0, 0) [hidden]
Ω = circle(O, 4) [color=blue, label="Ω", label_angle=225]
R = on(Ω, 0)
S = on(Ω, 102)
t = tangent(R, Ω) [color=gray, label="t"]
R' = reflect(R, S)
s_1 = segment(R, R') [color=gray]
I = on(Ω, 68)
Γ = circumcircle(I, S, R') [color=teal, label="Γ"]
A = intersect(Γ, t, near(R))
a = line(A, I) [color=gray]
J = intersect(a, Ω, other(I))
m = line(J, R') [color=purple, layers=answer]

sk = segment(S, J) [color=orange, layers=chords]
kr = segment(J, R) [color=orange, layers=chords]
sj = segment(S, I) [color=orange, dash=dashed, layers=chords]

at = segment(A, R') [color=purple, layers=sides]
ra = segment(R, A) [color=purple, width=2, layers=sides]

sa = segment(S, A) [color=teal, layers=second]
rt2 = segment(R, J) [color=teal, layers=second]
ta2 = segment(R', A) [color=teal, layers=second]
