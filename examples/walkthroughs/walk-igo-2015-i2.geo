@version 2
@writeup "## IGO 2015 Intermediate P2\n\nIn acute-angled triangle $ABC$, $BH$ is the altitude of the vertex $B$. The points $D$ and $E$ are midpoints of $AB$ and $AC$ respectively. Suppose that $F$ be the reflection of $H$ with respect to $ED$. Prove that the line $BF$ passes through circumcenter of $ABC$.\n"
@title "IGO 2015 Intermediate P2 · Reflect a foot on a diameter circle"
@layer ring [visible=false]
@layer chords [visible=false]
@layer tangent [visible=false]
@layer goal [visible=false]
@view start [layers=main,-ring,-chords,-tangent,-goal] [ask="The mirror passes through D, the midpoint of AB. Which circle with centre D already contains H?"] [note="Because ∠AHB=90°, H lies on the circle with diameter AB. Hence DH=DA=DB. A reflection in a line through the centre preserves that circle."]
@view diameter [layers=main,ring,-chords,-tangent,-goal] [ask="The reflection puts F on the same circle. How can chord AF move an angle at B to H?"] [note="If F≠H, the cyclic points A,B,F,H give ∠(BA,BF)=∠(HA,HF), using directed line angles modulo 180°. F cannot be A since EH<EA, or B since EH<EB by the right triangle with legs BH and HE."]
@view parallel [layers=main,ring,chords,-tangent,-goal] [ask="HF is perpendicular to DE and DE is parallel to BC. How can we write ∠(HA,HF) using lines CA and CB?"] [note="The midpoint theorem gives DE ∥ BC. Reflection gives HF ⟂ DE. Since HA lies on CA, the angle from HA to HF is ∠(CA,CB)+90° modulo 180°. A tangent to the large circle can supply exactly the first angle."]
@view tangent [layers=main,-ring,chords,tangent,-goal] [ask="At B the tangent makes the directed angle ∠(CA,CB) from BA. Which line adds another 90°?"] [note="For the circumcircle of ABC the tangent–chord theorem gives ∠(BA,t)=∠(CA,CB). Its radius BO is normal to t, so ∠(BA,BO)=∠(BA,BF). The two lines through B coincide."]
@view special [layers=main,ring,-chords,-tangent,goal] [ask="So BF contains O. If H is its own reflection, which symmetry proves the same result without the chord argument?"] [note="F=H means H lies on DE and AC, so H=E. Then BH is the perpendicular bisector of AC and already contains O. This covers the isosceles case in which HF has no direction."]
# Reflecting the foot of an altitude in a midline

A = (-4, 0)
B = (-2.6, 4.7)
C = (4, 0)
abc = polygon(A, B, C)
H = foot(B, A, C)
alt = segment(B, H) [color=teal]
r = mark_right(B, H, C) [color=teal]
D = midpoint(A, B)
E = midpoint(A, C)
s_1 = segment(D, E) [color=blue]
F = reflect(H, line(E, D))
s_2 = segment(H, F) [color=gray, dash=dashed]
O = circumcenter(A, B, C)
ω = circumcircle(A, B, C) [color=gray]
g = line(B, F) [color=purple, layers=goal]

diam = diameter_circle(A, B) [color=orange, layers=ring]
df = segment(D, F) [color=orange, layers=ring]
dh = segment(D, H) [color=orange, layers=ring]

af = segment(A, F) [color=blue, layers=chords]
bf = segment(B, F) [color=purple, layers=chords]

t = tangent(B, ω) [color=teal, layers=tangent]
rad = segment(B, O) [color=orange, layers=tangent]

claim O on g
