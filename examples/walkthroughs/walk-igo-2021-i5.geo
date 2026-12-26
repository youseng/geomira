@version 2
@writeup "## IGO 2021 Intermediate P5\n\nConsider a convex pentagon $ABCDE$ and a variable point $X$ on its side $CD$. Suppose that points $K, L$ lie on the segment $AX$ such that $AB = BK$ and $AE = EL$ and that the circumcircles of triangles $CXK$ and $DXL$ intersect for the second time at $Y$. As $X$ varies, prove that all such lines $XY$ pass through a fixed point, or they are all parallel.\n"
@title "IGO 2021 Intermediate P5 · Following a radical axis on two parallel lines"
@layer centres [visible=false]
@layer base [visible=false]
@layer power [visible=false]
@layer feet [visible=false]
@layer track [visible=false]
@layer next [visible=false]
@layer point [visible=false]
@view start [layers=main,-centres,-base,-power,-feet,-track,-next,-point] [ask="How can the two circles tell us whether any test point W lies on XY? Call the blue power minus the teal one F(W)."] [note="Let F(W) be the power of W to the blue circle minus its power to the teal circle. Since each power is the squared distance to a centre minus a squared radius, their difference has no quadratic term. It is affine in W, meaning a linear expression plus a constant. Its zero line is XY because the circles are distinct and share X and Y."]
@view base [layers=main,centres,base,-power,-feet,-track,-next,-point] [ask="Take C = (0,0), D = (1,0), X = (x,0). For W = (w,0) what is F(W) by the two secant products?"] [note="Use signed lengths along CD. The two products are w(w−x) and (w−1)(w−x), so F(W) = w−x. In particular F increases by exactly h under a horizontal shift by h. Affineness makes this true at every height."]
@view other [layers=main,-centres,base,power,-feet,-track,-next,-point] [ask="F increases by one per horizontal unit. To find XY at the height of A, what is F(A) along the other secant AX?"] [note="The products on AX give F(A) = (AK−AL)·AX. Use the intended second intersections K and L, distinct from A. These lengths can be replaced by projections because B and E are equidistant from the endpoints of the respective chords."]
@view feet [layers=main,-centres,-base,power,feet,-track,-next,-point] [ask="Let H,J bisect AK,AL. Why is AK·AX = 2(B−A)·(X−A) in vector notation? Find the matching expression for AL·AX."] [note="BH is perpendicular to AX and H bisects AK. The dot product of B−A with X−A is AH times AX, hence half the required product. Similarly AL·AX = 2(E−A)·(X−A). Subtracting gives F(A) = 2(B−E)·(X−A)."]
@view track [layers=main,-centres,-base,power,-feet,track,-next,-point] [ask="Let Z be on XY at the height of A. Why is its signed horizontal displacement from A equal to 2(E−B)·(X−A)?"] [note="We need F(Z) = 0. The required shift is −F(A), giving exactly this displacement. Since X = (x,0), it has the form constant plus λx, where λ = 2(Eₓ−Bₓ) uses the horizontal coordinates. Thus the position vector Z equals a fixed vector Z₀ plus λX, with C as origin."]
@view move [layers=main,-centres,base,-power,-feet,track,next,-point] [ask="With λ = 2(Eₓ−Bₓ) we get Z′−Z = λ(X′−X). For λ ≠ 1, how can we combine X and Z to find a fixed point on XZ?"] [note="The vector Z−λX is fixed. Divide by 1−λ to make the two coefficients add to 1. Then R = (Z−λX)/(1−λ) = X + (Z−X)/(1−λ) is both fixed and on XZ. This gives the same R for every allowed X, without needing the endpoint positions."]
@view parallel [layers=main,-centres,-base,-power,-feet,track,next,point] [ask="Here both axes pass through R. When λ = 1, what happens to Z−X? Which fixed feature of the pentagon decides this case?"] [note="For λ = 1 the nonzero vector Z−X is constant, so all XY are parallel. In the original scale this occurs when the signed projection of BE in the direction of CD is half of CD. The conclusions use the same choice of second intersections throughout."]
@view check [layers=main,-centres,-base,power,-feet,track,next,-point] [ask="Why keep K,L distinct from A? If K were allowed to switch to A for just one value of X, would the argument survive?"] [note="The projection identity would fail. For an explicit check use A = (0,3), B = (−2,2), C = (−3,0), D = (3,0), E = (2,2) in unscaled coordinates. At X = (±1/2,0) the usual second intersections give Y = (±36/65,63/65) by substitution. Both axes meet at (0,−9). At X = (0,0) choosing K = A and L = (0,1) gives Y = (3/5,9/5), so XY misses that point. Allowing mixed endpoint choices would make the assertion false."]
# A moving point on a pentagon and two circumcircles

A = (0, 6)
B = (-4, 4.3)
C = (-3, 0)
D = (3, 0)
E = (4.5, 4.2)
pentagon = polygon(A, B, C, D, E)
t = param(68, 74, 70)
X = divide(C, D, t / 100) [label_angle=290, label_dist=19]
ax = segment(A, X)
K = intersect(ax, circle(B, A), other(A))
L = intersect(ax, circle(E, A), other(A))
bk = segment(B, K) [color=blue]
el = segment(E, L) [color=teal]
a = mark_segment(A, B) [color=blue]
b = mark_segment(B, K) [color=blue]
c = mark_segment(A, E, 2) [color=teal]
d = mark_segment(E, L, 2) [color=teal]
u = circumcircle(C, X, K) [color=blue]
v = circumcircle(D, X, L) [color=teal]
Y = intersect(u, v, other(X))
xy = line(X, Y) [color=purple]
K' = intersect(segment(A, divide(C, D, 3/10)), circle(B, A), other(A)) [hidden]
L' = intersect(segment(A, divide(C, D, 3/10)), circle(E, A), other(A)) [hidden]

U = center(u) [color=blue, layers=centres]
V = center(v) [color=teal, label_angle=315, label_dist=11, layers=centres]
uv = segment(U, V) [color=orange, width=2, layers=centres]
ux = segment(U, X) [color=blue, layers=centres]
vx = segment(V, X) [color=teal, layers=centres]

cx = segment(C, X) [color=blue, width=3, layers=base]
xd = segment(X, D) [color=teal, width=3, layers=base]

ak = segment(A, K) [color=blue, width=3, layers=power]
kl = segment(K, L) [color=teal, width=3, layers=power]
lx = segment(L, X) [color=orange, width=2, layers=power]

H = midpoint(A, K) [color=blue, layers=feet]
J = midpoint(A, L) [color=teal, layers=feet]
bh = segment(B, H) [color=blue, width=2, layers=feet]
ej = segment(E, J) [color=teal, width=2, layers=feet]
rh = mark_right(B, H, A) [color=blue, layers=feet]
rj = mark_right(E, J, A) [color=teal, layers=feet]

top = parallel(A, line(C, D)) [color=orange, dash=dashed, layers=track]
Z = intersect(xy, top) [color=purple, layers=track]
az = segment(A, Z) [color=orange, width=2, layers=track]

X' = divide(C, D, 3/10) [color=orange, layers=next]
Y' = intersect(circumcircle(C, X', K'), circumcircle(D, X', L'), other(X')) [color=orange, layers=next]
alt = line(X', Y') [color=orange, width=2, layers=next]
Z' = intersect(alt, top) [color=orange, layers=next]
xstep = segment(X, X') [color=teal, width=3, layers=next]
zstep = segment(Z, Z') [color=teal, width=3, layers=next]

R = intersect(xy, alt) [color=purple, layers=point]
rx = segment(R, X) [color=purple, width=2, layers=point]
rx2 = segment(R, X') [color=orange, width=2, layers=point]
