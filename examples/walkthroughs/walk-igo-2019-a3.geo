@version 2
@writeup "## IGO 2019 Advanced P3\n\nCircles $\\omega_1$ and $\\omega_2$ have centres $O_1$ and $O_2$, respectively. These two circles intersect at points $X$ and $Y$. $AB$ is common tangent line of these two circles such that $A$ lies on $\\omega_1$ and $B$ lies on $\\omega_2$. Let tangents to $\\omega_1$ and $\\omega_2$ at $X$ intersect $O_1O_2$ at points $K$ and $L$, respectively. Suppose that line $BL$ intersects $\\omega_2$ for the second time at $M$ and line $AK$ intersects $\\omega_1$ for the second time at $N$. Prove that lines $AM, BN$ and $O_1O_2$ concur.\n"
@title "IGO 2019 Advanced P3 · Make a second tangent from the midpoint"
@layer mid [visible=false]
@layer polar [visible=false]
@layer equal [visible=false]
@layer anti [visible=false]
@layer answer [visible=false]
@view read [layers=main,-mid,-polar,-equal,-anti,-answer] [ask="Let P be the midpoint of the common tangent segment AB. Why must P lie on the common chord line XY?"] [note="The powers at P are PA² and PB². They agree, so P lies on the radical axis XY. This connects the tangent at A to the rather distant tangents through X."]
@view axis [layers=main,mid,-polar,-equal,-anti,-answer] [ask="From K we have equal tangents KX and KY. Which line contains the contact points of the tangents from P to ω₁?"] [note="Reflection in the line of centres interchanges X and Y while fixing K. The contact chord of K is XY. Since P lies on it, the contact chord of P passes through K by polar reciprocity. We can verify the reciprocity with a dot product."]
@view polar [layers=main,mid,polar,-equal,-anti,-answer] [ask="With O₁ as origin, XY has equation K·U = r₁². Why does P·U = r₁² describe AK?"] [note="Tangency at any point U of ω₁ means U·(K−U)=0. Apply this at X,Y to obtain the first equation. Then P·K=r₁². Also P·A=r₁² by the given tangency at A. These two points determine AK, so P·N=r₁² and PN is tangent at N."]
@view equal [layers=main,mid,-polar,equal,-anti,-answer] [ask="Similarly PM is tangent to ω₂. Now PN = PA = PB = PM. What right angles follow at M and N?"] [note="The new circle centred at P has diameter AB, so AN ⟂ BN and BM ⟂ AM. These perpendiculars are useful because N,M already lie on ω₁,ω₂."]
@view opposite [layers=main,mid,-polar,equal,anti,-answer] [ask="Let A′ and B′ be the antipodes of A and B on their own circles. Where must BN and AM pass?"] [note="The diameter AA′ gives AN ⟂ A′N, so B,N,A′ are collinear. Likewise A,M,B′ are collinear. We now have the diagonals of a trapezoid with parallel sides AA′ and BB′, since both are perpendicular to AB."]
@view finish [layers=main,-mid,-polar,-equal,anti,answer] [ask="The two diagonals meet at T. Why does T lie on the join of the midpoints O₁ and O₂?"] [note="The negative dilation about T sending A to B′ sends A′ to B by parallelism. It therefore sends the midpoint O₁ to O₂, giving the required concurrence. If a second contact coincides with an antipode the incidence itself is immediate."]
# A common tangent and the tangents at a crossing
# Drag X off the line of centres to vary both radii. Keep the tangents at X meeting that line and require two distinct cuts on each secant.

O_1 = (-2, 0)
O_2 = (2, 0)
X = (0.25124999999999975, 2.6799017589269947)
ω_1 = circle(O_1, X) [color=blue, label="ω_1", label_angle=270, label_dist=6]
ω_2 = circle(O_2, X) [color=teal, label="ω_2"]
Y = intersect(ω_1, ω_2, other(X)) [label_dist=10]
A = tangent_point(ω_1, ω_2, same_side(Y, line(O_1, O_2)))
B = foot(O_2, tangent(A, ω_1))
ab = line(A, B) [color=gray]
g = line(O_1, O_2)
K = intersect(g, tangent(X, ω_1))
L = intersect(g, tangent(X, ω_2))
kx = segment(K, X) [color=blue]
lx = segment(L, X) [color=teal]
bl = line(B, L) [color=teal, dash=dashed]
ak = line(A, K) [color=blue, dash=dashed]
M = intersect(bl, ω_2, other(B)) [label_angle=200, label_dist=13]
N = intersect(ak, ω_1, other(A))
am = line(A, M) [color=purple, layers=answer]
bn = line(B, N) [color=purple, layers=answer]

P = midpoint(A, B) [color=purple, layers=mid]
xy = line(X, Y) [color=purple, dash=dashed, layers=mid]
pa = segment(P, A) [color=purple, layers=mid]
pb = segment(P, B) [color=purple, layers=mid]

ky = segment(K, Y) [color=blue, layers=polar]
ox = segment(O_1, X) [color=blue, layers=polar]
oa = segment(O_1, A) [color=blue, layers=polar]
pn = segment(P, N) [color=orange, layers=polar]
rx = mark_right(O_1, X, K) [color=blue, layers=polar]

d = diameter_circle(A, B) [color=orange, layers=equal]
nm = segment(N, P) [color=orange, layers=equal]
mp = segment(M, P) [color=orange, layers=equal]
an = segment(A, N) [color=blue, layers=equal]
bm = segment(B, M) [color=teal, layers=equal]

A' = reflect(A, O_1) [layers=anti]
B' = reflect(B, O_2) [layers=anti]
aa = segment(A, A') [color=blue, layers=anti]
bb = segment(B, B') [color=teal, layers=anti]
ba = segment(B, A') [color=purple, layers=anti]
abp = segment(A, B') [color=purple, layers=anti]

T = intersect(am, bn) [color=orange, layers=answer]
claim on(P, xy)
claim on(N, d)
claim on(M, d)
claim on(T, g)
