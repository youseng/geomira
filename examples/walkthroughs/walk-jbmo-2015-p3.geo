@version 2
@writeup "## JBMO 2015 P3\n\nLet $ABC$ be an acute triangle. The lines $l_{1}$ and $l_{2}$ are perpendicular to $AB$ at the points $A$ and $B$, respectively. The perpendicular lines from the midpoint $M$ of $AB$ to the lines $AC$ and $BC$ intersect $l_{1}$ and $l_{2}$ at the points $E$ and $F$, respectively. If $D$ is the intersection point of the lines $EF$ and $MC$, prove that\n\n$$\\angle ADB=\\angle EMF.$$\n"
@title "JBMO 2015 P3 · A product from two perpendiculars"
@layer angles [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer pair [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-angles,-left,-right,-pair,-goal] [ask="The rays ME and MF are perpendicular to AC and BC. Why is ∠EMF the supplement of ∠ACB?"] [note="E and F are on the C side of AB since both base angles are acute. At M, the angles AME and FMB are 90° − A and 90° − B. Subtracting them from 180° gives ∠EMF = A + B. To find this sum at D, look for similarities involving MA and MB."]
@view step_2 [layers=main,angles,-left,-right,-pair,-goal] [ask="Use M as vector origin. Since ME is perpendicular to AC, which dot product equals E·C?"] [note="The equation E·(C − A) = 0 gives E·C = E·A. But AE is perpendicular to MA, so (E − A)·A = 0 and E·A = MA². Thus E·C = MA². This calculation used both perpendiculars at E."]
@view step_3 [layers=main,-angles,left,-right,-pair,-goal] [ask="Similarly F·C = MB² = MA². What equation describes every point on EF, including D?"] [note="Every point Z on EF is an affine combination of E and F, so Z·C = MA². In particular EF ⟂ MC, and D·C = MA². The positive sign shows that D lies on the ray MC."]
@view step_4 [layers=main,-angles,left,right,-pair,-goal] [ask="We have MD·MC = MA². Which similar triangles give an angle at D equal to ∠CAM?"] [note="Since MD/MA = MA/MC and the angle at M is common, MDA and MAC are similar. Thus ∠MDA = ∠MAC = ∠CAM. Also MC > MA since the acute vertex C lies outside the circle with diameter AB, so D is strictly between M and C."]
@view step_5 [layers=main,-angles,-left,right,pair,-goal] [ask="Now MD·MC = MB² as well. What is the angle on the other side of DM?"] [note="By the same SAS argument MDB and MBC are similar, hence ∠MDB = ∠MBC. Since M lies on segment AB, the ray DM splits ∠ADB internally."]
@view step_6 [layers=main,angles,-left,-right,pair,goal] [ask="Adding gives ∠ADB = A + B = ∠EMF. Which fact about M made both similarities work?"] [note="It was MA = MB. The two dot products for E and F consequently agreed, forcing a single distance product at D. Without the midpoint, the two perpendicular constructions would no longer produce the same equation."]
# Perpendiculars through the midpoint and the endpoints

A = (-4, 0)
B = (4, 0)
C = (-1.2, 5.1)
abc = polygon(A, B, C)
l_1 = perp(A, line(A, B)) [color=gray, label="l_1"]
l_2 = perp(B, line(A, B)) [color=gray, label="l_2"]
M = midpoint(A, B)
E = intersect(l_1, perp(M, line(A, C)))
F = intersect(l_2, perp(M, line(B, C)))
a = segment(M, E) [color=blue]
b = segment(M, F) [color=blue]
e = segment(E, F) [color=teal]
m = segment(M, C) [color=teal]
D = intersect(e, m)
h = segment(A, D) [color=purple]
g = segment(B, D) [color=purple]

a_AME = mark_angle(A, M, E) [color=orange, layers=angles]
a_FMB = mark_angle(F, M, B) [color=orange, layers=angles]

one_MA = segment(M, A) [color=orange, layers=left]
one_AE = segment(A, E) [color=orange, layers=left]
one_ME = segment(M, E) [color=orange, layers=left]
one_AC = segment(A, C) [color=orange, layers=left]
r_MAE = mark_right(M, A, E) [color=teal, layers=left]

two_MB = segment(M, B) [color=teal, layers=right]
two_BF = segment(B, F) [color=teal, layers=right]
two_MF = segment(M, F) [color=teal, layers=right]
two_BC = segment(B, C) [color=teal, layers=right]
r_MBF = mark_right(M, B, F) [color=teal, layers=right]

sim_MD = segment(M, D) [color=orange, layers=pair]
sim_DA = segment(D, A) [color=orange, layers=pair]
sim_CA = segment(C, A) [color=orange, layers=pair]
r_MDE = mark_right(M, D, E) [color=teal, layers=pair]

end_DB = segment(D, B) [color=teal, layers=goal]
end_CB = segment(C, B) [color=teal, layers=goal]
gt_ADB = mark_angle(A, D, B) [color=purple, layers=goal]
gt_EMF = mark_angle(E, M, F) [color=purple, layers=goal]
