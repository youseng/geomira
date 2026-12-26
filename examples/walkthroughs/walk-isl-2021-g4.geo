@version 2
@writeup "## ISL 2021 G4\n\nLet $ABCD$ be a quadrilateral inscribed in a circle $\\Omega$. Let the tangent to $\\Omega$ at $D$ intersect the rays $BA$ and $BC$ at points $E$ and $F$, respectively. A point $T$ is chosen inside the triangle $ABC$ so that $TE\\parallel CD$ and $TF\\parallel AD$. Let $K\\ne D$ be a point on the segment $DF$ such that $TD=TK$.\n\nProve that the lines $AC$, $DT$ and $BK$ intersect at one point.\n"
@title "ISL 2021 G4 · Reading a chord from its intercept"
@layer normal [visible=false]
@layer intercepts [visible=false]
@layer equal [visible=false]
@layer crossing [visible=false]
@layer test [visible=false]
@layer result [visible=false]
@view start [layers=main,-normal,-intercepts,-equal,-crossing,-test,-result] [ask="The tangent contains E, F, D and K. Make it the horizontal axis with D at the origin. What scale simplifies the circle?"] [note="Choose the diameter as one unit and let positive y point into the circle. Its center is (0, 1/2), so the equation becomes x²+y² = y. Every point other than D has positive y. The ratio t = x/y now records a line through D."]
@view parameter [layers=main,normal,-intercepts,-equal,-crossing,-test,-result] [ask="On x²+y² = y, a point with t = x/y has coordinates (t,1)/(1+t²). What is the chord through parameters u and v?"] [note="Substitute x = ty to obtain the point formula. A line αx + βy = 1 cuts the circle at the roots of t²−αt+1−β = 0. For roots u,v this gives (u+v)x + (1−uv)y = 1. Its horizontal intercept is 1/(u+v) when finite."]
@view intercepts [layers=main,normal,intercepts,-equal,-crossing,-test,-result] [ask="Write a,b,c for A,B,C. The chord formula gives E at 1/(a+b) and F at 1/(b+c). How do the two parallels locate T?"] [note="For T = (x,y), the parallel to DC gives x = 1/(a+b) + cy. The parallel to DA gives x = 1/(b+c) + ay. Subtract and cancel c−a, which is nonzero. With p = (a+b)(b+c) this gives y = −1/p and x = b/p. Both factors of p are nonzero because E and F exist."]
@view equal [layers=main,normal,-intercepts,equal,-crossing,-test,-result] [ask="T = (b/p,−1/p), where p = (a+b)(b+c). How does TD = TK locate K? Which line is parallel to TK?"] [note="The perpendicular from T to the tangent bisects DK, so K is at 2b/p. In particular b ≠ 0 because K ≠ D. The vector from T to K is (b,1)/p, parallel to DB. Also DT has parameter −b, reflecting DB in the vertical axis as a line."]
@view target [layers=main,-normal,-intercepts,-equal,crossing,-test,-result] [ask="K is at 2b/p. Put Y = DT ∩ AC. From x/y = −b and the chord AC, what is 1/y at Y?"] [note="D and T are on opposite sides of AC because D is opposite B and T is inside ABC. Hence Y is finite and strictly between D and T. Substitute x = −by into (a+c)x + (1−ac)y = 1 to obtain 1/y at Y equal to 1−ac−b(a+c)."]
@view slope [layers=main,-normal,-intercepts,-equal,crossing,test,-result] [ask="At B and Y, the values of 1/y differ by p. On a line x = my + q, how do the values of x/y differ?"] [note="At B we have 1/y = 1+b². Subtracting the value at Y gives b²+ac+b(a+c) = p, so the heights differ. On the line BY, x/y = m + q/y. Thus b−(−b) = qp and its horizontal intercept is q = 2b/p."]
@view finish [layers=main,-normal,-intercepts,equal,crossing,-test,result] [ask="BY meets the tangent at 2b/p, exactly K. Why would another choice of length unit leave the conclusion unchanged?"] [note="K belongs to BY, so the lines BK, DT and AC meet at Y. Every step used a common scale. Changing units multiplies both intercepts by the same factor and leaves all ratios x/y unchanged. The diameter choice just made the quadratic monic."]
# Parallels from a tangent to a cyclic quadrilateral

O = (0, 0) [hidden]
Ω = circle(O, 5) [color=blue, label="Ω"]
A = on(Ω, 158)
B = on(Ω, 221)
C = on(Ω, 34)
D = on(Ω, 90)
q = polygon(A, B, C, D)
m = tangent(D, Ω) [color=gray]
E = intersect(m, line(B, A))
F = intersect(m, line(B, C))
T = intersect(parallel(E, line(C, D)), parallel(F, line(A, D)))
K = intersect(line(D, F), circle(T, D), other(D))
s_1 = segment(A, E) [color=teal]
s_2 = segment(C, F) [color=teal]
s_3 = segment(T, E) [color=teal]
s_4 = segment(T, F) [color=teal]
s_5 = segment(T, K) [color=teal]
td = segment(T, D) [color=teal]
x = line(A, C) [color=gray, layers=crossing]
y = line(D, T) [color=purple, layers=crossing]
z = line(B, K) [color=purple, layers=result]

U = reflect(D, O) [color=orange, layers=normal]
du = segment(D, U) [color=orange, dash=dashed, layers=normal]
r = mark_right(E, D, U) [layers=normal]

de = segment(D, E) [color=orange, width=2, layers=intercepts]
df = segment(D, F) [color=purple, width=2, layers=intercepts]

M = foot(T, m) [color=orange, layers=equal]
tm = segment(T, M) [color=orange, layers=equal]
dm = mark_segment(D, M) [layers=equal]
mk = mark_segment(M, K) [layers=equal]
db = segment(D, B) [color=purple, dash=dashed, layers=equal]

Y = intersect(x, y) [color=orange, layers=crossing]

by = segment(B, Y) [color=orange, width=2, layers=test]
