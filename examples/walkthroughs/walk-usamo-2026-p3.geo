@version 2
@writeup "## USAMO 2026 P3\n\nLet $ABC$ be an acute scalene triangle with no angle equal to $60^\\circ$. Let $\\omega$ be the circumcircle of $ABC$. Let $\\Delta_B$ be the equilateral triangle with three vertices on $\\omega$, one of which is $B$. Let $\\ell_B$ be the line through the two vertices of $\\Delta_B$ other than $B$. Let $\\Delta_C$ and $\\ell_C$ be defined analogously. Let $Y$ be the intersection of $AC$ and $\\ell_B$, and let $Z$ be the intersection of $AB$ and $\\ell_C$.\n\nLet $N$ be the midpoint of minor arc $BC$ on $\\omega$. Let $\\mathcal{R}$ be the triangle formed by $\\ell_B$, $\\ell_C$, and the tangent to $\\omega$ through $N$. Prove that the circumcircle of $AYZ$ and the incircle of $\\mathcal{R}$ are tangent.\n"
@title "USAMO 2026 P3 · A signed radius for the contact test"
@layer axes [visible=false]
@layer sides [visible=false]
@layer center [visible=false]
@layer ray [visible=false]
@layer axisline [visible=false]
@layer touch [visible=false]
@layer base1 [visible=false]
@view start [layers=main,-axes,-sides,-center,-ray,-axisline,-touch,-base1] [ask="Use a unit circle centered at the origin O, with N = (0,−1), B = (−u,−v), C = (u,−v), u,v > 0. Find the two side lines."] [note="The other two equilateral vertices have dot product cos 120° = −1/2 with the given vertex. Thus ℓ_B has equation ux+vy = 1/2 and ℓ_C has −ux+vy = 1/2. Here u²+v² = 1 and v = cos∠BAC. The third side is y = −1."]
@view inner [layers=main,axes,-sides,-center,-ray,-axisline,-touch,base1] [ask="The apex is J = (0,1/(2v)). If the incenter is I = (0,t), which equal distances determine t and the inradius r?"] [note="Both oblique normals have length 1. Consequently r = t+1 = 1/2−vt, giving t = −1/[2(1+v)] and r = (1+2v)/[2(1+v)]. Now seek the center of (AYZ) by comparing powers on AB and AC."]
@view powers [layers=main,axes,sides,-center,-ray,-axisline,-touch,base1] [ask="Write A = (a,b), z = ua, h = 2v²−1+vb and k = 4v²−1. What is the power at B in (AYZ)?"] [note="On AB write Z = B+λ(A−B). The equation C·Z = −1/2 gives λ = k/[2(h−z)]. Since AB² = 2(1+vb+z), the directed power BA·BZ is k(1+vb+z)/(h−z). The power at C is k(1+vb−z)/(h+z). Neither denominator vanishes, since C·B = C·A would imply CB = CA, and similarly for the other."]
@view center [layers=main,-axes,sides,center,-ray,-axisline,-touch,-base1] [ask="Use |X|²−1−(p,q)·(X−A) = 0 for (AYZ). What are p,q after matching the two powers?"] [note="At B,C the two powers are p(a±u)+q(b+v). Set g = b+4v³−3v. Since h²−z² = (b+v)g, subtraction gives 2up = 2kz(1+vb+h)/[(b+v)g], hence p = 2kva/g. Averaging gives pa+q(b+v) = k[(1+vb)h+z²]/[(b+v)g], so q = k(2vb−1)/g using a²+b² = 1."]
@view radius [layers=main,-axes,-sides,center,ray,-axisline,-touch,base1] [ask="Let V = (2va,2vb−1), s = |V|² = 4v²+1−4vb. The center H is kV/(2g). Can you simplify its radius squared?"] [note="The constant term of the circle equation is pa+qb−1 = vs/g. Its radius squared is therefore |H|²−vs/g = s(k²−4vg)/(4g²). But k²−4vg = s. Thus ρ = s/(2g) is a signed radius, and the power at O is 2vρ."]
@view compare [layers=main,-axes,-sides,center,-ray,axisline,-touch,base1] [ask="Expand HI²−ρ²−r². Since I is on the vertical axis, which component of H is needed besides the power at O?"] [note="We only need its height q/2. The difference is 2vρ−tq+t²−r² = 2vρ + [k(2vb−1)−2vg]/[2(1+v)g]. Expanding the bracket gives (1−2v²)s. Hence the difference equals 2rρ."]
@view finish [layers=main,-axes,-sides,center,-ray,axisline,touch,base1] [ask="We have HI² = (r+ρ)². How does the sign of ρ distinguish the two kinds of contact?"] [note="For positive ρ the distance is the sum of the radii. For negative ρ it is their absolute difference. The centers differ because H has abscissa kva/g, nonzero by scaleneness and ∠BAC ≠ 60°. The other two 60° exclusions keep Y,Z distinct from A. Thus the circles touch in either case."]
# Two inscribed equilateral triangles and a tangent
# Source: https://web.evanchen.cc/exams/USAMO-2026-notes.pdf#page=2

A = (-3.78, 4.14)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=gray, label="ω"]
O = center(ω) [color=orange, layers=base1]
L = rotate(B, O, 120) [label=""]
M = rotate(B, O, -120) [label=""]
U = rotate(C, O, 120) [label=""]
V = rotate(C, O, -120) [label=""]
bl = segment(B, L) [color=gray, dash=dashed]
bm = segment(B, M) [color=gray, dash=dashed]
cu = segment(C, U) [color=gray, dash=dashed]
cv = segment(C, V) [color=gray, dash=dashed]
l_b = line(L, M) [color=teal, label="ℓ_B", label_angle=42, label_dist=29]
l_c = line(U, V) [color=teal, label="ℓ_C", label_angle=0, label_dist=11]
Y = intersect(line(A, C), l_b) [label_angle=210]
Z = intersect(line(A, B), l_c)
bz = segment(B, Z) [color=gray]
N = intersect(ω, perp_bisector(B, C), opposite_side(A, line(B, C)))
t = tangent(N, ω) [color=teal]
J = intersect(l_b, l_c) [color=orange, layers=base1]
K = intersect(l_b, t) [label=""]
T = intersect(l_c, t) [label=""]
I = incenter(J, K, T) [color=blue, layers=base1]
w = incircle(J, K, T) [color=blue]
u = circumcircle(A, Y, Z) [color=purple]

on1 = line(O, N) [color=orange, dash=dashed, layers=axes]
base = line(B, C) [color=orange, layers=axes]
in1 = segment(I, N) [color=orange, layers=axes]
if1 = segment(I, foot(I, l_b)) [color=orange, layers=axes]

ba = line(A, B) [color=blue, layers=sides]
ca = line(A, C) [color=purple, layers=sides]

H = circumcenter(A, Y, Z) [color=purple, layers=center]
ha = segment(H, A) [color=purple, layers=center]

ja = line(J, A) [color=orange, dash=dashed, layers=ray]
oh = segment(O, H) [color=orange, layers=ray]

hi = line(H, I) [color=orange, layers=axisline]
in2 = segment(I, N) [color=blue, layers=axisline]

W = intersect(line(H, I), radical_axis(u, w)) [color=orange, layers=touch]
