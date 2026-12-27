@version 2
@writeup "## Malaysian APMO Camp Selection Test 2024 P5\n\nLet $ABC$ be a scalene triangle and $D$ be the feet of altitude from $A$ to $BC$. Let $I_1$, $I_2$ be incenters of triangles $ABD$ and $ACD$ respectively, and let $H_1$, $H_2$ be orthocenters of triangles $ABI_1$ and $ACI_2$ respectively. The circles $(AI_1H_1)$ and $(AI_2H_2)$ meet again at $X$. The lines $AH_1$ and $XI_1$ meet at $Y$, and the lines $AH_2$ and $XI_2$ meet at $Z$.\n\nSuppose the external common tangents of circles $(BI_1H_1)$ and $(CI_2H_2)$ meet at $U$. Prove that $UY=UZ$.\n"
@title "Malaysian APMO Camp Selection Test 2024 P5 · Four centres from two orthocentres"
@layer base [visible=false]
@layer first [visible=false]
@layer left [visible=false]
@layer dashed [visible=false]
@layer solid [visible=false]
@layer checkY [visible=false]
@layer checkZ [visible=false]
@layer finish [visible=false]
@view start [layers=main,-base,-first,-left,-dashed,-solid,-checkY,-checkZ,-finish] [ask="First take D between B,C. Set D = (0,0), A = (0,1), B = (−b,0), C = (c,0). With p = AB, q = AC, where is I₁?"] [note="Use BC as the horizontal coordinate axis, even if tilted on the board. The inradius of right triangle ABD is t = (1+b−p)/2 by tangent lengths. Thus I₁ = (−t,t). Write a = p−b, so 2t = 1−a and (p+b)a = 1. Likewise I₂ = (s,s) for 2s = 1−d with d = q−c."]
@view first [layers=main,base,first,-left,-dashed,-solid,-checkY,-checkZ,-finish] [ask="With a = p−b and I₁ = (−t,t), 2t = 1−a, check that K = (−1−b,1+b)/2 is the centre of ABI₁. How can K give H₁?"] [note="Directly KA² = KB² = (1+b²)/2 = p²/2. Also K−I₁ = (−p,p)/2. Thus all three radii agree. Relative to the circumcentre the three vertex vectors sum to the orthocentre, since the sum of two equal-length vectors is perpendicular to their difference. Hence H₁ = A+B+I₁−2K."]
@view centres [layers=main,-base,first,left,-dashed,-solid,-checkY,-checkZ,-finish] [ask="Try P = A+I₁−K and V = B+I₁−K. Why do they centre the dashed and solid circles through I₁,H₁? Find their coordinates."] [note="The differences from P to A,I₁,H₁ are, up to signs, the three radius vectors at K. The same holds for V with B,I₁,H₁. Both radii therefore equal p/√2. Substitution gives P = (p/2,1−p/2), V = (−b+p/2,−p/2). Reflection of this calculation gives Q = (−q/2,1−q/2) and W = (c−q/2,−q/2) for the other side."]
@view cross [layers=main,-base,-first,left,dashed,-solid,-checkY,-checkZ,-finish] [ask="The dashed centres are P = A+(p,−p)/2 and Q = A+(−q,−q)/2. How can we find X by reflecting A in PQ?"] [note="Define Δ = q−p, Σ = q+p and S = p²+q². Line PQ has normal (Δ,−Σ), whose dot product with P−A is pq. Reflect A across this line, using Δ²+Σ² = 2S. This yields X = A + pq(Δ,−Σ)/S. It is the other intersection because both centres are on the mirror."]
@view tangents [layers=main,-base,-first,left,-dashed,solid,-checkY,-checkZ,-finish] [ask="For the solid circles the centres are V = (−b+p/2,−p/2), W = (c−q/2,−q/2). What does the radius ratio imply for U?"] [note="The two external common tangents put the centres on one angle bisector from U. The two circles are on the same side of each tangent, so their signed distances give UV to UW in the ratio p to q along the same ray. Thus U = (qV−pW)/Δ = ((pq−qb−pc)/Δ,0). Since ABC is scalene, Δ ≠ 0."]
@view left [layers=main,-base,-first,-left,-dashed,-solid,checkY,-checkZ,-finish] [ask="Try Y = (qa,−p)/Δ, with Δ = q−p and a = p−b. Why is Y on AH₁? Can you also check collinearity with X and I₁?"] [note="From H₁ = A+B+I₁−2K, the vector AH₁ is (1+a)(a,−1)/(2a), and AY = q(a,−1)/Δ. For the second line use Σ = p+q, S = p²+q² and X = A+pq(Δ,−Σ)/S. The vector 2Δ(Y−I₁) is (Σa+Δ,−Σ+Δa), while 2S(X−I₁) is (2pqΔ+S(1−a), S(1+a)−2pqΣ). Their determinant expands to 2qS(1+a²−2pa) = 0 because a = p−b and p² = 1+b²."]
@view right [layers=main,-base,-first,-left,-dashed,-solid,checkY,checkZ,-finish] [ask="With d = q−c, reflect Y = (qa,−p)/Δ by swapping b,c and p,q. What are Z and the two displacement vectors from U?"] [note="Reflection reverses the first coordinate while the swap negates Δ. With d = q−c we obtain Z = (pd,q)/Δ. Subtract ΔU = (pq−qb−pc,0) to get Δ(Y−U) = p(c,−1) and Δ(Z−U) = q(b,1). Their lengths are both pq because 1+c² = q² and 1+b² = p²."]
@view finish [layers=main,-base,-first,-left,-dashed,-solid,-checkY,-checkZ,finish] [ask="Both lengths equal pq divided by the absolute value of Δ. Could the foot D lie outside BC if X is to exist?"] [note="If B,C lie on the same side of D, the one-sided formulas for the dashed centres put them on the same ray from A. The circles have different radii and are tangent at A, so they have no second point X. If D is an endpoint a right triangle is undefined. Thus the case used above covers every configuration with the intersections specified in the exercise."]
# Incenters, orthocenters and common external tangents
# Source: https://artofproblemsolving.com/community/c6h3262793p29991283

A = (-5, 5)
B = (-3, -3)
C = (7, 7)
abc = polygon(A, B, C)
D = foot(A, B, C)
ad = segment(A, D) [color=gray]
d = mark_right(A, D, B) [color=gray]
I_1 = incenter(A, B, D) [label_angle=186, label_dist=8]
I_2 = incenter(A, C, D) [label_angle=180, label_dist=7]
H_1 = orthocenter(A, B, I_1)
H_2 = orthocenter(A, C, I_2) [label_angle=203, label_dist=11]
u = circumcircle(A, I_1, H_1) [color=blue, dash=dashed]
v = circumcircle(A, I_2, H_2) [color=teal, dash=dashed]
X = intersect(u, v, other(A))
Y = intersect(line(A, H_1), line(X, I_1))
Z = intersect(line(A, H_2), line(X, I_2))
ay = segment(A, Y) [color=blue]
iy = segment(I_1, Y) [color=blue]
hz = segment(H_2, Z) [color=teal]
xz = segment(X, Z) [color=teal]
g = circumcircle(B, I_1, H_1) [color=blue]
h = circumcircle(C, I_2, H_2) [color=teal]
l = tangent(g, h, along(-), orient(+)) [color=gray]
m = tangent(g, h, along(-), orient(-)) [color=gray]
U = exsimilicenter(g, h)
uy = segment(U, Y) [color=purple, layers=finish]
uz = segment(U, Z) [color=purple, layers=finish]

bd = segment(B, D) [color=blue, width=2, layers=base]
dc = segment(D, C) [color=teal, width=2, layers=base]
di = segment(D, I_1) [color=orange, width=2, layers=base]
dj = segment(D, I_2) [color=orange, width=2, layers=base]

K = circumcenter(A, B, I_1) [color=orange, layers=first]
ring = circle(K, A) [color=orange, dash=dashed, layers=first]
ka = segment(K, A) [color=orange, layers=first]
kb = segment(K, B) [color=orange, layers=first]
ki = segment(K, I_1) [color=orange, layers=first]

P = center(u) [color=blue, layers=left]
V = center(g) [color=teal, label_angle=252, label_dist=10, layers=left]
pi = segment(P, I_1) [color=blue, width=2, layers=left]
vi = segment(V, I_1) [color=teal, width=2, layers=left]

Q = center(v) [color=teal, layers=dashed]
pa = segment(P, A) [color=blue, width=2, layers=dashed]
qa = segment(Q, A) [color=teal, width=2, layers=dashed]
pq = line(P, Q) [color=orange, dash=dashed, layers=dashed]
ax = segment(A, X) [color=orange, width=2, layers=dashed]

W = center(h) [color=purple, layers=solid]
vw = line(V, W) [color=orange, dash=dashed, layers=solid]
ub = line(U, B) [color=purple, dash=dashed, layers=solid]
wb = segment(W, C) [color=teal, width=2, layers=solid]

ah = line(A, H_1) [color=blue, width=2, layers=checkY]
xi = line(X, I_1) [color=orange, width=2, layers=checkY]

ah2 = line(A, H_2) [color=teal, width=2, layers=checkZ]
xi2 = line(X, I_2) [color=orange, width=2, layers=checkZ]
