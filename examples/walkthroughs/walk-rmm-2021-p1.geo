@version 2
@writeup "## RMM 2021 P1\n\nLet $T_{1}, T_{2}, T_{3}, T_{4}$ be pairwise distinct collinear points such that $T_{2}$ lies between $T_{1}$ and $T_{3}$, and $T_{3}$ lies between $T_{2}$ and $T_{4}$. Let $\\omega_{1}$ be a circle through $T_{1}$ and $T_{4}$; let $\\omega_{2}$ be the circle through $T_{2}$ and internally tangent to $\\omega_{1}$ at $T_{1}$; let $\\omega_{3}$ be the circle through $T_{3}$ and externally tangent to $\\omega_{2}$ at $T_{2}$; and let $\\omega_{4}$ be the circle through $T_{4}$ and externally tangent to $\\omega_{3}$ at $T_{3}$. A line crosses $\\omega_{1}$ at $P$ and $W, \\omega_{2}$ at $Q$ and $R, \\omega_{3}$ at $S$ and $T$, and $\\omega_{4}$ at $U$ and $V$, the order of these points along the line being $P, Q, R, S, T, U, V, W$. Prove that $PQ+TU=RS+VW$.\n"
@title "RMM 2021 P1 · Turn four gaps into chord midpoints"
@layer ends [visible=true]
@layer gaps [visible=true]
@layer centres [visible=false]
@layer feet [visible=false]
@layer radial [visible=false]
@layer chain [visible=false]
@layer quad [visible=false]
@view read [layers=main,ends,gaps,-centres,-feet,-radial,-chain,-quad] [ask="Give the eight crossings signed coordinates p through w along the line. How can you group the target equality into chord sums?"] [note="Expand it as q−p+u−t=s−r+w−v. Move the terms to get (p+w)+(s+t)=(q+r)+(u+v). Each pair now belongs to a single circle, so half of each sum is the coordinate of a chord midpoint."]
@view feet [layers=main,-ends,-gaps,centres,feet,-radial,-chain,-quad] [ask="Each chord midpoint Fᵢ is a projection of the centre Oᵢ. Which vector identity among the centres would be enough?"] [note="Projection onto a line preserves midpoints. O₁+O₃=O₂+O₄ would imply F₁+F₃=F₂+F₄, precisely what we need. So look for a parallelogram of centres, allowing the possibility that all four are collinear."]
@view first [layers=main,-ends,-gaps,centres,-feet,radial,-chain,-quad] [ask="Put T₁ at 0 along the axis and call the consecutive lengths a,b,c, with sum L. If O₁=(L/2,hL), where is O₂?"] [note="The centre of a circle spans its two axial points symmetrically, so the first coordinate is a/2. Internal tangency puts T₁,O₂,O₁ on a line. The height scales by a/L, giving O₂=(a/2,ha)."]
@view rest [layers=main,-ends,-gaps,centres,-feet,radial,chain,-quad] [ask="T₂ lies between O₂ and O₃. Why is the next height −hb? Use T₃ in the same way to find O₄."] [note="Relative to T₂, the new centre vector is −b/a times the previous one by tangency and horizontal distances. Thus O₃=(a+b/2,−hb). Multiplying the vector T₃O₃ by −c/b gives O₄=(a+b+c/2,hc)."]
@view parallelogram [layers=main,-ends,-gaps,centres,-feet,-radial,-chain,quad] [ask="The heights are hL, ha, −hb, hc. How do opposite sums compare for the heights and the horizontal coordinates?"] [note="Both sums of heights are h(a+c). The two horizontal sums are each 3a/2+b+c/2. Therefore the centres satisfy the vector identity, even if h=0."]
@view project [layers=main,-ends,-gaps,centres,feet,-radial,-chain,quad] [ask="Project the equal midpoints onto the cutting line. Which pairs of crossings replace 2F₁, 2F₂, 2F₃ and 2F₄?"] [note="The four sums of coordinates are p+w, q+r, s+t and u+v, respectively. Hence p+w+s+t=q+r+u+v. This argument works for any cutting line meeting the circles."]
@view finish [layers=main,ends,gaps,-centres,-feet,-radial,-chain,-quad] [ask="Rearrange to q−p+u−t=s−r+w−v. Where did the prescribed order of crossings actually matter?"] [note="It makes the signed differences equal to the positive lengths PQ, TU, RS and VW. The chord midpoint identity itself only uses the four pairs and survives if individual endpoint names are swapped."]
# A transversal of a chain of four tangent circles

T_1 = (-5, 0)
T_4 = (5, 0)
s = segment(T_1, T_4) [color=gray]
T_2 = on(s, 2/5)
T_3 = on(s, 19/25) [label_angle=225, label_dist=11]
U_1 = on(line(midpoint(T_1, T_4), rotate(T_1, midpoint(T_1, T_4), 90)), 2/25) [label="O_1", color=orange, label_angle=225, label_dist=20, layers=centres]
ω_1 = circle(U_1, T_1) [color=blue, label="ω_1"]
U_2 = intersect(line(T_1, U_1), perp_bisector(T_1, T_2)) [label="O_2", color=orange, layers=centres]
ω_2 = circle(U_2, T_2) [color=teal, label="ω_2", label_angle=180, label_dist=7]
U_3 = intersect(line(T_2, U_2), perp_bisector(T_2, T_3)) [label="O_3", color=orange, label_angle=35, label_dist=15, layers=centres]
ω_3 = circle(U_3, T_3) [color=purple, label="ω_3", label_angle=110, label_dist=14]
U_4 = intersect(line(T_3, U_3), perp_bisector(T_3, T_4)) [label="O_4", color=orange, label_dist=10, layers=centres]
ω_4 = circle(U_4, T_4) [color=teal, label="ω_4", label_angle=60, label_dist=14]
L = (-5, -2.2) [hidden]
K = (5, -1.1) [hidden]
l = line(L, K)
P = intersect(l, ω_1, along(-)) [layers=ends]
Q = intersect(l, ω_2, along(-)) [layers=ends]
R = intersect(l, ω_2, other(Q)) [layers=ends]
S = intersect(l, ω_3, along(-)) [layers=ends]
T = intersect(l, ω_3, other(S)) [layers=ends]
U = intersect(l, ω_4, along(-)) [layers=ends]
V = intersect(l, ω_4, other(U)) [layers=ends]
W = intersect(l, ω_1, other(P)) [layers=ends]
s_1 = segment(P, Q) [color=orange, width=3, layers=gaps]
s_2 = segment(R, S) [color=blue, width=3, layers=gaps]
s_3 = segment(T, U) [color=orange, width=3, layers=gaps]
s_4 = segment(V, W) [color=blue, width=3, layers=gaps]

F_1 = foot(U_1, l) [color=blue, layers=feet]
F_2 = foot(U_2, l) [color=teal, layers=feet]
F_3 = foot(U_3, l) [color=purple, layers=feet]
F_4 = foot(U_4, l) [color=teal, layers=feet]
of1 = segment(U_1, F_1) [color=blue, layers=feet]
of2 = segment(U_2, F_2) [color=teal, layers=feet]
of3 = segment(U_3, F_3) [color=purple, layers=feet]
of4 = segment(U_4, F_4) [color=teal, layers=feet]
claim dist(P, F_1) = dist(W, F_1)
claim dist(Q, F_2) = dist(R, F_2)
claim dist(S, F_3) = dist(T, F_3)
claim dist(U, F_4) = dist(V, F_4)

o12 = segment(T_1, U_1) [color=orange, layers=radial]
o22 = segment(T_2, U_2) [color=teal, layers=radial]

o23 = segment(U_2, U_3) [color=purple, layers=chain]
o34 = segment(U_3, U_4) [color=teal, layers=chain]
o44 = segment(U_4, T_4) [color=orange, layers=chain]

q = polygon(U_1, U_2, U_3, U_4) [color=orange, layers=quad]
d13 = segment(U_1, U_3) [color=purple, layers=quad]
d24 = segment(U_2, U_4) [color=teal, layers=quad]
claim parallel(line(U_1, U_2), line(U_4, U_3))
claim parallel(line(U_1, U_4), line(U_2, U_3))
