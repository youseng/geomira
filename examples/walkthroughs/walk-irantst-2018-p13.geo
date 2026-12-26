@version 2
@writeup "## Iran TST 2018 P13\n\nTwo circles $\\omega_1(O)$ and $\\omega_2$ intersect each other at $A,B$. And $O$ lies on $\\omega_2$. Let $S$ be the foot of perpendicular line to $AB$ from $O$. Line $OS$ intersects $\\omega_2$ for the second time at $P$. The bisector of $\\angle ASP$ intersects $\\omega_1$ at $L$ ($A$ and $L$ are on the same side of the line $OP$). Let $K$ be a point on $\\omega_2$ such that $PS=PK$ ($A$ and $K$ are on the same side of the line $OP$). Prove that $SL=KL$.\n"
@title "Iran TST 2018 P13 · Pair a 45° ray with a diameter"
@layer right [visible=false]
@layer rightpair [visible=false]
@layer foot [visible=false]
@layer compare [visible=false]
@layer result [visible=false]
@view start [layers=main,-right,-rightpair,-foot,-compare,-result] [ask="Why is OP a diameter of ω₂? Use OP = 1 and OS = s to find the squared radius of ω₁."] [note="The two centers lie on the perpendicular bisector of the common chord AB, so line OS contains the center of ω₂. Since O is on that circle, OP is a diameter. The right triangle OAP gives OA² = OS·OP = s by projection, with 0 < s < 1."]
@view axis [layers=main,right,-rightpair,-foot,-compare,-result] [ask="Take OP as the horizontal axis, O the origin, A above it. What is the form of L? Which equation follows from OL = OA?"] [note="The given bisector makes a 45° angle with SP. Thus L = (s+t,t), where t > 0 by the chosen side. Using the first radius gives (s+t)²+t² = s, or (s+2t)² = 2s−s²."]
@view other [layers=main,-right,rightpair,-foot,-compare,-result] [ask="Write q = PS = 1−s. The square 2s−s² equals 1−q². Where does this same number appear in triangle OKP?"] [note="The right angle at K gives OK² = 1−PK² = 1−q². Call OK = k. The positive sign from L gives s+2t = k. This identifies the square root already present in the 45° construction."]
@view foot [layers=main,-right,rightpair,foot,-compare,-result] [ask="Let H be the foot from K to OP. Use the right triangle projections to write K−S as a vector."] [note="We have PH = q², KH = qk. Because A and K are on the same side of OP, K = (1−q²,qk). Thus K−S = (q−q²,qk) = q(s,k). Its squared length is q²(s²+k²) = 2sq²."]
@view compare [layers=main,-right,-rightpair,foot,compare,-result] [ask="Since L−S = (t,t), the equal-distance test is 2(L−S)·(K−S) = SK². Which product appears?"] [note="The left side equals 2tq(s+k) = q(k−s)(k+s). This is q(2s−2s²) = 2sq² as required. Thus L belongs to the perpendicular bisector of SK."]
@view check [layers=main,-right,-rightpair,-foot,compare,result] [ask="Where did each same-side condition enter? Why would squaring without a sign check be risky?"] [note="The choice of L gave s+2t = k instead of the negative root. The choice of K gave positive height qk. Reversing only one of those signs changes the dot product test. With the stated signs it yields SL = KL."]
# Two points on one side of the line of centers
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 1, problem 1.

# 2018 Team Selection Test, p. 15.

O = (0, 0)
U = (3.2, -2.4) [label=""]
w_1 = circle(O, 4.75) [color=teal, label="ω_1"]
w_2 = circle(U, O) [color=blue, label="ω_2", label_angle=18, label_dist=20]
A = intersect(w_1, w_2, orient(+))
B = intersect(w_1, w_2, other(A))
ab = segment(A, B) [color=gray]
S = foot(O, line(A, B))
P = intersect(line(O, S), w_2, other(O))
op = segment(O, P)
L = intersect(bisector(A, S, P), w_1, same_side(A, line(O, P)))
K = intersect(w_2, circle(P, S), same_side(A, line(O, P))) [label_angle=180, label_dist=14]
pk = segment(P, K)
sl = segment(S, L) [color=purple, layers=result]
kl = segment(K, L) [color=purple, layers=result]

oa = segment(O, A) [color=teal, layers=right]
ap = segment(A, P) [color=blue, layers=right]
r1 = mark_right(O, A, P) [color=orange, layers=right]

ok = segment(O, K) [color=orange, layers=rightpair]
r2 = mark_right(O, K, P) [color=orange, layers=rightpair]

H = foot(K, line(O, P)) [color=orange, layers=foot]
kh = segment(K, H) [color=orange, dash=dashed, layers=foot]
sh = segment(S, H) [color=orange, layers=foot]

sk = segment(S, K) [color=blue, layers=compare]
sl1 = segment(S, L) [color=teal, layers=compare]

bis = perp_bisector(S, K) [color=orange, dash=dashed, layers=result]
