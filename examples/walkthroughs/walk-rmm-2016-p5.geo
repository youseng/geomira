@version 2
@writeup "## RMM 2016 P5\n\nA convex hexagon $A_{1}B_{1}A_{2}B_{2}A_{3}B_{3}$ is inscribed in a circle $\\Omega$ of radius $R$. The diagonals $A_{1}B_{2}, A_{2}B_{3}$, and $A_{3}B_{1}$ concur at $X$. For $i=1,2,3$, let $\\omega_{i}$ be the circle tangent to the segments $XA_{i}$ and $XB_{i}$, and to the arc $A_{i}B_{i}$ of $\\Omega$ not containing other vertices of the hexagon; let $r_{i}$ be the radius of $\\omega_{i}$.\n(a) Prove that $R \\geq r_{1}+r_{2}+r_{3}$.\n(b) If $R=r_{1}+r_{2}+r_{3}$, prove that the six points where the circles $\\omega_{i}$ touch the diagonals $A_{1}B_{2}, A_{2}B_{3}, A_{3}B_{1}$ are concyclic.\n"
@title "RMM 2016 P5 · Fit the three sectors into a tangent triangle"
@layer hex [visible=true]
@layer discs [visible=true]
@layer contacts [visible=true]
@layer outer [visible=false]
@layer corners [visible=false]
@layer small [visible=false]
@layer joins [visible=false]
@layer answer [visible=false]
@view read [layers=main,hex,discs,contacts,-outer,-corners,-small,-joins,-answer] [viewport=0,0,27] [frame=380,440] [ask="For ω₁, which diagonal does not bound its sector at X? Can you place a tangent to Ω parallel to that diagonal?"] [note="Use the tangent parallel to A₂B₃ on the same side of A₂B₃ as ω₁. Repeat cyclically to obtain three tangents. Their inward half-planes contain Ω. They bound a triangle because the three chosen sectors alternate around X, with angles summing to 180°."]
@view outer [layers=main,hex,discs,-contacts,outer,-corners,-small,-joins,-answer] [viewport=0,0,27] [frame=380,440] [ask="Call the tangents ℓᵢ and their contacts Mᵢ. Let Cᵢ be the corner opposite ℓᵢ. Why is each triangle cut off at X similar to C₁C₂C₃?"] [note="For each i extend rays XAᵢ and XBᵢ to ℓᵢ. They are parallel to the two sides through Cᵢ, with X inside the large triangle. So the small triangle has vertex X corresponding to Cᵢ and its base lies on ℓᵢ. Its scale kᵢ is the ratio of those two altitudes."]
@view scale [layers=main,-hex,-discs,-contacts,outer,corners,small,-joins,-answer] [ask="The altitude ratio kᵢ is also the area fraction of triangle XCⱼCₖ in C₁C₂C₃. Why do the three fractions add to 1?"] [note="These area comparisons keep the same base CⱼCₖ and use the distances from X and Cᵢ to that base. Joining X to the three corners partitions the large triangle. Thus k₁+k₂+k₃=1 and the three small inradii kᵢR sum to R."]
@view inside [layers=main,-hex,discs,-contacts,outer,corners,small,-joins,-answer] [ask="Each small triangle contains ωᵢ. Why must rᵢ≤kᵢR, and when can equality hold?"] [note="Any disk in a triangle has radius at most its inradius. Divide the triangle into three triangles from the disk centre. Each height to a side is at least the disk radius, with equality in the area bound only if all three sides are tangent. Summing proves part (a). Equality requires each ωᵢ to be the small incircle."]
@view equal [layers=main,-hex,discs,-contacts,outer,corners,-small,joins,-answer] [ask="Assume equality. Both circles touch ℓᵢ at Mᵢ. Why does the dilation with centre Mᵢ and factor kᵢ send Cᵢ to X?"] [note="The smaller circle lies within Ω, so it can touch the common support only at Mᵢ. The indicated dilation maps Ω to ωᵢ and its three tangent sides to the corresponding parallel tangents of the small triangle. Hence Cᵢ maps to X, and Cᵢ,X,Mᵢ are collinear."]
@view ratios [layers=main,-hex,-discs,-contacts,outer,corners,-small,joins,-answer] [ask="Let dᵢ be the tangent length from Cᵢ to Ω. Use the line CᵢXMᵢ. Why is kⱼ/kₖ = CₖMᵢ/CⱼMᵢ = dₖ/dⱼ?"] [note="The two area fractions kⱼ and kₖ compare triangles with common base CᵢX. Their heights from Cₖ and Cⱼ to that line are in the ratio CₖMᵢ/CⱼMᵢ. These are tangent lengths. It follows that all three products kᵢdᵢ agree."]
@view finish [layers=main,-hex,discs,contacts,-outer,-corners,-small,-joins,answer] [viewport=0,0,27] [frame=380,440] [ask="The products kᵢdᵢ are equal. Which two distances in the small triangle are scaled copies of dᵢ?"] [note="Both tangents from X to ωᵢ have length kᵢdᵢ by the same dilation. So all six contacts on the diagonals have one common distance from X. Their circle has centre X, which proves part (b)."]
# Three circles inscribed between concurrent diagonals
# The starting angles give equality in part (b) to numerical precision.
# The last three views use this equality configuration.

O = (0, 0) [hidden]
Ω = circle(O, 5) [color=blue, label="Ω", label_angle=90, label_dist=7]
X = (1.2, -0.7)
A_1 = on(Ω, 18) [layers=hex]
B_1 = on(Ω, 77.59045839964378) [layers=hex]
A_2 = on(Ω, 121.9747885307866) [layers=hex]
B_2 = intersect(Ω, line(A_1, X), other(A_1)) [layers=hex]
A_3 = intersect(Ω, line(B_1, X), other(B_1)) [layers=hex]
B_3 = intersect(Ω, line(A_2, X), other(A_2)) [layers=hex]
p = polygon(A_1, B_1, A_2, B_2, A_3, B_3) [layers=hex]
s_1 = segment(A_1, B_2) [color=gray]
s_2 = segment(B_1, A_3) [color=gray]
s_3 = segment(A_2, B_3) [color=gray]

# Each centre runs along an angle bisector, at internal contact with Ω.
R = radius(Ω)
x = dist(X, O)
c = x * x - R * R

G_1 = incenter(A_1, X, B_1) [hidden]
u_1 = dist(G_1, X)
v_1 = dist(G_1, line(X, A_1))
p_1 = u_1 * u_1 - v_1 * v_1
h_1 = (dist(G_1, O) * dist(G_1, O) - u_1 * u_1 - x * x) / 2 + R * v_1
k_1 = (sqrt(h_1 * h_1 - p_1 * c) - h_1) / p_1
I_1 = homothety(G_1, X, k_1) [hidden]
P_1 = foot(I_1, X, A_1) [label="", width=2, layers=contacts]
Q_1 = foot(I_1, X, B_1) [label="", width=2, layers=contacts]
T_1 = intersect(Ω, ray(O, I_1), near(I_1)) [hidden]
ω_1 = circle(I_1, P_1) [color=teal, label="ω_1", layers=discs]

G_2 = incenter(A_2, X, B_2) [hidden]
u_2 = dist(G_2, X)
v_2 = dist(G_2, line(X, A_2))
p_2 = u_2 * u_2 - v_2 * v_2
h_2 = (dist(G_2, O) * dist(G_2, O) - u_2 * u_2 - x * x) / 2 + R * v_2
k_2 = (sqrt(h_2 * h_2 - p_2 * c) - h_2) / p_2
I_2 = homothety(G_2, X, k_2) [hidden]
P_2 = foot(I_2, X, A_2) [label="", width=2, layers=contacts]
Q_2 = foot(I_2, X, B_2) [label="", width=2, layers=contacts]
T_2 = intersect(Ω, ray(O, I_2), near(I_2)) [hidden]
ω_2 = circle(I_2, P_2) [color=purple, label="ω_2", layers=discs]

G_3 = incenter(A_3, X, B_3) [hidden]
u_3 = dist(G_3, X)
v_3 = dist(G_3, line(X, A_3))
p_3 = u_3 * u_3 - v_3 * v_3
h_3 = (dist(G_3, O) * dist(G_3, O) - u_3 * u_3 - x * x) / 2 + R * v_3
k_3 = (sqrt(h_3 * h_3 - p_3 * c) - h_3) / p_3
I_3 = homothety(G_3, X, k_3) [hidden]
P_3 = foot(I_3, X, A_3) [label="", width=2, layers=contacts]
Q_3 = foot(I_3, X, B_3) [label="", width=2, layers=contacts]
T_3 = intersect(Ω, ray(O, I_3), near(I_3)) [hidden]
ω_3 = circle(I_3, P_3) [color=orange, label="ω_3", layers=discs]

M_1 = intersect(Ω, perp(O, line(X, A_2)), near(translate(O, X, I_1))) [color=orange, layers=outer]
l1 = tangent(M_1, Ω) [color=gray, layers=outer]
M_2 = intersect(Ω, perp(O, line(X, A_3)), near(translate(O, X, I_2))) [color=orange, layers=outer]
l2 = tangent(M_2, Ω) [color=gray, layers=outer]
M_3 = intersect(Ω, perp(O, line(X, A_1)), near(translate(O, X, I_3))) [color=orange, layers=outer]
l3 = tangent(M_3, Ω) [color=gray, layers=outer]

C_1 = intersect(l2, l3) [color=purple, layers=corners]
C_2 = intersect(l3, l1) [color=purple, layers=corners]
C_3 = intersect(l1, l2) [color=purple, layers=corners]
large = polygon(C_1, C_2, C_3) [color=gray, layers=corners]

tri1 = polygon(X, intersect(l1, line(X, A_1)), intersect(l1, line(X, B_1))) [color=teal, layers=small]
tri2 = polygon(X, intersect(l2, line(X, A_2)), intersect(l2, line(X, B_2))) [color=purple, layers=small]
tri3 = polygon(X, intersect(l3, line(X, A_3)), intersect(l3, line(X, B_3))) [color=orange, layers=small]

join1 = segment(C_1, M_1) [color=orange, layers=joins]
join2 = segment(C_2, M_2) [color=orange, layers=joins]
join3 = segment(C_3, M_3) [color=orange, layers=joins]

answer0 = circle(X, P_1) [color=blue, dash=dashed, layers=answer]
claim on(Q_1, answer0)
claim on(P_2, answer0)
claim on(Q_2, answer0)
claim on(P_3, answer0)
claim on(Q_3, answer0)
claim collinear(C_1, X, M_1)
