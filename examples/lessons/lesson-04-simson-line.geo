@version 1
@title "Simson line"
@layer feet [visible=false]
@layer third [visible=false]
@view point [layers=main,-feet,-third] [ask="Where are the feet of the perpendiculars from P to lines BC and CA?"] [note="Drag P along the blue circle, away from the vertices. Ask the class to point to each foot, extending a side if needed."]
@view projections [layers=main,feet,-third] [note="Drag P a short distance. D stays on line BC and E on line CA. Each orange segment meets its line at a right angle."]
@view predict [layers=main,feet,-third] [ask="Where will the foot on line AB lie relative to D and E?"] [note="Drag P slowly. Invite someone to sketch the line through D and E and predict where it meets line AB."]
@view alignment [layers=main,feet,third] [note="Drag P round the circle, avoiding the vertices. The three feet D, E and F stay on one line."]
A = (-2, 6)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
P = on(ω, 1, 3) [color=blue]
D = foot(P, B, C) [color=orange, layers=feet]
E = foot(P, C, A) [color=orange, layers=feet]
bc = line(B, C) [color=gray, dash=dashed, layers=feet]
ca = line(C, A) [color=gray, dash=dashed, layers=feet]
pd = segment(P, D) [color=orange, layers=feet]
pe = segment(P, E) [color=orange, layers=feet]
sd = mark_right(P, D, C) [layers=feet]
se = mark_right(P, E, A) [layers=feet]
F = foot(P, A, B) [color=orange, layers=third]
ab = line(A, B) [color=gray, dash=dashed, layers=third]
pf = segment(P, F) [color=orange, layers=third]
sf = mark_right(P, F, B) [layers=third]
s = line(D, E) [color=green, layers=third]
