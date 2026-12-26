@version 2
@writeup "## China TST 2020 P2\n\nGiven an isosceles triangle $\\triangle ABC$, $AB=AC$. A line passes through $M$, the midpoint of $BC$, and intersects segment $AB$ and ray $CA$ at $D$ and $E$, respectively. Let $F$ be a point of $ME$ such that $EF=DM$, and $K$ be a point on $MD$. Let $\\Gamma_1$ be the circle passes through $B,D,K$ and $\\Gamma_2$ be the circle passes through $C,E,K$. $\\Gamma_1$ and $\\Gamma_2$ intersect again at $L \\neq K$. Let $\\omega_1$ and $\\omega_2$ be the circumcircle of $\\triangle LDE$ and $\\triangle LKM$. Prove that, if $\\omega_1$ and $\\omega_2$ are symmetric wrt $L$, then $BF$ is perpendicular to $BC$.\n"
@title "China TST 2020 P2 · Letting symmetry determine the transversal"
@layer circumcircles [visible=true]
@layer axis [visible=false]
@layer centres [visible=false]
@layer left [visible=false]
@layer other [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,circumcircles,-axis,-centres,-left,-other,-goal] [ask="Take M as origin with D,E on the positive axis. Scale MD+ME to 1 and write D=d, E=e, K=k. What condition would give BF ⟂ BC?"] [note="The nondegenerate configuration has 0 < k < d < e. Indeed the ray from M through the interior side point D enters the extension of CA beyond A when the required intersection on ray CA exists. Since EF = DM, we have F at Δ = e−d. Put B=(u,v), C=(−u,−v), r = MB². The target is uΔ = r."]
@view step_2 [layers=main,circumcircles,axis,-centres,-left,-other,-goal] [ask="Write p = de. How does MA ⟂ MB give u/r = Δ/(2p)? To check, write A on both BD and CE."] [note="Set A = B+t(D−B) = C+s(E−C). Taking dot products with B gives t = r/(r−du), s = r/(r+eu). Projecting onto the line perpendicular to B gives td = se. Thus d(r+eu) = e(r−du). We need Δ² = 2p, equivalently 1−6p = 0 since d+e = 1."]
@view step_3 [layers=main,circumcircles,axis,centres,-left,-other,-goal] [ask="Write L=(x,y) and z = ML². The centres of ω₁ and ω₂ have abscissas 1/2 and k/2. How does symmetry determine x and z?"] [note="Their midpoint is L. Therefore x = (1+k)/4. The two ordinates are (z−x+p)/(2y) and (z−kx)/(2y), obtained by equating distances to L and to each chord endpoint. Their sum is 2y. Substitute x to get 2z−4x²+p = 4y², giving z = p/2."]
@view step_4 [layers=main,-circumcircles,-axis,-centres,left,-other,-goal] [ask="Now consider Γ₁ through B,L,d,k. Put h = Δ/(2p), w = y/v and U = rw. What linear relation does Γ₁ give?"] [note="Its equation is X²+Y²−(d+k)X−mY+dk = 0. At B we get mv = r−(d+k)u+dk. At L we get my = z−(d+k)x+dk. Since u = hr, eliminating m gives [1−(d+k)h]U+dk w = z−(d+k)x+dk."]
@view step_5 [layers=main,-circumcircles,-axis,-centres,left,other,-goal] [ask="Repeat for Γ₂ with C=(−u,−v). Why is this now a solvable pair of linear equations for U,w?"] [note="The second equation is [−1−(e+k)h]U−ek w = z−(e+k)x+ek. The determinant is k[−Δ+(2p+k)h] = k²h > 0. Multiply the first equation by e and the second by d and add to remove w. Substituting x,z gives U = p(1−6p+k)/(2Δ). Back-substitution gives w = [p−2k(1−3p)]/(2kΔ)."]
@view step_6 [layers=main,-circumcircles,axis,-centres,-left,other,-goal] [ask="Use y² = w²(r−u²) = U(w−h²U). Which factor must vanish when we insert the two linear solutions?"] [note="Subtract U(w−h²U) from p/2−(1+k)²/16. To check the simplification put g = 1−6p+k and replace Δ² by 1−4p. Clearing 16kΔ² gives kΔ²[8p−(1+k)²]−4pg[p−2k(1−3p)]+kΔ²g². This factors as −4p(p−k+k²)(1−6p). Therefore p(d−k)(e−k)(1−6p) = 0."]
@view step_7 [layers=main,circumcircles,-axis,centres,-left,-other,goal] [ask="Why do the other factors stay nonzero? Translate the remaining equation into the requested right angle."] [note="The given circles force k distinct from d and e, and d,e are both positive. Thus 1−6p = 0. Consequently Δ² = 2p and uΔ = r. Since MF = Δ along the chosen axis, BF·BM = r−uΔ = 0 as required. The key reduction was to use symmetry before trying to locate the second intersection L."]
# Two pairs of circles on a transversal of an isosceles triangle
# Source: https://artofproblemsolving.com/community/c6h2344005p18924700
# Additional team selection test, Problem 2.

B = (-4, 0)
C = (4, 0)
M = midpoint(B, C)
A = homothety(rotate(C, M, 90), M, 29/20)
abc = polygon(A, B, C)
t = (3-sqrt(3))/2
D = divide(B, A, t) [label_angle=20]
E = intersect(line(C, A), line(M, D))
ae = segment(A, E) [dash=dashed]
me = segment(M, E)
F = translate(E, D, M) [color=purple]
d = dist(M, D)*dist(M, D)/(dist(M, B)*dist(M, B))
K = divide(M, D, 1/(sqrt(t*t+d)+t))
Γ_1 = circumcircle(B, D, K) [color=blue]
Γ_2 = circumcircle(C, E, K) [color=teal]
L = intersect(Γ_1, Γ_2, other(K)) [label_angle=97]
ω_1 = circumcircle(L, D, E) [color=purple, dash=dashed, layers=circumcircles]
ω_2 = circumcircle(L, K, M) [color=purple, dash=dashed, layers=circumcircles]
g_1 = text(rotate(B, center(Γ_1), -36), "Γ_1") [color=blue, label_angle=175, label_dist=16]
g_2 = text(rotate(C, center(Γ_2), 144), "Γ_2") [color=teal, label_angle=44, label_dist=17]
w_1 = text(rotate(D, center(ω_1), 158), "ω_1") [color=purple, label_angle=55, label_dist=15, layers=circumcircles]
w_2 = text(rotate(L, center(ω_2), -192), "ω_2") [color=purple, label_angle=229, label_dist=15, layers=circumcircles]
bf = segment(B, F) [color=purple, width=2, layers=goal]

axis_AM = segment(A, M) [color=orange, layers=axis]
axis_BM = segment(B, M) [color=orange, layers=axis]
axis_MD = segment(M, D) [color=orange, layers=axis]
axis_ME = segment(M, E) [color=orange, layers=axis]
r_AMB = mark_right(A, M, B) [color=teal, layers=axis]

U = center(ω_1) [label="", color=orange, layers=centres]
V = center(ω_2) [label="", color=orange, layers=centres]
rad_UL = segment(U, L) [color=orange, layers=centres]
rad_VL = segment(V, L) [color=orange, layers=centres]
rad_UD = segment(U, D) [color=orange, layers=centres]
rad_VK = segment(V, K) [color=orange, layers=centres]

one_BD = segment(B, D) [color=orange, layers=left]
one_DK = segment(D, K) [color=orange, layers=left]
one_KL = segment(K, L) [color=orange, layers=left]
one_LB = segment(L, B) [color=orange, layers=left]

two_CE = segment(C, E) [color=teal, layers=other]
two_EK = segment(E, K) [color=teal, layers=other]
two_KL = segment(K, L) [color=teal, layers=other]
two_LC = segment(L, C) [color=teal, layers=other]

r_FBM = mark_right(F, B, M) [color=purple, layers=goal]
