@version 2
@writeup "## Iran TST 2022 P3\n\nIncircle $\\omega$ of triangle $ABC$ is tangent to sides $CB$ and $CA$ at $D$ and $E$, respectively. Point $X$ is the reflection of $D$ with respect to $B$. Suppose that the line $DE$ is tangent to the $A$-excircle at $Z$. Let the circumcircle of triangle $XZE$ intersects $\\omega$ at $K$, for the second time. Prove that the intersection of $BK$ and $AZ$ lies on $\\omega$.\n"
@title "Iran TST 2022 P3 · Parametrize the incircle by its chords"
@layer ex [visible=false]
@layer scaled [visible=false]
@layer join [visible=false]
@layer contact [visible=false]
@layer result [visible=false]
@view start [layers=main,-ex,-scaled,-join,-contact,-result] [ask="Let F,G be the other contacts of the A-excircle with BC,CA. Put BD = b and DC = d. Which two lengths equal DZ and EZ?"] [note="Equal tangents give CF = CG = b, since the A-excircle divides BC in the reverse lengths of the incircle. Indeed the equal tangent lengths from A are AB+BF and AC+CF. Thus DZ = DF = |d−b| and EZ = EG = d+b."]
@view length [layers=main,ex,-scaled,-join,-contact,-result] [ask="Why must D lie between E and Z? Compare DE to the strict triangle bound DE < 2d."] [note="Since EZ > DZ, the alternative to D between E,Z would give DE = EZ+DZ ≥ 2d. Hence DE = EZ−DZ = 2 min(b,d) < 2d, forcing b < d. Therefore DX = 2b = DE. Scale that common length to 1."]
@view model [layers=main,-ex,scaled,-join,-contact,-result] [ask="Use D as origin, with X = (−1,0), E = (u,v), v > 0, u²+v² = 1. What are Z,F and the equation of ω?"] [note="Put t = DF > 0, so Z = −tE, F = (t,0) and B = (−1/2,0). As BC is tangent at D, ω has equation x²+y² = y/v, by substitution of E. Every point on ω except D has the form L(q) = (q,1)/(v(1+q²)), with q = x/y."]
@view other [layers=main,ex,scaled,-join,-contact,-result] [ask="The powers DX·DF = DE·DZ put F on (XZE). Substitute L(q) in that circle. What is the parameter of K?"] [note="The circle through X,F,E is x²+y²+(1−t)x+(t−1)(1+u)y/v−t = 0 by substitution. Multiplying the equation on ω by v²(1+q²) gives 1+(1−t)vq+(t−1)(1+u)−tv²(1+q²) = 0. The roots sum to (1−t)/(tv). Remove q_E = u/v to get q_K = 1/(tv)−(1+u)/v."]
@view second [layers=main,-ex,-scaled,join,-contact,-result] [ask="Check the chord equation (q+p)x+(1−qp)y = 1/v for L(q),L(p). Which parameter gives the other intersection T of BK with ω?"] [note="Substitution verifies the chord equation at both points. Since B = (−1/2,0), we need p+q_K = −2/v. Hence p = (u−1)/v−1/(tv). The first term suggests looking for a point W on AZ with that parameter."]
@view parallel [layers=main,-ex,-scaled,-join,contact,-result] [ask="Map Z to ω by the dilation from A taking the excircle to the incircle. What is its image W?"] [note="The center J maps to I and JZ is perpendicular to DE with horizontal component −t(1+u) < 0. Thus IW has unit direction (−v,u). Because I = (0,1/(2v)), W = (−1/2,(1+u)/(2v)). Its parameter is w = −v/(1+u) = (u−1)/v, as expected."]
@view finish [layers=main,-ex,-scaled,join,contact,result] [ask="We have p = w−1/(tv). Test whether Z = −t(u,v) lies on the chord from L(w) to L(p)."] [note="The substitution gives −t[(w+p)u+(1−wp)v]. At p = w the bracket vanishes because 2wu+(1−w²)v = 0. Its coefficient of p is u−wv = 1. Subtracting 1/(tv) from p therefore gives 1/v after multiplying by −t. Hence W,T,Z are collinear. As W lies on AZ, the requested intersection is T on ω."]
# An incircle chord tangent to an excircle
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# 2022 Team Selection Test, p. 13.

# Change the sine of half the angle at C while preserving tangency.
B = (-4, 0) [label_angle=220, label_dist=7]
C = (4, 0)
x = param(1/4, 2/5, 1/3)
a = dist(B, C)
t = a / (1 + x)
z = a*x / (1 - x - x*x)
A = intersect(circle(B, a - t + z), circle(C, t + z), orient(+))
abc = polygon(A, B, C)
I = incenter(A, B, C) [color=blue, label_angle=265, label_dist=5, layers=contact]
D = foot(I, line(C, B))
E = foot(I, line(C, A))
w = circle(I, D) [color=blue, label="ω"]
X = reflect(D, B)
xb = segment(X, B)
J = excenter(A, B, C) [color=teal, layers=contact]
v = circle(J, dist(J, line(B, C))) [color=teal]
Z = foot(J, line(D, E)) [label_angle=295, label_dist=8]
ez = segment(E, Z) [color=gray]
u = circumcircle(X, Z, E) [color=purple]
K = intersect(u, w, other(E)) [label_angle=115, label_dist=6]
az = segment(A, Z) [color=blue]
bk = segment(B, K) [color=blue]
T = intersect(line(A, Z), line(B, K)) [label="T", color=teal, layers=result]

F = foot(J, line(B, C)) [color=orange, layers=ex]
G = foot(J, line(A, C)) [color=orange, layers=ex]
cg = segment(C, G) [color=orange, layers=ex]
cf = segment(C, F) [color=orange, layers=ex]
eg = segment(E, G) [color=gray, dash=dashed, layers=ex]

xe = segment(X, E) [color=purple, layers=scaled]
dx = segment(D, X) [color=orange, width=2, layers=scaled]
de = segment(D, E) [color=orange, width=2, layers=scaled]

dk = segment(D, K) [color=orange, dash=dashed, layers=join]
bk1 = line(B, K) [color=blue, layers=join]

W = homothety(Z, A, dist(A, I)/dist(A, J)) [color=orange, layers=contact]
iw = segment(I, W) [color=orange, layers=contact]
jz = segment(J, Z) [color=orange, layers=contact]
aj = segment(A, J) [color=gray, dash=dashed, layers=contact]

wt = segment(W, T) [color=purple, width=2, layers=result]
