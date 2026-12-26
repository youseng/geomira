@version 2
@writeup "## IGO 2015 Advanced P1\n\nTwo circles $\\omega_1$ and $\\omega_2$ (with centers $O_1$ and $O_2$ respectively) intersect at $A$ and $B$. The point $X$ lies on $\\omega_2$. Let point $Y$ be a point on $\\omega_1$ such that $\\angle XBY = 90^\\circ$. Let $X'$ be the second point of intersection of the line $O_1X$ and $\\omega_2$ and $K$ be the second point of intersection of $X'Y$ and $\\omega_2$. Prove that $X$ is the midpoint of arc $AK$.\n"
@title "IGO 2015 Advanced P1 · Move a right angle between two circles"
@layer diameter [visible=false]
@layer angles [visible=false]
@layer circle [visible=false]
@layer goal [visible=false]
@view read [layers=main,-diameter,-angles,-circle,-goal] [viewport=-0.3,0,27] [frame=370,420] [ask="To bisect the arc it suffices to prove XA = XK. From which point on the second circle do both chords look useful?"] [note="Look from X′. The lines to X and K already contain O₁ and Y. It would suffice to prove ∠AX′O₁ = ∠O₁X′Y. Work with directed angles modulo 180° so that either order on a line works."]
@view diameter [layers=main,diameter,-angles,-circle,-goal] [viewport=-0.3,0,27] [frame=370,420] [ask="The right angle at B gives a diameter of the blue circle. If Z is opposite Y, where must Z lie?"] [note="The line through B perpendicular to BY is BX, and ∠YBZ is right. Hence B,X,Z are collinear. If BX is tangent, Z is B and the angle transfer below uses the tangent–chord theorem."]
@view angles [layers=main,diameter,angles,-circle,-goal] [viewport=-0.3,0,27] [frame=370,420] [ask="Now ∠AYO₁ = ∠AYZ. Can you carry this angle first to B and then to X′?"] [note="In the blue circle ∠AYZ = ∠ABZ = ∠ABX. In the teal circle ∠ABX = ∠AX′X = ∠AX′O₁. The first and last angles both stand on the segment AO₁."]
@view circle [layers=main,-diameter,-angles,circle,-goal] [ask="The equality ∠AYO₁ = ∠AX′O₁ gives a third circle. Which of its chords are radii of the first circle?"] [note="A,Y,O₁,X′ are concyclic. The two chords AO₁ and O₁Y have equal length. Therefore the angles ∠AX′O₁ and ∠O₁X′Y agree modulo 180°. They face consecutive equal arcs."]
@view finish [layers=main,-diameter,-angles,circle,goal] [ask="Replacing O₁ and Y along the same lines gives ∠AX′X = ∠XX′K. Why does that settle the arc claim?"] [note="The equal inscribed angles in the second circle give XA=XK. A point on that circle equidistant from A and K bisects the arc AK containing it. We never had to decide whether that arc is major or minor."]
# A pair of perpendicular chords and an arc midpoint

O_1 = (-2, 0)
O_2 = (2, 0) [label_dist=10]
A = (0.5, 2.3)
ω_1 = circle(O_1, A) [color=blue, label="ω_1", label_angle=85, label_dist=11]
ω_2 = circle(O_2, A) [color=teal, label="ω_2", label_angle=230, label_dist=13]
B = intersect(ω_1, ω_2, other(A))
X = on(ω_2, 87)
Y = intersect(perp(B, line(B, X)), ω_1, other(B))
s_1 = segment(X, B)
s_2 = segment(Y, B)
r = mark_right(X, B, Y)
g = line(O_1, X) [color=gray]
X' = intersect(g, ω_2, other(X)) [label_angle=120, label_dist=14]
h = line(X', Y) [color=gray]
K = intersect(h, ω_2, other(X'))
s_3 = segment(X, A) [color=purple, layers=goal]
s_4 = segment(X, K) [color=purple, layers=goal]

Z = reflect(Y, O_1) [color=orange, label_angle=220, label_dist=12, layers=diameter]
yz = segment(Y, Z) [color=orange, layers=diameter]
xz = line(X, B) [color=teal, dash=dashed, layers=diameter]

ay = segment(A, Y) [color=blue, layers=angles]
ab = segment(A, B) [color=gray, layers=angles]
axp = segment(A, X') [color=teal, layers=angles]

third = circumcircle(A, O_1, Y) [color=orange, dash=dashed, layers=circle]
ao = segment(A, O_1) [color=purple, layers=circle]
yo = segment(Y, O_1) [color=purple, layers=circle]
ax1 = segment(A, X') [color=teal, layers=circle]
claim collinear(B, X, Z)
claim on(X', third)

claim XA = XK
