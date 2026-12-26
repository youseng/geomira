@version 2
@writeup "## BMO 2017 P2\n\nLet $ABC$ be an acute triangle with $AB<AC$ and let $\\Gamma$ be its circumcircle. Let the tangents to $\\Gamma$ at $B$ and $C$ be $t_{B}$ and $t_{C}$ respectively and let their point of intersection be $L$. The line through $B$ parallel to $AC$ intersects $t_{C}$ at $D$. The line through $C$ parallel to $AB$ intersects $t_{B}$ at $E$. The circumcircle of triangle $BDC$ meets the side $AC$ at $T$ where $T$ lies between $A$ and $C$. The circumcircle of triangle $BEC$ meets the line $AB$ at $S$ where $B$ lies between $A$ and $S$.\nProve that the lines $ST, BC$ and $AL$ are concurrent.\n"
@title "BMO 2017 P2 · Recover two hidden tangents"
@layer first [visible=false]
@layer second [visible=false]
@layer compare [visible=false]
@layer outer [visible=false]
@layer angles [visible=false]
@layer cross [visible=false]
@layer trans [visible=false]
@view start [layers=main,-first,-second,-compare,-outer,-angles,-cross,-trans] [ask="The given tangents touch Γ. Could AB instead be tangent at B to the circle through B,D,C? Test ∠BDC."] [note="Use directed angles modulo 180°. Since DB ∥ AC, ∠BDC is the angle from CA to the tangent at C to Γ. By the tangent–chord theorem it equals ∠ABC. This is precisely the converse tangent test at B for (BDC)."]
@view power [layers=main,first,-second,-compare,-outer,-angles,-cross,-trans] [ask="AB touches (BDC) at B. What are the powers of A for this circle and for (BEC)?"] [note="The first gives AT·AC = AB². Interchanging B and C shows that AC touches (BEC) at C, so AS·AB = AC². Put b = AC and c = AB. Thus AT = c²/b and AS = b²/c."]
@view ratios [layers=main,first,second,-compare,-outer,-angles,cross,trans] [ask="Let P = ST ∩ BC. How do the orders A,T,C and A,B,S affect the Menelaus ratios?"] [note="The line from S through the interior point T crosses segment BC before T. Since AS exceeds AB while AT is less than AC, we have SB/AS = (b²−c²)/b² and AT/TC = c²/(b²−c²). Menelaus in ABC gives BP/PC = (SB/AS)(AT/TC) = c²/b²."]
@view tangents [layers=main,-first,-second,compare,outer,-angles,-cross,-trans] [ask="Let Q = AL ∩ BC. Compare the areas of ABQ and ACQ. What sine ratio is needed to give BQ/QC = c²/b²?"] [note="The tangent rays from L enclose the circle, and A lies across BC from L since ABC is acute. Hence Q lies inside segment BC. The area ratio is BQ/QC = c sin∠BAL/(b sin∠LAC). We need the sine ratio to be c/b."]
@view sines [layers=main,-first,-second,compare,outer,angles,-cross,-trans] [ask="Apply the sine rule in ABL and ACL. What does BL = CL cancel?"] [note="The sine ratio equals BL sin∠ABL/(CL sin∠ACL), so it reduces to sin∠ABL/sin∠ACL. The tangent–chord theorem gives sin∠ACB/sin∠ABC = c/b. Taking sines avoids any concern about supplementary angles."]
@view finish [layers=main,-first,-second,-compare,outer,-angles,cross,trans] [ask="Both P and Q divide BC internally in the ratio c²/b². Why does that prove concurrence?"] [note="An internal ratio determines a unique point. Thus the intersection of ST with BC is on AL. This also derives the usual squared-side ratio of a symmedian directly from the tangents."]
# The tangents and two circles through the base

A = (-1.4, 5.2)
B = (-4, 0) [label_angle=155, label_dist=10]
C = (4, 0) [label_angle=45, label_dist=10]
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
O = circumcenter(A, B, C) [hidden]
t_B = perp(B, line(B, O)) [color=gray, label="t_B"]
t_C = perp(C, line(C, O)) [color=gray, label="t_C"]
L = intersect(t_B, t_C)
D = intersect(parallel(B, line(A, C)), t_C)
E = intersect(parallel(C, line(A, B)), t_B)
d = segment(B, D)
e = segment(C, E)
u = circumcircle(B, D, C) [color=blue]
v = circumcircle(B, E, C) [color=teal]
T = intersect(u, line(A, C), other(C)) [label_angle=90]
S = intersect(v, line(A, B), other(B))
s = segment(B, S)
t = segment(S, T) [color=purple, layers=trans]
l = segment(A, L) [color=purple, layers=outer]
P = intersect(line(S, T), line(B, C)) [color=purple, layers=cross]

t1 = line(A, B) [color=blue, layers=first]
bc1 = segment(B, C) [color=blue, width=2, layers=first]

t2 = line(A, C) [color=teal, layers=second]
at = segment(A, T) [color=teal, width=2, layers=second]

Q = intersect(line(A,L), line(B,C)) [color=orange, layers=compare]

bl = segment(B, L) [color=orange, layers=outer]
cl = segment(C, L) [color=orange, layers=outer]
m1 = mark_segment(B, L, 1) [layers=outer]
m2 = mark_segment(C, L, 1) [layers=outer]

alpha = mark_angle(B, A, L) [color=blue, layers=angles]
beta = mark_angle(L, A, C) [color=teal, layers=angles]
