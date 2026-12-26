@version 2
@writeup "## ISL 2006 G9\n\nPoints $A_1,B_1,C_1$ are chosen on the sides $BC$, $CA$, $AB$ of a triangle $ABC$, respectively. The circumcircles of triangles $AB_1C_1$, $BC_1A_1$, $CA_1B_1$ intersect the circumcircle of triangle $ABC$ again at points $A_2,B_2,C_2$, respectively ($A_2\\ne A$, $B_2\\ne B$, $C_2\\ne C$). Points $A_3,B_3,C_3$ are symmetric to $A_1,B_1,C_1$ with respect to the midpoints of the sides $BC$, $CA$, $AB$ respectively.\n\nProve that the triangles $A_2B_2C_2$ and $A_3B_3C_3$ are similar.\n"
@title "ISL 2006 G9 · Power ratios and one cancellation"
@layer cut [visible=false]
@layer heights [visible=false]
@layer match [visible=false]
@layer all [visible=false]
@view focus [layers=main,-cut,-heights,-match,-all] [ask="Start with just one of the three small circles. Which powers are easy to compute for circle AB₁C₁?"] [note="Use B and C on the sides. Their positive powers are BA · BC₁ and CA · CB₁. By reflection BC₁ = AC₃ and CB₁ = AB₃. We shall compare those powers using chord AA₂."]
@view axis [layers=main,cut,-heights,-match,-all] [ask="Why are B and C on the same side of AA₂? Can their two powers be converted to distances from that chord?"] [note="Subtract the powers in the small circle and the circumcircle. The quadratic terms cancel, leaving an affine function zero on AA₂, a fixed multiple of signed distance. At B,C the second power vanishes. Both differences are positive, so the points are on the same side."]
@view area [layers=main,cut,heights,-match,-all] [ask="Find the distance from B to AA₂ using triangle ABA₂ and the large circumradius R. Do the same for C."] [note="The distance is BA · sin ∠BAA₂ = BA · BA₂/(2R). Similarly the other distance is CA · CA₂/(2R). Compare their ratio with the ratio of the powers and cancel BA and CA."]
@view local [layers=main,-cut,-heights,match,-all] [ask="Now BA₂/CA₂ = AC₃/AB₃. Which two triangles are directly similar, and why are the included angles equal?"] [note="B and C are on the same side of AA₂, so A and A₂ are on the same arc BC. Thus ∠CA₂B = ∠CAB = ∠B₃AC₃ with matching orientation. The direct similarity sends A₂,C,B to A,B₃,C₃."]
@view encode [layers=main,-cut,-heights,match,-all] [ask="Use complex coordinates a,b,c, let x,y,z stand for A₃,B₃,C₃ and u,v,w for A₂,B₂,C₂. Encode that local similarity."] [note="Matching sides give (c−u)/(b−u) = (y−a)/(z−a). Rearrange to (z−y)u = c(z−a) − b(y−a). Look at the right side before cycling the letters."]
@view sum [layers=main,-cut,-heights,-match,all] [ask="Sum the three rotated identities. What happens to cz, by and every other term on the right?"] [note="The terms cancel in pairs. This leaves (z−y)u + (x−z)v + (y−x)w = 0, or (x−z)(u−v) = (x−y)(u−w). This encodes the desired similarity unless all three images coincide."]
@view check [layers=main,-cut,-heights,-match,all] [ask="Why is a collapse impossible? For each possible location on the large circle, rule out one of u,v,w."] [note="u cannot be on arc BC away from A and cannot equal B or C by positivity of their powers. The two cyclic restrictions cover the whole circle. So the images cannot all coincide. The reflected points lie on three different open sides and form a triangle. The identity gives a direct similarity."]
# Three second intersections and three reflections

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
A_1 = on(segment(B, C), 1/5) [layers=all]
B_1 = on(segment(C, A), 3/5)
C_1 = on(segment(A, B), 7/10)
w = circumcircle(A, B, C) [color=gray]
u = circumcircle(A, B_1, C_1) [color=gray, dash=dashed]
v = circumcircle(B, C_1, A_1) [color=gray, dash=dashed, layers=all]
z = circumcircle(C, A_1, B_1) [color=gray, dash=dashed, layers=all]
A_2 = intersect(w, u, other(A))
B_2 = intersect(w, v, other(B)) [layers=all]
C_2 = intersect(w, z, other(C)) [layers=all]
A_3 = reflect(A_1, midpoint(B, C)) [layers=all]
B_3 = reflect(B_1, midpoint(C, A))
C_3 = reflect(C_1, midpoint(A, B))
x = polygon(A_2, B_2, C_2) [color=blue, layers=all]
y = polygon(A_3, B_3, C_3) [color=teal, layers=all]

axis = segment(A, A_2) [color=orange, layers=cut]
line_1 = segment(B, A_2) [color=purple, layers=cut]
line_2 = segment(C, A_2) [color=purple, layers=cut]

h_1 = segment(B, foot(B, A, A_2)) [color=orange, layers=heights]
h_2 = segment(C, foot(C, A, A_2)) [color=orange, layers=heights]
bis = line(A, A_2) [color=gray, dash=dashed, layers=heights]

local_1 = polygon(A_2, C, B) [color=blue, layers=match]
local_2 = polygon(A, B_3, C_3) [color=teal, layers=match]

claim similar(A_2, C, B, A, B_3, C_3)
claim similar(A_2B_2C_2, A_3B_3C_3)
