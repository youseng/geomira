@version 2
@writeup "## Iran TST 2024 P2\n\nIn the triangle $ABC$, $\\angle BAC=90^\\circ$ and $AC=2AB$. $M$ is the midpoint of $BC$, and $I$ is the incenter of $ABC$. The perpendicular line from $M$ to $BI$ intersects $BI$ and $AC$ at the points $H$ and $K$, respectively. The ray $IK$ meets the circumcircle of $ABC$ at $F$. Let $FH$ meet the circumcircle of $ABC$ again at $S$. Prove that $SM$ is tangent to the incircle of $ABC$.\n"
@title "Iran TST 2024 P2 · Reflect a radius into the target line"
@layer target [visible=false]
@layer axis [visible=false]
@layer mirror [visible=false]
@layer cyclic [visible=false]
@layer finish [visible=false]
@view start [layers=main,-target,-axis,-mirror,-cyclic,-finish] [ask="Let T be the second intersection of BK and the circumcircle. Why would MI ⟂ BT and FT ⟂ FH be a useful pair?"] [note="M is the circumcenter, so if MI ⟂ BT then reflection across MI sends B to T. It takes the tangent BC at the incircle to line MT. If FT ⟂ FH, then TS is a diameter and MS is that same line."]
@view scale [layers=main,target,-axis,-mirror,-cyclic,-finish] [ask="Set A = (0,0), B = (1,0), C = (0,2). What quadratic does the inradius r satisfy, and where is K?"] [note="The right triangle gives r = (3−√5)/2, so r² = 3r−1. Then I = (r,r), M = (1/2,1). BI has slope −r/(1−r) = r−1, hence MK has slope 2−r. It meets AC at K = (0,r/2)."]
@view mirror [layers=main,target,axis,-mirror,-cyclic,-finish] [ask="Check MI ⟂ BK. How can we turn the second perpendicularity into an angle chase with a reflection of B?"] [note="The dot product (1/2−r,1−r)·(−1,r/2) vanishes by the quadratic. Let D be the reflection of B in MK. Then D lies on the circumcircle and on BI. As B,D are equidistant from K, KH bisects the angle between KB and KD."]
@view right [layers=main,-target,-axis,mirror,-cyclic,-finish] [ask="We already have KH ⟂ DH. What extra right angle would put F,K,H,D on a circle? Verify it on the line IK."] [note="We want KF ⟂ DF. The point D = (r−1,1) is on BI and the circle x²+y² = x+2y. Substituting y = (x+r)/2 from IK into that circle gives 5x²+(2r−8)x+r²−4r = 0. Its roots are (3r−2)/5 and 2−r. The first gives F = ((3r−2)/5,(4r−1)/5) on ray IK, and DF has slope −2."]
@view angles [layers=main,target,-axis,mirror,cyclic,-finish] [ask="With F,K,H,D cyclic, split the directed angle HFT at FD. Which two angles add to 90°?"] [note="Modulo 180°, ∠HFT = ∠HKD + ∠DBT by the two circles. Reflection in HK gives ∠HKD = ∠BKH. Since D,B,H are collinear and T is on BK, the sum is the angle from BH to KH, a right angle."]
@view close [layers=main,target,axis,-mirror,-cyclic,finish] [ask="Which tangent does reflection in MI send to MS? Why is the midpoint M important twice?"] [note="Now ST is a diameter, so M,S,T are collinear. Reflection in MI swaps B and T because M is the center of the large circle, and preserves the small circle because its center I is fixed. Thus line MB, the tangent along BC, maps to the tangent MS."]
# A right triangle with one leg twice the other
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Exam 1, day 1, problem 2.

# 2024 Team Selection Test, p. 13.

A = (0, 0)
B = (4, 0)
C = homothety(rotate(B, A, 90), A, 2)
abc = polygon(A, B, C)
M = midpoint(B, C) [label_angle=160, label_dist=10]
I = incenter(A, B, C)
bi = segment(B, I) [color=gray]
H = foot(M, line(B, I)) [label_angle=5, label_dist=11]
ih = segment(I, H) [color=gray]
K = intersect(line(M, H), line(A, C)) [label_angle=130, label_dist=15]
mk = segment(M, K) [color=gray]
w = circumcircle(A, B, C) [color=blue]
F = intersect(ray(I, K), w, near(K))
fi = segment(F, I) [color=blue]
S = intersect(line(F, H), w, other(F))
fs = segment(F, S) [color=blue]
u = circle(I, dist(I, line(A, B))) [color=teal]
sm = line(S, M) [color=purple, layers=finish]

T = intersect(line(B, K), w, other(B)) [color=orange, layers=target]
bt = segment(B, T) [color=orange, layers=target]
ft = segment(F, T) [color=orange, layers=target]

mi = line(M, I) [color=teal, dash=dashed, layers=axis]
mt = segment(M, T) [color=orange, layers=axis]

D = reflect(B, line(M, K)) [color=teal, layers=mirror]
dk = segment(D, K) [color=orange, layers=mirror]
dh = segment(D, H) [color=teal, layers=mirror]
df = segment(D, F) [color=orange, layers=mirror]

v = diameter_circle(D, K) [color=orange, layers=cyclic]
