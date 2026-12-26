@version 2
@writeup "## ISL 2021 G8\n\nLet $\\omega$ be the circumcircle of a triangle $ABC$, and let $\\Omega_A$ be its excircle which is tangent to the segment $BC$. Let $X$ and $Y$ be the intersection points of $\\omega$ and $\\Omega_A$. Let $P$ and $Q$ be the projections of $A$ onto the tangent lines to $\\Omega_A$ at $X$ and $Y$, respectively. The tangent line at $P$ to the circumcircle of the triangle $APX$ intersects the tangent line at $Q$ to the circumcircle of the triangle $AQY$ at a point $R$.\n\nProve that $AR\\perp BC$.\n"
@title "ISL 2021 G8 · Turning two tangencies into one circle equation"
@layer original [visible=true]
@layer axis [visible=false]
@layer candidate [visible=false]
@layer secants [visible=false]
@layer chord [visible=false]
@layer foot [visible=false]
@layer radius [visible=false]
@layer finish [visible=false]
@view start [layers=main,original,-axis,-candidate,-secants,-chord,-foot,-radius,-finish] [ask="AP ⟂ PX makes AX a diameter. How could we check that a candidate W lies on the tangent at P without computing a slope?"] [note="Assume the named triangles are defined. At P = X the circle with diameter AX gives the natural continuous extension, and the dot product still works. Use a dot product with the radius from the midpoint of AX. In vector notation WP must be perpendicular to 2P−A−X. We seek W on the perpendicular from A to BC. The other parallel tangent to the excircle supplies a second fixed line."]
@view normalize [layers=main,-original,axis,candidate,-secants,-chord,-foot,-radius,-finish] [ask="Place the excircle at the unit circle with BC on y = 1. Take A = (a,b), b > 1, and try W = (a,−1). How can we describe B and C?"] [note="They are the points (t,1) for which the line joining (t,1) to A is tangent to the unit circle. Its distance from the origin is 1. Squaring gives (a−bt)² = (a−t)²+(b−1)². Cancel b−1 to obtain (b+1)t²−2at+1−b = 0."]
@view equation [layers=main,-original,axis,-candidate,secants,-chord,-foot,-radius,-finish] [ask="The intercepts solve (b+1)t²−2at+1−b = 0. How do we extend this to a circle through B,C and A?"] [note="Start with (b+1)(x²+y²)−2ax plus a linear function of y. At y = 1 the constant term must become 1−b. Substitution of A fixes the remaining coefficient. With L = a²+b²+2b the equation is (b+1)(x²+y²)−2ax−Ly+a²+b² = 0. Substitution at all three points verifies it directly."]
@view radical [layers=main,-original,axis,-candidate,-secants,chord,-foot,-radius,-finish] [ask="With L=a²+b²+2b the circle has (b+1)(x²+y²)−2ax−Ly+a²+b²=0. Which linear condition do X and Y share?"] [note="For X = (u,v), we know u²+v² = 1. Substitution leaves 2au+Lv = L+1−b. The same relation holds at Y. This is the radical axis, so a calculation that uses just these two equations will serve both points."]
@view project [layers=main,-original,axis,-candidate,-secants,-chord,foot,-radius,-finish] [ask="At X = (u,v) write s = A·X. The tangent has equation Z·X = 1. What is the projection P of A onto it?"] [note="Since X is a unit normal, P = A+(1−s)X. For W = (a,−1) we obtain P−W = (1−s)X+(0,b+1). Also 2P−A−X = A+(1−2s)X. This is twice the radius vector at P of the circle with diameter AX."]
@view expand [layers=main,-original,axis,candidate,-secants,-chord,foot,radius,-finish] [ask="Use P = A+(1−s)X. What does (P−W)·(2P−A−X) simplify to?"] [note="It equals (1−s)² + (b+1)(b+v−2sv). Substitute s = au+bv. Using u² = 1−v² gives L+1−b−2au + (1−b)v−2auv−Lv². Look for the radical-axis equation both alone and multiplied by v."]
@view factor [layers=main,-original,axis,candidate,-secants,chord,foot,radius,-finish] [ask="The dot product factors as (1+v)(L+1−b−2au−Lv). Why does the same factorization settle both tangents?"] [note="The second factor vanishes at X and at Y. At X this places W on the tangent at P. Replacing X,P by Y,Q places the very same W on the tangent at Q. Thus W is their intersection R."]
@view check [layers=main,original,axis,-candidate,-secants,-chord,-foot,-radius,finish] [ask="R = (a,−1) gives AR ⟂ BC. What additional location for R has the calculation established?"] [note="It also lies on the other tangent to the excircle parallel to BC. This is why the trial point was useful. Its coordinates depend only on A and the excircle with the chosen horizontal tangent, so the two checks had a common target."]
# Projections onto the tangents of an excircle

A = (-0.85, 9)
B = (-4, 0) [label_angle=100, label_dist=4]
C = (4, 0) [label_angle=75, label_dist=7]
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
Ω_A = excircle(A, B, C) [color=teal, label="Ω_A"]
X = intersect(ω, Ω_A, orient(+))
Y = intersect(ω, Ω_A, other(X)) [label_angle=307, label_dist=9]
x = tangent(X, Ω_A) [color=gray]
y = tangent(Y, Ω_A) [color=gray]
P = foot(A, x)
Q = foot(A, y) [label_angle=55, label_dist=10]
s_1 = segment(A, P) [color=gray, dash=dashed]
s_2 = segment(A, Q) [color=gray, dash=dashed]
u = circumcircle(A, P, X) [color=blue]
v = circumcircle(A, Q, Y) [color=teal]
p = tangent(P, u) [color=purple, layers=original]
q = tangent(Q, v) [color=purple, layers=original]
R = intersect(p, q) [label_angle=221, label_dist=9, layers=original]
s_3 = segment(A, R) [color=purple, layers=finish]

J = center(Ω_A) [color=teal, layers=axis]
H = foot(J, B, C) [color=teal, label_angle=30, label_dist=7, layers=axis]
H_1 = reflect(H, J) [color=teal, layers=axis]
vertical = segment(H, H_1) [color=teal, dash=dashed, layers=axis]
otherBase = parallel(H_1, line(B, C)) [color=orange, layers=axis]

W = foot(A, otherBase) [color=orange, label_angle=221, label_dist=9, layers=candidate]
aw = segment(A, W) [color=orange, dash=dashed, layers=candidate]

jb = segment(J, foot(J, A, B)) [color=orange, layers=secants]
jc = segment(J, foot(J, A, C)) [color=orange, layers=secants]
ab = segment(B, foot(J, A, B)) [color=orange, layers=secants]
ac = segment(C, foot(J, A, C)) [color=orange, layers=secants]

xy = line(X, Y) [color=orange, dash=dashed, layers=chord]

jx = segment(J, X) [color=teal, layers=foot]
ax = segment(A, X) [color=blue, layers=foot]
rightX = mark_right(A, P, X) [color=gray, layers=foot]

M = midpoint(A, X) [color=blue, layers=radius]
mp = segment(M, P) [color=blue, layers=radius]
wp = segment(W, P) [color=orange, width=2, layers=radius]
