@version 2
@writeup "## Vietnam TST 2023 P3\n\nLet $ABC$ be an acute, non-isosceles triangle with circumcircle $(O)$. $BE, CF$ are the heights of $\\triangle ABC$, and $BE, CF$ intersect at $H$. Let $M$ be the midpoint of $AH$, and $K$ be the point on $EF$ such that $HK \\perp EF$. A line not going through $A$ and parallel to $BC$ intersects the minor arc $AB$ and $AC$ of $(O)$ at $P$, $Q$, respectively.\n\nShow that the tangent line of $(CQE)$ at $E$, the tangent line of $(BPF)$ at $F$, and $MK$ concur.\n"
@title "Vietnam TST 2023 P3 · Compare two affine functions along a line"
@layer chord [visible=true]
@layer key [visible=false]
@layer meet [visible=false]
@layer units [visible=false]
@layer bp [visible=false]
@layer parallelCase [visible=false]
@view read [layers=main,chord,-key,-meet,-units,-bp,-parallelCase] [viewport=-0.3,2.3,26] [frame=370,420] [ask="Use B=(−1,0), C=(1,0), A=(a,h), O=(0,o). How can equal radii and the altitude from B give H and M?"] [note="We get 2oh=a²+h²−1. Since H has abscissa a and BH⊥AC, H=(a,z) with z=(1−a²)/h=h−2o. Put b=h−o. Then M=(a,b), |M|²=1+o²=n and MH=o."]
@view feet [layers=main,-chord,-key,-meet,units,-bp,-parallelCase] [viewport=-0.3,2.3,26] [frame=370,420] [ask="Take N as origin. E and F lie on both diameter circles. What does this give for M·F and for the line EF?"] [note="Subtract |F−M|²=o² from |F|²=1 to get M·F=1. So EF has equation M·w=1. Its chord endpoints are F=(M+oJ M)/n and E=(M−oJ M)/n where J rotates by 90° anticlockwise. Indeed the first has h(1+Fₓ)=(1+a)Fᵧ and hence lies on AB."]
@view project [layers=main,-chord,key,-meet,units,-bp,-parallelCase] [viewport=-0.3,2.3,26] [frame=370,420] [ask="As M·H=n−ob, the projection is K=H+ozM/n. Can you find F·K−1 using Fᵧ=(b+oa)/n?"] [note="Since H=M−(0,o), F·K−1=−oFᵧ+oz/n=−o²(1+a)/n. Likewise E·K−1=−o²(1−a)/n. These simple values suggest comparing tangent equations at M and K."]
@view power [layers=main,chord,-key,-meet,-units,bp,-parallelCase] [viewport=-0.3,2.3,26] [frame=370,420] [ask="Write P=(−x,y), Q=(x,y), λ=(x−1)/y. At w=(u,v), why add a multiple of 1+u+λv to |w|²−2ov−1?"] [note="The first expression vanishes along BP, the second on (O). Their combination stays zero at B,P. To make it vanish at F as well, add 2oh(1+u+λv)/(1+a+λh) using h(1+Fₓ)=(1+a)Fᵧ. This gives the power in (BPF)."]
@view tangent [layers=main,chord,key,-meet,-units,bp,-parallelCase] [viewport=-0.3,2.3,26] [frame=370,420] [ask="Differentiate the power at F and dot with w−F. After scaling, how can a tangent equation use the known value F·K−1?"] [note="Multiply by (1+a+λh)/(2(1+a)). The tangent equation becomes L(w)=0 with L(w)=(1+λh/(1+a))(F·w−1)+o[h(1+u)/(1+a)−v]. The other tangent uses E instead of F and negates a and u in the explicit fractions."]
@view values [layers=main,chord,key,-meet,-units,-bp,-parallelCase] [viewport=-0.3,2.3,26] [frame=370,420] [ask="Both forms give o² at M. What happens at K=(a+aoz/n,z+boz/n) when you use hz=1−a²?"] [note="At K the square bracket is 2o+o[a(1−a)−bz]/n. Therefore nL(K)/o²=−(1+a+λh)+2n+a(1−a)−bz=h(o−λ). This is unchanged for E. Thus both affine equations restrict to exactly the same function along MK."]
@view root [layers=main,chord,key,meet,-units,-bp,-parallelCase] [viewport=-0.3,2.3,26] [frame=370,420] [ask="If h(o−λ)≠n we have a common zero. What if the two values on MK agree instead?"] [note="An affine function on MK with different values at M and K has exactly one zero. If h(o−λ)=n, it is constant and equal to o²>0 since ABC is acute. Then both tangents are parallel to MK. We must test whether the arcs allow this."]
@view counter [layers=main,-chord,key,-meet,-units,-bp,parallelCase] [viewport=-0.3,2.3,26] [frame=370,420] [ask="Try A=(−1/2,2) and (±599/617,1024/617). Do the arcs exclude parallel tangents?"] [note="No. Both points lie on the stated arcs by substitution and their positions outside AB,AC. The triangle is acute and scalene. We have o=13/16 and λ=−9/512, so h(o−λ)=425/256=n. The printed conclusion needs either an exception or concurrence at infinity. This figure uses four times those coordinates."]
# A parallel chord and tangents at two altitude feet
# Source: https://artofproblemsolving.com/community/c6h3051855p27497504

B = (-4, 0) [label_angle=230, label_dist=11]
C = (4, 0)
A = (-2, 8)
abc = polygon(A, B, C)

O = circumcenter(A, B, C) [label_angle=300, label_dist=11]
w = circle(O, A) [color=gray]
E = foot(B, line(C, A))
F = foot(C, line(A, B)) [label_angle=155, label_dist=12]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
H = intersect(be, cf) [label_angle=307, label_dist=12]
M = midpoint(A, H) [label_angle=130, label_dist=12]
ah = segment(A, H) [color=gray]
K = foot(H, line(E, F))
ef = segment(E, F)
hk = segment(H, K)
# Slide the chord using its height along the median.
L = on(segment(midpoint(B, C), A), 1/2) [label="", color=gray, layers=chord]
l = parallel(L, line(B, C)) [color=gray, dash=dashed, layers=chord]
P = intersect(l, w, opposite_side(C, line(A, B))) [layers=chord]
Q = intersect(l, w, opposite_side(B, line(A, C))) [layers=chord]
u = circumcircle(C, Q, E) [color=blue, layers=chord]
v = circumcircle(B, P, F) [color=teal, layers=chord]
e = tangent(E, u) [color=blue, layers=chord]
f = tangent(F, v) [color=teal, layers=chord]
mk = line(M, K) [color=purple, layers=key]
T = intersect(e, f) [color=orange, layers=meet]

D0 = foot(A, B, C) [hidden]
N0 = midpoint(B, C) [hidden]
L0 = divide(N0, A, 2*dist(N0, B)*dist(N0, B)/(dist(N0, B)*dist(N0, B)+dist(M, D0)*dist(M, D0))) [hidden]

claim concurrent(e, f, mk)

N = midpoint(B, C) [color=orange, layers=units]
u1 = circle(N, B) [color=orange, layers=units]
u2 = circle(M, A) [color=teal, layers=units]
mf = segment(M, F) [color=teal, layers=units]
nf = segment(N, F) [color=orange, layers=units]
claim on(F, u1)
claim on(F, u2)
claim on(E, u1)
claim on(E, u2)

bp = line(B, P) [color=orange, layers=bp]
ab = segment(A, B) [color=teal, layers=bp]

l0 = parallel(L0, line(B, C)) [color=gray, dash=dashed, layers=parallelCase]
P0 = intersect(l0, w, opposite_side(C, line(A, B))) [label="P", layers=parallelCase]
Q0 = intersect(l0, w, opposite_side(B, line(A, C))) [label="Q", layers=parallelCase]
u0 = circumcircle(C, Q0, E) [color=blue, layers=parallelCase]
v0 = circumcircle(B, P0, F) [color=teal, layers=parallelCase]
e0 = tangent(E, u0) [color=blue, layers=parallelCase]
f0 = tangent(F, v0) [color=teal, layers=parallelCase]
claim parallel(e0, mk)
claim parallel(f0, mk)
