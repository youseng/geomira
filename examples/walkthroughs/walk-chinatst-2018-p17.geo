@version 2
@writeup "## China TST 2018 P17\n\nLet $ABC$ be a triangle with $\\angle BAC > 90 ^{\\circ}$, and let $O$ be its circumcenter and $\\omega$ be its circumcircle. The tangent line of $\\omega$ at $A$ intersects the tangent line of $\\omega$ at $B$ and $C$ respectively at point $P$ and $Q$. Let $D,E$ be the feet of the altitudes from $P,Q$ onto $BC$, respectively. $F,G$ are two points on $\\overline{PQ}$ different from $A$, so that $A,F,B,E$ and $A,G,C,D$ are both concyclic. Let $M$ be the midpoint of $\\overline{DE}$. Prove that $DF,OM,EG$ are concurrent.\n"
@title "China TST 2018 P17 · Locate the crossing before joining O to M"
@layer circles [visible=true]
@layer parallels [visible=false]
@layer mirrors [visible=false]
@layer feet [visible=false]
@layer lines [visible=false]
@layer link [visible=false]
@layer check [visible=false]
@view step_1 [layers=main,circles,-parallels,-mirrors,-feet,-lines,-link,-check] [ask="Since AF is tangent to the original circle, which side must be parallel to EF? Find the corresponding fact for DG."] [note="Modulo 180°, ∠EFA = ∠EBA = ∠CBA by the first auxiliary circle and collinearity on BC. The tangent and chord theorem makes this the angle from AC to FA. Hence EF ∥ AC, and likewise DG ∥ AB. We can now replace both auxiliary circles by linear conditions."]
@view step_2 [layers=main,-circles,parallels,-mirrors,-feet,-lines,-link,-check] [ask="Take A = (0,0), O = (0,−1), P = (−u,0), Q = (v,0). How do we get B and C by reflecting A?"] [note="The minor arcs AB,AC have central angles 2C and 2B on opposite sides of OA, so u,v are positive. The mirrors OP,OQ give B = (−2u,−2u²)/(1+u²) and C = (2v,−2v²)/(1+v²). Since AB and AC have directions (−1,−u) and (1,−v), obtuseness gives t = 1−uv > 0."]
@view step_3 [layers=main,-circles,-parallels,mirrors,-feet,-lines,-link,-check] [ask="Put d = v−u, w = 1+uv, n = (d,w), N = |n|². Why is BC given by n·Z = −2uv? How can we project onto it?"] [note="Substitution of B and C gives the line and N = (1+u²)(1+v²). A point Z projects to Z−[(n·Z+2uv)/N]n. With j = (u+v)/N this gives D = P−ujn and E = Q−vjn."]
@view step_4 [layers=main,-circles,parallels,-mirrors,feet,-lines,-link,-check] [ask="What are the abscissae f and g of F,G? Use EF ∥ AC with slope −v, and DG ∥ AB with slope u."] [note="Setting the ordinate to zero gives f = Eₓ+Eᵧ/v = v−j(vd+w) = −ut/(1+u²) and g = Dₓ−Dᵧ/u = −u+j(w−ud) = vt/(1+v²). Since vd+w = 1+v² and w−ud = 1+u², both expressions simplify."]
@view step_5 [layers=main,-circles,-parallels,-mirrors,-feet,lines,-link,-check] [ask="Subtract F from D and G from E. What simple directions do DF and EG have? Where do they meet?"] [note="The differences are −ujw(v,1) and −vjw(−u,1). Thus DF is perpendicular to AC and EG to AB. Their equations are x−vy = f and x+uy = g. The unique solution is X = (t/N)n, checked by d−vw = −u(1+v²) and d+uw = v(1+u²)."]
@view step_6 [layers=main,-circles,-parallels,-mirrors,-feet,lines,link,-check] [ask="Use 2M = (d,0)−(u+v)²n/N and N−(u+v)² = t². Can you express M−O in terms of X−O?"] [note="We have 2(M−O) = (d,2)−n+t²n/N = (0,t)+tX = t(X−O). This establishes the concurrence. The positive factor t/2 is also strictly less than 1/2, so M is between O and X."]
@view step_7 [layers=main,-circles,-parallels,-mirrors,-feet,lines,link,check] [ask="With W the midpoint of BC, how could we construct X directly from the original triangle and O?"] [note="Project O onto BC by the same formula. It gives W = O+(t/N)n = O+X. Since A is the origin, the translation sending O to W sends A to X. This independent construction explains why AX is perpendicular to BC even when the triangle is asymmetric."]
# Three tangents to the circumcircle of an obtuse triangle
# Source: https://artofproblemsolving.com/community/c6h1615935p10102112
# Test 3, Day 2, Problem 5.

A = (-1.9, 2.1)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω", label_angle=180, label_dist=8]
g = tangent(A, ω) [hidden]
P = intersect(g, tangent(B, ω))
Q = intersect(g, tangent(C, ω))
pq = segment(P, Q)
bp = segment(B, P)
cq = segment(C, Q)
D = foot(P, B, C)
E = foot(Q, B, C)
pd = segment(P, D) [color=gray, dash=dashed]
qe = segment(Q, E) [color=gray, dash=dashed]
u = circumcircle(A, B, E) [color=teal, dash=dashed, layers=circles]
v = circumcircle(A, C, D) [color=teal, dash=dashed, layers=circles]
F = intersect(g, u, other(A))
G = intersect(g, v, other(A))
M = midpoint(D, E)
X = intersect(line(D, F), line(E, G)) [color=purple, layers=lines]
dx = segment(D, X) [color=purple, width=2, layers=lines]
ex = segment(E, X) [color=purple, width=2, layers=lines]
ox = segment(O, X) [color=purple, width=2, layers=link]

pl_EF = segment(E, F) [color=orange, layers=parallels]
pl_AC = segment(A, C) [color=orange, layers=parallels]
pl_DG = segment(D, G) [color=orange, layers=parallels]
pl_AB = segment(A, B) [color=orange, layers=parallels]

mirror_OP = segment(O, P) [color=orange, layers=mirrors]
mirror_OQ = segment(O, Q) [color=orange, layers=mirrors]
mirror_OA = segment(O, A) [color=orange, layers=mirrors]
mirror_OB = segment(O, B) [color=orange, layers=mirrors]
mirror_OC = segment(O, C) [color=orange, layers=mirrors]

foot_PD = segment(P, D) [color=purple, layers=feet]
foot_QE = segment(Q, E) [color=purple, layers=feet]
foot_BC = segment(B, C) [color=purple, layers=feet]
r_PDE = mark_right(P, D, E) [color=teal, layers=feet]
r_QED = mark_right(Q, E, D) [color=teal, layers=feet]

W = midpoint(B, C) [color=orange, layers=check]
che_OW = segment(O, W) [color=orange, layers=check]
che_AX = segment(A, X) [color=orange, layers=check]
