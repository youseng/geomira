@version 2
@writeup "## USAMO 2025 P4\n\nLet $H$ be the orthocenter of acute triangle $ABC$, let $F$ be the foot of the altitude from $C$ to $AB$, and let $P$ be the reflection of $H$ across $BC$. Suppose that the circumcircle of triangle $AFP$ intersects line $BC$ at two distinct points $X$ and $Y$. Prove that $C$ is the midpoint of $XY$.\n"
@title "USAMO 2025 P4 · A second reflection finds a diameter"
@layer axis [visible=false]
@layer reflection [visible=false]
@layer diam [visible=false]
@layer result [visible=false]
@view start [layers=main,-axis,-reflection,-diam,-result] [ask="The chord XY lies on BC. Where must the center of (AFP) lie for C to bisect that chord?"] [note="The perpendicular through C to BC must pass through the center. Since AF ⟂ FC, the diameter from A has its other endpoint on FC. We can try to locate that endpoint by using H, which already lies on FC."]
@view reflect [layers=main,axis,-reflection,-diam,-result] [ask="A,H,P are collinear and AH ⟂ BC. Reflect H in the point C to get V. Which line through V is parallel to BC?"] [note="The point C bisects HV. If R is the foot of H on BC, it bisects HP by reflection. The midpoint theorem in HPV gives PV ∥ RC, hence PV ∥ BC. In particular A,H,P lie on the altitude perpendicular to BC."]
@view right [layers=main,axis,reflection,-diam,-result] [ask="Now AP ⟂ PV. What second right angle puts F on the circle of diameter AV?"] [note="A,F lie on AB, while F,V lie on the perpendicular altitude CF. Thus ∠AFV = 90°, unless F = V when membership is immediate. Since ∠APV = 90°, the diameter circle is exactly (AFP)."]
@view center [layers=main,-axis,reflection,diam,-result] [ask="Let O bisect AV. Which triangle has CO as a midline?"] [note="In triangle AHV, O and C bisect AV and HV. Thus CO ∥ AH, perpendicular to BC. If the midpoints coincided, we would already have C as the center."]
@view finish [layers=main,-axis,reflection,diam,result] [ask="Why does the perpendicular through O meet the chord at its midpoint even if the chord extends beyond B?"] [note="A radius perpendicular to the supporting line of a chord bisects it, independently of the position of B. As BC meets the circle at two distinct points, the projection of O is their midpoint C."]
# A circle through an altitude foot and a reflected orthocenter
# Source: https://artofproblemsolving.com/community/p34335844

A = (-0.5, 7.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
F = foot(C, A, B)
cf = segment(C, F) [color=teal]
m = mark_right(C, F, A) [color=teal]
P = reflect(H, line(B, C))
hp = segment(H, P) [color=gray, dash=dashed]
w = circumcircle(A, F, P) [color=blue]
X = intersect(w, line(B, C), near(B))
Y = intersect(w, line(B, C), other(X))
xy = segment(X, Y) [color=purple]

axis1 = perp(C, line(B, C)) [color=orange, dash=dashed, layers=axis]
ah = line(A, H) [color=teal, layers=axis]
fc = line(F, C) [color=gray, layers=axis]

R = foot(H, B, C) [color=orange, layers=reflection]
V = reflect(H, C) [color=purple, layers=reflection]
hv = segment(H, V) [color=purple, layers=reflection]
pv = segment(P, V) [color=orange, layers=reflection]
right = mark_right(A, P, V) [color=orange, layers=reflection]

O = midpoint(A, V) [color=orange, layers=diam]
av = segment(A, V) [color=orange, layers=diam]
oc = segment(O, C) [color=orange, layers=diam]

ox = segment(O, X) [color=blue, layers=result]
oy = segment(O, Y) [color=blue, layers=result]
r = mark_right(O, C, X) [color=orange, layers=result]
