@version 2
@writeup "## IGO 2019 Advanced P4\n\nGiven an acute non-isosceles triangle $ABC$ with circumcircle $\\Gamma$. $M$ is the midpoint of segment $BC$ and $N$ is the midpoint of $\\widehat{BC}$ of $\\Gamma$ (the one that doesn't contain $A$). $X$ and $Y$ are points on $\\Gamma$ such that $BX\\parallel CY\\parallel AM$. Assume there exists point $Z$ on segment $BC$ such that circumcircle of triangle $XYZ$ is tangent to $BC$. Let $\\omega$ be the circumcircle of triangle $ZMN$. Line $AM$ meets $\\omega$ for the second time at $P$. Let $K$ be a point on $\\omega$ such that $KN\\parallel AM$, $\\omega_b$ be a circle that passes through $B$, $X$ and tangents to $BC$ and $\\omega_c$ be a circle that passes through $C$, $Y$ and tangents to $BC$. Prove that circle with center $K$ and radius $KP$ is tangent to 3 circles $\\omega_b$, $\\omega_c$ and $\\Gamma$.\n"
@title "IGO 2019 Advanced P4 · Reduce three contacts to one distance"
@layer centres [visible=false]
@layer power [visible=false]
@layer coords [visible=false]
@layer radius [visible=false]
@layer contact [visible=false]
@layer target [visible=false]
@view read [layers=main,-centres,-power,-coords,-radius,-contact,-target] [ask="Two parallel chords, BX and CY, share a perpendicular bisector. Which three circle centres lie on it?"] [note="The centres I,J of the circles at B,C and the centre O of Γ all lie on this line. Set B=(−1,0), C=(1,0), O=(0,o), N=(0,−h), with o,h positive since ABC is acute. The radius R=o+h gives h²+2oh=1."]
@view centres [layers=main,centres,-power,-coords,-radius,-contact,-target] [ask="Write AM in direction (t,1). Why are I,J at (−1,o+t),(1,o−t)? Where does their line meet BC?"] [note="Their common line is y=o−tx, through O perpendicular to the parallel chords. The centres lie vertically over B,C by tangency. Since AB ≠ AC, t ≠ 0. Write S=(o/t,0) for the crossing. Reflection in IJ sends BC to XY, so S lies on XY too."]
@view power [layers=main,centres,power,-coords,-radius,-contact,-target] [ask="Put Z=(z,0). The circle through X,Y,Z gives SZ² = SX·SY. What does power to Γ say about t and z?"] [note="Both products are powers from S, so (z−o/t)²=(o/t)²−1. Thus t(1+z²)=2oz and |t|<o because Z is between B and C. Equality would collapse a chord. In particular o+t and o−t are positive radii."]
@view parallel [layers=main,-centres,-power,coords,-radius,-contact,-target] [ask="The circle through Z,M,N has equation x²+y² = zx−hy. Substitute (x,y)=(ts,s) for P, then (ts,s−h) for K. What changes?"] [note="Besides M and N respectively, the parameter values are s=(tz−h)/(1+t²) and s=(tz+h)/(1+t²). Subtract the point coordinates to get K−P = h(2t,1−t²)/(1+t²)."]
@view radius [layers=main,centres,-power,coords,radius,-contact,-target] [ask="Thus KP = h. To touch Γ internally we need OK = R−h = o. Which identity in the coordinates K=(x,y) says this?"] [note="It is x²+y²−2oy=0. By the small circle this expression is zx−(h+2o)y = zx−y/h. Substitute x=t(tz+h)/(1+t²), y=t(z−th)/(1+t²). The result is t[t(1+z²)−2oz]/(1+t²)=0."]
@view other [layers=main,centres,-power,-coords,radius,contact,-target] [ask="For the circle at B, expand KI²−(h+o+t)². How does KN ∥ AM remove the extra terms?"] [note="On cancelling 1−h²−2oh, the result is x²+y²−2oy+2[x−t(y+h)]. The first part vanishes by OK=o and the bracket because K lies on the line through N parallel to AM. Thus KI=h+(o+t)."]
@view finish [layers=main,centres,-power,-coords,-radius,contact,target] [ask="For J the bracket just changes sign. Which tangencies are external, and what single relation was needed from Z?"] [note="KJ=h+(o−t), so the new circle touches both side circles externally and Γ internally. The only extra metric information needed was t(1+z²)=2oz, obtained by comparing the powers from S."]
# Parallel chords, a median and three tangencies

B = (-4, 0)
C = (4, 0)
A = (-2.2, 6.1)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=blue, label="Γ"]
M = midpoint(B, C) [label_angle=285, label_dist=9]
N = intersect(Γ, perp_bisector(B, C), opposite_side(A, line(B, C)))
am = line(A, M) [color=gray, dash=dashed]
X = intersect(Γ, parallel(B, am), other(B)) [label_angle=200, label_dist=11]
Y = intersect(Γ, parallel(C, am), other(C))
bx = segment(B, X) [color=gray]
cy = segment(C, Y) [color=gray]
T = intersect(line(X, Y), line(B, C)) [hidden]
Z = intersect(segment(B, C), circle(T, sqrt(power(T, Γ))), near(M))
u = circumcircle(X, Y, Z) [color=gray, dash=dashed]
ω = circumcircle(Z, M, N) [color=teal, label="ω"]
P = intersect(am, ω, other(M))
K = intersect(parallel(N, am), ω, other(N)) [label_angle=75, label_dist=9]
kn = segment(K, N) [color=teal]
ω_b = circle(intersect(perp(B, line(B, C)), perp_bisector(B, X)), B) [color=orange, label="ω_b", label_angle=120, label_dist=14]
ω_c = circle(intersect(perp(C, line(B, C)), perp_bisector(C, Y)), C) [color=orange, label="ω_c"]
v = circle(K, P) [color=purple, width=2, layers=target]
kp = segment(K, P) [color=purple, layers=target]

I = center(ω_b) [color=orange, label_angle=240, label_dist=20, layers=centres]
J = center(ω_c) [color=orange, layers=centres]
O = center(Γ) [color=blue, layers=centres]
ij = line(I, J) [color=purple, layers=centres]
bi = segment(B, I) [color=orange, layers=centres]
cj = segment(C, J) [color=orange, layers=centres]

S = intersect(ij, line(B, C)) [color=purple, layers=power]
sx = line(X, Y) [color=teal, layers=power]
sz = segment(S, Z) [color=purple, layers=power]

mn = segment(M, N) [color=orange, layers=coords]
mz = segment(M, Z) [color=orange, layers=coords]
mp = segment(M, P) [color=purple, layers=coords]

kpr = segment(K, P) [color=purple, layers=radius]
mnh = segment(M, N) [color=orange, layers=radius]
mr = mark_segment(M, N) [color=orange, layers=radius]
kr = mark_segment(K, P) [color=purple, layers=radius]

ok = segment(O, K) [color=blue, layers=contact]
ik = segment(I, K) [color=teal, layers=contact]
jk = segment(J, K) [color=teal, layers=contact]

claim KP = MN
claim OK = OM
claim tangent(v, ω_b)
claim tangent(v, ω_c)
claim tangent(v, Γ)
