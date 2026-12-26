@version 2
@writeup "## ISL 2017 G1\n\nLet $ABCDE$ be a convex pentagon such that $AB=BC=CD$, $\\angle EAB=\\angle BCD$, and $\\angle EDC=\\angle CBA$.\n\nProve that the perpendicular line from $E$ to $BC$ and the line segments $AC$ and $BD$ are concurrent.\n"
@title "ISL 2017 G1 · Finding the triangle behind two diagonals"
@layer frame [visible=false]
@layer meet [visible=false]
@layer sides [visible=false]
@layer axis [visible=false]
@layer result [visible=false]
@view start [layers=main,-frame,-meet,-sides,-axis,-result] [ask="Call the diagonal intersection H. If AC and BD were altitudes from C and B, where would the third vertex I lie?"] [note="An altitude through C asks for BI perpendicular to AC. Likewise we need CI perpendicular to BD. The three equal sides let us locate both of these lines as perpendicular bisectors."]
@view bisect [layers=main,frame,-meet,-sides,-axis,-result] [ask="AB = BC and BC = CD put B and C on the two perpendicular bisectors. Where do they meet relative to the base BC?"] [note="Let β and γ be the interior angles at B and C. The two bisectors are also the internal angle bisectors there, by the two isosceles triangles. Since β/2 + γ/2 < 180°, their inward rays meet at I."]
@view altitudes [layers=main,frame,meet,-sides,-axis,-result] [ask="H is the orthocenter of BIC. We need E on the altitude through I. What do the mirrors BI and CI say about IA and ID?"] [note="Reflect triangle BIC across BI. The image of C is A, so ∠BAI = ∠BCI = γ/2. Reflection across CI sends B to D, giving ∠CDI = ∠CBI = β/2. This suggests testing the angle bisectors at A and D."]
@view bisectors [layers=main,frame,-meet,sides,-axis,-result] [ask="Let β,γ be the angles at B,C. If ∠BAI = γ/2 and ∠CDI = β/2, why must EI bisect the angle at E?"] [note="I lies on the inward side of AB and CD by construction. The given angles γ and β at A and D make AI and DI internal bisectors too. So the perpendicular distances from I to EA, AB, BC, CD and DE all agree. I is on the inward side of EA and DE as well, hence on the internal bisector at E."]
@view directions [layers=main,-frame,-meet,sides,axis,-result] [ask="Take BC horizontal. In what directions do AE and DE point, using only β and γ?"] [note="Orient the figure with A above BC. Ray BA has direction β and the turn from AB to AE gives AE direction β + γ − 180°. Ray CD has direction 180° − γ, so DE points at 360° − γ − β. Their sum is 180°. Also 180° < β + γ < 270° since the pentagon angle at E is 540° − 2(β + γ). Thus the two upward rays mirror each other across the vertical."]
@view finish [layers=main,frame,meet,-sides,axis,result] [ask="EI is vertical. Why does that put E on the required line, and is H inside the pentagon?"] [note="The altitude of BIC through I is the unique line through I perpendicular to BC. It contains H and, by the angle bisector at E, also E. Convexity puts H on both diagonal segments."]
# Three equal sides in a pentagon

B = (-3, 0)
C = (3, 0)
beta = param(107, 126, 116)
A = rotate(C, B, beta)
gamma = param(96, 113, 103)
D = rotate(B, C, -gamma)
E = intersect(rotate(ray(A, B), A, angle(B, C, D)), rotate(ray(D, C), D, -angle(C, B, A)))
q = polygon(A, B, C, D, E)
s_1 = segment(A, C) [color=blue]
s_2 = segment(B, D) [color=blue]
m = perp(E, line(B, C)) [color=teal, layers=result]

I = intersect(perp_bisector(A, C), perp_bisector(B, D)) [color=orange, layers=frame]
bi = segment(B, I) [color=orange, layers=frame]
ci = segment(C, I) [color=orange, layers=frame]

H = intersect(s_1, s_2) [color=purple, layers=meet]

ia = segment(I, A) [color=orange, layers=sides]
id = segment(I, D) [color=orange, layers=sides]

ei = segment(E, I) [color=teal, width=2, layers=axis]
