@version 2
@writeup "## ISL 2010 G5\n\nLet $ABCDE$ be a convex pentagon such that $BC\\parallel AE$, $AB=BC+AE$, and $\\angle ABC=\\angle CDE$. Let $M$ be the midpoint of $CE$, and let $O$ be the circumcenter of triangle $BCD$. Given that $\\angle DMO=90^\\circ$, prove that $2\\angle BDA=\\angle CDE$.\n"
@title "ISL 2010 G5 · Complete a parallelogram and turn it over"
@layer parallel [visible=false]
@layer turn [visible=false]
@layer angles [visible=false]
@layer circle [visible=false]
@view read [layers=main,-parallel,-turn,-angles,-circle] [ask="Keep the given position of D. How can you turn AB = AE + BC into an isosceles triangle and a parallelogram at once?"] [note="Place T beyond E on ray AE with AT = AB. The remaining segment ET has length BC in the same direction by convexity. Thus BCTE is a parallelogram. Look at its diagonals."]
@view extend [layers=main,parallel,-turn,-angles,-circle] [ask="M bisects BT as well as CE. Why does BT bisect ∠ABC? Which new angle is already half of our target?"] [note="AB = AT gives ∠ABT = ∠BTA. Parallelism gives ∠BTA = ∠TBC. Thus ∠ATB = ∠ABC/2. If A,B,D,T are cyclic, the chord AB would transfer this angle to D."]
@view turn [layers=main,parallel,turn,-angles,-circle] [ask="Reflect D in M to K. Why is K on the circle through B,C,D? What happens to the angle BKC under this half-turn?"] [note="OM ⟂ DM and M bisects DK, so OD = OK. Since O is the circumcentre of BCD, the circle also contains K. The half-turn takes B to T, C to E and K to D, turning ∠BKC into ∠TDE."]
@view chord [layers=main,-parallel,turn,angles,-circle] [ask="Compare ∠BKC with ∠BDC. Can you now replace ∠EDT in the angle between DB and DT?"] [note="Use line angles modulo 180°. The chord BC gives (KB,KC) = (DB,DC), and the half-turn gives (DT,DE) = (KB,KC). Thus (DB,DT) = (DB,DE) − (DT,DE) = (DC,DE)."]
@view cyclic [layers=main,parallel,-turn,angles,circle] [ask="The angle between DB and DT matches ∠CDE, hence ∠ABC. Why does this put A,B,D,T on one circle?"] [note="In ordinary angles ∠BDT = ∠CDE = ∠ABC = 180° − ∠BAT. Equivalently, with directed angles and the common orientation of the convex pentagon, (DC,DE) = (BA,BC) = (AB,AT). This is the cyclicity test on chord BT."]
@view finish [layers=main,parallel,-turn,-angles,circle] [ask="Move the angle on chord AB from T to D. What two jobs did the extension from E do?"] [note="A,B,D,T cyclic gives ∠BDA = ∠BTA. D and T lie on the same side of AB by convexity and the ray AT. The extension created the angle bisector BT and also gave the second diagonal through M, enabling the half-turn."]
# A pentagon with parallel sides and a right angle

A = (0, 0)
E = (3, 0)
B = rotate((8, 0), A, 70)
C = translate(B, A, homothety(E, A, (dist(A, B)-dist(A, E))/dist(A, E)))
M = midpoint(C, E)
# D is a numerical placement. Recheck after dragging.
# Guided lesson for isl-2010-g5
# Move D such that angle(A, B, C) = angle(C, D, E) and angle(D, M, O) = 90
D = (8.70119457356614, 4.12121612918193)
q = polygon(A, B, C, D, E)
O = circumcenter(B, C, D)
s_1 = segment(C, E) [color=teal]
s_2 = segment(D, M) [color=teal]
s_3 = segment(M, O) [color=teal]
s_4 = segment(B, D) [color=blue]
s_5 = segment(A, D) [color=blue]

T = reflect(B, M) [layers=parallel]
at = segment(A, T) [color=orange, layers=parallel]
bt = segment(B, T) [color=orange, layers=parallel]
ct = segment(C, T) [color=orange, layers=parallel]
be = segment(B, E) [color=orange, layers=parallel]

K = reflect(D, M) [layers=turn]
w = circle(O, D) [color=purple, dash=dashed, layers=turn]
dk = segment(D, K) [color=purple, layers=turn]
kb = segment(K, B) [color=blue, layers=turn]
kc = segment(K, C) [color=blue, layers=turn]

dt = segment(D, T) [color=blue, layers=angles]
de = segment(D, E) [color=blue, layers=angles]
dc = segment(D, C) [color=blue, layers=angles]

goal = circumcircle(A, B, T) [color=orange, layers=circle]
dt2 = segment(D, T) [color=orange, layers=circle]
adb = mark_angle(B, D, A) [color=orange, layers=circle]
atb = mark_angle(B, T, A) [color=orange, layers=circle]

claim AT = AB
claim on(K, w)
claim on(D, goal)
claim ∠BDA = ∠(C, D, incenter(C, D, E))
