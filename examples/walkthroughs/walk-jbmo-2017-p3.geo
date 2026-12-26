@version 2
@writeup "## JBMO 2017 P3\n\nLet $ABC$ be an acute triangle such that $AB \\neq AC$, with circumcircle $\\Gamma$ and circumcenter $O$. Let $M$ be the midpoint of $BC$ and $D$ be a point on $\\Gamma$ such that $AD \\perp BC$. Let $T$ be a point such that $BDCT$ is a parallelogram and $Q$ a point on the same side of $BC$ as $A$ such that\n\n$$\\angle BQM=\\angle BCA \\text { and } \\angle CQM=\\angle CBA$$\n\nLet the line $AO$ intersect $\\Gamma$ at $E, (E \\neq A)$ and let the circumcircle of $\\triangle ETQ$ intersect $\\Gamma$ at point $X \\neq E$. Prove that the points $A, M$, and $X$ are collinear.\n"
@title "JBMO 2017 P3 · A reflection identifies the second intersection"
@layer chord [visible=false]
@layer mirror [visible=false]
@layer arcs [visible=false]
@layer image [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-chord,-mirror,-arcs,-image,-goal] [ask="The segment AE is a diameter and AD is perpendicular to BC. What direction must DE have?"] [note="Thales gives ∠ADE = 90°, so DE ∥ BC. The points D and E are distinct since AB ≠ AC. The midpoint of chord DE therefore lies on the perpendicular bisector of BC, through O and M."]
@view step_2 [layers=main,chord,-mirror,-arcs,-image,-goal] [ask="D and E reflect into one another across OM. The parallelogram gives T opposite D about M. How are T and E related?"] [note="The half-turn about M is the composition of reflections in the two perpendicular lines OM and BC. Reflecting D in OM gives E, so reflecting E in BC gives T. This is why the two given constructions belong together."]
@view step_3 [layers=main,chord,mirror,-arcs,-image,-goal] [ask="Since E and T are mirror images across BC, why does reflection across BC preserve the circle ETQ?"] [note="Its centre lies on the perpendicular bisector of ET, which is BC. Hence the reflection of Q also belongs to the circle ETQ. To identify it with X, we need to put that reflection on Γ as well."]
@view step_4 [layers=main,-chord,mirror,arcs,-image,-goal] [ask="The given angles add to ∠BQC = 180° − ∠BAC. Why does the reflection of Q across BC belong to Γ?"] [note="M lies inside segment BC, so QM splits ∠BQC internally. The reflected angle remains 180° − ∠BAC and its vertex is opposite A across BC. Thus the reflected point lies on Γ. It differs from E since Q differs from T, so it is the second intersection X."]
@view step_5 [layers=main,-chord,-mirror,arcs,image,-goal] [ask="Now X is the reflection of Q. Why does ∠BXM equal ∠BXA?"] [note="Reflection fixes B and M, so ∠BXM = ∠BQM = ∠BCA. Since X is on the arc BC away from A, the points X and C see chord BA from the same side. Hence ∠BXA = ∠BCA as well."]
@view step_6 [layers=main,-chord,-mirror,-arcs,image,goal] [ask="Two angles at X agree. Why do rays XM and XA have to coincide?"] [note="M lies between B and C, so XM is inside ∠BXC. The point A is on the arc BC away from X, so XA lies inside that angle too. The two rays make the same angle with XB on the same side. Thus X,M,A are collinear. The second prescribed angle located the arc before the first one located the ray."]
# Two prescribed angles and a parallelogram across the base

A = (3, 4.8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ", label_angle=20, label_dist=7]
O = circumcenter(A, B, C)
M = midpoint(B, C) [label_angle=315]
D = intersect(Γ, perp(A, line(B, C)), other(A))
d = segment(A, D) [color=gray]
T = homothety(D, M, -1)
p = polygon(B, D, C, T) [color=teal]
V = intersect(perp_bisector(B, M), rotate(line(B, M), B, 90 - angle(B, C, A))) [hidden]
W = intersect(perp_bisector(C, M), rotate(line(C, M), C, angle(C, B, A) - 90)) [hidden]
Q = intersect(circle(V, M), circle(W, M), other(M))
b = segment(B, Q) [color=gray]
m = segment(Q, M) [color=gray]
c = segment(C, Q) [color=gray]
E = intersect(Γ, line(A, O), other(A))
e = segment(A, E)
ω = circumcircle(E, T, Q) [color=purple]
X = intersect(ω, Γ, other(E)) [label_angle=120, layers=image]

normal = line(O, M) [color=gray, dash=dashed, layers=chord]
dia_DE = segment(D, E) [color=orange, layers=chord]
dia_AD = segment(A, D) [color=orange, layers=chord]
r_ADE = mark_right(A, D, E) [color=teal, layers=chord]

pair_DT = segment(D, T) [color=orange, layers=mirror]
pair_ET = segment(E, T) [color=orange, layers=mirror]

arc_BQM = mark_angle(B, Q, M) [color=orange, layers=arcs]
arc_MQC = mark_angle(M, Q, C) [color=orange, layers=arcs]

img_QX = segment(Q, X) [color=orange, layers=image]
img_BX = segment(B, X) [color=orange, layers=image]
img_MX = segment(M, X) [color=orange, layers=image]

goal_AX = segment(A, X) [color=purple, layers=goal]
