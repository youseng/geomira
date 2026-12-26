@version 2
@writeup "## China TST 2015 P1\n\nAs shown in the figure, a circle $\\Gamma$ through vertex $A$ of $\\triangle ABC$ meets sides $AC,AB$ at $E,F$, respectively, and meets the circumcircle of $\\triangle ABC$ again at $P$. Prove that the reflection of $P$ in line $EF$ lies on line $BC$ if and only if $\\Gamma$ passes through the circumcenter $O$ of $\\triangle ABC$.\n"
@title "China TST 2015 P1 · Reflect twice and compare two similar triangles"
@layer goal [visible=true]
@layer centre [visible=false]
@layer mirror [visible=true]
@layer keys [visible=false]
@layer second [visible=false]
@layer comparison [visible=false]
@view first [layers=main,goal,-centre,mirror,-keys,-second,-comparison] [ask="The reflected point Q lies on BC exactly when it has equal distances to which two points?"] [note="Let H be the reflection of P in BC, and call the reflection in EF point Q, marked P′. Then BC is the perpendicular bisector of PH. The question asks for QP = QH. The drawing illustrates the equality case."]
@view compare [layers=main,-goal,centre,mirror,-keys,-second,-comparison] [ask="Let G be the centre of Γ. Turn the condition on O into an equality of the same shape."] [note="O lies on Γ exactly when GP = GO. So compare triangles PHQ and POG. They share P, and we would like H,O to correspond, just as Q,G should correspond."]
@view map [layers=main,-goal,centre,-mirror,keys,-second,-comparison] [ask="Which direct similarity fixing P sends the large circle to Γ? Track B first. Why must its image be F?"] [note="Take the spiral similarity sending O to G about P. It sends the circle centred at O through P to the circle centred at G through P. Since ∠PAB = ∠PAF, the directed central turns POB and PGF agree modulo 360°. Thus B goes to F."]
@view line [layers=main,-goal,centre,-mirror,keys,second,-comparison] [ask="Track C as well. The similarity generally moves A. Why does this cause no problem for the chord BC?"] [note="Likewise ∠PAC = ∠PAE gives C ↦ E. The image of BC is EF. We used A only to compare inscribed angles and never needed it to stay put."]
@view reflection [layers=main,-goal,-centre,mirror,-keys,second,-comparison] [ask="Where does H go? Try to answer using only distances to a line and perpendicularity."] [note="A similarity takes mirror images across a line to mirror images across its image. Since P stays fixed and BC goes to EF, H goes to Q. Thus the same rotation and scale take PO to PG and PH to PQ."]
@view reorder [layers=main,-goal,centre,mirror,-keys,-second,comparison] [ask="Why does a similarity taking O to G and H to Q give the correspondence O to H and G to Q that we actually wanted?"] [note="PG/PO = PQ/PH and the directed turns OPG and HPQ are equal. Hence triangles POG and PHQ are directly similar. Equivalently the two spiral similarities about P commute."]
@view finish [layers=main,goal,centre,mirror,-keys,-second,comparison] [ask="Which side equality transfers? Check both implications in one sentence."] [note="Q lies on BC exactly when QP = QH, exactly when GP = GO, exactly when O belongs to Γ. The two triangles can also be compared by the spiral map even if their vertices become collinear."]
@view domain [layers=main,goal,-centre,-mirror,keys,-second,-comparison] [ask="Why did we need the distinct intersections in the picture? What if an endpoint such as F = B were allowed?"] [note="Then P = B = H = Q and the perpendicular-bisector test disappears. For A = (0,3), B = (−3,0), C = (3,0), E = (1.5,1.5) and F = B, Γ has centre (−0.75,0.75) and misses O = (0,0). The intended configuration has E,F inside their sides."]
# Reflection in a chord joining two sides of a triangle
# Source: https://www.zyymat.com/2015-china-imo-team-selection-test-1.html
# Test 1, Day 1, Problem 1. English translation from Chinese.

A = (-1.3, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
E = on(segment(A, C), 43/100)
Γ = circumcircle(A, E, O) [color=teal, width=2, label="Γ"]
F = intersect(Γ, line(A, B), other(A))
P = intersect(Γ, ω, other(A))
ef = segment(E, F) [color=purple, width=2]
Q = reflect(P, line(E, F)) [color=purple, label="P'"]
pq = segment(P, Q) [dash=dashed, color=purple, layers=goal]

G = center(Γ) [color=teal, layers=centre]
go = segment(G, O) [color=orange, width=2, layers=centre]
gp = segment(G, P) [color=teal, layers=centre]
op = segment(O, P) [color=blue, layers=centre]

H = reflect(P, line(B, C)) [color=orange, layers=mirror]
ph = segment(P, H) [color=orange, dash=dashed, layers=mirror]
qh = segment(Q, H) [color=orange, width=2, layers=mirror]

pb = segment(P, B) [color=blue, layers=keys]
pf = segment(P, F) [color=teal, layers=keys]
ap = segment(A, P) [color=orange, dash=dashed, layers=keys]

pc = segment(P, C) [color=blue, layers=second]
pe = segment(P, E) [color=teal, layers=second]
bc = segment(B, C) [color=blue, width=2, layers=second]

one = polygon(P, O, G) [color=blue, layers=comparison]
two = polygon(P, H, Q) [color=orange, layers=comparison]

claim Q on line(B, C)
claim QP = QH
claim GP = GO
