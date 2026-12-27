@version 2
@writeup "## JOM 2024 P1\n\nConsider $\\triangle MAB$ with a right angle at $A$ and circumcircle $\\omega$. Take any chord $CD$ perpendicular to $AB$ such that $A, C, B, D, M$ lie on $\\omega$ in this order. Let $AC$ and $MD$ intersect at point $E$, and let $O$ be the circumcenter of $\\triangle EMC$. Show that if $J$ is the intersection of $BC$ and $OM$, then $JB = JM$.\n"
# Explore with C, M. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "JOM 2024 P1 · Transfer a turn between two circles"
@layer tangent [visible=false]
@layer chord [visible=false]
@layer base [visible=false]
@layer second [visible=false]
@layer goal [visible=false]
@view start [layers=main,-tangent,-chord,-base,-second,-goal] [ask="To prove JB=JM by angles, which two lines give the base angles of triangle JBM? How could a tangent at M help?"] [note="We want ∠(JM,MB)=∠(MB,BJ) as directed line angles modulo 180°. The first line is OM, a radius of circle EMC. Its perpendicular is the tangent at M, so it is natural to split the first turn at MD."]
@view small [layers=main,tangent,chord,-base,-second,-goal] [ask="Let t be the tangent at M to circle EMC. Which angle at C equals the turn from t to MD?"] [note="Since M,D,E lie on a line, the tangent–chord theorem gives ∠(t,MD)=∠MCE. The lines CE and CA coincide. The angle ∠MCA can now be transferred to B on the other circle."]
@view large [layers=main,-tangent,chord,base,-second,-goal] [ask="Chord MA gives ∠MCA=∠MBA. What is ∠(OM,MD), remembering the right angle from OM to t?"] [note="We get ∠(OM,MD)=90°+∠(MB,BA) modulo 180°. At this stage we still have to add the turn from MD to MB."]
@view second [layers=main,-tangent,-chord,base,second,-goal] [ask="On the large circle, which angle at C equals ∠DMB? What is special about the direction of CD?"] [note="Chord DB gives ∠DMB=∠DCB=∠(CD,CB). Since CD ⟂ AB, the turn from BA to CD cancels the extra 90° modulo 180°."]
@view combine [layers=main,tangent,chord,-base,second,-goal] [ask="Add 90°+∠(MB,BA) and ∠(CD,CB). Which single turn do they give?"] [note="The sum is ∠(MB,CB). It is also ∠(OM,MB). Using M,O,J and C,B,J collinear gives ∠JMB=∠MBJ modulo 180°. The two interior base angles are equal, hence JB=JM."]
@view check [layers=main,-tangent,-chord,-base,-second,goal] [ask="Which perpendicularity made the tangent method work? Would the calculation change if J were on an extension?"] [note="The right turn from the radius OM to the tangent cancels the right turn between BA and CD. All angle calculations use lines modulo 180°, so taking a point on an extension does not change them."]
# A chord perpendicular to a leg of a right triangle
# Source: https://artofproblemsolving.com/community/c6h3266328p30037318

A = (0, 0)
B = (8, 0)
M = on(perp(A, line(A, B)), 11/10)
abm = polygon(A, B, M)
a = mark_right(M, A, B)
ω = diameter_circle(M, B) [color=blue, label="ω"]
S = arc_midpoint(ω, A, B) [hidden]
C = on(arc(A,S,B), 264.7157888742383)
D = intersect(ω, perp(C, line(A, B)), other(C))
cd = segment(C, D) [color=blue]
d = mark_right(D, foot(C, A, B), B) [color=blue]
E = intersect(line(A, C), line(M, D))
ec = segment(E, C) [color=teal]
ed = segment(E, D) [color=teal]
u = circumcircle(E, M, C) [color=teal, dash=dashed]
O = center(u)
J = intersect(line(B, C), line(O, M))
jb = segment(J, B) [color=purple]
jm = segment(J, M) [color=purple]

t = tangent(M, u) [color=orange, label="t", label_angle=136, label_dist=26, layers=tangent]
mo = segment(M, O) [color=orange, layers=tangent]

mc = segment(M, C) [color=blue, layers=chord]
ac = segment(A, C) [color=teal, layers=chord]

mb = segment(M, B) [color=blue, width=2, layers=base]
ma = segment(M, A) [color=teal, width=2, layers=base]

md = segment(M, D) [color=blue, width=2, layers=second]
cb = segment(C, B) [color=teal, width=2, layers=second]

a1 = mark_angle(J, M, B) [color=purple, layers=goal]
a2 = mark_angle(M, B, J) [color=purple, layers=goal]

claim JB = JM
