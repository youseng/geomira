@version 2
@writeup "## IGO 2020 Intermediate P3\n\nIn acute-angled triangle $\\triangle ABC$ ($AC > AB$), point $H$ is the orthocenter and point $M$ is the midpoint of the segment $BC$. The median $AM$ intersects the circumcircle of triangle $\\triangle ABC$ at $X$. The line $CH$ intersects the perpendicular bisector of $BC$ at $E$ and the circumcircle of the triangle $\\triangle ABC$ again at $F$. Point $J$ lies on circle $\\omega$, passing through $X$, $E$, and $F$, such that $BCHJ$ is a trapezoid ($CB \\parallel HJ$). Prove that $JB$ and $EM$ meet on $\\omega$.\n"
@title "IGO 2020 Intermediate P3 · Put a second circle through the median"
@layer k [visible=false]
@layer cross [visible=false]
@layer q [visible=false]
@layer trueP [visible=false]
@layer ring [visible=false]
@layer target [visible=false]
@view start [layers=main,-k,-cross,-q,-trueP,-ring,-target] [ask="Instead of intersecting JB with the vertical through M, try the reverse. Which second intersection should we aim for?"] [note="Let Q be the second intersection of ME with ω after E. Seek collinearity of J,Q,B. First look for a second known point on the horizontal HJ so we can transfer angles around ω."]
@view set [layers=main,k,-cross,-q,-trueP,-ring,-target] [ask="Set M = (0,0), C = (1,0), A = (−d,h). What are the heights of E, H and K = HJ ∩ AM?"] [note="Here 0 < d < 1 by AC > AB and acuteness. CH has slope −(1−d)/h, so E = (0,e) with e = (1−d)/h. The altitude through A gives H = (−d,(1+d)e). Write r = (1+d)e/h. Then K = rA because K is on AM at the height of H."]
@view parallel [layers=main,k,cross,-q,-trueP,-ring,-target] [ask="From K = rA and E = (0,e), why is EK parallel to AC? How can that place K on ω?"] [note="K−E = (−dr,de) = (de/h)(A−C). Now ∠XKE = ∠XAC = ∠XFC = ∠XFE modulo 180°, hence K belongs to ω. K is on the right of H because 0 < r < 1. In the stated trapezoid J is to the left, so K and J are distinct."]
@view power [layers=main,k,-cross,q,-trueP,-ring,-target] [ask="Add Q. Which products at M come from the two circles, and what is MK/MA?"] [note="In (ABC), MA·MX = MB·MC = 1. In ω, MK·MX = ME·MQ. The second intersection Q lies below M by signed power. Since MK/MA = r, this gives MQ = r/e = (1+d)/h. Check the extra factor before guessing a circle through B and C."]
@view height [layers=main,k,-cross,q,trueP,-ring,-target] [ask="For a circle through B,C,Q the other vertical height is 1/MQ. Where does the line AC meet this vertical?"] [note="At height h/(1+d), exactly 1/MQ. Call this point P. Since MP·MQ = MB·MC and each pair straddles M, points C,P,B,Q are concyclic."]
@view angles [layers=main,k,cross,q,trueP,ring,-target] [ask="Which angles move ∠KJQ first to E and then to P? Use directed angles modulo 180°."] [note="On ω we get ∠KJQ = ∠KEQ. Because EK ∥ AC and EQ is vertical, ∠KEQ = ∠CPQ. The circle through C,P,B,Q now gives ∠CPQ = ∠CBQ."]
@view finish [layers=main,-k,-cross,q,trueP,-ring,target] [ask="Why do JQ and BQ have the same direction? Why is Q the meeting asked for?"] [note="JK ∥ BC, so ∠KJQ = ∠CBQ makes JQ and BQ parallel. They share Q, hence J,B,Q are collinear. We constructed Q on ME and ω, giving the required intersection."]
# A trapezoid determined by a circle through three intersections

B = (-4, 0)
C = (4, 0)
A = (-1.7, 5.2)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
M = midpoint(B, C) [label_angle=225]
u = circumcircle(A, B, C) [color=blue]
X = intersect(line(A, M), u, other(A))
ax = segment(A, X) [color=blue]
l = perp_bisector(B, C) [color=gray]
E = intersect(l, line(C, H))
F = intersect(u, line(C, H), other(C))
cf = segment(C, F) [color=gray]
ω = circumcircle(X, E, F) [color=teal, label="ω", label_angle=105, label_dist=11]
J = intersect(ω, parallel(H, line(B, C)), along(-))
quad = polygon(B, C, H, J) [color=purple]
jb = line(J, B) [color=purple, layers=target]

K = intersect(line(J, H), line(A, M)) [color=orange, layers=k]
jk = segment(J, K) [color=orange, layers=k]

sEK = segment(E, K) [color=orange, layers=cross]

Q = intersect(l, ω, other(E)) [color=purple, layers=q]
jq = segment(J, Q) [color=purple, layers=q]

P = intersect(l, line(A, C)) [color=blue, layers=trueP]

ring = circumcircle(C, P, B) [color=blue, layers=ring]

claim on(K, ω)
claim EK || AC
claim on(Q, jb)
