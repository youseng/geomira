@version 2
@writeup "## ISL 2012 G3\n\nIn an acute triangle $ABC$ the points $D$, $E$ and $F$ are the feet of the altitudes through $A$, $B$ and $C$ respectively. The incenters of the triangles $AEF$ and $BDF$ are $I_1$ and $I_2$ respectively; the circumcenters of the triangles $ACI_1$ and $BCI_2$ are $O_1$ and $O_2$ respectively.\n\nProve that $I_1I_2$ and $O_1O_2$ are parallel.\n"
@title "ISL 2012 G3 · One power calculation and two projections"
@layer feet [visible=true]
@layer base [visible=false]
@layer arms [visible=false]
@layer circles [visible=false]
@layer axis [visible=false]
@layer projection [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,feet,-base,-arms,-circles,-axis,-projection,-goal] [ask="Call the incenter of ABC I. Where do I₁ and I₂ lie relative to AI and BI? Which smaller triangles are similar to ABC?"] [note="The angles at A and B of AEF and BDF are the full angles of ABC there. Thus I₁ lies on the internal bisector AI and I₂ lies on BI. Because E and F are the feet of altitudes, right triangles at E and F will give the two scale factors."]
@view step_2 [layers=main,feet,base,-arms,-circles,-axis,-projection,-goal] [ask="AE/AB = AF/AC = cos A. What does that tell us about AI₁? What is the corresponding formula at B?"] [note="By the common angle at A, triangles AEF and ABC are similar with scale cos A. Their incenters correspond, so AI₁ = AI cos A. Likewise BI₂ = BI cos B. The angles are acute, hence I₁ lies between A and I and I₂ lies between B and I."]
@view step_3 [layers=main,-feet,-base,arms,-circles,-axis,-projection,-goal] [ask="We have II₁ = IA(1 − cos A). Write r for the inradius of ABC. How does IA·II₁ simplify?"] [note="Since IA sin(A/2) = r, we obtain IA·II₁ = 2 IA² sin²(A/2) = 2r². Similarly IB·II₂ = 2r². These are the powers of I in the two given circles, from their secants through A and B."]
@view step_4 [layers=main,-feet,-base,arms,circles,axis,-projection,-goal] [ask="I has equal power in both circles. Which line is their radical axis, and how is it related to O₁O₂?"] [note="C already lies on both circles. Thus the radical axis is CI, perpendicular to the line of centers O₁O₂. The circles are distinct since a common circle would contain A,B,C and the interior point I₁. It remains to show I₁I₂ ⟂ CI."]
@view step_5 [layers=main,-feet,-base,-arms,-circles,axis,projection,-goal] [ask="Project II₁ and II₂ onto the ray from C through I, using that direction for signed lengths. What are the projections?"] [note="The two lengths are II₁ = 2r sin(A/2) and II₂ = 2r sin(B/2). The angle from ray IA to the continuation of CI beyond I is 90° − B/2 since ∠AIC = 90° + B/2. Thus the first projection is 2r sin(A/2) sin(B/2). Swapping A and B gives exactly the same value for the second."]
@view step_6 [layers=main,-feet,-base,-arms,circles,axis,projection,goal] [ask="The two feet coincide at Q on CI. Why are I₁I₂ and O₁O₂ parallel, and which factor appeared twice?"] [note="Equal projections give I₁I₂ ⟂ CI. The radical axis already gave O₁O₂ ⟂ CI, proving parallelism. The same half-angle identity first made the two powers equal and then turned the projections into a symmetric product."]
# Two incentres in an orthic configuration

A = (1.2, 7.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C) [layers=feet]
E = foot(B, C, A) [layers=feet]
F = foot(C, A, B) [label_angle=75, label_dist=8, layers=feet]
s_1 = segment(A, D) [color=gray, dash=dashed, layers=feet]
s_2 = segment(B, E) [color=gray, dash=dashed, layers=feet]
s_3 = segment(C, F) [color=gray, dash=dashed, layers=feet]
s_4 = segment(E, F) [color=gray, layers=feet]
s_5 = segment(D, F) [color=gray, layers=feet]
I = incenter(A, B, C) [color=orange, label_angle=0, label_dist=6, layers=base,arms,axis]
I_1 = incenter(A, E, F) [color=blue]
I_2 = incenter(B, D, F) [color=teal, label_angle=160, label_dist=6]
O_1 = circumcenter(A, C, I_1) [color=blue, layers=circles]
O_2 = circumcenter(B, C, I_2) [color=teal, layers=circles]
u = circumcircle(A, C, I_1) [color=blue, dash=dashed, layers=circles]
v = circumcircle(B, C, I_2) [color=teal, dash=dashed, layers=circles]
s_6 = segment(I_1, I_2) [color=purple, layers=goal]
s_7 = segment(O_1, O_2) [color=purple, layers=circles]

triangle1 = polygon(A, E, F) [color=blue, layers=base]
triangle2 = polygon(B, D, F) [color=teal, layers=base]

ai = segment(A, I) [color=blue, layers=arms]
bi = segment(B, I) [color=teal, layers=arms]
ri = segment(I, foot(I, A, B)) [color=orange, layers=arms]

ci = line(C, I) [color=orange, layers=axis]

Q = foot(I_1, C, I) [color=orange, label_angle=142, label_dist=7, layers=projection]
u1 = segment(I, I_1) [color=blue, layers=projection]
u2 = segment(I, I_2) [color=teal, layers=projection]
qy = segment(Q, I_2) [color=teal, layers=projection]
qx = segment(Q, I_1) [color=blue, layers=projection]
