@version 2
@writeup "## ISL 2020 G8\n\nLet $\\Gamma$ and $I$ be the circumcircle and the incenter of an acute-angled triangle $ABC$. Two circles $\\omega_B$ and $\\omega_C$ passing through $B$ and $C$, respectively, are tangent at $I$. Let $\\omega_B$ meet the shorter arc $AB$ of $\\Gamma$ and segment $AB$ again at $P$ and $M$, respectively. Similarly, let $\\omega_C$ meet the shorter arc $AC$ of $\\Gamma$ and segment $AC$ again at $Q$ and $N$, respectively. The rays $PM$ and $QN$ meet at $X$, and the tangents to $\\omega_B$ and $\\omega_C$ at $B$ and $C$, respectively, meet at $Y$.\n\nProve that the points $A$, $X$, and $Y$ are collinear.\n"
@title "ISL 2020 G8 · Reflecting the common tangent"
@layer actual [visible=true]
@layer tangent [visible=false]
@layer arms [visible=false]
@layer arc [visible=false]
@layer mirror [visible=false]
@layer trial [visible=false]
@layer inner [visible=false]
@layer finish [visible=false]
@view step_1 [layers=main,actual,-tangent,-arms,-arc,-mirror,-trial,-inner,-finish] [ask="Draw the shared tangent ℓ at I. What angle relation do the two tangents at B and C inherit from ℓ?"] [note="Write (p,q) for the directed turn from line p to q modulo 180°. A chord makes matching directed angles with the tangents at its ends. Thus (BY,BI) = (IB,ℓ) and (CI,CY) = (ℓ,IC). Adding eliminates the common tangent, giving (BY,BI) + (CI,CY) = (IB,IC)."]
@view step_2 [layers=main,-actual,tangent,arms,-arc,-mirror,-trial,-inner,-finish] [ask="(BY,BI) + (CI,CY) = (IB,IC). How do the bisectors BI and CI now put Y on Γ?"] [note="Expand (BY,BA) + (CA,CY) by inserting BI and CI. The result is (BI,BA) + (IB,IC) + (CA,CI). Angle bisection turns this into (BC,BI) + (IB,IC) + (CI,CB) = 0. Thus ∠YBA = ∠YCA, so A,B,C,Y are cyclic. This converts any direction through Y at B into an angle at A."]
@view step_3 [layers=main,-actual,tangent,-arms,arc,mirror,-trial,-inner,-finish] [ask="Extend BI,CI to meet Γ again at E,F. Why is EF a mirror swapping A and I?"] [note="E is the midpoint of the arc AC away from B. Thus ∠EAI = ∠EAC + ∠CAI = (B + A)/2 = 90° − C/2. Also ∠EIA = 180° − ∠BIA = 90° − C/2, so EA = EI. Similarly FA = FI. Hence EF is the perpendicular bisector of AI. To connect the two tangents to a direction at A, try reflecting ℓ across EF."]
@view step_4 [layers=main,-actual,tangent,-arms,arc,-mirror,trial,-inner,-finish] [ask="Let S = ℓ ∩ EF. Use chord IQ and the circle Γ to compare ∠SIQ with ∠SEQ. Which four points are cyclic?"] [note="The tangent–chord theorem gives ∠SIQ = ∠ICQ. Since C,I,F are collinear, this is ∠FCQ = ∠FEQ = ∠SEQ on Γ. Thus S,I,Q,E are cyclic. Work first with distinct auxiliary points. We will use this circle to show that S is exactly X."]
@view step_5 [layers=main,-actual,tangent,-arms,arc,-mirror,trial,inner,-finish] [ask="On (SIQE), ∠SQI = ∠SEI. Why does that put S on QN and, by symmetry, on PM?"] [note="Use ∠SEI = ∠FEB = ∠FCB = ∠ACF = ∠NCI. Here we moved around Γ and then used the bisector CF. On the teal circle, ∠NCI = ∠NQI. Thus ∠SQI = ∠NQI, so S lies on QN. Interchanging B and C gives S on PM. Therefore S = X, so X is on EF and IX is the common tangent."]
@view step_6 [layers=main,actual,tangent,-arms,arc,mirror,-trial,-inner,-finish] [ask="X lies on EF and IX is ℓ. Reflection swaps A and I. Which angle at B equals ∠XAE?"] [note="The mirror EF fixes X and E and reverses directed angles. Hence ∠XAE = ∠EIX = (BI,ℓ). The tangent–chord relation from the first step gives (BI,ℓ) = (BY,BI) = ∠YBE. Now the cyclicity of A,B,Y,E will move the last angle to A."]
@view step_7 [layers=main,actual,tangent,-arms,arc,-mirror,-trial,-inner,finish] [ask="We have ∠XAE = ∠YBE and Y on Γ. Why are A,X,Y collinear? What if Q coincides with E?"] [note="On Γ, ∠YBE = ∠YAE. Thus AX and AY are the same line. If auxiliary points coincide, for example Q = E, turn the common tangent at I slightly. Each new circle is determined continuously by I, its tangent and B or C. All angle identities for the resulting lines hold in generic positions, so collinearity persists in the limit wherever the original intersections X and Y are defined."]
# Circles tangent at the incentre
# Keep the shorter-arc cuts and both forward rays. The All center lines option lets you turn the common normal through I.

A = (1.5, 8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
I = incenter(A, B, C)
m = rotate(parallel(I, line(B, C)), I, -20) [hidden]
U = intersect(m, perp_bisector(B, I)) [hidden]
V = intersect(m, perp_bisector(C, I)) [hidden]
ω_B = circle(U, B) [color=blue]
ω_C = circle(V, C) [color=teal]
P = intersect(ω_B, Γ, other(B))
M = intersect(ω_B, segment(A, B), other(B))
Q = intersect(ω_C, Γ, other(C))
N = intersect(ω_C, segment(A, C), other(C))
X = intersect(ray(P, M), ray(Q, N)) [layers=actual]
Y = intersect(tangent(B, ω_B), tangent(C, ω_C))
s_1 = segment(P, X) [color=blue, layers=actual]
s_2 = segment(B, Y) [color=blue]
s_3 = segment(Q, X) [color=teal, layers=actual]
s_4 = segment(C, Y) [color=teal]

shared = tangent(I, ω_B) [color=purple, layers=tangent]

c_IB = segment(I, B) [color=orange, layers=arms]
c_IC = segment(I, C) [color=orange, layers=arms]

E = intersect(line(B, I), Γ, other(B)) [color=orange, layers=arc]
F = intersect(line(C, I), Γ, other(C)) [color=orange, layers=arc]
be = segment(B, E) [color=orange, layers=arc]
cf = segment(C, F) [color=orange, layers=arc]
ef = segment(E, F) [color=purple, layers=arc]

c_AE = segment(A, E) [color=purple, layers=mirror]
c_AF = segment(A, F) [color=purple, layers=mirror]
c_AI = segment(A, I) [color=purple, layers=mirror]

S = intersect(shared, line(E, F)) [color=purple, layers=trial]
iq = segment(I, Q) [color=teal, layers=trial]
cq = segment(C, Q) [color=teal, layers=trial]
eq = segment(E, Q) [color=orange, layers=trial]

small = circumcircle(S, I, Q) [color=orange, layers=inner]
sq = segment(S, Q) [color=purple, layers=inner]
sp = segment(S, P) [color=blue, layers=inner]

yy_AY = segment(A, Y) [color=purple, layers=finish]
yy_AE = segment(A, E) [color=purple, layers=finish]
