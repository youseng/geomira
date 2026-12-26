@version 2
@writeup "## RMM 2024 P5\n\nLet $BC$ be a fixed segment in the plane, and let $A$ be a variable point in the plane not on the line $BC$. Distinct points $X$ and $Y$ are chosen on the rays $\\overrightarrow{CA}$ and $\\overrightarrow{BA}$, respectively, such that $\\angle CBX=\\angle YCB=\\angle BAC$. Assume that the tangents to the circumcircle of $ABC$ at $B$ and $C$ meet line $XY$ at $P$ and $Q$, respectively, such that the points $X, P, Y$, and $Q$ are pairwise distinct and lie on the same side of $BC$. Let $\\Omega_{1}$ be the circle through $X$ and $P$ centred on $BC$. Similarly, let $\\Omega_{2}$ be the circle through $Y$ and $Q$ centred on $BC$. Prove that $\\Omega_{1}$ and $\\Omega_{2}$ intersect at two fixed points as $A$ varies.\n"
@title "RMM 2024 P5 · Find the fixed points by reflecting a tangent"
@layer circles [visible=true]
@layer left [visible=false]
@layer mirror [visible=false]
@layer centre [visible=false]
@layer line [visible=false]
@layer fixed [visible=false]
@layer other [visible=false]
@view read [layers=main,circles,-left,-mirror,-centre,-line,-fixed,-other] [ask="Take BC=1, put α=∠BAC, r=BX and t=CY. Can the sine rule in BCX and CBY eliminate the variable base angles?"] [note="In BCX the angles at B and C are α and C, so the one at X is B. Thus r=sin C/sin B. In CBY the roles reverse and t=sin B/sin C. The invariant is rt=1."]
@view mirror [layers=main,-circles,left,mirror,-centre,-line,-fixed,-other] [ask="Reflect P in BC to get D. The tangent–chord theorem puts D on BX. Why does its signed coordinate have the opposite sign?"] [note="Put B=(0,0), C=(1,0), A above BC. Write c=cos α and d=sin α. Then X=r(c,d) and the tangent at B has upward direction (−c,d). By the side condition P=s(−c,d), s=BP>0. Thus D=−s(c,d). Also c≠0 since otherwise BX is that tangent and X=P."]
@view roots [layers=main,-circles,left,mirror,centre,-line,-fixed,-other] [ask="Let U=(u,0) and R be the centre and radius of Ω₁. The signed distances r and −s are roots of which quadratic?"] [note="D lies on Ω₁ by reflection. Substitute (zc,zd) in the circle equation to get z²−2ucz+u²−R²=0. By sum and product of roots, r−s=2uc and R²=u²+rs. To determine the circle we want a second expression for r−s."]
@view line [layers=main,-circles,left,-mirror,centre,line,-fixed,-other] [ask="Y=(1−tc,td), X=(rc,rd), P=(−sc,sd). Set the determinant of Y−X and P−X to zero. How does rt=1 help?"] [note="After dividing by d the determinant reads [1−(t+r)c](s−r)+(t−r)(s+r)c=0. Expansion gives r−s=2c(rt−rs)=2c(1−rs). Comparing with 2uc yields u=1−rs."]
@view fixed [layers=main,-circles,left,-mirror,centre,-line,fixed,-other] [ask="Now R² = u²−u+1 = (u−½)²+¾. Which pair of points is exactly this squared distance from U for every u?"] [note="The points (1/2,±√3/2) are the two equilateral completions of BC. Hence both lie on Ω₁. The argument did not use which of the two endpoints was called B."]
@view finish [layers=main,circles,-left,-mirror,-centre,-line,fixed,other] [ask="Interchanging B,C also interchanges X,Y and P,Q. Thus Ω₂ contains the same pair. Why can the circles never coincide?"] [note="A single circle would meet line XY in the four pairwise distinct points X,P,Y,Q. This is impossible, so these two fixed equilateral vertices are exactly the intersections."]
# Two circles with centres on a fixed line

A = (-2.8, 12.7)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray]
l = line(B, C) [color=gray]
α = angle(B, A, C)
X = intersect(ray(C, A), rotate(ray(B, C), B, α))
Y = intersect(ray(B, A), rotate(ray(C, B), C, -α))
s_1 = segment(B, X) [color=blue]
s_2 = segment(C, Y) [color=teal]
m = line(X, Y)
b = tangent(B, ω) [color=blue, dash=dashed]
c = tangent(C, ω) [color=teal, dash=dashed]
P = intersect(b, m)
Q = intersect(c, m)
U = intersect(l, perp_bisector(X, P)) [label="", width=2, layers=circles]
V = intersect(l, perp_bisector(Y, Q)) [label="", width=2, layers=circles]
Ω_1 = circle(U, X) [color=blue, label="Ω_1", label_angle=0, label_dist=8, layers=circles]
Ω_2 = circle(V, Y) [color=teal, label="Ω_2", label_angle=25, label_dist=19, layers=circles]
J = intersect(Ω_1, Ω_2, orient(+)) [hidden]
K = intersect(Ω_1, Ω_2, orient(-)) [hidden]
# The equilateral completions are revealed only after deriving the radius.

g1 = circle(U, X) [color=blue, label="Ω_1", label_angle=0, label_dist=8, layers=left]

D = reflect(P, l) [color=purple, layers=mirror]
pd = segment(P, D) [color=gray, dash=dashed, layers=mirror]
bd = segment(D, B) [color=purple, layers=mirror]
claim collinear(B, X, D)
claim on(D, Ω_1)

U0 = center(Ω_1) [label="U", color=blue, layers=centre]
ux = segment(U, X) [color=blue, layers=centre]

xp = segment(X, P) [color=orange, layers=line]
yp = segment(Y, P) [color=purple, layers=line]

j0 = rotate(C, B, 60) [label="J", color=orange, layers=fixed]
k0 = rotate(C, B, -60) [label="K", color=orange, layers=fixed]
top = polygon(B, C, j0) [color=orange, layers=fixed]
bottom = polygon(C, B, k0) [color=orange, layers=fixed]
claim on(j0, Ω_1)
claim on(k0, Ω_1)

claim on(j0, Ω_2)
claim on(k0, Ω_2)
