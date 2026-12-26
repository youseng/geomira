@version 2
@writeup "## ISL 2018 G4\n\nA point $T$ is chosen inside a triangle $ABC$. Let $A_1$, $B_1$, and $C_1$ be the reflections of $T$ in $BC$, $CA$, and $AB$, respectively. Let $\\Omega$ be the circumcircle of the triangle $A_1B_1C_1$. The lines $A_1T$, $B_1T$, and $C_1T$ meet $\\Omega$ again at $A_2$, $B_2$, and $C_2$, respectively.\n\nProve that the lines $AA_2$, $BB_2$, and $CC_2$ are concurrent on $\\Omega$.\n"
@title "ISL 2018 G4 · Two reflections make a spiral similarity"
@layer two [visible=true]
@layer radii [visible=false]
@layer angles [visible=false]
@layer similar [visible=false]
@layer pairs [visible=false]
@layer meet [visible=false]
@view read [layers=main,two,-radii,-angles,-similar,-pairs,-meet] [ask="To show all three lines meet on the circle, compare just BB₂ and CC₂. How can we certify a shared second crossing?"] [note="Use directed angles modulo 180°. If K and L are their other intersections with Ω, then equality of ∠A₁B₂K and ∠A₁C₂L says that the directed arcs from A₁ to K and L agree. So aim for ∠A₁B₂B = ∠A₁C₂C."]
@view reflections [layers=main,-two,radii,-angles,-similar,-pairs,-meet] [ask="C lies on the mirrors for A₁ and B₁. Name three equal distances from C. Which angle on the new circle is half a central angle?"] [note="CA₁ = CT = CB₁, so A₁, T, B₁ lie on a circle centred at C. The reflection across CB gives ∠A₁CB as half the central turn from CA₁ to CT. Thus ∠A₁CB = ∠A₁B₁T."]
@view transfer [layers=main,-two,radii,angles,-similar,-pairs,-meet] [ask="B₁T is B₁B₂. Move the angle subtending A₁B₂ around Ω to C₂. Which two triangles are beginning to match?"] [note="We get ∠A₁CB = ∠A₁B₁B₂ = ∠A₁C₂B₂. The parallel argument at B, using BA₁ = BT = BC₁, gives ∠A₁BC = ∠A₁B₂C₂."]
@view match [layers=main,-two,-radii,-angles,similar,-pairs,-meet] [ask="Triangles A₁BC and A₁B₂C₂ are directly similar. What single transformation fixes A₁ and carries both pairs of corresponding points?"] [note="A rotation and a dilation about A₁ take B to B₂ and C to C₂. Thus A₁B₂/A₁B = A₁C₂/A₁C and the turns from A₁B to A₁B₂ and A₁C to A₁C₂ are equal."]
@view regroup [layers=main,-two,-radii,-angles,-similar,pairs,-meet] [ask="Regroup the same four rays as A₁BB₂ and A₁CC₂. Which angle equality now identifies the second crossings?"] [note="By those ratios and the included directed angle these triangles are directly similar. Therefore ∠A₁B₂B = ∠A₁C₂C. On Ω the two joins must pass through the same second point K, by the inscribed angle theorem."]
@view finish [layers=main,-two,-radii,-angles,-similar,-pairs,meet] [ask="Repeat with B₁ in place of A₁. Why is the point on Ω the same, rather than a different intersection?"] [note="Both arguments select the other intersection on CC₂. It is unique. Equivalently, each of the three lines singles out one further point of Ω and they agree pairwise. Take tangency as a repeated crossing, where the lines in the question are defined."]
# An interior point and its three reflections

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
T = (1, 1.6)
A_1 = reflect(T, line(B, C))
B_1 = reflect(T, line(C, A))
C_1 = reflect(T, line(A, B))
Ω = circumcircle(A_1, B_1, C_1) [color=gray, label="Ω"]
A_2 = intersect(line(A_1, T), Ω, other(A_1))
B_2 = intersect(line(B_1, T), Ω, other(B_1))
C_2 = intersect(line(C_1, T), Ω, other(C_1)) [label_angle=90]
s_1 = segment(A_1, A_2) [color=gray, dash=dashed]
s_2 = segment(B_1, B_2) [color=gray, dash=dashed]
s_3 = segment(C_1, C_2) [color=gray, dash=dashed]
a = line(A, A_2) [color=blue, layers=meet]
b = line(B, B_2) [color=teal, layers=meet]
c = line(C, C_2) [color=purple, layers=meet]

left = segment(B, B_2) [color=teal, layers=two]
right = segment(C, C_2) [color=purple, layers=two]

rc = circle(C, T) [color=orange, dash=dashed, layers=radii]
ca = segment(C, A_1) [color=orange, layers=radii]
cb = segment(C, B_1) [color=orange, layers=radii]
ct = segment(C, T) [color=orange, layers=radii]

x = segment(A_1, B_1) [color=teal, layers=angles]
y = segment(A_1, C_2) [color=teal, layers=angles]
z = segment(C_2, B_2) [color=teal, layers=angles]

big = polygon(A_1, B, C) [color=orange, layers=similar]
small = polygon(A_1, B_2, C_2) [color=purple, layers=similar]

ab = polygon(A_1, B, B_2) [color=teal, layers=pairs]
ac = polygon(A_1, C, C_2) [color=orange, layers=pairs]

K = intersect(b, c) [color=red, layers=meet]

claim AA_2, BB_2, CC_2 concurrent
claim on(K, Ω)
