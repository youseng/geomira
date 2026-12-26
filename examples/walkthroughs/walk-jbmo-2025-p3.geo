@version 2
@writeup "## JBMO 2025 P3\n\nLet $ABC$ be a right-angled triangle with $\\angle A = 90^\\circ$, let $D$ be the foot of the altitude from $A$ to $BC$, and let $E$ be the midpoint of $DC$. The circumcircle of $ABD$ intersects $AE$ again at point $F$. Let $X$ be the intersection of the lines $AB$ and $DF$. Prove that $XD = XC$.\n"
@title "JBMO 2025 P3 · An orthocentre halfway up the altitude"
@layer feet [visible=false]
@layer centre [visible=false]
@layer concurrent [visible=false]
@layer ratios [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-feet,-centre,-concurrent,-ratios,-goal] [ask="Because E bisects DC, what parallel would show XD = XC? Which right angle on the circle might help?"] [note="If XE ∥ AD then XE is the perpendicular bisector of DC. The circle through A,B,D has diameter AB since AD ⟂ DB. Therefore BF ⟂ AF, and F lies on AE. This gives a second altitude in triangle ABE."]
@view step_2 [layers=main,feet,-centre,-concurrent,-ratios,-goal] [ask="AD and BF are altitudes in ABE. Let H be their intersection. Why is EH parallel to AC?"] [note="H is the orthocentre of ABE, so EH ⟂ AB. The given right angle at A gives AC ⟂ AB, hence EH ∥ AC. We have a midpoint waiting on the side DC of triangle DAC."]
@view step_3 [layers=main,feet,centre,-concurrent,-ratios,-goal] [ask="E bisects DC and EH ∥ AC. What does this say about H, and which three lines through F now look useful?"] [note="By the midpoint theorem H bisects DA. In triangle ABD the lines AE, BH and DX concur at F. The midpoint makes one ratio equal to 1, so Ceva will compare the other two ratios."]
@view step_4 [layers=main,-feet,centre,concurrent,-ratios,-goal] [ask="E lies beyond D on BD. Where does X lie on AB, and how does Ceva relate AX/BX to DE/BE?"] [note="Use directed lengths in Ceva for triangle ABD. The product (AX/XB)(BE/ED)(DH/HA) is 1. Since H is the midpoint and E is beyond D, BE/ED is negative while DH/HA is 1. Thus X lies outside AB. Returning to lengths gives AX/BX = DE/BE < 1, so the nearer endpoint is A and X is beyond A."]
@view step_5 [layers=main,-feet,centre,concurrent,ratios,-goal] [ask="Subtract the equal ratios AX/BX and DE/BE from 1. Which parallel now follows?"] [note="Since the orders are B,A,X and B,D,E, we get BA/BX = BD/BE. Triangles BAD and BXE are similar, or equivalently the converse proportionality theorem gives AD ∥ XE."]
@view step_6 [layers=main,-feet,-centre,-concurrent,ratios,goal] [ask="We have XE ∥ AD. How does the midpoint on the original hypotenuse finish the problem?"] [note="AD is perpendicular to BC, hence XE ⟂ DC. Since ED = EC, X lies on the perpendicular bisector of DC and XD = XC. The original midpoint did two jobs, locating H first and giving the final perpendicular bisector."]
# A midpoint on the hypotenuse and a second intersection

A = (0, 0)
B = (-4, 0)
leg = perp(A, line(A, B)) [color=gray, dash=dashed]
C = on(leg, -37/40)
abc = polygon(A, B, C)
D = foot(A, B, C)
h = segment(A, D) [color=gray]
E = midpoint(D, C)
ω = circumcircle(A, B, D) [color=blue]
F = intersect(ω, line(A, E), other(A))
e = segment(A, E) [color=teal]
X = intersect(line(A, B), line(D, F))
b = segment(A, X)
x = segment(D, X) [color=purple]
c = segment(C, X) [color=purple]

ft_BF = segment(B, F) [color=orange, layers=feet]
ft_AD = segment(A, D) [color=orange, layers=feet]
r_BFA = mark_right(B, F, A) [color=teal, layers=feet]
r_ADB = mark_right(A, D, B) [color=teal, layers=feet]

H = intersect(line(B, F), line(A, D)) [color=teal, layers=centre]
mid_EH = segment(E, H) [color=teal, layers=centre]
mid_AC = segment(A, C) [color=teal, layers=centre]

cev_DX = segment(D, X) [color=orange, layers=concurrent]
cev_AE = segment(A, E) [color=orange, layers=concurrent]
cev_BH = segment(B, H) [color=orange, layers=concurrent]

side_BA = segment(B, A) [color=purple, layers=ratios]
side_AX = segment(A, X) [color=purple, layers=ratios]
side_BD = segment(B, D) [color=purple, layers=ratios]
side_DE = segment(D, E) [color=purple, layers=ratios]

end_XE = segment(X, E) [color=orange, layers=goal]
end_XC = segment(X, C) [color=orange, layers=goal]
end_XD = segment(X, D) [color=orange, layers=goal]
r_XED = mark_right(X, E, D) [color=teal, layers=goal]
