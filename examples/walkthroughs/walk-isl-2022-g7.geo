@version 2
@writeup "## ISL 2022 G7\n\nLet $ABC$ and $A'B'C'$ be two triangles having the same circumcircle $\\omega$, and the same orthocentre $H$. Let $\\Omega$ be the circumcircle of the triangle determined by the lines $AA'$, $BB'$ and $CC'$.\n\nProve that $H$, the centre of $\\omega$, and the centre of $\\Omega$ are collinear.\n"
@title "ISL 2022 G7 · Use a third circle to align two centres"
@layer nine [visible=false]
@layer feet [visible=false]
@layer mids [visible=false]
@layer sides [visible=false]
@layer switch [visible=false]
@layer axis [visible=false]
@view read [layers=main,-nine,-feet,-mids,-sides,-switch,-axis] [ask="The triangles share O and H. What smaller circle is already common to them? Where is its centre?"] [note="Let X = BB′ ∩ CC′ and define Y, Z cyclically, with K the circumcentre of XYZ. Each original triangle has the same nine-point circle ρ, of radius R/2 and centre N halfway from O to H. If all three circles have a common radical axis, their centres line up."]
@view small [layers=main,nine,-feet,-mids,-sides,-switch,-axis] [ask="On AA′ we can compute power to the original circle and to circle XYZ with two products. How might we get a product for ρ?"] [note="On AA′ the two products at any P are PA·PA′ and PY·PZ, with directed lengths. Seek P on a secant of ρ. Take the feet F, F′ of the altitudes from A, A′. Their line meets AA′ at P."]
@view feet [layers=main,nine,feet,-mids,-sides,-switch,-axis] [ask="F and F′ lie on the nine-point circle. Why do A, A′, F, F′ also lie on a circle? Look at the other two points on HA and HA′."] [note="The midpoints of HA and HA′ also lie on ρ. Twice the power of H to ρ is therefore HA·HF = HA′·HF′. Hence A, A′, F, F′ are cyclic. For P = FF′ ∩ AA′ this gives PA·PA′ = PF·PF′."]
@view midpoints [layers=main,nine,feet,mids,-sides,-switch,-axis] [ask="If U, V bisect BC, B′C′, why is UV parallel to AA′? Which angle can you move from U to F′?"] [note="With O as origin the orthocentre vector is the sum of the vertex vectors, as the sum of two radius vectors is normal to the chord between their ends. So 2U = H − A and 2V = H − A′. Now use F, F′, U, V on ρ."]
@view angles [layers=main,-nine,feet,-mids,sides,-switch,-axis] [ask="Let D = AA′ ∩ BC, D′ = AA′ ∩ B′C′. Why does ∠(BC,AA′) = ∠(FF′,B′C′) make D, D′, F, F′ cyclic?"] [note="∠(BC,AA′) = ∠(FU,UV) = ∠(FF′,F′V). Hence DD′F′F is cyclic. Thus PD·PD′ = PF·PF′ = PA·PA′. It remains to switch the pairing of B, B′, C, C′, replacing BC and B′C′ by BB′ and CC′."]
@view switch [layers=main,-nine,feet,-mids,sides,switch,-axis] [ask="On AA′ take a coordinate t. Why is (t − Y)(t − Z) a weighted sum of (t − A)(t − A′) and (t − D)(t − D′)?"] [note="Use a letter pair for a linear equation of its line. On BC the quadratic (BB′)(CC′) and the circle equation vanish at B,C, so subtract a multiple of the circle to make the difference vanish on BC. It factors as BC times a line through B′,C′. Restrict the identity to AA′ and normalize the leading coefficient. The two weights sum to 1."]
@view power [layers=main,nine,feet,-mids,-sides,switch,-axis] [ask="Substitute P. Both terms have the same value, so PY·PZ = PA·PA′ = PF·PF′. How many such points certify the common axis?"] [note="Two distinct points suffice. Repeat cyclically on BB′ and CC′. All three cannot be the same point, since the three joins form a triangle. Thus the radical axes agree and K, O, N are collinear."]
@view finish [layers=main,-nine,-feet,-mids,-sides,-switch,axis] [ask="Since N is the midpoint of OH, K lies on OH. Which step converted a statement about centres into a statement about chords?"] [note="The nine-point circle supplied a second centre on the desired line. Relabel both triangles together so A′ ≠ H. With O as origin the midpoint (H − A′)/2 of B′C′ is nonzero and strictly inside the circle. For parallel or coincident auxiliaries perturb ABC and A′ slightly on the original circle. This midpoint still determines a unique chord, whose endpoint labels we can choose continuously. Take limits of O,H,K for the nondegenerate target triangle. If O = H the claim is immediate."]
# Two triangles with a shared orthocentre

A = (-2, 3) [label_angle=165, label_dist=7]
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
H = orthocenter(A, B, C)
O = center(ω)
A' = on(ω, 178)
M = translate(O, A', midpoint(A', H)) [hidden]
u = perp(M, line(A', H)) [hidden]
B' = intersect(u, ω, along(+)) [label_angle=0]
C' = intersect(u, ω, other(B')) [label_angle=0, label_dist=14]
q = polygon(A', B', C') [color=teal]
a = line(A, A') [color=gray]
b = line(B, B') [color=gray]
c = line(C, C') [color=gray]
X = intersect(b, c)
Y = intersect(c, a)
Z = intersect(a, b) [label_angle=195, label_dist=14]
Ω = circumcircle(X, Y, Z) [color=purple, label="Ω", label_angle=0, label_dist=9]
K = center(Ω)

N = midpoint(O, H) [label_angle=325, layers=nine]
rho = circle(N, midpoint(B, C)) [color=orange, dash=dashed, layers=nine]

F = foot(A, B, C) [layers=feet]
F' = foot(A', B', C') [label_angle=120, label_dist=9, layers=feet]
af = segment(A, F) [color=orange, layers=feet]
afp = segment(A', F') [color=orange, layers=feet]
ff = line(F, F') [color=purple, layers=feet]
P = intersect(a, ff) [color=purple, label_angle=150, label_dist=12, layers=feet]

U = midpoint(B, C) [label_angle=292.5, label_dist=9, layers=mids]
V = midpoint(B', C') [layers=mids]
uv = segment(U, V) [color=orange, layers=mids]

d = line(B, C) [color=blue, layers=sides]
dp = line(B', C') [color=teal, layers=sides]
D = intersect(a, d) [layers=sides]
D' = intersect(a, dp) [label_angle=30, label_dist=12, layers=sides]

yz = segment(Y, Z) [color=red, layers=switch]
py = segment(P, Y) [color=red, dash=dashed, layers=switch]

oh = line(O, H) [color=red, layers=axis]

claim on(F, rho)
claim on(F', rho)
claim concyclic(A, A', F, F')
claim concyclic(D, D', F, F')
claim collinear(H, O, K)
