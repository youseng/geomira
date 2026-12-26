@version 2
@writeup "## China TST 2015 P9\n\nAs shown in the figure, in acute triangle $ABC$, $AB<AC$, and $O,G$ are the circumcenter and centroid of $\\triangle ABC$, respectively. Let $D$ be the midpoint of side $BC$. A point $E$ on the circle with diameter $BC$ satisfies $AE\\perp BC$, and $A,E$ lie on the same side of line $BC$. Extend $EG$ beyond $G$ to meet $OD$ at $F$. The lines through $F$ parallel to $OB,OC$ meet $BC$ at $K,L$, respectively. There exist points $M,N$ in the interiors of segments $AB,AC$, respectively, such that $MK\\perp BC$ and $NL\\perp BC$. Let $\\omega$ be the circle through $B,C$ tangent to $OB,OC$. Prove that the circumcircle of $\\triangle AMN$ is tangent to $\\omega$.\n"
@title "China TST 2015 P9 · Recover the homothety hidden in the centroid"
@layer parallels [visible=false]
@layer setup [visible=true]
@layer goal [visible=true]
@layer centroidCue [visible=false]
@layer midpoints [visible=false]
@layer pencil [visible=false]
@layer centres [visible=false]
@layer negative [visible=false]
@layer contactCue [visible=false]
@view question [layers=main,-parallels,setup,goal,-centroidCue,-midpoints,-pencil,-centres,-negative,-contactCue] [ask="Tangency suggests comparing two centres and their radii. Which coordinates make the two parallel lines do the most work?"] [note="Set D at the origin, B = (−1,0), C = (1,0), E = (x,e), A = (x,h), with e > 0. Then x²+e² = 1. Acuteness gives h > e and AB < AC gives x ≠ 0. Start with G and F before expanding any circle."]
@view centroid [layers=main,-parallels,setup,-goal,centroidCue,-midpoints,-pencil,-centres,-negative,-contactCue] [ask="What is the vector 3G−E? Why does this locate F?"] [note="Since B+C = 0, we have 3G = A. Thus (3G−E)/2 = (0,(h−e)/2) lies on EG and the vertical through D, so it is F. Write f = (h−e)/2."]
@view parallel [layers=main,parallels,setup,-goal,-centroidCue,-midpoints,-pencil,-centres,-negative,-contactCue] [ask="Let O = (0,o). Use the circumcircle and then the two parallels. Can you cancel the factor h−e?"] [note="The identity OA² = OB² gives o = (h²−e²)/(2h). The lines through F meet BC at horizontal coordinates ±f/o. Write k = f/o = h/(h+e). Thus K = (−k,0) and L = (k,0)."]
@view product [layers=main,-parallels,setup,-goal,-centroidCue,midpoints,-pencil,-centres,-negative,-contactCue] [ask="Find the heights of M and N from the side lines. What surprising right angle does their product give?"] [note="The heights are h(1−k)/(1+x) and h(1−k)/(1−x), or k(1∓x)/e. Their product is k², cancelling the product −k² of the horizontal coordinates. Therefore DM ⟂ DN."]
@view pencil [layers=main,-parallels,setup,-goal,-centroidCue,-midpoints,pencil,-centres,-negative,-contactCue] [ask="Describe MN and the circle through D,M,N. How do they give a family of circles through M,N?"] [note="In running coordinates (u,v), the line is xu−ev+k = 0. Both M and N satisfy u²+v² = 2kv/e by the height formulas. Add a multiple of the line equation to the circle equation to fit A."]
@view fit [layers=main,-parallels,setup,goal,-centroidCue,-midpoints,pencil,-centres,-negative,-contactCue] [ask="Try twice the ratio λ = f/e as multiplier. Can you check the equation at A without a long expansion?"] [note="Use u²+v²−2kv/e + 2λ(xu−ev+k) = 0. At (x,h), group (1+2λ)x²+h(h−2λe) = h/e by x²+e² = 1. The remaining terms −2kh/e + 2λk cancel it since k(h+e) = h."]
@view one [layers=main,-parallels,-setup,-goal,-centroidCue,-midpoints,-pencil,centres,-negative,-contactCue] [ask="Write W = (0,−w) for the centre of ω. How does w enter the centre V of the circle just found?"] [note="WB is perpendicular to OB, so w = 1/o and k/e = λw. With E′ = (−x,e) we read off V = (−λx, λe+k/e) = λ(E′−W). The minus sign suggests external tangency."]
@view ratio [layers=main,-parallels,-setup,-goal,-centroidCue,-midpoints,-pencil,centres,negative,-contactCue] [ask="If the homothety ratio is −λ, what should the second radius be? Check the constant term 2λk."] [note="The radius squared is |V|²−2λk = λ²(1+2ew+w²)−2λk = λ²(1+w²) since λew = k. Thus the radii are indeed in ratio λ."]
@view contact [layers=main,-parallels,-setup,goal,-centroidCue,-midpoints,-pencil,centres,-negative,contactCue] [ask="The candidate contact is T = (V+λW)/(1+λ). Why is it on ω?"] [note="We get T = tE′ with t = λ/(1+λ) = (h−e)/(h+e). At T the equation of ω becomes t²+2wet = 1. Substitute w = 2h/(h²−e²) to verify it."]
@view close [layers=main,-parallels,-setup,goal,-centroidCue,-midpoints,-pencil,-centres,-negative,contactCue] [ask="Why does finding this particular point on ω prove tangency rather than just intersection?"] [note="T lies between W and V, with VT = λ·WT. Those lengths are the two radii, so the distance of the centres is their sum. The contact also lies on the ray from D through the reflection of E across OD."]
# Two parallels through a point on the line of centers
# Source: https://www.zyymat.com/2015-china-imo-team-selection-test-2.html
# Test 2, Day 1, Problem 3. English translation from Chinese.

A = (-2.15, 8.9)
B = (-4, 0)
C = (4, 0) [label_angle=275, label_dist=21]
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=100, label_dist=10]
G = centroid(A, B, C) [label_angle=215, label_dist=10, layers=setup]
D = midpoint(B, C) [label_angle=270, label_dist=7]
v = diameter_circle(B, C) [color=gray, dash=dashed]
l = line(B, C) [hidden]
E = intersect(v, perp(A, l), same_side(A, l)) [label_angle=60, label_dist=11]
ae = segment(A, E)
od = segment(O, D)
F = intersect(line(E, G), line(O, D)) [label_angle=335, label_dist=10, layers=setup]
ef = segment(E, F) [color=purple, layers=setup]
K = intersect(l, parallel(F, line(O, B))) [layers=setup]
L = intersect(l, parallel(F, line(O, C))) [layers=setup]
ob = segment(O, B) [layers=parallels]
oc = segment(O, C) [layers=parallels]
fk = segment(F, K) [color=purple, layers=parallels]
fl = segment(F, L) [color=purple, layers=parallels]
M = intersect(line(A, B), perp(K, l)) [label_angle=180]
N = intersect(line(A, C), perp(L, l)) [label_angle=0, label_dist=10]
mk = segment(M, K) [color=teal, layers=setup]
nl = segment(N, L) [color=teal, layers=setup]
W = intersect(perp(B, line(O, B)), perp(C, line(O, C))) [color=blue, layers=centres]
ω = circle(W, B) [color=blue]
u = circumcircle(A, M, N) [color=teal, width=2, layers=goal]

dg = segment(D, G) [color=orange, layers=centroidCue]
eg = segment(E, G) [color=orange, width=2, layers=centroidCue]
gf = segment(G, F) [color=teal, width=2, layers=centroidCue]

dm = segment(D, M) [color=orange, layers=midpoints]
dn = segment(D, N) [color=orange, layers=midpoints]
right = mark_right(M, D, N) [color=orange, layers=midpoints]

mn = line(M, N) [color=orange, layers=pencil]
base = circumcircle(D, M, N) [color=purple, dash=dashed, layers=pencil]

V = center(u) [color=teal, layers=centres]
vw = segment(V, W) [color=orange, width=2, layers=centres]
wb = segment(W, B) [color=blue, layers=centres]

ep = reflect(E, line(O, D)) [color=purple, label="E′", label_angle=15, label_dist=10, layers=negative]
we = segment(W, ep) [color=purple, layers=negative]
dv = segment(D, V) [color=orange, layers=negative]

T = intersect(ω, ray(D, ep), along(+)) [color=orange, label_angle=318, label_dist=11, layers=contactCue]
de1 = ray(D, ep) [color=purple, dash=dashed, layers=contactCue]
tv = segment(T, V) [color=teal, layers=contactCue]
tw = segment(T, W) [color=blue, layers=contactCue]

claim tangent(u, ω)
claim perpendicular(DM, DN)
claim T on u
claim collinear(T, V, W)
