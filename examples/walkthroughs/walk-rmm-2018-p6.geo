@version 2
@writeup "## RMM 2018 P6\n\nFix a circle $\\Gamma$, a line $\\ell$ tangent to $\\Gamma$, and another circle $\\Omega$ disjoint from $\\ell$ such that $\\Gamma$ and $\\Omega$ lie on opposite sides of $\\ell$. The tangents to $\\Gamma$ from a variable point $X$ on $\\Omega$ cross $\\ell$ at $Y$ and $Z$. Prove that, as $X$ traces $\\Omega$, the circle $XYZ$ is tangent to two fixed circles.\n"
@title "RMM 2018 P6 · Track a moving circle by its radius and lowest point"
@layer given [visible=true]
@layer coordinates [visible=false]
@layer moving [visible=false]
@layer low [visible=false]
@layer top [visible=false]
@layer bottom [visible=false]
@layer plus [visible=false]
@layer minus [visible=false]
@view read [layers=main,given,-coordinates,-moving,-low,-top,-bottom,-plus,-minus] [ask="Make Γ a unit circle centred at (0,−1) with ℓ the horizontal axis. Write X=(x,y), y>0. How do we locate Y,Z together?"] [note="Put H=(0,0) at the point of tangency. A line from (z,0) to X has equation yU−(x−z)V−yz=0 in coordinates (U,V). Its distance from (0,−1) must be 1. This treats both tangents at once."]
@view roots [layers=main,given,coordinates,-moving,-low,-top,-bottom,-plus,-minus] [ask="Tangency gives [x−(1+y)z]²=y²+(x−z)². Cancel and divide by y. If t=y+2, what do the roots tell us?"] [note="The equation is tz²−2xz−y=0. The two roots are the coordinates of Y and Z, with sum 2x/t and product −y/t. Thus the moving circle has equation U²+V²−2xU/t−2mV−y/t=0 with centre (x/t,m)."]
@view radius [layers=main,given,coordinates,moving,-low,-top,-bottom,-plus,-minus] [ask="Substitute X into that circle. Why is the radius R=(x²+(t−1)²)/(2t) and the centre M=(x/t,R−1/t)?"] [note="Solving for m gives (x²+y²+2y−1)/(2t)=R−1/t. Completing the square gives radius squared x²/t²+m²+y/t=R². In particular the height of the lowest point is −1/t."]
@view compare [layers=main,-given,-coordinates,moving,low,-top,-bottom,-plus,-minus] [ask="For a second input (a,u−2), use centre N and radius S from the same formula. Expand MN²−(R−S)². What cancels?"] [note="The vertical difference is R−S−(1/t−1/u). Cancel the radius difference squared to obtain (x/t−a/u)²+(1/t−1/u)²−2(R−S)(1/t−1/u). Using 2R=t−2+(x²+1)/t and its counterpart for S, multiplication by tu yields (x−a)²+(t−u)²."]
@view shift [layers=main,-given,-coordinates,moving,-low,top,-bottom,-plus,-minus] [ask="The result after multiplying by tu is (x−a)²+(t−u)². What if we lower N by σ and also reduce S by σ?"] [note="Call the new centre N′. The change in tu times the difference of squares is −2σtu(1/t−1/u)=2σ(t−u). Hence tu[MN′²−(R−S+σ)²]=(x−a)²+(t−u+σ)²−σ². Keeping the bottom height fixed is what makes this linear in σ."]
@view choose [layers=main,-given,-coordinates,-moving,-low,top,-bottom,plus,-minus] [ask="Let Ω have centre (a,b) and radius r. In (x−a)²+(t−u+σ)²−σ², which u and σ make the expression vanish?"] [note="Use either σ=r or σ=−r and u=b+2+σ. Then t−u+σ=y−b, so the expression is zero by X on Ω. The auxiliary input (a,u−2) is exactly the top or bottom point of Ω. The shifted centre and radius depend only on this fixed choice."]
@view positive [layers=main,-given,-coordinates,-moving,-low,-top,bottom,-plus,minus] [ask="For each choice MN′=|R−(S−σ)|. Is S−σ positive even for σ=r? Can either circle coincide with the moving one?"] [note="Since b>r, for σ=r we get S−r>u/2−1−r=(b−r)/2>0. For σ=−r it is positive at once. Coincidence would force equal bottom heights, hence t=u, then x=a by equality of centre abscissas. But the radius was shifted by a nonzero amount. So each tangency is internal."]
@view finish [layers=main,-given,-coordinates,-moving,-low,-top,-bottom,plus,minus] [ask="These two fixed circles both touch the moving circle internally. How can the lowest points distinguish the fixed circles?"] [note="Their lowest heights are −1/(b+2+r) and −1/(b+2−r), which differ. In the figure one fixed circle lies inside the moving one and the other contains it. The same identity verifies both contacts throughout the motion."]
# The moving circumcircle of a pair of tangents
# Move K to the side opposite O. Keep the radius point strictly between K and its projection. Fix both while moving X.

O = (0, 0) [hidden]
Γ = circle(O, 3) [label="Γ", color=teal, label_angle=225, label_dist=7]
H = on(Γ, 90) [hidden]
ell = tangent(H, Γ) [label="ℓ", label_angle=150, label_dist=17]
K = (3, 7) [label="", color=gray]
R_0 = on(segment(K, foot(K, ell)), 1/2) [label="", color=blue]
Ω = circle(K, R_0) [label="Ω", color=blue]
X = on(Ω, 155)
a = tangent_from(X, Γ, orient(+)) [color=teal, layers=given]
b = tangent_from(X, Γ, orient(-)) [color=teal, layers=given]
Y = intersect(a, ell) [label_angle=315, layers=given]
Z = intersect(b, ell) [layers=given]
u = circumcircle(X, Y, Z) [color=purple]
# Slide X around Ω.

H0 = foot(O, ell) [label="H", color=orange, layers=coordinates]
O0 = center(Γ) [label="O", color=teal, layers=coordinates]
oh = segment(O, H) [color=orange, layers=coordinates]

M = center(u) [color=purple, layers=moving]
mx = segment(M, X) [color=purple, layers=moving]

J = intersect(u, ray(M, translate(M, H, O)), near(O)) [color=purple, layers=low]
mj = segment(M, J) [color=purple, layers=low]
fj = segment(J, foot(J, ell)) [color=orange, layers=low]

U0 = translate(K, O, homothety(H, O, radius(Ω)/radius(Γ))) [label="U", color=blue, layers=top]
upper = circumcircle(U0, intersect(tangent_from(U0, Γ, orient(+)), ell), intersect(tangent_from(U0, Γ, orient(-)), ell)) [color=orange, dash=dashed, layers=top]
N = center(upper) [color=orange, label_angle=115, label_dist=10, layers=top]
tn = segment(U0, N) [color=orange, layers=top]

V0 = reflect(U0, K) [label="V", color=blue, layers=bottom]
lower = circumcircle(V0, intersect(tangent_from(V0, Γ, orient(+)), ell), intersect(tangent_from(V0, Γ, orient(-)), ell)) [color=orange, dash=dashed, layers=bottom]
N2 = center(lower) [label="N", color=orange, layers=bottom]
bn = segment(V0, N2) [color=orange, layers=bottom]

F = translate(N, U0, K) [color=teal, label_angle=310, label_dist=12, layers=plus]
inner = circle(F, radius(upper) - radius(Ω)) [color=teal, layers=plus]
claim tangent(inner, u)

G = translate(N2, V0, K) [color=orange, layers=minus]
outer = circle(G, radius(lower) + radius(Ω)) [color=orange, layers=minus]
claim tangent(outer, u)
