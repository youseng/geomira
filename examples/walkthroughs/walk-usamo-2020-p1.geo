@version 2
@writeup "## USOMO 2020 P1\n\nLet $ABC$ be a fixed acute triangle inscribed in a circle $\\omega$ with center $O$. A variable point $X$ is chosen on minor arc $AB$ of $\\omega$, and segments $CX$ and $AB$ meet at $D$. Denote by $O_1$ and $O_2$ the circumcenters of triangles $ADX$ and $BDX$, respectively. Determine all points $X$ for which the area of triangle $OO_1O_2$ is minimized.\n"
@title "USOMO 2020 P1 · Minimize a base and its height together"
@layer altitude [visible=false]
@layer feet [visible=false]
@layer area [visible=false]
@layer best [visible=false]
@layer sample [visible=false]
@layer moving [visible=true]
@view start [layers=main,-altitude,-feet,-area,-best,-sample,moving] [ask="Both new circumcircles contain D and X. If H bisects DX and K bisects CX, what is the altitude from O to O₁O₂?"] [note="O₁ and O₂ lie on the perpendicular bisector of DX, and O lies on the perpendicular bisector of CX. Those two lines are parallel. Their separation is HK = CD/2, since H,K bisect two segments with a common endpoint X on line CX."]
@view height [layers=main,altitude,-feet,-area,-best,-sample,moving] [ask="Let h be the fixed distance from C to AB. How small can HK = CD/2 be?"] [note="D is on AB, so CD ≥ h. Thus the height is at least h/2, with equality exactly when CX ⟂ AB. We must still control the moving base O₁O₂."]
@view feet [layers=main,altitude,feet,-area,-best,-sample,moving] [ask="Project O₁,O₂ onto AB. Where do the feet U,V fall?"] [note="O₁ is equidistant from A,D, so U bisects AD. Similarly V bisects DB. Hence UV = AB/2, independent of D. Projection cannot increase length, so O₁O₂ ≥ AB/2."]
@view bound [layers=main,-altitude,feet,area,-best,-sample,moving] [ask="Equality in the base bound requires O₁O₂ ∥ AB. Does that match the condition for equality in the height bound?"] [note="Yes. The line O₁O₂ is perpendicular to CX. Both lower bounds are attained precisely when CX is perpendicular to AB, and the area is then (1/2)(AB/2)(h/2) = AB·h/8."]
@view choose [layers=main,-altitude,-feet,-area,best,-sample,-moving] [ask="Let R be the foot from C to AB. Which X realizes the minimum, and why is it allowed?"] [note="Since ABC is acute, R lies inside AB. Ray CR exits the circumcircle on the arc AB opposite C. That arc measures 2∠ACB < 180°, so it is the minor arc. The second intersection X′ on this ray is the unique minimizing choice."]
@view check [layers=main,-altitude,-feet,-area,best,sample,-moving] [ask="For X′ the projected base equals its actual length. How does the minimum compare with the area of ABC?"] [note="The original area is AB·h/2, so the minimum is one quarter of that area. Endpoints A and B do not define the prescribed pair of circles. There are no other equality cases."]
# Three circumcenters and a moving point on the minor arc
# Source: https://web.evanchen.cc/exams/USAMO-2020-notes.pdf#page=2

A = (-4, 0)
B = (4, 0)
C = (-1.8, 5.8)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
ω = circle(O, A) [color=gray, label="ω"]
X = on(ω, -86) [layers=moving]
cx = segment(C, X) [color=gray, layers=moving]
D = intersect(cx, segment(A, B)) [label_angle=210, layers=moving]
u = circumcircle(A, D, X) [color=teal, layers=moving]
v = circumcircle(B, D, X) [color=blue, layers=moving]
O_1 = center(u) [layers=moving]
O_2 = center(v) [label_angle=230, label_dist=9, layers=moving]
t = polygon(O, O_1, O_2) [color=purple, layers=moving]
# Keep X on the minor arc AB.

H = midpoint(D, X) [color=orange, layers=altitude]
K = midpoint(C, X) [color=orange, layers=altitude]
bas = line(O_1, O_2) [color=orange, layers=altitude]
other = parallel(O, bas) [color=orange, dash=dashed, layers=altitude]
hk = segment(H, K) [color=orange, width=2, layers=altitude]

U = foot(O_1, A, B) [color=purple, layers=feet]
V = foot(O_2, A, B) [color=purple, layers=feet]
a1 = segment(O_1, U) [color=purple, dash=dashed, layers=feet]
a2 = segment(O_2, V) [color=purple, dash=dashed, layers=feet]
uv = segment(U, V) [color=purple, layers=feet]

ox = segment(O, foot(O, line(O_1, O_2))) [color=orange, width=2, layers=area]

R = foot(C, A, B) [color=orange, layers=best]
X' = intersect(ω, line(C, R), other(C)) [color=orange, layers=best]
cr = segment(C, X') [color=orange, layers=best]
right = mark_right(C, R, B) [color=orange, layers=best]

P = circumcenter(A, R, X') [label="O₁′", color=blue, layers=sample]
Q = circumcenter(B, R, X') [label="O₂′", color=blue, layers=sample]
demo = polygon(O, P, Q) [color=orange, layers=sample]
