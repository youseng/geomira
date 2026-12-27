@version 2
@writeup "## ISL 2022 G5\n\nLet $ABC$ be a triangle, and let $\\ell_1$ and $\\ell_2$ be two parallel lines. For $i=1,2$, let $\\ell_i$ meet the lines $BC$, $CA$, and $AB$ at $X_i$, $Y_i$, and $Z_i$, respectively. Suppose that the line through $X_i$ perpendicular to $BC$, the line through $Y_i$ perpendicular to $CA$, and finally the line through $Z_i$ perpendicular to $AB$, determine a non-degenerate triangle $\\Delta_i$.\n\nShow that the circumcircles of $\\Delta_1$ and $\\Delta_2$ are tangent to each other.\n"
@title "ISL 2022 G5 · Could the triangles be translates?"
@layer one [visible=true]
@layer two [visible=false]
@layer joins [visible=false]
@layer discs [visible=false]
@layer centre [visible=false]
@layer circles [visible=false]
@view read [layers=main,one,-two,-joins,-discs,-centre,-circles] [ask="Start with one cut. Name the three new corners P₁, Q₁ and R₁ opposite X₁, Y₁ and Z₁. What stays parallel for the second cut?"] [note="Let x, y, z denote the perpendiculars through X, Y, Z on each cut. Use P = y ∩ z, Q = z ∩ x and R = x ∩ y. Each pair of corresponding sides is perpendicular to the same original side."]
@view compare [layers=main,one,two,-joins,-discs,-centre,-circles] [ask="Two triangles with corresponding sides parallel might be homothetic or translates. Where should the join Q₁Q₂ go?"] [note="Use the smaller figures BX₁Z₁ and BX₂Z₂. Since the cuts are parallel, a dilation centred at B sends X₁, Z₁ to X₂, Z₂ and carries each of the perpendiculars too. Therefore it sends Q₁ to Q₂."]
@view joins [layers=main,one,two,joins,-discs,-centre,-circles] [ask="B lies on Q₁Q₂, and C on R₁R₂. To rule out translation, split the angle of the two joins at BC. Which right angles help?"] [note="Work with directed angles of lines modulo 180°. Write (Q₁Q₂,R₁R₂) = (BQ₂,BX₂) + (CX₂,CR₂). To add these, we would like to replace BC with the same cut in both terms. Find two circles with diameters BQ₂ and CR₂."]
@view rotate [layers=main,-one,two,joins,discs,-centre,-circles] [ask="Using the green cut ℓ₂, the angles become (Z₂Q₂,ℓ₂) + (ℓ₂,Y₂R₂). What cancels? Which familiar angle is left?"] [note="BX₂Q₂Z₂ and CX₂R₂Y₂ are cyclic. Use their chords Q₂X₂ and X₂R₂. The middle direction cancels. Both outer lines are perpendiculars, respectively to AB and AC. The result is (AB,AC), nonzero modulo 180°."]
@view centre [layers=main,one,two,joins,-discs,centre,-circles] [ask="The joins meet at H. Why does the angle just computed also put H on the circumcircle of each triangle?"] [note="The two joins are not parallel, so the map is a dilation about H. To see this directly, the dilation matching Q₁ to Q₂ matches R₁ to R₂ since Q₁R₁ ∥ Q₂R₂. Parallelism of the other sides then matches P₁ to P₂. At either P the angle between PQ and PR equals (AB,AC)."]
@view circles [layers=main,one,two,-joins,-discs,centre,circles] [ask="∠QᵢHRᵢ = ∠QᵢPᵢRᵢ puts H on both circles. Why is the common point H much stronger than an arbitrary intersection?"] [note="The dilation maps the first circumcircle to the second and fixes H. It takes the tangent at H to the line through H parallel to itself. This gives the same tangent. The circles are distinct because the factor is not 1 and a factor −1 would still move their centre."]
@view return [layers=main,-one,-two,-joins,-discs,centre,circles] [ask="Trace the argument backwards. What did one angle calculation do twice? Would a cut through a vertex spoil the conclusion?"] [note="The nonzero angle rules out translation and is precisely the cyclicity test at H. For a special cut, approach it by generic parallel pairs. The nondegenerate triangle centres and radii vary continuously. The same nonzero angle persists. The triangles cannot coincide since their X perpendiculars differ, so the same dilation argument gives tangency."]
# Two triangles of perpendiculars

A = (0, 6)
B = (-4, 0)
C = (4, 0)
s_a = line(B, C) [color=gray, dash=dashed]
s_b = line(C, A) [color=gray, dash=dashed]
s_c = line(A, B) [color=gray, dash=dashed]
abc = polygon(A, B, C)
X_1 = on(s_a, -3/10)
Y_1 = on(s_b, 1/2)
a = line(X_1, Y_1) [color=blue]
Z_1 = intersect(a, s_c)
X_2 = on(s_a, 2/5)
b = parallel(X_2, a) [color=teal]
Y_2 = intersect(b, s_b)
Z_2 = intersect(b, s_c)
x_1 = perp(X_1, s_a) [color=blue, dash=dashed, layers=one]
y_1 = perp(Y_1, s_b) [color=blue, dash=dashed, layers=one]
z_1 = perp(Z_1, s_c) [color=blue, dash=dashed, layers=one]
P_1 = intersect(y_1, z_1) [label_angle=88, layers=one]
Q_1 = intersect(x_1, z_1) [layers=one]
R_1 = intersect(x_1, y_1) [layers=one]
w_1 = circumcircle(P_1, Q_1, R_1) [color=blue, layers=circles]
x_2 = perp(X_2, s_a) [color=teal, dash=dashed, layers=two]
y_2 = perp(Y_2, s_b) [color=teal, dash=dashed, layers=two]
z_2 = perp(Z_2, s_c) [color=teal, dash=dashed, layers=two]
P_2 = intersect(y_2, z_2) [layers=two]
Q_2 = intersect(x_2, z_2) [layers=two]
R_2 = intersect(x_2, y_2) [layers=two]
w_2 = circumcircle(P_2, Q_2, R_2) [color=teal, layers=circles]

qj = line(Q_1, Q_2) [color=orange, layers=joins]
rj = line(R_1, R_2) [color=purple, layers=joins]

qb = circumcircle(B, Z_2, X_2) [color=orange, dash=dashed, layers=discs]
rc = circumcircle(C, Y_2, X_2) [color=purple, dash=dashed, layers=discs]

H = intersect(qj, rj) [color=red, layers=centre]
hq = segment(H, Q_2) [color=orange, layers=centre]
hr = segment(H, R_2) [color=purple, layers=centre]

aone = polygon(P_1, Q_1, R_1) [color=blue, layers=circles]
atwo = polygon(P_2, Q_2, R_2) [color=teal, layers=circles]

claim collinear(B, Q_1, Q_2)
claim collinear(C, R_1, R_2)
claim on(H, w_1)
claim on(H, w_2)
claim tangent(w_1, w_2)
