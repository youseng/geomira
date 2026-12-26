@version 2
@writeup "## Iran TST 2016 P14\n\nPoints $X$ and $Y$ are located on sides $AB$ and $AC$ of triangle $ABC$ ($X,Y\\ne A$) such that the reflection of line $BC$ with respect to $XY$ is tangent to the circumcircle of triangle $AXY$. If $O$ denotes the circumcenter of triangle $ABC$, prove that the circumcircle of triangle $AXY$ is tangent to the circumcircle of triangle $BOC$.\n"
@title "Iran TST 2016 P14 · Translate a reflected tangent into a centre distance"
@layer reflection [visible=false]
@layer centre [visible=false]
@layer projection [visible=false]
@layer normal [visible=false]
@layer goal [visible=false]
@view read [layers=main,-reflection,-centre,-projection,-normal,-goal] [ask="Call the centre of (AXY) J and reflect it in XY to N. Which distance from N equals r=JA?"] [note="The given tangency reflects to tangency of the circle centred at N with BC. Hence the absolute height of N above BC is r. The aim is to encode that height using the distance between the two original centres."]
@view centre [layers=main,reflection,-centre,-projection,-normal,-goal] [ask="Take B=(−1,0), C=(1,0), A=(a,h), O=(0,o). What are the centre K and radius of (BOC)?"] [note="Here 2oh=a²+h²−1. Equal distances to B and O give K=(0,k) with k=(o²−1)/(2o). Put ρ=o−k=(1+o²)/(2o). The radius is |ρ| since o may be negative. The named circle requires o≠0."]
@view power [layers=main,-reflection,centre,-projection,-normal,-goal] [ask="Why is |A−K|²−ρ²=2ρh? What happens if we replace A by J=A+v?"] [note="The power at A is a²+h²−2kh−1=2(o−k)h. Expanding with J=A+v yields |J−K|²−r²−ρ²=2ρh+2(A−K)·v. We now need a geometric reading of the last dot product."]
@view projection [layers=main,-reflection,-centre,projection,-normal,-goal] [ask="Let u,w be unit vectors along AB,AC. Why does N−A equal Tv for the symmetric map Tz=2u(u·z)+2w(w·z)−z?"] [note="The midpoint of chord AX is the projection of J onto AB, giving X−A=2u(u·v). Likewise Y−A=2w(w·v). Since N+J=X+Y by reflection, subtracting gives N−A=Tv. The displayed formula implies x·Ty=Tx·y for all vectors x,y."]
@view normal [layers=main,reflection,centre,projection,normal,-goal] [ask="For n=(0,1), how does Tn compare with A−K? Use |AB|²=2(1+a+oh) and |AC|²=2(1−a+oh)."] [note="The common denominator (1+oh)²−a² simplifies to h²(1+o²). Therefore the first coordinate of Tn is h[(a+1)/(1+a+oh)+(a−1)/(1−a+oh)]=2ao/(1+o²). The second is h²[1/(1+a+oh)+1/(1−a+oh)]−1=(1−o²+2oh)/(1+o²). Hence Tn=(A−K)/ρ."]
@view height [layers=main,reflection,centre,-projection,normal,-goal] [ask="By symmetry (A−K)·v=ρ n·Tv. Why does this make |J−K|²−r²−ρ² equal to ±2ρr?"] [note="The expression becomes 2ρ(h+n·Tv)=2ρ n·N. This is the signed height found at the start, multiplied by 2ρ. Its absolute value is 2|ρ|r."]
@view check [layers=main,-reflection,centre,-projection,-normal,goal] [ask="The squared distance is (r+|ρ|)² or (r−|ρ|)². Which tangencies does this include? Could the circles coincide?"] [note="These are external and internal tangency. The circles cannot coincide because A has nonzero power 2ρh with respect to (BOC) and belongs to (AXY)."]
# A reflected tangent and two circumcircles
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 1, problem 2.

# 2016 Team Selection Test, p. 15, problem 4.

B = (-4, 0)
C = (4, 0)
A = (-5.5, 9)
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
# The slider varies XY while keeping the reflected line tangent.
k = param(1/4, 3/4, 5/12)
Y_1 = divide(A, C, k) [hidden]
U = circumcenter(A, B, Y_1) [hidden]
V = reflect(U, line(B, Y_1)) [hidden]
W = intersect(perp(V, line(B, C)), circle(V, dist(U, A)), opposite_side(A, line(B, C))) [hidden]
T = intersect(line(A, W), line(B, C)) [hidden]
r = dist(A, T) / dist(A, W)
X = homothety(B, A, r)
Y = homothety(Y_1, A, r)
xy = segment(X, Y) [color=teal]
E = reflect(B, line(X, Y)) [hidden]
F = reflect(C, line(X, Y)) [hidden]
l = reflect(line(B, C), line(X, Y)) [color=teal]
u = circumcircle(A, X, Y) [color=blue]
v = circumcircle(B, O, C) [color=purple, layers=centre]
L = foot(circumcenter(A, X, Y), l) [color=teal]

J = center(u) [color=blue]
K = center(v) [color=purple, layers=centre]

N = reflect(J, line(X, Y)) [color=orange, layers=reflection]
z = circle(N, X) [color=orange, layers=reflection]
R = foot(N, B, C) [color=orange, layers=reflection]
nr = segment(N, R) [color=orange, layers=reflection]
claim on(R, z)
claim on(Y, z)

jk = segment(J, K) [color=purple, layers=centre]
ka = segment(K, A) [color=orange, layers=centre]
ko = segment(K, O) [color=gray, layers=centre]

D = midpoint(A, X) [color=orange, layers=projection]
E1 = midpoint(A, Y) [label="E", color=teal, layers=projection]
jd = segment(J, D) [color=orange, layers=projection]
je = segment(J, E1) [color=teal, layers=projection]
claim perpendicular(jd, line(A, B))
claim perpendicular(je, line(A, C))

ak = line(A, K) [color=gray, layers=normal]
nv = line(J, N) [color=orange, layers=normal]
claim perpendicular(nv, xy)

claim tangent(u, v)
