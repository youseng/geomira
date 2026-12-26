@version 2
@writeup "## APMO 2019 P3\n\nLet $ABC$ be a scalene triangle with circumcircle $\\Gamma$. Let $M$ be the midpoint of $BC$. A variable point $P$ is selected in the line segment $AM$. The circumcircles of triangles $BPM$ and $CPM$ intersect $\\Gamma$ again at points $D$ and $E$, respectively. The lines $DP$ and $EP$ intersect (a second time) the circumcircles to triangles $CPM$ and $BPM$ at $X$ and $Y$, respectively. Prove that as $P$ varies, the circumcircle of $\\triangle AXY$ passes through a fixed point $T$ distinct from $A$.\n"
@title "APMO 2019 P3 · Find the fixed intercept before the fixed point"
@layer given [visible=true]
@layer points [visible=false]
@layer frame [visible=false]
@layer connectors [visible=false]
@layer cross [visible=false]
@layer ring [visible=false]
@layer centres [visible=false]
@layer axis [visible=false]
@layer meet [visible=false]
@layer pole [visible=false]
@layer fixed [visible=false]
@layer result [visible=false]
@view hint [layers=main,given,-points,-frame,-connectors,-cross,-ring,-centres,-axis,-meet,-pole,-fixed,-result] [ask="X and Y are awkward to follow. Compare BD with CX by measuring their directions from BC. Which common chord helps?"] [note="Use line angles modulo 180°. On circle BPM, (BC,BD) = (PM,PD). On circle CPM, (BC,CX) = (PM,PX). Since P,D,X are collinear we have BD parallel to CX. Interchanging B and C gives CE parallel to BY."]
@view mirror [layers=main,given,points,frame,-connectors,-cross,-ring,-centres,-axis,-meet,-pole,-fixed,-result] [ask="Let R = BD ∩ CE and S = CX ∩ BY. What puts R on AM? Which symmetry then locates S?"] [note="R is the radical centre of Γ and the two small circles. Their common chord line PM is AM. The two parallels show that the half-turn about M sends R to S, so R,P,S are collinear. Work first with finite intersections in general position."]
@view scale [layers=main,-given,points,frame,connectors,-cross,-ring,-centres,-axis,-meet,-pole,-fixed,-result] [ask="The dilation centred at P sending R to S takes RD to SX. Where does D go? Where does E go?"] [note="D also lies on PX, so D maps to X. Similarly E maps to Y. Thus DE is parallel to XY. Together with the first two parallels this supplies a new circle."]
@view cyclic [layers=main,-given,points,frame,-connectors,cross,ring,-centres,-axis,-meet,-pole,-fixed,-result] [ask="Transfer (BY,BC) to (CE,CB) and read it on Γ. Why must B,C,X,Y be cyclic?"] [note="We obtain (BY,BC) = (CE,CB) = (DE,DB) = (XY,CX). Call the new circle Σ. The target circle AXY shares line XY with Σ, while Γ shares BC with it. The intercept K = XY ∩ BC must therefore have equal powers in Γ and AXY."]
@view powers [layers=main,-given,points,frame,-connectors,-cross,ring,centres,-axis,-meet,-pole,-fixed,-result] [ask="Let O and W be the centres of Γ and Σ. Which two powers at R and S can we compute on line MP?"] [note="The first radical centre gives powΓ(R) = RM · RP in directed lengths. S is also a radical centre, now using Σ, BPM and CPM, so powΣ(S) = SM · SP. Adding cancels the mixed terms because S and R are opposites about M."]
@view origin [layers=main,-given,points,-frame,-connectors,-cross,ring,centres,axis,-meet,-pole,-fixed,-result] [ask="Use M as origin, denote position vectors by lower-case letters and set m = MB. What does the sum of powers give?"] [note="The sum equals 2|r|². Since the radii squared are |o|² + m² and |w|² + m², the sum is also 2|r|² + 2(w−o)·r − 2m². Thus (w−o)·r = m². We want another expression for m² involving K."]
@view pole [layers=main,-given,points,-frame,-connectors,-cross,ring,centres,-axis,meet,pole,-fixed,-result] [ask="For B,C,X,Y on Σ, S = BY ∩ CX and K = BC ∩ XY are conjugate poles. Can you prove WS · WK = radius² as a dot product?"] [note="Use S as a temporary origin. Choose unit axes along SB and SC. Give B,Y signed coordinates b,y on the first and C,X coordinates c,x on the second. Then by = cx = powΣ(S) = d. Write K with oblique coordinates u,v."]
@view lemma [layers=main,-given,points,-frame,-connectors,-cross,ring,centres,-axis,meet,pole,-fixed,-result] [ask="The equations of BC and YX give u/b + v/c = u/y + v/x = 1. Multiply by d and add. What do b+y and c+x measure?"] [note="We get (b+y)u + (c+x)v = 2d. The two sums are twice the scalar projections of SW on the axes since perpendiculars from W bisect the chords. Thus vector SW dotted with SK equals d = SW² − radius². Subtracting gives the claimed dot product."]
@view fixed [layers=main,-given,points,-frame,-connectors,-cross,-ring,centres,axis,meet,-pole,fixed,-result] [ask="Return to origin M. With s = −r and k perpendicular to w, what does the dot product tell us about K?"] [note="Expanding (s−w)·(k−w) = |w|² + m² gives (w−k)·r = m². Comparing with (w−o)·r = m² yields (k−o)·r = 0. Hence K lies on BC and on the fixed line through O perpendicular to AM. Those lines meet uniquely since AB ≠ AC."]
@view return [layers=main,-given,-points,-frame,-connectors,-cross,-ring,centres,-axis,meet,-pole,fixed,result] [ask="We have fixed K. Which line cuts Γ at the required point T? Why can T never coincide with A?"] [note="Equal powers at K place the second crossing of line AK with Γ on circle AXY. The line cannot be tangent at A. Indeed (k−o)·(a−o) = |o|² since k·o = 0 and (k−o)·a = 0. This is strictly below the squared radius |o|² + m²."]
@view limit [layers=main,-given,-points,-frame,-connectors,-cross,-ring,-centres,-axis,meet,-pole,-fixed,result] [ask="Why can we still use the same T at a position where an auxiliary intersection goes to infinity?"] [note="Define K directly by BC and the perpendicular to AM through O, and define T using AK. These are independent of P. The cyclic relation for A,X,Y,T persists by continuity from nearby ordinary positions wherever the original intersections and circle AXY are defined. This also handles coincident auxiliary lines."]
# Two moving circles through a point on a median

A = (-2.5, 6)
B = (-4, 0) [label_angle=255, label_dist=11]
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ", label_angle=270, label_dist=9]
M = midpoint(B, C)
s_1 = segment(A, M) [color=gray]
P = on(segment(A, M), 41/50)
u = circumcircle(B, P, M) [color=teal, layers=given]
v = circumcircle(C, P, M) [color=teal, layers=given]
D = intersect(u, Γ, other(B))
E = intersect(v, Γ, other(C))
g = line(D, P) [color=gray, layers=given]
h = line(E, P) [color=gray, layers=given]
X = intersect(g, v, other(P))
Y = intersect(h, u, other(P)) [label_angle=30]
w = circumcircle(A, X, Y) [color=purple, layers=result]
# Slide P along the median to look for a fixed point.

R = intersect(line(B, D), line(C, E)) [color=orange, layers=points]
S = reflect(R, M) [color=purple, layers=points]

br = line(B, D) [color=orange, layers=frame]
er = line(C, E) [color=orange, layers=frame]
xs = line(C, X) [color=purple, layers=frame]
ys = line(B, Y) [color=purple, layers=frame]

px = line(P, X) [color=blue, layers=connectors]
py = line(P, Y) [color=blue, layers=connectors]
rs = segment(R, S) [color=teal, layers=connectors]

de = segment(D, E) [color=gray, layers=cross]
yx = segment(Y, X) [color=teal, layers=cross]

sigma = circumcircle(B, X, C) [color=teal, layers=ring]

O = center(Γ) [color=blue, layers=centres]
W = center(sigma) [color=orange, layers=centres]
ow = segment(O, W) [color=orange, layers=centres]

r = line(A, M) [color=orange, layers=axis]
ro = segment(R, O) [color=blue, layers=axis]
sw = segment(S, W) [color=teal, layers=axis]

K = intersect(perp(center(Γ), line(A, M)), line(B, C)) [color=purple, layers=meet]
kline = line(B, C) [color=gray, dash=dashed, layers=meet]
kxy = line(X, Y) [color=teal, layers=meet]

sw1 = segment(S, W) [color=blue, layers=pole]
kw = segment(K, W) [color=orange, layers=pole]
sby = line(B, Y) [color=gray, layers=pole]
scx = line(C, X) [color=gray, layers=pole]

ok = line(O, K) [color=purple, layers=fixed]
kam = line(A, M) [color=blue, layers=fixed]

ak = line(A, K) [color=orange, layers=result]
T = intersect(ak, Γ, other(A)) [color=purple, layers=result]

claim parallel(BD, CX)
claim parallel(CE, BY)
claim collinear(R, S, P)
claim parallel(DE, XY)
claim on(Y, sigma)
claim collinear(X, K, Y)
claim perpendicular(ok, kam)
claim on(T, w)
