@version 2
@writeup "## ISL 2011 G5\n\nLet $ABC$ be a triangle with incenter $I$ and circumcircle $\\omega$. Let $D$ and $E$ be the second intersection points of $\\omega$ with the lines $AI$ and $BI$, respectively. The chord $DE$ meets $AC$ at a point $F$, and $BC$ at a point $G$. Let $P$ be the intersection point of the line through $F$ parallel to $AD$ and the line through $G$ parallel to $BE$. Suppose that the tangents to $\\omega$ at $A$ and at $B$ meet at a point $K$.\n\nProve that the three lines $AE$, $BD$, and $KP$ are either parallel or concurrent.\n"
@title "ISL 2011 G5 · Finding a homothety with Pascal’s theorem"
@layer target [visible=false]
@layer both [visible=false]
@layer connectors [visible=false]
@layer result [visible=false]
@view pascal [layers=main,-target,-both,-connectors,-result] [ask="Let T = AE ∩ BD, allowing a point at infinity. Which repeated vertices in Pascal’s theorem could bring in the tangents at A and B?"] [note="Pascal says the three intersections of opposite sides of an inscribed hexagon are collinear. A repeated vertex gives a tangent as a limiting side. For the order A,A,D,B,B,E, the opposite pairs give K, AD ∩ BE = I and DB ∩ EA = T. Thus K, I, T are collinear."]
@view tangents [layers=main,target,-both,-connectors,-result] [ask="Pascal in order A,A,D,B,B,E gives K, I, T collinear. Let M be the meeting of the tangents at D and E. Which order puts M on IT?"] [note="Use A,D,D,B,E,E. The three meetings are I, M and T. The tangents at D and E meet since the arc from D through C to E measures ∠A + ∠B < 180°. We now need P on MI."]
@view parallels [layers=main,target,both,-connectors,-result] [ask="Order A,D,D,B,E,E gives M on IT too. Since AD and BE are angle bisectors, which sides are parallel to DM and EM?"] [note="D and E bisect arcs BC and CA respectively, the arcs away from A and B. The two tangents are therefore parallel to the corresponding chords, giving DM ∥ BC and EM ∥ AC."]
@view infinite [layers=main,-target,both,-connectors,-result] [ask="Apply Pascal to C,A,D,D,E,B. The intersections are F, I and the direction of DM ∥ BC. Which two parallels follow?"] [note="The first order gives FI ∥ BC since the third pair is the tangent at D and BC. In the order C,B,E,E,D,A the third pair is the tangent at E and AC. Thus GI ∥ AC."]
@view image [layers=main,-target,both,connectors,-result] [ask="FI ∥ DM and GI ∥ EM. Consider the homothety sending D to F and E to G. Where does M go?"] [note="The order D,G,F,E on the chord makes the scale negative. The image of M lies on the parallel through F to DM and the parallel through G to EM, which meet at I."]
@view again [layers=main,-target,-both,connectors,-result] [ask="The homothety sends M to I. Its images of DI and EI are the parallels through F and G. Where does I go?"] [note="The image lines are FP and GP by definition. Thus I goes to P. A point and its next two images under the same homothety lie on a line through the centre. Hence M, I, P are collinear."]
@view check [layers=main,target,-both,-connectors,result] [ask="M, I, P lie on the line K, I, T. What do these collinearities give when AE and BD are parallel?"] [note="For finite T we have T on KP. If T is at infinity, KP has the common direction of AE and BD. To check KP exists, write vector AD as AF + FD, a positive combination of FC and FG. Similarly BE points between GC and GF. Thus P is inside CFG while K is outside the circle."]
# Two extended bisectors and a pair of tangents
# Keep the tangents at A and B nonparallel. The three target lines may be parallel.

A = (-4, 0)
B = (4, 0)
C = (-1.5, 2.5)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω", label_dist=10]
D = intersect(line(A, I), ω, other(A))
E = intersect(line(B, I), ω, other(B))
F = intersect(line(D, E), line(A, C)) [label_angle=270, label_dist=8]
G = intersect(line(D, E), line(B, C))
P = intersect(parallel(F, line(A, D)), parallel(G, line(B, E))) [label_angle=45, label_dist=6]
K = intersect(tangent(A, ω), tangent(B, ω))
s_1 = segment(A, D) [color=gray]
s_2 = segment(B, E) [color=gray]
s_3 = segment(D, E) [color=gray]
s_4 = segment(A, K) [color=gray]
s_5 = segment(B, K) [color=gray]
s_6 = segment(F, P) [color=teal]
s_7 = segment(G, P) [color=teal]
u = line(A, E) [color=purple, layers=target]
v = line(B, D) [color=purple, layers=target]
m = line(K, P) [color=purple, layers=result]

M = intersect(tangent(D, ω), tangent(E, ω)) [layers=both]
dm = segment(D, M) [color=orange, layers=both]
em = segment(E, M) [color=orange, layers=both]
ki = line(K, I) [color=gray, dash=dashed, layers=both]

fi = segment(F, I) [color=orange, layers=connectors]
gi = segment(G, I) [color=orange, layers=connectors]
de = segment(D, E) [color=teal, layers=connectors]
fg = segment(F, G) [color=purple, layers=connectors]
