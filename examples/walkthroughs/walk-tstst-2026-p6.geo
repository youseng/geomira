@version 2
@writeup "## USA TSTST 2026 P6\n\nLet $ABC$ be a triangle with circumcircle $\\Gamma$ and let $S$ be a point inside triangle $ABC$. Let $P \\neq S$ be the second intersection of line $AS$ with the circumcircle of $BCS$.\n\nLet $T \\neq A$ be a variable point on $\\Gamma$, and let $Q \\neq A$ and $R \\neq A$ be the second intersections of line $AT$ with the circumcircles of $ABP$ and $ACP$, respectively. Let $\\omega$ be the circumcircle of $PQR$. Show that, as $T$ varies along $\\Gamma$, the intersection(s) of line $ST$ with $\\omega$ lie on two fixed circles (excluding cases where $\\omega$ is undefined).\n"
@title "USA TSTST 2026 P6 · Find two fixed circles with an inversion and four lines"
@layer base [visible=true]
@layer original [visible=true]
@layer crossings [visible=true]
@layer fixed [visible=true]
@layer second [visible=true]
@layer swap [visible=false]
@layer image [visible=false]
@layer transversal [visible=false]
@layer gamma [visible=false]
@layer miquel [visible=false]
@layer aux [visible=false]
@layer angle [visible=false]
@layer answer [visible=false]
@view read [layers=main,base,original,crossings,fixed,second,-swap,-image,-transversal,-gamma,-miquel,-aux,-angle,-answer] [ask="Call (BCS) κ. How can we swap P and S while turning the three circles through A into lines?"] [note="Invert about A with power AS·AP. It is positive since A is outside κ. Indeed S is inside both ABC and Γ, on the same side of BC as A, so ∠BSC>∠BAC. Thus P and S are on one ray from A. The inversion preserves κ and exchanges P and S. Use primes for images."]
@view swap [layers=main,base,-original,-crossings,fixed,-second,swap,-image,-transversal,-gamma,-miquel,-aux,-angle,-answer] [ask="B′,C′ still lie on κ. Where do Γ, (ABP) and (ACP) send the three collinear points T,Q,R?"] [note="The image lines are B′C′, B′S and C′S. They cut ℓ=AT at T′,Q′,R′ respectively. Since P maps to S, the moving circle maps to the circle through S,Q′,R′. Call this circle ω′."]
@view images [layers=main,-base,-original,-crossings,fixed,-second,swap,image,transversal,gamma,-miquel,-aux,-angle,-answer] [ask="Now ω′=(SQ′R′), and ST maps to γ=(APT′). Which four lines have both κ and ω′ among their triangle circles?"] [note="Take ℓ,B′C′,B′S,C′S. For generic T, Miquel’s four-line theorem gives one point M on all four triangle circles. In particular M is on κ, ω′ and (B′Q′T′). It remains to place M on γ. Work with directed angles modulo 180°."]
@view first [layers=main,-base,-original,-crossings,fixed,-second,swap,image,transversal,gamma,miquel,-aux,-angle,-answer] [ask="Split ∠T′MP at MB′. What do the circles (B′Q′T′) and κ give for the two turns?"] [note="The first turn is (ℓ,B′S) by viewing T′B′ from Q′. The second is (B′S,AS) by viewing B′P from S. Their sum is (ℓ,AS)=∠T′AP, so M lies on γ. Inverting back gives one intersection on κ."]
@view second [layers=main,-base,-original,-crossings,-fixed,-second,-swap,image,-transversal,-gamma,-miquel,aux,-angle,-answer] [ask="Keep ℓ,B′S,C′S. Replace B′C′ by m through A parallel to the tangent to κ at S. Which new fixed circle appears?"] [note="Write U=m∩B′S and V=m∩C′S. Miquel now gives Z on ω′, the fixed circle σ=(SUV), and (AQ′U). To show Z lies on γ, use the fact that M and Z both lie on ω′."]
@view combine [layers=main,-base,-original,-crossings,fixed,-second,-swap,image,-transversal,-gamma,-miquel,aux,angle,-answer] [ask="Split ∠AZM at ZQ′. Why is the sum (m,B′S)+(B′S,SM)? Where can you read that angle on κ?"] [note="Read ∠AZQ′ at U on (AQ′U), then ∠Q′ZM at S on ω′. The sum is (m,SM). Since m is parallel to the tangent at S, this is ∠SPM=∠APM by the tangent–chord theorem on κ. Thus A,P,M,Z are concyclic."]
@view back [layers=main,-base,-original,-crossings,-fixed,-second,-swap,image,-transversal,gamma,-miquel,aux,angle,-answer] [ask="Now M and Z lie on both γ and ω′. Which two fixed circles contain their inverse images?"] [note="M maps to κ and Z to the inverse of σ, the circle through P and the inverses of U,V. All three defining points are fixed. The two moving circles are distinct, since ω′ avoids A. The fixed circles κ and σ are distinct too, as equality would require m=B′C′ through A."]
@view finish [layers=main,base,original,crossings,fixed,second,-swap,-image,-transversal,-gamma,-miquel,-aux,-angle,answer] [ask="One intersection lies on κ and the other on the orange circle. What happens at isolated exceptional positions of T?"] [note="The proof was for generic positions. Coincident M and Z can occur only at fixed intersections of κ and σ, hence for finitely many directions ST. Elsewhere these account for both roots of the line–circle equation. Its roots vary continuously as an unordered pair wherever the original objects exist, so the closed fixed circles also contain their limits."]
# A moving chord and two intersections with a variable circle
# Source: https://github.com/usa-tst-public/USA-TST-Archive/blob/bc728288790e62c16a0026a11ab4cc1b034519ac/TSTST2026Problems.pdf

A = (-3.7, 3.9)
B = (-4, 0) [layers=base]
C = (4, 0) [layers=base]
abc = polygon(A, B, C) [layers=original]
Γ = circumcircle(A, B, C) [color=blue, label="Γ", layers=original]
S = (-1.3, 1.4) [label_angle=290, label_dist=11]
u = circumcircle(B, C, S) [color=gray, label="κ", layers=fixed]
P = intersect(line(A, S), u, other(S))
ap = segment(A, P) [layers=second]
T = on(Γ, 97) [color=blue, layers=original]
g = line(A, T) [layers=original]
v = circumcircle(A, B, P) [color=gray, dash=dashed, layers=original]
w = circumcircle(A, C, P) [color=gray, dash=dashed, layers=original]
Q = intersect(g, v, other(A)) [layers=original]
R = intersect(g, w, other(A)) [layers=original]
ω = circumcircle(P, Q, R) [color=teal, layers=original]
name = text(on(ω, 153), "ω") [color=teal, label_angle=67, label_dist=15, layers=original]
l = line(S, T) [color=purple, layers=crossings]
X = intersect(l, ω, along(+)) [color=purple, label="", layers=crossings]
Y = intersect(l, ω, other(X)) [color=purple, label="", layers=crossings]

inv = inversion(circle(A, sqrt(dist(A, S)*dist(A, P)))) [layers=swap]
B' = apply(inv, B) [color=orange, layers=swap]
C' = apply(inv, C) [color=orange, layers=swap]
ab = line(A, B) [color=gray, dash=dashed, layers=swap]
ac = line(A, C) [color=gray, dash=dashed, layers=swap]
claim on(B', u)
claim on(C', u)

Q' = apply(inv, Q) [color=teal, label_angle=50, label_dist=10, layers=image]
R' = apply(inv, R) [color=teal, label_angle=170, label_dist=10, layers=image]
bs = line(B', S) [color=blue, layers=image]
cs = line(C', S) [color=orange, layers=image]
ell = line(A, Q') [color=gray, layers=image]
first = circumcircle(S, Q', R') [color=teal, layers=image]
claim on(Q', bs)
claim on(R', cs)

T' = apply(inv, T) [color=purple, layers=transversal]
bc = line(B', C') [color=gray, layers=transversal]
claim on(T', bc)

gamma = circumcircle(A, P, T') [color=purple, layers=gamma]

M = intersect(u, first, other(S)) [color=orange, label_angle=265, label_dist=10, layers=miquel]
mq = segment(M, Q') [color=blue, layers=miquel]
mb = segment(M, B') [color=blue, layers=miquel]
mt = segment(M, T') [color=purple, layers=miquel]
claim on(M, gamma)
claim on(M, circumcircle(B', Q', T'))

m = parallel(A, tangent(S, u)) [color=purple, layers=aux]
U = intersect(m, bs) [color=orange, label_angle=310, label_dist=10, layers=aux]
V = intersect(m, cs) [color=orange, layers=aux]
sigma = circumcircle(S, U, V) [color=orange, layers=aux]
Z = intersect(first, sigma, other(S)) [color=purple, layers=aux]
claim on(Z, gamma)
claim on(Z, circumcircle(A, Q', U))

mx = intersect(u, first, other(S)) [label="M", color=orange, label_angle=265, label_dist=10, layers=angle]
ma = segment(mx, Z) [color=purple, layers=angle]
za = segment(Z, A) [color=blue, layers=angle]
zq = segment(Z, Q') [color=blue, layers=angle]
sm = segment(S, mx) [color=orange, layers=angle]
tan0 = tangent(S, u) [color=orange, layers=angle]

sigma0 = circumcircle(P, apply(inv, U), apply(inv, V)) [color=orange, layers=answer]
claim on(Y, u)
claim on(X, sigma0)
