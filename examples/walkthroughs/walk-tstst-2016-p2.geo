@version 2
@writeup "## USA TSTST 2016 P2\n\nLet $ABC$ be a scalene triangle with orthocenter $H$ and circumcenter $O$. Denote by $M, N$ the midpoints of $\\overline{AH}, \\overline{BC}$. Suppose the circle $\\gamma$ with diameter $\\overline{AH}$ meets the circumcircle of $ABC$ at $G \\neq A$, and meets line $AN$ at a point $Q \\neq A$. The tangent to $\\gamma$ at $G$ meets line $OM$ at $P$. Show that the circumcircles of $\\triangle GNQ$ and $\\triangle MBC$ intersect at a point $T$ on $PN$.\n"
@title "USA TSTST 2016 P2 · Build a chain of circles through a midpoint"
@layer given [visible=true]
@layer first [visible=false]
@layer last [visible=false]
@layer line [visible=false]
@layer tri [visible=false]
@layer pair [visible=false]
@layer mid [visible=false]
@layer rt [visible=false]
@layer choice [visible=false]
@view read [layers=main,given,-first,-last,-line,-tri,-pair,-mid,-rt,-choice] [ask="With N at the origin put B=(−1,0), C=(1,0) and A=(u,v). What is H, and which x-coordinate puts R on the radical axis AG?"] [note="Altitudes give H=(u,(1−u²)/v). On BC the powers at (x,0) are x²−1 in (ABC) and (x−u)²+1−u² in γ by its diameter AH. Equality gives R=(1/u,0), with u≠0 because AB≠AC."]
@view right [layers=main,-given,-first,-last,-line,tri,-pair,-mid,-rt,choice] [ask="With R=(1/u,0) and H=(u,(1−u²)/v), why is H the orthocentre of ARN?"] [note="AH⊥RN and (R−A)·H=0 shows AR⊥NH. Hence RH⊥AN as well. Since γ has diameter AH, G and Q are the projections of H onto AR and AN."]
@view diameter [layers=main,-given,first,-last,-line,tri,-pair,-mid,-rt,choice] [ask="Thus G lies on NH and Q lies on RH. Which circle through N contains both G and Q?"] [note="The angles RGN and RQN are right, so (GNQ) has diameter RN. We want another point T satisfying RT⊥NT and lying on PN. It would help to find a line through R perpendicular to PN."]
@view tangent [layers=main,-given,-first,last,-line,-tri,pair,-mid,-rt,choice] [ask="Since OM is the perpendicular bisector of AG, PA is also tangent to γ. Which diameter circle goes through A and G?"] [note="Reflection across OM interchanges the two tangents. The right angles PAM and PGM put A,G on the circle with diameter PM. Its power at R is RA·RG=RB·RC, exactly the power in (MBC)."]
@view powers [layers=main,-given,-first,last,-line,-tri,pair,mid,-rt,choice] [ask="R has the same power in the PM circle and (MBC). What is its power in the circle with diameter MN?"] [note="As M has first coordinate u and N=0, this power is R·(R−M)=1/u²−1=RB·RC in directed products. All three circles share M, so each pair has radical axis RM."]
@view foot [layers=main,-given,-first,last,line,-tri,pair,mid,rt,choice] [ask="The PM and MN circles share M. Where does their other intersection T lie, and why is it on (MBC)?"] [note="The foot T of M on PN lies on both circles by the two right angles at T. It therefore lies on their radical axis RM, where (MBC) has the same power, zero. Here M is off PN since M,P,O are collinear and ON is perpendicular to BC for O≠N."]
@view finish [layers=main,-given,first,last,line,-tri,-pair,-mid,rt,choice] [ask="We have T on PN, RM and (MBC). Why does RT⊥NT also put T on (GNQ), as required?"] [note="The perpendicular MT to PN is RT, so T lies on the circle with diameter RN, namely (GNQ). This proves both required incidences. If an auxiliary projection equals a vertex, its membership in the relevant diameter circle holds directly."]
# A tangent to the circle on the segment from a vertex to the orthocenter
# Source: https://web.evanchen.cc/exams/TSTST-2016.pdf

A = (-2.25, 8.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
O = circumcenter(A, B, C) [label_angle=90]
M = midpoint(A, H) [label_angle=295, label_dist=14]
N = midpoint(B, C)
ah = segment(A, H) [color=gray]
an = segment(A, N) [color=gray]
γ = diameter_circle(A, H) [color=teal, label="γ"]
w = circle(O, A) [color=gray]
G = intersect(γ, w, other(A))
Q = intersect(γ, line(A, N), other(A))
P = intersect(tangent(G, γ), line(O, M))
gp = segment(G, P) [color=teal]
op = segment(O, P) [layers=given]
u = circumcircle(G, N, Q) [color=blue, layers=first]
v = circumcircle(M, B, C) [color=blue, layers=last]
pn = segment(P, N) [color=purple, layers=line]
R = intersect(line(A, G), line(B, C)) [color=orange, layers=choice]
T = foot(M, P, N) [color=purple, layers=line]

arn = polygon(A, R, N) [color=orange, layers=tri]
hn = segment(N, G) [color=teal, layers=tri]
rq = segment(R, Q) [color=teal, layers=tri]
claim collinear(N, G, H)
claim collinear(R, Q, H)

pa = segment(P, A) [color=orange, layers=pair]
pm = circle(midpoint(P, M), P) [color=orange, layers=pair]
ag = segment(A, R) [color=teal, layers=pair]
claim PA = PG
claim on(A, pm)
claim on(G, pm)

mn = circle(midpoint(M, N), M) [color=purple, layers=mid]
rm = segment(R, M) [color=purple, layers=mid]

mt = segment(M, T) [color=purple, layers=rt]
claim on(T, u)
claim on(T, v)
claim on(T, mn)
claim on(T, pm)
claim collinear(R, T, M)
claim perpendicular(mt, pn)
