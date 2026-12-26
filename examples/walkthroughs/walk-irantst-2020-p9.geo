@version 2
@writeup "## Iran TST 2020 P9\n\nGiven a triangle $\\triangle ABC$ with circumcircle $\\Gamma$. Points $E$ and $F$ are the feet of angle bisectors of $B$ and $C$, let $I$ be incenter and $K$ be the intersection point of $AI$ and $EF$. Suppose that $T$ is the midpoint of arc $BAC$. Circle $\\Gamma$ intersects the $A$-median and circumcircle of $\\triangle AEF$ for the second time at $X$ and $S$. Let $S'$ be the reflection of $S$ with respect to $AI$ and $J$ be the second intersection point of circumcircle of $\\triangle AS'K$ and $AX$. Prove that quadrilateral $TJIX$ is cyclic.\n"
@title "Iran TST 2020 P9 · Invert the median and the two circles"
@layer anchor [visible=true]
@layer given [visible=true]
@layer scaled [visible=false]
@layer inverse [visible=false]
@layer middle [visible=false]
@layer ray [visible=false]
@layer axis [visible=false]
@layer check [visible=false]
@layer finish [visible=false]
@layer incenterimage [visible=false]
@view start [layers=main,-incenterimage,anchor,given,-scaled,-inverse,-middle,-ray,-axis,-check,-finish] [ask="Which inversion sends the circles through A to lines and makes AE and AF particularly simple?"] [note="Take A as origin and unit axes along AB and AC. Put b = AB, c = AC, a = BC, p = b+c, q = b−c, m = bc and h = b²+c². Use inversion of power m. The angle bisector theorem gives AE = m/(a+b), AF = m/(a+c). We have b ≠ c, since otherwise Γ and (AEF) are tangent at A and no second S exists."]
@view first [layers=main,-incenterimage,-anchor,-given,scaled,inverse,-middle,-ray,-axis,-check,-finish] [ask="Write B*,C*,E*,F* in these axes. Which two line equations give S*, and where is the image of the reflection S′?"] [note="The diagram scales all inverse lengths by 1/5. The images are B* = (c,0), C* = (0,b), E* = (0,a+b), F* = (a+c,0). Thus S* satisfies bx+cy = m and (a+b)x+(a+c)y = (a+b)(a+c). Subtract to get x+y = a+p. Reflection in AI exchanges coordinates and commutes with inversion, giving (S′)* = (b(a+b),−c(a+c))/q."]
@view axis [layers=main,incenterimage,-anchor,-given,scaled,inverse,middle,-ray,-axis,-check,-finish] [ask="Put r = (p²−a²)/m = 4 cos²(A/2). How far along the direction (1,1) are I* and K*?"] [note="The bisector length AI = 2m cos(A/2)/(a+p) gives I* = t(1,1) with t = (a+p)/r = m/(p−a). For K*, intersect the bisector with (AE*F*), the image of EF. This circle has power |Z|²−(a+c)x−(a+b)y at Z = (x,y). Since |(1,1)|² = r, K* = k(1,1) with k = (2a+p)/r."]
@view median [layers=main,-incenterimage,-anchor,-given,scaled,-inverse,middle,ray,-axis,-check,-finish] [ask="The median direction is (b,c). Write X* = l(b,c), J* = j(b,c). Which two lines supply l and j?"] [note="From bx+cy = m we have l = m/h. Write (S′)* = (V,W). The image of (AS′K) is the line through (V,W) and (k,k), so j = k(V−W)/(b(k−W)−c(k−V)). Substitution gives j = (h+ap)/L where L = 2h−a² = |(b,c)|². Indeed V−W = (h+ap)/q and q times the denominator is kq²+m(2a+p) = kL."]
@view target [layers=main,incenterimage,-anchor,-given,scaled,-inverse,-middle,ray,axis,-check,-finish] [ask="T* is on the external bisector x+y = 0, so T* = (m/q)(1,−1). What circle equation should we try?"] [note="Use |Z|²−Ux−Vy+d = 0. On the median this becomes Lz²−(bU+cV)z+d = 0. For roots l,j we need d = Llj = m(h+ap)/h and bU+cV = L(l+j). It remains to check the second condition for the circle with the given constant through I*,T*."]
@view test [layers=main,incenterimage,-anchor,-given,scaled,-inverse,-middle,ray,axis,check,-finish] [ask="Insert I* and T*. Using |(1,−1)|² = 4−r, what are U+V and U−V?"] [note="We get U+V = a+p+d(p−a)/m and U−V = (a²−q²)/q+dq/m. Hence 2(bU+cV) = ap+4m+a²+(d/m)(2h−ap). Substituting d/m = 1+ap/h and p² = h+2m reduces this to 2(h+ap)+2mL/h = 2L(j+l), as required."]
@view return [layers=main,-incenterimage,anchor,given,-scaled,-inverse,-middle,-ray,-axis,-check,finish] [ask="Why is d > 0 important when returning to the original four points?"] [note="The equation now contains X*,J*,I*,T*. Its nonzero constant excludes the inversion center. Inverting therefore gives a genuine circle through X,J,I,T. The inversion changed the two original circle intersections into line intersections, which made the median calculation linear."]
# An arc midpoint and a reflected intersection
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 1, problem 3.

# 2020 Team Selection Test, p. 15.

B = (-4, 0) [layers=given]
C = (4, 0) [layers=given]
A = (-3.25, 3) [layers=anchor]
abc = polygon(A, B, C) [layers=given]

w = circumcircle(A, B, C) [color=gray, label="Γ", layers=given]
I = incenter(A, B, C) [label_angle=325, label_dist=5, layers=given]
E = intersect(line(B, I), segment(A, C)) [layers=given]
F = intersect(line(C, I), segment(A, B)) [label_angle=280, label_dist=16, layers=given]
be = segment(B, E) [color=gray, layers=given]
cf = segment(C, F) [color=gray, layers=given]
ef = segment(E, F) [color=gray, layers=given]
ai = segment(A, I) [color=teal, layers=given]
K = intersect(line(A, I), ef) [label_angle=225, label_dist=6, layers=given]
T = intersect(w, perp_bisector(B, C), same_side(A, line(B, C))) [layers=given]
M = midpoint(B, C) [hidden]
X = intersect(w, line(A, M), other(A)) [layers=given]
ax = segment(A, X) [color=blue, layers=given]
u = circumcircle(A, E, F) [color=teal, layers=given]
S = intersect(u, w, other(A)) [layers=given]
S' = reflect(S, line(A, I)) [label_angle=65, label_dist=23, layers=given]
ss = segment(S, S') [color=gray, dash=dashed, layers=given]
v = circumcircle(A, S', K) [color=blue, layers=given]
J = intersect(v, line(A, X), other(A)) [label_angle=20, label_dist=7, layers=given]
z = circumcircle(T, J, I) [color=purple, layers=finish]

A_1 = (-1.25, 2.5) [label="A", label_angle=150, label_dist=8, layers=scaled]

B_1 = translate(homothety(B, A, (dist(A, C)/dist(A, B))/5), A, A_1) [label="B*", color=blue, layers=inverse]
C_1 = translate(homothety(C, A, (dist(A, B)/dist(A, C))/5), A, A_1) [label="C*", color=teal, label_angle=60, label_dist=8, layers=inverse]
E_1 = translate(homothety(E, A, (dist(A, B)*dist(A, C)/(dist(A, E)*dist(A, E)))/5), A, A_1) [label="E*", color=teal, layers=inverse]
F_1 = translate(homothety(F, A, (dist(A, B)*dist(A, C)/(dist(A, F)*dist(A, F)))/5), A, A_1) [label="F*", color=blue, layers=inverse]
S_1 = intersect(line(B_1, C_1), line(E_1, F_1)) [label="S*", color=purple, layers=inverse]
s1 = line(E_1, F_1) [color=blue, layers=inverse]
g1 = line(B_1, C_1) [color=teal, layers=inverse]
ab1 = segment(A_1, F_1) [color=gray, layers=inverse]
ac1 = segment(A_1, E_1) [color=gray, layers=inverse]

K_1 = translate(homothety(K, A, (dist(A, B)*dist(A, C)/(dist(A, K)*dist(A, K)))/5), A, A_1) [label="K*", color=teal, layers=middle]
R_1 = reflect(S_1, parallel(A_1, line(A, I))) [label="(S′)*", color=purple, layers=middle]
k1 = circumcircle(A_1, E_1, F_1) [color=teal, layers=middle]
ak1 = line(A_1, K_1) [color=gray, dash=dashed, layers=middle]

X_1 = translate(homothety(X, A, (dist(A, B)*dist(A, C)/(dist(A, X)*dist(A, X)))/5), A, A_1) [label="X*", color=blue, label_angle=15, label_dist=8, layers=ray]
J_1 = translate(homothety(J, A, (dist(A, B)*dist(A, C)/(dist(A, J)*dist(A, J)))/5), A, A_1) [label="J*", color=blue, layers=ray]
jx = line(J_1, X_1) [color=blue, layers=ray]
jr = line(R_1, K_1) [color=purple, layers=ray]

I_1 = translate(homothety(I, A, (dist(A, B)*dist(A, C)/(dist(A, I)*dist(A, I)))/5), A, A_1) [label="I*", color=orange, layers=incenterimage]
T_1 = translate(homothety(T, A, (dist(A, B)*dist(A, C)/(dist(A, T)*dist(A, T)))/5), A, A_1) [label="T*", color=orange, layers=axis]
at1 = segment(A_1, T_1) [color=orange, layers=axis]
ai1 = segment(A_1, I_1) [color=orange, layers=incenterimage]

w1 = circumcircle(X_1, I_1, T_1) [color=orange, layers=check]
