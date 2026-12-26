@version 2
@writeup "## IGO 2016 Advanced P2\n\nIn acute-angled triangle $ABC$, altitude of $A$ meets $BC$ at $D$, and $M$ is midpoint of $AC$. Suppose that $X$ is a point such that $\\angle AXB = \\angle DXM =90^\\circ$ (assume that $X$ and $C$ lie on opposite sides of the line $BM$). Show that $\\angle XMB = 2\\angle MBC$.\n"
@title "IGO 2016 Advanced P2 · Turn a midline into a bisector"
@layer mid [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer rays [visible=false]
@view read [layers=main,-mid,-first,-second,-rays] [ask="How can a line through M reproduce ∠MBC inside the desired angle? Which familiar point of AB does it pass through?"] [note="Take N the midpoint of AB. The midline MN is parallel to BC. Hence ∠BMN = ∠MBC. We now want MN to bisect ∠BMX."]
@view mid [layers=main,mid,-first,-second,-rays] [ask="N bisects AB. The right angles at D and X place them on which circle, and what does that imply about NX?"] [note="The circle with diameter AB has centre N and contains both D and X. In particular NX=NB. Equal chords could give the desired equal angles at M if we can put B,N,X,M on one circle."]
@view first [layers=main,mid,first,-second,-rays] [ask="From the diameter circle ∠BXD = ∠BAD as directed angles. What does DX ⟂ XM do to this turn?"] [note="Use directed angles modulo 180°. We have ∠BXM = ∠BAD+90° = ∠ABC because AD ⟂ BC. The same directed angle is ∠BNM since NB lies on AB and MN ∥ BC."]
@view second [layers=main,mid,first,second,-rays] [ask="Thus B,N,X,M are cyclic. How do the equal chords BN and NX control the two angles at M?"] [note="Equal chords sharing N put N at an arc midpoint of BX. In directed angles ∠BMN = ∠NMX. Hence ∠BMX is twice ∠BMN modulo 180°. We must still choose the ordinary angle."]
@view side [layers=main,mid,-first,second,rays] [ask="Why does the assumption about the sides of BM select 2∠MBC and rule out a supplementary answer?"] [note="Orient BC to the right with A above. Put θ=∠MBC, so 0<θ<90° by acuteness. The turn from MB to MN is clockwise by θ. Since X and C lie on opposite sides of BM, the turn from MB to MX is clockwise by an amount in (0°,180°). It must be 2θ."]
@view finish [layers=main,mid,-first,-second,rays] [ask="Now ∠XMB = 2∠MBC. Which of the two jobs of N depended on M being the midpoint of AC?"] [note="Being the centre of the diameter circle depends only on AB. The parallelism MN ∥ BC uses M as well. Those two roles turn an equal-radius fact into the required angle doubling."]
# Two right angles and a midpoint

A = (-2.1, 4.4)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
M = midpoint(A, C)
s_1 = segment(A, D) [color=gray]
s_2 = segment(B, M) [color=purple]
X = intersect(diameter_circle(A, B), diameter_circle(D, M), other(D)) [label_angle=310, label_dist=13]
s_3 = segment(A, X) [color=teal]
s_4 = segment(B, X) [color=teal]
s_5 = segment(D, X) [color=blue]
s_6 = segment(M, X) [color=blue]
r_1 = mark_right(A, X, B) [color=teal]
r_2 = mark_right(D, X, M) [color=blue]

N = midpoint(A, B) [color=orange, layers=mid]
mn = segment(M, N) [color=orange, layers=mid]
nx = segment(N, X) [color=purple, layers=mid]
nb = segment(N, B) [color=purple, layers=mid]

d = diameter_circle(A, B) [color=purple, layers=first]
ad = mark_right(A, D, B) [color=purple, layers=first]

u = circumcircle(B, N, X) [color=orange, layers=second]
c1 = mark_segment(N, B) [color=purple, layers=second]
c2 = mark_segment(N, X) [color=purple, layers=second]

a1 = mark_angle(B, M, N) [color=orange, layers=rays]
a2 = mark_angle(N, M, X) [color=orange, layers=rays]
a3 = mark_angle(M, B, C) [color=orange, layers=rays]
claim on(D, d)
claim NX = NB
claim on(M, u)
claim ∠BMN = ∠NMX
