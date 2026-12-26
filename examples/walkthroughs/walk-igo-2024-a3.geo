@version 2
@writeup "## IGO 2024 Advanced P3\n\nIn the triangle $\\bigtriangleup ABC$ let $D$ be the foot of the altitude from $A$ to the side $BC$ and $I$, $I_A$, $I_C$ be the incenter, $A$-excenter, and $C$-excenter, respectively. Denote by $P\\neq B$ and $Q\\neq D$ the other intersection points of the circle $\\bigtriangleup BDI_C$ with the lines $BI$ and $DI_A$, respectively. Prove that $AP=AQ$.\n"
@title "IGO 2024 Advanced P3 · An antipode and a second secant"
@layer bisectors [visible=false]
@layer antipode [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer answer [visible=false]
@view start [layers=main,-bisectors,-antipode,-first,-second,-answer] [ask="Take D = (0,0), A = (0,1), B = (−b,0), C = (c,0). If p = tan(B/2) and q = tan(C/2), what are b,c?"] [note="The right triangles at D give b = cot B = (1−p²)/(2p) and c = cot C = (1−q²)/(2q). Half-angle parameters make both internal and external bisector slopes easy to use."]
@view bisectors [layers=main,bisectors,-antipode,-first,-second,-answer] [ask="The external bisector at B is x = −b−py. What are the coordinates of I_A and I_C?"] [note="The external bisector at C is x = c+qy and the internal one is y = q(c−x). Intersect each with x = −b−py. This gives I_A = (p−q,pq−1)/(2pq) and I_C = (−(1+pq)/2,(p+q)/(2p))."]
@view circle [layers=main,bisectors,antipode,-first,-second,-answer] [ask="Write the circle through B,D,I_C as x²+y²+bx−ky = 0. Why does it have diameter PI_C?"] [note="At B the internal and external bisectors are perpendicular, so ∠PBI_C is right. Substituting I_C gives k = y+x(x+b)/y = 1+q(1+p²)/(2p). Since the center is (−b/2,k/2), we can find P by subtraction."]
@view first [layers=main,-bisectors,antipode,first,-second,-answer] [ask="From P + I_C = (−b,k), how simple is AP²?"] [note="We obtain 2P = (p+q,1+pq). Subtracting 2A and taking the squared length gives 4AP² = (p+q)²+(pq−1)² = (1+p²)(1+q²). Call that product N."]
@view second [layers=main,-bisectors,-antipode,-first,second,-answer] [ask="Write d = p−q and e = pq−1. For Q = t(d,e), which expression for t comes from the circle equation?"] [note="Since Q ≠ D, dividing the equation by t gives t(d²+e²) = −bd+ke. Substitution of b,k yields [−(1−p²)(p−q)+(2p+q(1+p²))(pq−1)]/(2p) = (N−4)/2."]
@view simplify [layers=main,-bisectors,-antipode,first,second,-answer] [ask="How does d²+e² = N−4pq help eliminate t from AQ² = 1+t²(d²+e²)−2te?"] [note="Replace t(d²+e²) by (N−4)/2. Then AQ² = 1+t[(N−4)/2−2(pq−1)] = 1+t(d²+e²)/2 = N/4. This agrees with AP²."]
@view check [layers=main,-bisectors,-antipode,first,second,answer] [ask="Why did one intersection use a diameter and the other a parameter?"] [note="P has a known antipode because the bisectors at B meet at right angles. D is a known intersection on the other secant, so its zero parameter factors out. Both shortcuts avoid solving a quadratic."]
# The incenter, two excenters and a circle through an altitude foot

A = (-2, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
ad = segment(A, D) [color=gray]
r = mark_right(A, D, C)
I = incenter(A, B, C) [label_angle=75]
I_A = excenter(A, B, C)
I_C = excenter(C, A, B)
ai = segment(A, I_A) [color=gray, dash=dashed]
ci = segment(C, I_C) [color=gray, dash=dashed]
u = circumcircle(B, D, I_C) [color=teal]
P = intersect(line(B, I), u, other(B))
Q = intersect(line(D, I_A), u, other(D))
bp = segment(B, P) [color=blue]
iq = segment(I_A, Q) [color=blue]
ap = segment(A, P) [color=purple, layers=first]
aq = segment(A, Q) [color=purple, layers=second]

bi = segment(B, I_C) [color=orange, layers=bisectors]
ia = segment(I_A, I_C) [color=orange, layers=bisectors]
ci1 = segment(C, I_A) [color=teal, layers=bisectors]

jp = segment(P, I_C) [color=purple, width=2, layers=antipode]
bi2 = segment(B, I_C) [color=orange, layers=antipode]
rb = mark_right(P, B, I_C) [color=orange, layers=antipode]

dq = segment(D, Q) [color=orange, width=2, layers=second]

answercircle = circle(A, P) [color=purple, dash=dashed, layers=answer]
