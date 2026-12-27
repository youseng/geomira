@version 2
@writeup "## Iran TST 2017 P5\n\nIn triangle $ABC$, arbitrary points $P,Q$ lie on side $BC$ such that $BP=CQ$ and $P$ lies between $B,Q$. The circumcircle of triangle $APQ$ intersects sides $AB$ and $AC$ at $E$ and $F$, respectively. The point $T$ is the intersection point of $EP$ and $FQ$. Two lines passing through the midpoint of $BC$ and parallel to $AB$ and $AC$, intersect $EP$ and $FQ$ at points $X$ and $Y$, respectively. Prove that the circumcircles of triangles $TXY$ and $APQ$ are tangent to each other.\n"
@title "Iran TST 2017 P5 · Turn two parallels into translated points"
@layer anchor [visible=true]
@layer given [visible=true]
@layer triangles [visible=false]
@layer inverse [visible=false]
@layer pair [visible=false]
@layer contact [visible=false]
@layer cyclic [visible=false]
@layer images [visible=false]
@layer answer [visible=false]
@view start [layers=main,anchor,given,-triangles,-inverse,-pair,-contact,-cyclic,-images,-answer] [ask="Normalize M = (0,0), B = (−1,0), C = (1,0), P = (−p,0), Q = (p,0). How does power at B determine E?"] [note="Here 0 < p < 1. Taking power in Γ = (APQ) gives BE·BA = BP·BQ = 1−p². Thus E−B = (1−p²)(A−B)/AB². Similarly F−C = (1−p²)(A−C)/AC²."]
@view parallel [layers=main,anchor,given,triangles,-inverse,-pair,-contact,-cyclic,-images,-answer] [ask="The dilation centered at P taking B to M has factor −p/(1−p). Where does it send E, and what are X and Y as vectors?"] [note="It sends E to X since MX ∥ AB and P,E,X are collinear. Thus X = −p(1+p)(A−B)/AB². The second dilation centered at Q similarly gives Y = −p(1+p)(A−C)/AC². The common numerator suggests a signed inversion."]
@view invert [layers=main,anchor,-given,-triangles,inverse,-pair,-contact,-cyclic,-images,-answer] [ask="Invert at M with power −p(1+p). What are X*,Y*,P*,Q*? Let S be the second intersection of AM and Γ. Where is S*?"] [note="We have X* = A−B, Y* = A−C and P* = (1+p,0), Q* = (−1−p,0). Since M has power −p² in Γ, S = −p²A/|A|². Therefore S* = tA with t = (1+p)/p. The inverse diagram uses a common factor 1/2 for display."]
@view lines [layers=main,anchor,-given,-triangles,inverse,pair,-contact,-cyclic,-images,-answer] [ask="Check X*,P*,S* collinear, and likewise Y*,Q*,S*. What does this say about the original points?"] [note="Since S*−P* = t(X*−P*) and S*−Q* = t(Y*−Q*), the collinearities hold. Inverting the two lines gives M,P,X,S and M,Q,Y,S cyclic. We can now locate S on the second original circle."]
@view miquel [layers=main,anchor,given,-triangles,-inverse,-pair,contact,cyclic,-images,-answer] [ask="Split ∠XSY at SM. Which directed angle shows S lies on (TXY)?"] [note="Modulo 180°, ∠XSY = ∠XSM+∠MSY = ∠XPM+∠MQY = ∠XTY. This uses X,P,T and Y,Q,T collinear. Thus S is on (TXY), and the image circle is (S*X*Y*) because those three images are noncollinear."]
@view images [layers=main,anchor,-given,-triangles,inverse,-pair,-contact,-cyclic,images,-answer] [ask="What two dilations of Γ give the image circles? Compare Z ↦ tZ with Z ↦ A+Z/p."] [note="The first sends A,P,Q to S*,Q*,P*, giving the inverse of Γ. The second sends A,P,Q to S*,Y*,X*, giving the inverse of (TXY). They have different positive scales and take the same point A to S*. Therefore their tangents there are parallel to the tangent of Γ at A and coincide."]
@view finish [layers=main,anchor,given,-triangles,-inverse,-pair,contact,-cyclic,-images,answer] [ask="Where is the tangency in the original figure? Why does the sign of the inversion cause no problem?"] [note="Both circles are tangent at S after inverting back. A negative inversion is ordinary inversion followed by a half-turn, so it still preserves tangency away from M. The negative sign kept the two translated points particularly simple."]
# Two parallels through a midpoint
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 1, day 2, problem 5.

# 2017 Team Selection Test, p. 14.

B = (-4, 0) [layers=given]
C = (4, 0) [layers=given]
A = (-1.25, 5) [layers=given]
abc = polygon(A, B, C) [layers=given]

M = midpoint(B, C) [label="M", layers=anchor]
P = on(segment(B, M), 1/2) [layers=given]
Q = reflect(P, M) [layers=given]
u = circumcircle(A, P, Q) [color=blue, layers=given]
E = intersect(u, segment(A, B), other(A)) [layers=given]
F = intersect(u, segment(A, C), other(A)) [layers=given]
T = intersect(line(E, P), line(F, Q)) [layers=given]
et = segment(E, T) [color=gray, layers=given]
ft = segment(F, T) [color=gray, layers=given]
X = intersect(et, parallel(M, line(A, B))) [layers=given]
Y = intersect(ft, parallel(M, line(A, C))) [layers=given]
mx = segment(M, X) [color=purple, layers=given]
my = segment(M, Y) [color=purple, layers=given]
v = circumcircle(T, X, Y) [color=teal, layers=answer]

be = segment(B, E) [color=orange, width=2, layers=triangles]
cf = segment(C, F) [color=orange, width=2, layers=triangles]

g = dist(M, P)*(dist(M, C)+dist(M, P)) [layers=inverse]
P_1 = homothety(P, M, -g/(2*dist(M, P)*dist(M, P))) [label="P*", color=blue, layers=inverse]
Q_1 = reflect(P_1, M) [label="Q*", color=blue, layers=inverse]
X_1 = midpoint(M, translate(A, B, M)) [label="X*", color=teal, layers=inverse]
Y_1 = midpoint(M, translate(A, C, M)) [label="Y*", color=teal, layers=inverse]
S_1 = homothety(A, M, (dist(M, C)+dist(M, P))/(2*dist(M, P))) [label="S*", color=orange, layers=inverse]
p1q1 = segment(P_1, Q_1) [color=blue, layers=inverse]
x1y1 = segment(X_1, Y_1) [color=teal, layers=inverse]

p1s1 = segment(P_1, S_1) [color=orange, layers=pair]
q1s1 = segment(Q_1, S_1) [color=orange, layers=pair]

S = intersect(line(A, M), u, other(A)) [color=orange, layers=contact]
ms = segment(A, S) [color=orange, dash=dashed, layers=contact]

u1 = circumcircle(M, P, X) [color=orange, layers=cyclic]
v1 = circumcircle(M, Q, Y) [color=purple, layers=cyclic]

w1 = circumcircle(P_1, Q_1, S_1) [color=blue, layers=images]
w2 = circumcircle(X_1, Y_1, S_1) [color=teal, layers=images]

t1 = tangent(S, u) [color=orange, layers=answer]
