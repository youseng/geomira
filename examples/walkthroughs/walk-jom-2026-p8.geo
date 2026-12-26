@version 2
@writeup "## JOM 2026 P8\n\nLet $ABC$ be an acute triangle and let $D$, $E$, $F$ be the midpoints of sides $BC$, $CA$, $AB$ respectively. Point $K$ lies on $BC$ such that line $KE$ is tangent to the circumcircle of $\\triangle AEF$. Suppose $BE$ intersects the circumcircles of $\\triangle AEF$ and $\\triangle CEK$ at $P$, $Q$ respectively such that $B,P,Q,E$ lie on segment $BE$ in that order. Let $R$ be the midpoint of segment $AQ$.\n\nProve that $AP=RD$.\n"
@title "JOM 2026 P8 · Use the tangent to compare two projections"
@layer mid [visible=false]
@layer centres [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer goal [visible=false]
@view start [layers=main,-mid,-centres,-first,-second,-goal] [ask="Since R bisects AQ, which segment joining two midpoints has length BQ/2? How could that help compare AP and RD?"] [note="F bisects AB, so FR is half the vector BQ. Also FD is half the vector AC, hence equals AE as a vector. We can turn the route R→F→D into A→E→P if FR equals PE as a vector."]
@view aim [layers=main,mid,-centres,-first,-second,-goal] [ask="We would like BQ=2PE. What product is equal to BQ·BE by power at B on the circle CEK?"] [note="The two secants through B give BQ·BE=BK·BC. It now suffices to show BK·BC=2BE·PE. The common factor we can introduce is the perpendicular distance from B to the tangent KE."]
@view scale [layers=main,-mid,centres,-first,-second,-goal] [ask="Let O be the circumcenter of ABC and U the centre of circle AEF. Which dilation relates the two circles?"] [note="The dilation about A with factor 1/2 takes ABC to AFE, so OU lies along OA and UE is half the vector OC. Write r=OC. Then UE=r/2 and KE is perpendicular to OC."]
@view first [layers=main,-mid,centres,first,-second,-goal] [ask="Drop BH perpendicular to KE. How does projecting BK along BH give BH/BK=BC/(2r)?"] [note="BH is parallel to OC. Since D bisects chord BC, OD ⟂ BC and the projection of OC onto BC has length CD. Thus the absolute cosine is CD/CO=BC/(2r). Hence the length of the projection of BK onto BH is BH=BK·BC/(2r)."]
@view other [layers=main,-mid,centres,first,second,-goal] [ask="Now project BE along BH. How does the midpoint V of chord PE help compute the same distance BH?"] [note="The projection of U onto chord PE is its midpoint V. Thus the absolute cosine between BE and UE is EV/EU=(PE/2)/(r/2)=PE/r. As UE ∥ BH, projecting BE gives BH=BE·PE/r. Hence BK·BC=2BE·PE."]
@view combine [layers=main,mid,-centres,-first,second,-goal] [ask="The power identity now gives BQ=2PE. Which way does FR point, given the order B,P,Q,E?"] [note="FR is half the vector BQ, so it agrees with PE in both length and direction. Therefore RF=EP as vectors. We also have FD=AE."]
@view finish [layers=main,mid,-centres,-first,-second,goal] [ask="Walk from R to D via F. Which two vectors give the very same displacement when added from A?"] [note="As vectors RD=RF+FD=EP+AE=AE+EP=AP. Thus the two segments have equal length. The order condition lets us use PE and BQ in the same direction."]
# A tangent and two circles meeting a median
# Source: https://nghia71.github.io/contests/jom-2026#p8
# Day 2, January 10, 2026.

A = (3, 5.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = midpoint(B, C)
E = midpoint(C, A)
F = midpoint(A, B)
ef = segment(E, F) [color=gray]
u = circumcircle(A, E, F) [color=blue]
K = intersect(segment(B, C), tangent(E, u))
ke = segment(K, E) [color=blue]
v = circumcircle(C, E, K) [color=teal]
be = segment(B, E)
P = intersect(be, u, other(E))
Q = intersect(segment(P, E), v, other(E)) [label_angle=247, label_dist=12]
aq = segment(A, Q) [color=gray]
R = midpoint(A, Q) [label_angle=128, label_dist=11]
ap = segment(A, P) [color=purple, layers=goal]
rd = segment(R, D) [color=purple, layers=goal]

fr = segment(F, R) [color=orange, width=2, layers=mid]
fd = segment(F, D) [color=purple, width=2, layers=mid]
pe = segment(P, E) [color=orange, width=2, layers=mid]
ae = segment(A, E) [color=purple, width=2, layers=mid]

O = circumcenter(A, B, C) [layers=centres]
U = center(u) [layers=centres]
om = segment(O, C) [color=blue, layers=centres]
ue = segment(U, E) [color=blue, layers=centres]
ao = segment(A, O) [color=gray, dash=dashed, layers=centres]

H = foot(B, K, E) [layers=first]
bh = segment(B, H) [color=orange, layers=first]
hk = segment(H, K) [color=gray, layers=first]
h1 = mark_right(B, H, K) [color=orange, layers=first]
od = segment(O, D) [color=blue, layers=first]

V = midpoint(P, E) [label_angle=336, label_dist=11, layers=second]
uv = segment(center(u), V) [color=purple, layers=second]
vv = mark_right(center(u), V, E) [color=purple, layers=second]

claim AP = RD
