@version 2
@writeup "## JBMO 2024 P2\n\nLet $ABC$ be a triangle such that $AB < AC$. Let the excircle opposite to $A$ be tangent to the lines $AB, AC$ and $BC$ at points $D, E$ and $F$, respectively, and let $J$ be its centre. Let $P$ be a point on the side $BC$. The circumcircles of the triangles $BDP$ and $CEP$ intersect for the second time at $Q$. Let $R$ be the foot of the perpendicular from $A$ to the line $FJ$. Prove that the points $P, Q$ and $R$ are collinear.\n\n(The excircle of a triangle $ABC$ opposite to $A$ is the circle that is tangent to the line segment $BC$, to the ray $AB$ beyond $B$, and to the ray $AC$ beyond $C$.)\n"
@title "JBMO 2024 P2 · Matching powers on a parallel line"
@layer tangents [visible=false]
@layer baseaxis [visible=false]
@layer centres [visible=false]
@layer move [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-tangents,-baseaxis,-centres,-move,-goal] [ask="Call the powers to circles BDP and CEP f and g. Which equality would put R on line PQ?"] [note="The circles are distinct since a single circle cannot contain the collinear B,P,C. Their radical axis is PQ. Thus we need f(R) = g(R). Start at A where the two secants are already marked, then travel to R along a line parallel to BC."]
@view step_2 [layers=main,tangents,-baseaxis,-centres,-move,-goal] [ask="Write a = BC, b = AC, c = AB and s = (a+b+c)/2. Why do AD and AE both equal s?"] [note="Equal tangent lengths give AD = AE, BD = BF and CE = CF. Thus AD + AE = c + BF + b + CF = 2s. In particular BF = s − c. The two powers at A are c·s and b·s, hence f(A) − g(A) = (c−b)s."]
@view step_3 [layers=main,tangents,baseaxis,-centres,-move,-goal] [ask="Take B as origin and BC as the positive horizontal axis. What are the horizontal coordinates of A and R?"] [note="Subtracting AC² from AB² gives c² − b² = 2a x(A) − a². Thus x(A) = (a² + c² − b²)/(2a). As FJ is vertical, x(R) = x(F) = s − c. Hence x(R) − x(A) = (b−c)s/a, a positive shift since b > c."]
@view step_4 [layers=main,-tangents,baseaxis,centres,-move,-goal] [ask="Let U,V be the centres of BDP and CEP. Why is x(V) − x(U) always a/2, independent of P?"] [note="U lies on the perpendicular bisector of BP and V on that of CP. Thus x(U) = x(P)/2 and x(V) = (a + x(P))/2. We will use this fixed separation to compute how a horizontal shift affects the difference of powers."]
@view step_5 [layers=main,-tangents,-baseaxis,centres,move,-goal] [ask="As a point Z moves right by t, how much does f(Z) − g(Z) change? Expand ZU² − ZV²."] [note="The squared radii are constants. The t² terms from the two squared distances cancel, as do the terms involving x(Z). What remains is 2t(x(V) − x(U)) = at. This applies to A and R because AR is perpendicular to FJ, hence horizontal."]
@view step_6 [layers=main,-tangents,-baseaxis,-centres,move,goal] [ask="The shift is t = (b−c)s/a. How does it cancel the initial power difference and explain why P can vary?"] [note="We obtain f(R) − g(R) = (c−b)s + at = 0, so R lies on PQ. Varying P moves the two centres but preserves their horizontal separation. That is why the same point R works for every choice giving the stated circles."]
# An excircle and two circles through P

A = (-2, 7.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
J = excenter(A, B, C)
D = foot(J, A, B)
E = foot(J, A, C)
F = foot(J, B, C)
ω = circle(J, F) [color=gray]
b = segment(B, D)
c = segment(C, E)
base = segment(B, C)
P = on(base, 3/4)
u = circumcircle(B, D, P) [color=blue]
v = circumcircle(C, E, P) [color=teal]
Q = intersect(u, v, other(P))
R = foot(A, F, J) [label_angle=0]
h = segment(R, J) [color=purple]
r = segment(A, R) [color=purple]

tan_AD = segment(A, D) [color=orange, layers=tangents]
tan_AE = segment(A, E) [color=orange, layers=tangents]
tan_BF = segment(B, F) [color=orange, layers=tangents]
tan_CF = segment(C, F) [color=orange, layers=tangents]

L = foot(A, B, C) [color=teal, layers=baseaxis]
x_AL = segment(A, L) [color=teal, layers=baseaxis]
x_LF = segment(L, F) [color=teal, layers=baseaxis]
x_RF = segment(R, F) [color=teal, layers=baseaxis]

U = center(u) [color=blue, layers=centres]
V = center(v) [color=teal, layers=centres]
H = midpoint(B, P) [label="", layers=centres]
K = midpoint(C, P) [label="", layers=centres]
proj_UH = segment(U, H) [color=purple, layers=centres]
proj_VK = segment(V, K) [color=purple, layers=centres]
proj_HK = segment(H, K) [color=purple, layers=centres]

shift_AR = segment(A, R) [color=orange, layers=move]

axis = line(P, Q) [color=orange, layers=goal]
