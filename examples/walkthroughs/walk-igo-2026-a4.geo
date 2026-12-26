@version 2
@writeup "## IGO 2026 Advanced P4\n\nLet $ABCD$ be a circumscribed quadrilateral. Circle $\\omega_1$ is tangent to the lines $AB$ and $CD$, is internally tangent to the circumcircle of triangle $ABD$, and does not intersect $AD$. Circle $\\omega_2$ is tangent to the lines $AD$ and $BC$, is internally tangent to the circumcircle of triangle $ABD$, and does not intersect $AB$. Prove that the radical axis of $\\omega_1$ and $\\omega_2$ passes through the midpoint of arc $BAD$.\n"
@title "IGO 2026 Advanced P4 · Which tangent is shared?"
@layer contacts [visible=false]
@layer base [visible=false]
@layer tops [visible=false]
@layer side [visible=false]
@layer lengths [visible=false]
@layer avoid [visible=false]
@layer result [visible=false]
@view start [layers=main,-contacts,-base,-tops,-side,-lengths,-avoid,-result] [ask="Place B = (−1,0), D = (1,0) with A above BD. Let M = (0,m) be the arc midpoint. How does a circle’s top height help?"] [note="Write O = (0,w) for the center of Γ, R for its radius. Then m = w+R and R−w = 1/m by OB = R. For an internally tangent circle with center (x,y) and radius z we have x²+(y−w)² = (R−z)². Expanding at M gives power x²+(y−m)²−z² = 2R(m−y−z). It suffices to match h = y+z."]
@view heights [layers=main,-contacts,base,tops,-side,-lengths,-avoid,-result] [ask="Set k = z−y as well. Why does internal tangency give x²−1−hk+h/m+mk = 0?"] [note="Subtract the squared radii in the preceding equation. Use y²−z² = −hk and 2Rz−2wy = (R−w)h+(R+w)k. The two height variables will also turn the line contacts into simple linear equations."]
@view side [layers=main,-contacts,base,-tops,side,-lengths,-avoid,-result] [ask="Focus on ω₁. Which sides of the lines AB and CD contain its center?"] [note="The disk lies inside Γ. Its AB contact is strictly between A and B since a chord cannot be tangent at an endpoint. Avoiding AD therefore keeps the disk on B’s side of AD, so the CD contact lies on ray DC. If AB and CD meet at K, convexity places K beyond A,D or beyond B,C. In the latter case the CD contact lies before K since K is outside Γ. Thus both contacts are on the rays from K containing the sides. The disk is in the same wedge as the incircle. Parallel lines simply bound a strip."]
@view angles [layers=main,contacts,base,-tops,side,-lengths,-avoid,-result] [ask="Let p,q,r,s be tangents of half the angles ABD, ADB, CBD, CDB. How does the incircle show ps = qr?"] [note="For tangency to AB the inward distance formula is (1+x)sin∠ABD−y cos∠ABD = z. Half-angle formulas give 2(1+x) = h/p+pk. Tangency to BC similarly gives 2(1+x) = k/r+rh. For the incircle these expressions agree. Since pr < 1 by convexity, rh = pk. At D likewise sh = qk. Thus ps = qr = λ."]
@view balance [layers=main,-contacts,base,-tops,side,lengths,-avoid,-result] [ask="For ω₁, add 2(1+x) = h/p+pk and 2(1−x) = k/s+sh. Set t = (1+λ)h/4. What are k and x?"] [note="The CD formula follows by measuring distance on the inside as at B. Addition gives (1+λ)(h/p+k/s) = 4. Hence k = 4λ(1−t/p)/(p(1+λ)) and x = (1−λ)(2t/p−1)/(1+λ). This expresses the whole circle through t."]
@view roots [layers=main,-contacts,base,-tops,-side,lengths,-avoid,-result] [ask="Substitute those expressions into x²−1−hk+h/m+mk. Can you find a root independent of p?"] [note="After replacing h by 4t/(1+λ), multiply by p²/4. The quadratic is t²−[p+(λm−p²/m)/(1+λ)]t + λp[m−p/(1+λ)]/(1+λ). Its factors are (t−λm/(1+λ))(t−p+p²/(m(1+λ))). Only the first root is manifestly symmetric under swapping B and D."]
@view choose [layers=main,-contacts,base,-tops,-side,-lengths,avoid,-result] [ask="Which root survives the condition that ω₁ misses AD? Use m = (p+q)/(1−pq)."] [note="The value of m follows from ∠MBD = (∠ABD+∠ADB)/2 by equal arcs and the inscribed angle theorem. Avoiding AD gives 2(1−x) > h/q+qk. Substitute k/s+sh on the left. As sq < 1, this is k/s > h/q, or t < pq/(p+q). The second root exceeds that bound by p²(λ+pq)/((p+q)(1+λ)), so t = λm/(1+λ)."]
@view finish [layers=main,-contacts,base,tops,-side,-lengths,-avoid,result] [ask="For ω₁ we have h = 4λm/(1+λ)². What changes for ω₂, and why is M now on the radical axis?"] [note="Interchanging B and D reverses the horizontal coordinate and swaps p with q, r with s. It preserves λ and m. The calculation for ω₂ therefore gives the same top height. Both powers at M equal 2R(m−h), which proves the claim."]
# The radical axis and the midpoint of arc BAD

# Half-angle parameters for four tangents
I = (0, 0) [layers=contacts]
k = circle(I, 5) [layers=contacts]
U = on(k, 137) [layers=contacts]
V = on(k, 252) [layers=contacts]
W = on(k, 294) [layers=contacts]
T = on(k, 390) [layers=contacts]
a = tangent(U, k) [hidden]
b = tangent(V, k) [hidden]
c = tangent(W, k) [hidden]
d = tangent(T, k) [hidden]
K = intersect(a, c) [hidden]
L = intersect(b, d) [hidden]

A = intersect(d, a)
B = intersect(a, b)
C = intersect(b, c)
D = intersect(c, d)
q = polygon(A, B, C, D)
Γ = circumcircle(A, B, D) [color=gray]
O = circumcenter(A, B, D) [hidden]
R = dist(O, A)
r = dist(I, U)
# Each pair of tangents scales the incircle about its intersection.
# Choose internal contact with Γ and avoid the third side.
x = power(K, k)
z = power(K, Γ)
y = power(I, Γ) - z - x - r * r + 2 * R * r
s = (-y - sqrt(y * y - 4 * x * z))/(2 * x)
P = homothety(I, K, s) [hidden]
ω_1 = circle(P, s * r) [color=blue, label="ω_1", label_angle=225, label_dist=11]
f = power(L, k)
h = power(L, Γ)
g = power(I, Γ) - h - f - r * r + 2 * R * r
t = (-g - sqrt(g * g - 4 * f * h))/(2 * f)
Q = homothety(I, L, t) [hidden]
ω_2 = circle(Q, t * r) [color=teal, label="ω_2", label_angle=90, label_dist=11]
l = radical_axis(ω_1, ω_2) [color=purple, layers=result]
M = intersect(Γ, perp_bisector(B, D), same_side(A, line(B, D))) [label="M"]

bd = segment(B, D) [color=gray, layers=base]
axis = perp_bisector(B, D) [color=gray, dash=dashed, layers=base]

J_1 = center(ω_1) [color=blue, layers=tops]
J_2 = center(ω_2) [color=teal, layers=tops]
T_1 = translate(J_1, O, homothety(M, O, radius(ω_1)/R)) [color=blue, layers=tops]
T_2 = translate(J_2, O, homothety(M, O, radius(ω_2)/R)) [color=teal, layers=tops]
u1 = segment(J_1, T_1) [color=blue, layers=tops]
u2 = segment(J_2, T_2) [color=teal, layers=tops]
h1 = parallel(T_1, line(B, D)) [color=orange, layers=tops]

f1 = segment(P, foot(P, A, B)) [color=blue, layers=side]
f2 = segment(P, foot(P, C, D)) [color=blue, layers=side]
ab = segment(A, B) [color=blue, width=3, layers=side]
cd = segment(C, D) [color=blue, width=3, layers=side]

p1 = center(ω_1) [label="J_1", color=blue, layers=lengths]
p2 = segment(P, foot(P, B, D)) [color=orange, dash=dashed, layers=lengths]
p3 = segment(O, P) [color=purple, layers=lengths]
p4 = segment(O, M) [color=orange, layers=lengths]

p5 = segment(P, foot(P, A, D)) [color=purple, layers=avoid]
p6 = segment(A, D) [color=purple, width=2, layers=avoid]
