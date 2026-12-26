@version 2
@writeup "## USA TSTST 2019 P2\n\nLet $ABC$ be an acute triangle with circumcircle $\\Omega$ and orthocenter $H$. Points $D$ and $E$ lie on segments $AB$ and $AC$ respectively, such that $AD=AE$. The lines through $B$ and $C$ parallel to $\\overline{DE}$ intersect $\\Omega$ again at $P$ and $Q$, respectively. Denote by $\\omega$ the circumcircle of $\\triangle ADE$.\n\n(a) Show that lines $PE$ and $QD$ meet on $\\omega$.\n\n(b) Prove that if $\\omega$ passes through $H$, then lines $PD$ and $QE$ meet on $\\omega$ as well.\n"
@title "USA TSTST 2019 P2 · Use two reflections after a common chord"
@layer setup [visible=true]
@layer given [visible=false]
@layer common [visible=false]
@layer result [visible=false]
@layer link [visible=false]
@layer axis [visible=false]
@layer left [visible=false]
@view read [layers=main,setup,-given,-common,-result,-link,-axis,-left] [ask="To locate PE∩QD, look for a second common point X of the circles. What angle does chord AP subtend at Q?"] [note="Use directed angles modulo 180°. Since BP∥DE, ∠AQP=∠ABP=∠ADE. Similarly ∠APQ=∠ACQ=∠AED. These two equalities let us test the two lines separately."]
@view chord [layers=main,setup,-given,common,-result,-link,-axis,-left] [ask="At X, the angles subtended by AP and AE both equal ∠ADE. Which three points are collinear?"] [note="∠AXP=∠AQP=∠ADE=∠AXE, giving P,X,E collinear. Likewise ∠AXQ=∠APQ=∠AED=∠AXD. Thus X is on both PE and QD, proving (a). If AB=AC then P=C,Q=B and the lines meet at A directly."]
@view second [layers=main,-setup,given,-common,-result,-link,axis,-left] [ask="Now H lies on ω. Reflect H across the bisector at A to Y. Why is Y a natural candidate for PD∩QE?"] [note="The reflection swaps D,E and preserves ω. Hence Y lies on ω and ∠YDE=∠YAE=∠BAH. We need this last angle to equal ∠PDE. A reflection across AB will let us read it on Ω."]
@view side [layers=main,-setup,given,-common,-result,-link,-axis,left] [ask="Reflect H across AB to L. Why is L on Ω, and how can we split ∠CLD into two angles at H?"] [note="The reflected orthocentre is on Ω because ∠AHB=180°−∠ACB. Also C,H,L are collinear. Reflection gives ∠CLD=∠DHL=∠DHA+∠AHL."]
@view chase [layers=main,-setup,given,-common,-result,link,-axis,left] [ask="In ∠CLD=∠DHA+∠AHL the terms are ∠ADE and ∠CBA. Why must D,L,P be collinear?"] [note="By cyclicity and AD=AE, ∠DHA=∠DEA=∠ADE. The altitudes give ∠AHL=∠CBA. Thus ∠CLD=∠ABP+∠CBA=∠CBP=∠CLP, as required."]
@view turn [layers=main,-setup,given,-common,-result,link,axis,left] [ask="Now D,L,P are collinear. Compare ∠PDE with ∠LAB. How does the second reflection bring us back to Y?"] [note="∠PDE=∠DPB=∠LPB=∠LAB=∠BAH. This is ∠YDE, so P,D,Y are collinear. Exchanging B,C gives Q,E,Y collinear as well."]
@view check [layers=main,-setup,given,-common,result,link,axis,-left] [ask="We have Y on both lines and on ω. What happens to the reflected point when AB=AC?"] [note="The reflection fixes H, so Y=H. Indeed ω then has diameter AH, making D and E the altitude feet from C and B. The ordinary argument uses distinct auxiliary points. Any isolated coincidences follow by continuity of the two collinearities where the given lines exist."]
# Two pairs of intersections from equal segments
# Source: https://web.evanchen.cc/exams/TSTST-2019.pdf

A = (-1.75, 7.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=gray, label="Ω"]
H = orthocenter(A, B, C) [layers=given]
U = intersect(bisector(B, A, C), perp_bisector(A, H)) [hidden]
ω = circle(U, A) [color=teal, label="ω"]
D = intersect(ω, line(A, B), other(A))
E = intersect(ω, line(A, C), other(A))
de = segment(D, E)
P = intersect(parallel(B, line(D, E)), Ω, other(B))
Q = intersect(parallel(C, line(D, E)), Ω, other(C))
bp = segment(B, P) [color=gray, layers=setup]
cq = segment(C, Q) [color=gray, layers=setup]
pe = line(P, E) [color=blue, layers=common]
qd = line(Q, D) [color=blue, layers=common]
X = intersect(Ω, ω, other(A)) [color=blue, layers=common]
claim on(X, pe)
claim on(X, qd)
pd = line(P, D) [color=purple, layers=link]
qe = line(Q, E) [color=purple, layers=result]

bis = bisector(B, A, C) [color=orange, dash=dashed, layers=axis]
Y = reflect(H, bis) [color=purple, layers=axis]
hy = segment(H, Y) [color=purple, layers=axis]
claim on(Y, ω)
claim collinear(P, D, Y)
claim collinear(Q, E, Y)

L = reflect(H, line(A, B)) [color=orange, layers=left]
cl = segment(C, L) [color=orange, layers=left]
ld = segment(L, D) [color=orange, layers=left]
hl = segment(H, D) [color=teal, layers=left]
claim on(L, Ω)
claim collinear(L, D, P)
