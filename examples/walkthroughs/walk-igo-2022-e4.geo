@version 2
@writeup "## IGO 2022 Elementary P4\n\nLet $AD$ be the internal angle bisector of triangle $ABC$. The incircles of triangles $ABC$ and $ACD$ touch each other externally. Prove that $\\angle ABC > 120^{\\circ}$. (Recall that the incircle of a triangle is a circle inside the triangle that is tangent to its three sides.)\n"
@title "IGO 2022 Elementary P4 · Comparing a reflected pair of incentres"
@layer parameters [visible=false]
@layer centres [visible=false]
@layer radii [visible=false]
@layer touch [visible=false]
@layer half [visible=false]
@layer angle [visible=false]
@layer finish [visible=false]
@view start [layers=main,-parameters,-centres,-radii,-touch,-half,-angle,-finish] [ask="The two triangles have the same angle at C. Which line contains both incentres? Where does it cross AD?"] [note="Write I for the incenter of ABC and J for that of ACD. Their angle bisectors at C coincide, and I is on AD. In triangle ACD the bisector from C therefore ends at I and passes through J inside the triangle. Thus C,J,I are in that order."]
@view compare [layers=main,-parameters,centres,radii,-touch,-half,-angle,-finish] [ask="I and J are the incentres of ABC and ACD. With C,J,I in order, how do the inradii r at I and s at J compare?"] [note="Distance to BC grows in proportion to distance along the angle bisector from C. The two circles both touch BC, so s/r = CJ/CI < 1. Consequently r > s. External tangency then gives IJ = r+s > 2s."]
@view reflect [layers=main,-parameters,centres,-radii,touch,-half,-angle,-finish] [ask="Reflect J in AD to T. How do IJ and IT compare? How long is JT, and which side of IJT is shortest?"] [note="I is on the mirror, so IJ = IT. The distance from J to the mirror is s because its circle touches AD. Reflection doubles this distance, giving JT = 2s. Hence JT < IJ = IT."]
@view short [layers=main,-parameters,centres,-radii,touch,half,-angle,-finish] [ask="JT is the shortest side. How large can ∠JIT be? Which ray, ID or IA, bisects that angle?"] [note="The angle JIT is strictly smaller than both other angles, so it is below 60°. Reflection makes AD a bisector line. To decide which ray enters the triangle, use ∠AIC = 180° − (A+C)/2 = 90° + B/2, where A,B,C denote the triangle angles. Thus ∠JID = 90° − B/2 is acute and ID bisects the smaller angle JIT."]
@view convert [layers=main,-parameters,centres,-radii,touch,-half,angle,-finish] [ask="We found ∠JID < 30°. Since C,J,I are aligned, what does this say about ∠AIC?"] [note="The two angles JID and AIC are supplementary. Thus ∠AIC > 150°. The same angle is 90° + ∠ABC/2 by angle bisection at A and C. Comparing the two gives ∠ABC > 120°."]
@view check [layers=main,-parameters,centres,-radii,-touch,-half,-angle,finish] [ask="Where did the strict inequality enter? Would merely knowing JT ≤ IJ have been enough?"] [note="A non-strict side bound would only give ∠ABC ≥ 120°. The strict inequality comes from J lying strictly between C and I. That gives r > s, so IJ = r+s exceeds JT = 2s."]
# An internal angle bisector and two externally tangent incircles

A = (-4, 0)
C = (4, 0)
U = on(segment(C, divide(C, A, 1/3)), 1/2) [layers=parameters]
V = midpoint(A, U) [hidden]
G = intersect(circle(C, A), perp(U, line(A, C)), along(+)) [hidden]
H = intersect(circle(A, C), perp(V, line(A, C)), along(+)) [hidden]
g = angle(C, G, U)
w = angle(A, H, V)
a = rotate(ray(A, C), A, 2 * (w - g)) [hidden]
c = rotate(ray(C, A), C, -2 * g) [hidden]
B = intersect(a, c)
abc = polygon(A, B, C)
D = intersect(segment(B, C), bisector(B, A, C))
ad = segment(A, D) [color=gray]
u = incircle(A, B, C) [color=blue, width=2]
v = incircle(A, C, D) [color=teal, width=2]
j = mark_angle(B, A, D)
k = mark_angle(D, A, C)

I = incenter(A, B, C) [color=blue, layers=centres]
J = incenter(A, C, D) [color=teal, layers=centres]
ci = segment(C, I) [color=orange, width=2, layers=centres]

ir = segment(I, foot(I, line(B, C))) [color=blue, width=2, layers=radii]
jr = segment(J, foot(J, line(B, C))) [color=teal, width=2, layers=radii]

T = reflect(J, line(A, D)) [color=purple, layers=touch]
jt = segment(J, T) [color=purple, width=2, layers=touch]
ij = segment(I, J) [color=orange, width=2, layers=touch]
it = segment(I, T) [color=orange, width=2, layers=touch]

ut = mark_segment(I, T) [color=orange, layers=half]
uj = mark_segment(I, J) [color=orange, layers=half]
jit = mark_angle(J, I, T) [color=orange, layers=half]

ait = mark_angle(J, I, D) [color=purple, layers=angle]
id = segment(I, D) [color=purple, width=2, layers=angle]

abcAngle = mark_angle(A, B, C) [color=orange, layers=finish]
