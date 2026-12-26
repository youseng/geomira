@version 2
@writeup "## IGO 2015 Intermediate P3\n\nIn triangle $ABC$, the points $M, N, K$ are the midpoints of $BC, CA, AB$ respectively. Let $\\omega_B$ and $\\omega_C$ be two semicircles with diameter $AC$ and $AB$ respectively, outside the triangle. Suppose that $MK$ and $MN$ intersect $\\omega_C$ and $\\omega_B$ at $X$ and $Y$ respectively. Let the tangents at $X$ and $Y$ to $\\omega_C$ and $\\omega_B$ respectively, intersect at $Z$. Prove that $AZ \\perp BC$.\n"
@title "IGO 2015 Intermediate P3 · Use the two tangents as projection lines"
@layer radii [visible=false]
@layer one [visible=false]
@layer two [visible=false]
@layer goal [visible=false]
@view start [layers=main,-radii,-one,-two,-goal] [ask="MK and MN join midpoints. Which two sides are parallel to the radii ending at X and Y?"] [note="MK ∥ AC and MN ∥ AB. Thus KX is parallel to AC and NY to AB. The exterior semicircles fix their directions. Each radius points opposite to its corresponding side directed out of A."]
@view radii [layers=main,radii,-one,-two,-goal] [ask="Write b=AB, c=AC and α=∠BAC. What is the signed projection of AX on the direction AC?"] [note="Travel first from A to K and then from K to X. The first part projects to (b/2)cos α, and the second projects to −b/2. Thus the total is b(cos α−1)/2. It is negative, so the projection is on the extension past A."]
@view same [layers=main,radii,one,-two,-goal] [ask="XZ is perpendicular to AC. Why does AZ have exactly the same projection on AC as AX does?"] [note="The extra displacement XZ has zero projection. Thus the signed projection of AZ on AC is b(cos α−1)/2. Multiplication by AC=c gives AZ·AC=bc(cos α−1)/2, where dots denote scalar products of the indicated displacements."]
@view swap [layers=main,radii,-one,two,-goal] [ask="Now project along AB using NY and the other tangent. Which two dot products agree?"] [note="The projection of AZ along AB is c(cos α−1)/2 because AN=c/2, NY=c/2 in the reverse AB direction, and YZ ⟂ AB. Hence AZ·AB=bc(cos α−1)/2=AZ·AC."]
@view subtract [layers=main,-radii,one,two,goal] [ask="Why does subtracting these equal dot products give a right angle with BC? What guarantees Z≠A?"] [note="As vectors AC−AB=BC, so AZ·BC=0. Both projections of AZ are strictly negative because 0°<α<180°. Thus AZ is nonzero and its line is perpendicular to BC."]
# Tangents to two exterior semicircles

A = (-1.6, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(B, C)
N = midpoint(C, A)
K = midpoint(A, B)
X = intersect(line(M, K), diameter_circle(A, B), opposite_side(C, line(A, B)))
Y = intersect(line(M, N), diameter_circle(A, C), opposite_side(B, line(A, C)))
ω_C = arc(A, X, B) [color=blue, label="ω_C", label_angle=325, label_dist=14]
ω_B = arc(A, Y, C) [color=teal, label="ω_B", label_angle=270, label_dist=15]
s_1 = segment(M, X) [color=gray]
s_2 = segment(M, Y) [color=gray]
t = tangent(X, ω_C) [color=blue]
u = tangent(Y, ω_B) [color=teal]
Z = intersect(t, u) [label_angle=9, label_dist=12]
s_3 = segment(A, Z) [color=purple, layers=goal]

kx = segment(K, X) [color=blue, layers=radii]
ny = segment(N, Y) [color=teal, layers=radii]
ax = segment(A, X) [color=blue, layers=radii]
ay = segment(A, Y) [color=teal, layers=radii]

U = foot(Z, A, C) [layers=one]
au = segment(A, U) [color=orange, layers=one]
zu = segment(Z, U) [color=blue, layers=one]
ru = mark_right(A, U, Z) [color=orange, layers=one]

V = foot(Z, A, B) [layers=two]
av = segment(A, V) [color=orange, layers=two]
zv = segment(Z, V) [color=teal, layers=two]
rv = mark_right(A, V, Z) [color=orange, layers=two]

claim perpendicular(line(A, Z), line(B, C))
