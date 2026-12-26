@version 2
@writeup "## CMO 2023 P2\n\nGiven an equilateral triangle $ABC$ of side length $1$, we call $(\\triangle DEF,\\triangle XYZ)$ a good pair of triangles if $D,E,F$ lie in the interiors of $BC,CA,AB$, respectively, $X,Y,Z$ lie on lines $BC,CA,AB$, respectively, and\n\n$$\\frac{DE}{20}=\\frac{EF}{22}=\\frac{FD}{38}, \\qquad XY\\perp DE,\\quad YZ\\perp EF,\\quad ZX\\perp FD.$$\n\nAs $(\\triangle DEF,\\triangle XYZ)$ ranges over all good pairs of triangles, find all possible values of\n\n$$\\frac{1}{S_{\\triangle DEF}}+\\frac{1}{S_{\\triangle XYZ}}.$$\n"
@title "CMO 2023 P2 · Measure shape by projecting onto the sides"
@layer pairUp [visible=true]
@layer legs [visible=false]
@layer rotateCue [visible=false]
@layer altitudes [visible=false]
@layer projections [visible=false]
@layer equalCue [visible=false]
@view pair [layers=main,pairUp,-legs,-rotateCue,-altitudes,-projections,-equalCue] [ask="What does perpendicularity of corresponding sides say about the two shapes? Why should a reciprocal area help?"] [note="A quarter-turn makes all corresponding sides parallel. The two triangles then differ by a translation and one signed scale factor, since the sides close. Areas scale by its square. Look for an equation linear in the reciprocal scale."]
@view model [layers=main,-pairUp,legs,-rotateCue,-altitudes,-projections,-equalCue] [ask="Represent DEF by a model with D at zero and E at (20,0). How can you find F and the model area?"] [note="Use the orientation A,B,C counterclockwise, hence also D,E,F. Subtract the two squared distance equations for F to get x = (38²+20²−22²)/40 = 34. Its height is 12√2. Put e = (20,0), f = (34,12√2). The area is 120√2."]
@view parameter [layers=main,-pairUp,-legs,rotateCue,-altitudes,-projections,-equalCue] [ask="Choose axes along AB and its inward normal. If Rθ is rotation by θ, how few variables describe both triangles?"] [note="Write E = D + λRθ e, F = D + λRθ f with λ positive. Then Y = X + μR(θ+90°)e, Z = X + μR(θ+90°)f. Allow negative μ. Our target is (1/λ²+1/μ²)/(120√2). We must remove the translations D and X."]
@view heights [layers=main,-pairUp,-legs,-rotateCue,altitudes,-projections,-equalCue] [ask="Drop perpendiculars from D to CA and AB. What is the sum of these two distances? Would this work from X outside BC?"] [note="The three signed distances to the side lines, positive inside ABC, sum to h = √3/2 everywhere. Indeed their inward unit normals add to zero, and at A the sum is h. The BC term vanishes for both D and X."]
@view force [layers=main,-pairUp,-legs,-rotateCue,altitudes,projections,-equalCue] [ask="Let n = (√3/2,−1/2) and m = (0,1) point inward from CA and AB. How much do DE and DF change the distances?"] [note="E has signed distance zero from CA and F has zero from AB. Hence h + λL(θ) = 0, where L(θ) = n·Rθ e + m·Rθ f. Similarly h + μL(θ+90°) = 0. These equations also suffice. Translate to place the first two vertices on BC,CA and the sum forces the last onto AB."]
@view expand [layers=main,-pairUp,legs,-rotateCue,-altitudes,projections,-equalCue] [ask="Expand L(θ). Which two numbers multiply cos θ and sin θ?"] [note="The first projection gives 10√3 cos θ − 10 sin θ. The second gives 34 sin θ + 12√2 cos θ. Therefore L(θ) = a cos θ + 24 sin θ with a = 10√3+12√2. The quarter-turn now cancels the mixed terms."]
@view sum [layers=main,pairUp,-legs,-rotateCue,-altitudes,-projections,equalCue] [ask="What is L(θ)² + L(θ+90°)²? Recover the sum of reciprocal areas with its scale factor."] [note="The two squares add to a² + 24² = 1164 + 240√6. Divide by h² and by the model area 120√2 to obtain (97√2 + 40√3)/15. We still owe the existence of an interior placement."]
@view exist [layers=main,-pairUp,legs,-rotateCue,altitudes,-projections,-equalCue] [ask="Choose A = (0,0), B = (1,0), C = (1/2,h) and θ = 225°. Put k = h/(a+24). Can you find D,E,F?"] [note="Here λ = √2 k. On BC choose D at height (34+12√2)k, strictly between 0 and h. Then E has height (14+12√2)k on CA. F has height zero and x-coordinate 1−height(D)/√3−(34−12√2)k. This lies in (0,1), since the first subtraction is below 1/2 and the second below 18/50."]
@view freedom [layers=main,pairUp,-legs,rotateCue,-altitudes,-projections,-equalCue] [ask="Why can the second triangle be finished even with a negative scale? Which word in the problem makes that possible?"] [note="L(315°) = (a−24)/√2 is nonzero, so μ exists. Translate as above. The second triangle uses the full side lines, so its vertices may lie on extensions. Multiplication by a negative scale preserves all required perpendicularities. The value found is attained."]
# Two triangles with corresponding sides perpendicular
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=71
# 38th CMO, held in 2022. English translation from Chinese.

B = (0, 0)
C = on(circle(B, 1), 12) [label_angle=303]
A = rotate(C, B, 60)
abc = polygon(A, B, C)
D = on(segment(B, C), 69/100) [color=blue]
V = translate(C, B, D) [hidden]
W = intersect(circle(D, 38/20), circle(V, 22/20), same_side(A, line(B, C))) [hidden]
l = line(spiral(A, D, W, D, V), spiral(B, D, W, D, V)) [hidden]
E = intersect(l, line(C, A)) [color=blue, label_angle=89]
F = spiral(E, D, V, D, W) [color=blue, label_angle=180]
def = polygon(D, E, F) [color=blue, width=2]
U = rotate(E, D, 90) [hidden]
T = rotate(F, D, 90) [hidden]
H = intersect(line(B, C), parallel(T, line(A, B))) [hidden]
J = intersect(line(B, C), parallel(U, line(A, C))) [hidden]
X = spiral(D, H, J, B, C) [color=teal, layers=pairUp]
Y = spiral(U, H, J, B, C) [color=teal, label_angle=37, layers=pairUp]
Z = spiral(T, H, J, B, C) [color=teal, layers=pairUp]
xyz = polygon(X, Y, Z) [color=teal, width=2, layers=pairUp]
cx = segment(C, X) [color=gray, dash=dashed, layers=pairUp]
bz = segment(B, Z) [color=gray, dash=dashed, layers=pairUp]

de = segment(D, E) [color=orange, width=3, layers=legs]
df = segment(D, F) [color=purple, width=3, layers=legs]
ef = segment(E, F) [color=teal, width=3, layers=legs]

du = segment(D, U) [color=teal, dash=dashed, layers=rotateCue]
dt = segment(D, T) [color=purple, dash=dashed, layers=rotateCue]
ut = segment(U, T) [color=orange, dash=dashed, layers=rotateCue]

G = foot(D, A, B) [color=purple, layers=altitudes]
L = foot(D, A, C) [color=orange, label_angle=120, layers=altitudes]
gd = segment(G, D) [color=purple, layers=altitudes]
ld = segment(L, D) [color=orange, layers=altitudes]

fg = segment(F, foot(D, A, B)) [color=purple, width=3, layers=projections]
el = segment(E, foot(D, A, C)) [color=orange, width=3, layers=projections]

de1 = segment(D, E) [color=orange, width=3, layers=equalCue]
xy = segment(X, Y) [color=orange, width=3, layers=equalCue]

claim perpendicular(XY, DE)
claim perpendicular(YZ, EF)
claim perpendicular(ZX, FD)
