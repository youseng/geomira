@version 2
@writeup "## ISL 2006 G2\n\nLet $ABCD$ be a trapezoid with parallel sides $AB>CD$. Points $K$ and $L$ lie on the line segments $AB$ and $CD$, respectively, so that $AK/KB=DL/LC$. Suppose that there are points $P$ and $Q$ on the line segment $KL$ satisfying $\\angle APB=\\angle BCD$ and $\\angle CQD=\\angle ABC$.\n\nProve that the points $P$, $Q$, $B$ and $C$ are concyclic.\n"
@title "ISL 2006 G2 · Which crossing survives a dilation?"
@layer apex [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer pair [visible=false]
@layer goal [visible=false]
@view target [layers=main,-apex,-first,-second,-pair,-goal] [ask="A product test for cyclicity needs the intersection of PQ and BC. What makes it easy to locate here?"] [note="Extend AD and BC to S. The dilation centred at S taking AB to DC sends K to L by the division ratios. This puts S, L, K in that order on one ray. Both P and Q are on it."]
@view product [layers=main,apex,-first,-second,-pair,-goal] [ask="We want SP · SQ = SB · SC. If BC were tangent to the circle ABP, what product would we get instead?"] [note="For its second crossing X with SK we would have SP · SX = SB². A dilation could supply the missing factor SC/SB. Now prove the tangency."]
@view tangent [layers=main,apex,first,-second,-pair,-goal] [ask="The parallel bases give ∠APB = 180° − ∠ABC. Which ray through B gives the angle with BA equal to ∠APB?"] [note="Use the ray opposite BC in the converse tangent–chord theorem. Thus BC is tangent at B. In exactly the same way ∠CQD = 180° − ∠BCD gives tangency at C for circle CDQ."]
@view dilate [layers=main,apex,first,second,-pair,-goal] [ask="The dilation sends A,B to D,C and preserves line BC. Why must it take the first circle to the second?"] [note="A circle through D and C tangent to BC at C is unique, since its centre lies on the perpendicular bisector of CD and the perpendicular to BC through C. Sort the two crossings on SK before applying the dilation."]
@view order [layers=main,apex,first,second,pair,-goal] [ask="K is inside the first circle. The nearer crossing is P. On the second circle is Q the nearer or the farther crossing?"] [note="P lies between S and K, so X lies beyond K. Similarly L is interior to the second circle and Q lies beyond L. Hence Q is the image of X, giving SQ/SX = SC/SB."]
@view finish [layers=main,apex,-first,-second,pair,goal] [ask="SP · SX = SB² now yields SP · SQ = SB · SC. Why is the order check essential?"] [note="By the converse of power of a point on the two rays the four points are cyclic. If P = Q a circle through that point, B and C suffices. Pairing Q with P under the dilation instead would give only a ratio and no product."]
# Two angles on a transversal of a trapezoid

A = (-5, 0)
B = (5, 0)
D = (-3, 12)
C = on(segment(D, translate(B, A, D)), 1/2)
q = polygon(A, B, C, D)
K = on(segment(A, B), 7/20)
L = on(segment(D, C), dist(A, K)/dist(A, B))
s_1 = segment(K, L) [color=gray]
P on segment KL such that angle APB = angle BCD, closest to K
Q on segment KL such that angle CQD = angle ABC, closest to L
s_2 = segment(P, A) [color=blue]
s_3 = segment(P, B) [color=blue]
s_4 = segment(Q, C) [color=teal]
s_5 = segment(Q, D) [color=teal]

S = intersect(line(A, D), line(B, C)) [color=orange, layers=apex]
sa = segment(S, D) [color=gray, dash=dashed, layers=apex]
sb = segment(S, C) [color=orange, layers=apex]
sk = segment(S, L) [color=gray, dash=dashed, layers=apex]

c_1 = circumcircle(A, B, P) [color=blue, layers=first]

c_2 = circumcircle(C, D, Q) [color=teal, layers=second]

X = intersect(line(S, K), c_1, other(P)) [color=orange, layers=pair]
xk = segment(X, K) [color=orange, layers=pair]

res = circumcircle(P, B, C) [color=purple, layers=goal]

claim collinear(S, K, L)
claim on(Q, res)
claim PQBC cyclic
