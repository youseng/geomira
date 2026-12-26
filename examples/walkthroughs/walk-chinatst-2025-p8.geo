@version 2
@writeup "## China TST 2025 P8\n\nLet $A_1A_2A_3A_4$ be a quadrilateral which is not cyclic and no two of whose sides are parallel. Let $B_i$ be the intersection of the tangent at $A_i$ to the circle $A_{i-1}A_iA_{i+1}$ with the $A_{i+2}$-symmedian of triangle $A_{i+1}A_{i+2}A_{i+3}$, and let $C_i$ be the intersection of the lines $A_iA_{i+1}$ and $B_iB_{i+1}$, where all indices are taken cyclically. Prove that $C_1$, $C_2$, $C_3$, $C_4$ are collinear.\n"
@title "China TST 2025 P8 · Four weights and one linear equation"
@layer circumcircles [visible=false]
@layer tangents [visible=true]
@layer symmedians [visible=true]
@layer edges [visible=false]
@layer first [visible=false]
@layer pair [visible=false]
@layer cut [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-circumcircles,tangents,symmedians,-edges,-first,-pair,-cut,-goal] [ask="How can we use a coordinate for each vertex of the quadrilateral without privileging a particular triangle?"] [note="Write Vᵢ = λᵢ(Aᵢ,1) for homogeneous point vectors in three dimensions. Choose the λᵢ so that V₁+V₂+V₃+V₄ = 0. Such a relation exists, unique up to scale because any three vertices are noncollinear. No λᵢ vanishes. A tuple (x₁,x₂,x₃,x₄) now denotes ∑xᵢ Vᵢ. Adding the same number to all four entries changes nothing."]
@view step_2 [layers=main,-circumcircles,-tangents,-symmedians,edges,-first,-pair,-cut,-goal] [ask="Let a,b,c,d be λᵢλᵢ₊₁·AᵢAᵢ₊₁² in order. If x₃ = 0, what equation gives the tangent at A₁?"] [note="With O the centre of A₄A₁A₂, a tangent has normal O−A₁. Its linear form on Vⱼ is λⱼ (O−A₁)·(Aⱼ−A₁). For j = 2,4 this is λⱼ A₁Aⱼ²/2 by equal radii. Multiplying by 2λ₁, we get ax₂+dx₄ = 0. For general tuples subtract x₃ throughout, obtaining a(x₂−x₃)+d(x₄−x₃) = 0."]
@view step_3 [layers=main,-circumcircles,tangents,-symmedians,-edges,first,-pair,-cut,-goal] [ask="Now impose x₁ = 0. Which equation gives the symmedian from A₃ on the opposite triangle?"] [note="Its cut on A₂A₄ divides that side in the ratio A₃A₂²/A₃A₄². Thus its usual weights satisfy λ₂x₂ A₃A₂² = λ₄x₄ A₃A₄². The weight x₃ is arbitrary along this line. Multiplying by λ₃ gives bx₂ = cx₄. We now have two linear equations defining B₁."]
@view step_4 [layers=main,-circumcircles,-tangents,symmedians,-edges,-first,pair,-cut,-goal] [ask="Write h = ac+bd. Can you check B₁ = (0,c(a+d),h,b(a+d)) and find B₂ by cycling?"] [note="Both equations hold by substitution. The tuple is nonzero whenever the named intersection is defined. If a+d and h both vanished, b = c and the tangent and symmedian would be the same line. Cycling gives B₂ = (c(a+b),0,d(a+b),h)."]
@view step_5 [layers=main,-circumcircles,-tangents,-symmedians,-edges,first,pair,cut,-goal] [ask="Points of A₁A₂ satisfy x₃ = x₄. Which combination of B₁ and B₂ gives C₁? Try comparing their last two entries."] [note="The last-entry differences x₃−x₄ are a(c−b) and a(d−c). Form (d−c)B₁+(b−c)B₂ and subtract its common last entry from every coordinate. The result is (a+b−c+d) times (b(c−d),−d(b−c),0,0). The scalar cannot vanish for a defined intersection of distinct lines, since that would give the zero vector for a nontrivial combination of B₁ and B₂. If both coefficients vanished the lines would coincide."]
@view step_6 [layers=main,-circumcircles,-tangents,-symmedians,edges,-first,-pair,cut,-goal] [ask="Seek a linear form taking values L₁,L₂,L₃,L₄ on the Vᵢ. C₁ imposes b(c−d)L₁ = d(b−c)L₂. What values work cyclically?"] [note="Take L₁ = ad(b−c), L₂ = ab(c−d), L₃ = bc(d−a), L₄ = cd(a−b). The displayed equality and its three shifts follow immediately. At least one Lᵢ is nonzero because a = b = c = d would make the previous intersections ill-defined."]
@view step_7 [layers=main,-circumcircles,-tangents,-symmedians,-edges,-first,-pair,-cut,goal] [ask="Why is L₁+L₂+L₃+L₄ = 0 the last necessary check, and what geometric object does the equation define?"] [note="Expansion cancels all terms. Thus ∑Lᵢxᵢ is unchanged when a common constant is added to the tuple, exactly as required by our only vector relation. Its zero set is one projective line through all four Cᵢ. Since the stated intersections are finite this is their ordinary line as well."]
# Four tangents, four symmedians and four intersections
# Source: https://pythagoras.eisatopon.gr/p/cnt.2025.3.8
# Day 3, Problem 8.

A_1 = (0.12, 4.27) [label_angle=112, label_dist=13]
A_2 = (-4, -4)
A_3 = (4, -4)
A_4 = (2.51, 2.78) [label_angle=70, label_dist=16]
p = polygon(A_1, A_2, A_3, A_4)
ω_1 = circle(A_4, A_1, A_2) [color=gray, layers=circumcircles]
ω_2 = circle(A_1, A_2, A_3) [color=gray, layers=circumcircles]
ω_3 = circle(A_2, A_3, A_4) [color=gray, layers=circumcircles]
ω_4 = circle(A_3, A_4, A_1) [color=gray, layers=circumcircles]
m_1 = symmedian(A_3, A_2, A_4) [hidden]
m_2 = symmedian(A_4, A_3, A_1) [hidden]
m_3 = symmedian(A_1, A_4, A_2) [hidden]
m_4 = symmedian(A_2, A_1, A_3) [hidden]
T_1 = intersect(m_1, line(A_2, A_4)) [hidden]
T_2 = intersect(m_2, line(A_3, A_1)) [hidden]
T_3 = intersect(m_3, line(A_4, A_2)) [hidden]
T_4 = intersect(m_4, line(A_1, A_3)) [hidden]
B_1 = intersect(tangent(A_1, ω_1), m_1) [color=teal]
B_2 = intersect(tangent(A_2, ω_2), m_2) [color=teal]
B_3 = intersect(tangent(A_3, ω_3), m_3) [color=teal]
B_4 = intersect(tangent(A_4, ω_4), m_4) [color=teal, label_angle=65, label_dist=16]
t_1 = segment(A_1, B_1) [color=gray, dash=dashed, layers=tangents]
t_2 = segment(A_2, B_2) [color=gray, dash=dashed, layers=tangents]
t_3 = segment(A_3, B_3) [color=gray, dash=dashed, layers=tangents]
t_4 = segment(A_4, B_4) [color=gray, dash=dashed, layers=tangents]
s_1 = segment(A_3, B_1) [color=blue, dash=dashed, layers=symmedians]
s_2 = segment(A_4, B_2) [color=blue, dash=dashed, layers=symmedians]
s_3 = segment(A_1, B_3) [color=blue, dash=dashed, layers=symmedians]
s_4 = segment(A_2, B_4) [color=blue, dash=dashed, layers=symmedians]
C_1 = intersect(line(A_1, A_2), line(B_1, B_2)) [color=purple]
C_2 = intersect(line(A_2, A_3), line(B_2, B_3)) [color=purple]
C_3 = intersect(line(A_3, A_4), line(B_3, B_4)) [color=purple]
C_4 = intersect(line(A_4, A_1), line(B_4, B_1)) [color=purple]
a_1 = segment(A_1, C_1)
a_2 = segment(A_3, C_2)
a_3 = segment(A_4, C_3)
a_4 = segment(A_4, C_4)
b_1 = segment(B_2, C_1) [color=teal]
b_2 = segment(B_2, C_2) [color=teal]
b_3 = segment(B_3, C_3) [color=teal]
b_4 = segment(B_1, C_4) [color=teal]
g = segment(C_2, C_3) [color=purple, width=2, layers=goal]

ed_A_1A_2 = segment(A_1, A_2) [color=orange, layers=edges]
ed_A_2A_3 = segment(A_2, A_3) [color=orange, layers=edges]
ed_A_3A_4 = segment(A_3, A_4) [color=orange, layers=edges]
ed_A_4A_1 = segment(A_4, A_1) [color=orange, layers=edges]

ring = circle(A_4, A_1, A_2) [color=orange, layers=first]
tan_A_1B_1 = segment(A_1, B_1) [color=orange, layers=first]
tan_A_2A_4 = segment(A_2, A_4) [color=orange, layers=first]

sym_A_3B_1 = segment(A_3, B_1) [color=orange, layers=pair]
sym_A_4B_2 = segment(A_4, B_2) [color=orange, layers=pair]
sym_A_1A_3 = segment(A_1, A_3) [color=orange, layers=pair]

cut_A_1C_1 = segment(A_1, C_1) [color=orange, layers=cut]
cut_B_2C_1 = segment(B_2, C_1) [color=orange, layers=cut]
