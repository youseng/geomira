@version 2
@writeup "## Malaysian IMO TST 2023 P5\n\nLet $ABCD$ be a cyclic quadrilateral, with circumcircle $\\omega$ and circumcenter $O$. Let $AB$ intersect $CD$ at $E$, $AD$ intersect $BC$ at $F$, and $AC$ intersect $BD$ at $G$.\n\nThe points $A_1, B_1, C_1, D_1$ are chosen on rays $GA$, $GB$, $GC$, $GD$ such that:\n\n- $\\displaystyle \\frac{GA_1}{GA} = \\frac{GB_1}{GB} = \\frac{GC_1}{GC} = \\frac{GD_1}{GD}$\n\n- The points $A_1, B_1, C_1, D_1, O$ lie on a circle.\n\nLet $A_1B_1$ intersect $C_1D_1$ at $K$, and $A_1D_1$ intersect $B_1C_1$ at $L$. Prove that the image of the circle $(A_1B_1C_1D_1)$ under inversion about $\\omega$ is a line passing through the midpoints of $KE$ and $LF$.\n"
@title "Malaysian IMO TST 2023 P5 · The line of inverse points"
@layer centre [visible=false]
@layer pole [visible=false]
@layer axes [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer midpoints [visible=false]
@layer finish [visible=false]
@view start [layers=main,-centre,-pole,-axes,-first,-second,-midpoints,-finish] [ask="Which single transformation takes ABCD to the smaller quadrilateral? Where must it send E,F and the blue centre O?"] [note="Let its common positive ratio be k. The homothety centred at G sends E,F to K,L by preservation of intersections and sends O to the smaller centre H. The smaller radius is kR for R the radius of ω. Since O is on that circle, OH = kR."]
@view centre [layers=main,centre,-pole,-axes,-first,-second,-midpoints,-finish] [ask="Let k be the scale, R the blue radius and O the origin. If H = (1−k)G, what line is the inverse of the circle centred at H?"] [note="Write g,h for the vectors OG,OH. We have (1−k)² OG² = k²R². Since G is inside ω, this forces k < 1. For a nonzero point x of the small circle, x·x = 2h·x. Its inverse y = R²x/(x·x) satisfies 2h·y = R². Inversion reverses the calculation too, so this whole line is the image."]
@view goal [layers=main,centre,pole,-axes,-first,-second,-midpoints,-finish] [ask="Write g,h for G,H. The midpoint M of KE has 2M = (1+k)E + (1−k)g. What value of g·E gives 2h·M = R²?"] [note="We get 2h·M = (1−k²)g·E + (1−k)² OG² = (1−k²)g·E + k²R². The needed equality is g·E = R². The midpoint N of LF needs exactly the same relation with F. We can establish both using the intersecting chords through G."]
@view chords [layers=main,-centre,-pole,axes,-first,-second,-midpoints,-finish] [ask="Temporarily set G as origin. Write A=au, C=−cu, B=bv, D=−dv with u,v unit. What are ac, bd and the projections of o = GO?"] [note="Intersecting chords give ac = bd = p = R²−OG². A perpendicular from O to each chord bisects it, so 2o·u = a−c and 2o·v = b−d. For an arbitrary point xu+yv, twice its dot product with o is (a−c)x+(b−d)y."]
@view first [layers=main,-centre,-pole,axes,first,-second,-midpoints,-finish] [ask="Write E = xu+yv from G. Its two lines give x/a+y/b = 1 and −x/c−y/d = 1. Multiply by p = ac = bd and add. What cancels?"] [note="The equations become cx+dy = p and −ax−by = p. Adding gives (a−c)x+(b−d)y = −2p, so o·GE = −p with GE interpreted as a vector. This sum of the two equations should work unchanged for the other intersection."]
@view second [layers=main,-centre,-pole,axes,-first,second,-midpoints,-finish] [ask="For F write x/a−y/d = 1 and −x/c+y/b = 1. Do we get o·GF = −p too? How do we return to O as origin?"] [note="Multiplication by p gives cx−by = p and −ax+dy = p, with the same sum. Back at O, g = −o and OE = GE−o in vectors. Hence g·OE = p + OG² = R², and the calculation for F is identical. The two external intersections lie on the same line perpendicular to OG."]
@view finish [layers=main,centre,-pole,-axes,-first,-second,midpoints,finish] [ask="Both dot products equal R². Why do the two midpoints lie on the inverse line? What fixed the scale k?"] [note="For the midpoint of KE we now get 2h·M = (1−k²)R² + k²R² = R², and likewise 2h·N = R². The condition O on the image circle was essential. From (1−k)OG = kR it gives the unique positive scale k = OG/(R+OG)."]
# A scaled cyclic quadrilateral and an inverse line
# Source: https://artofproblemsolving.com/community/c6h3063075p27627525
# Day 2, April 30, 2023. Proposed by Anzo Teh Zhao Yang and Ivan Chan Kai Chin.

O = (0, 0) [label_angle=148, label_dist=7]
ω = circle(O, 5) [color=blue]
name = text(on(ω, 213), "ω") [color=blue, label_angle=213, label_dist=15]
A = on(ω, 60)
B = on(ω, 114) [label_angle=225, label_dist=8]
C = on(ω, 324) [label_angle=335, label_dist=7]
D = on(ω, 347) [label_angle=340, label_dist=10]
E = intersect(line(A, B), line(C, D)) [label_angle=0, label_dist=8]
F = intersect(line(A, D), line(B, C))
G = intersect(line(A, C), line(B, D)) [label_angle=125, label_dist=10]
ae = segment(A, E)
de = segment(D, E)
af = segment(A, F)
bf = segment(B, F)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]

k = dist(O, G) / (radius(ω) + dist(O, G))
A_1 = homothety(A, G, k) [color=teal, label_angle=90, label_dist=8]
B_1 = homothety(B, G, k) [color=teal, label_angle=145, label_dist=10]
C_1 = homothety(C, G, k) [color=teal, label_angle=215, label_dist=10]
D_1 = homothety(D, G, k) [color=teal, label_angle=25, label_dist=10]
υ = circle(A_1, B_1, C_1) [color=teal]
K = intersect(line(A_1, B_1), line(C_1, D_1)) [color=teal, label_angle=0, label_dist=7]
L = intersect(line(A_1, D_1), line(B_1, C_1)) [color=teal, label_angle=315, label_dist=10]
ak = segment(A_1, K) [color=teal]
dk = segment(D_1, K) [color=teal]
al = segment(A_1, L) [color=teal]
bl = segment(B_1, L) [color=teal]
ke = segment(K, E) [dash=dashed, color=gray, layers=midpoints]
lf = segment(L, F) [dash=dashed, color=gray, layers=midpoints]
M = midpoint(K, E) [color=purple, layers=midpoints]
N = midpoint(L, F) [color=purple, layers=midpoints]
g = apply(inversion(ω), υ) [color=purple, width=2, layers=finish]

H = center(υ) [color=teal, label_angle=270, label_dist=8, layers=centre]
og = segment(O, G) [color=orange, width=2, layers=centre]
ha = segment(H, A_1) [color=teal, layers=centre]

ge = segment(G, E) [color=orange, width=2, layers=pole]
gf = segment(G, F) [color=orange, width=2, layers=pole]

ga = segment(G, A) [color=blue, width=2, layers=axes]
gb = segment(G, B) [color=teal, width=2, layers=axes]
gc = segment(G, C) [color=blue, width=2, layers=axes]
gd = segment(G, D) [color=teal, width=2, layers=axes]

ae2 = segment(A, E) [color=orange, width=2, layers=first]
de2 = segment(D, E) [color=orange, width=2, layers=first]

af2 = segment(A, F) [color=orange, width=2, layers=second]
bf2 = segment(B, F) [color=orange, width=2, layers=second]
ef = segment(E, F) [color=purple, dash=dashed, layers=second]
