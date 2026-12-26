@version 2
@writeup "## China TST 2026 P23\n\nLet triangle $ABC$ have side lengths $a, b, c$ and circumcircle $\\Gamma$. For a point $P \\in \\Gamma$, denote by $\\ell_P$ the Simson line of $P$ with respect to triangle $ABC$. Define the set\n$$S = \\{\\ell_{P_1} \\cap \\ell_{P_2} : P_1, P_2 \\in \\Gamma,\\ P_1 \\neq P_2\\}.$$\nFind the area of the smallest convex set containing $S$ in terms of $a, b, c$.\n"
@title "China TST 2026 P23 · The convex hull of the Simson intersections"
@layer projections [visible=true]
@layer one [visible=false]
@layer pair [visible=false]
@layer centre [visible=false]
@layer bound [visible=false]
@layer hull [visible=false]
@view step_1 [layers=main,projections,-one,-pair,-centre,-bound,-hull] [ask="Scale Γ to the complex unit circle. Use x,y,z for A,B,C and p for P. How does reflection give the foot from p onto BC?"] [note="Write t* for complex conjugation. Reflection in BC is t ↦ y+z−yz t*. This is an orientation reversing isometry fixing y and z. Average p with its reflection to obtain F = (p+y+z−yz/p)/2. The other feet follow by cycling."]
@view step_2 [layers=main,projections,one,-pair,-centre,-bound,-hull] [ask="Put σ = xyz. Show that any difference d of feet for p satisfies d = (σ/p)d*. How does this record line direction?"] [note="For the feet on CA and BC we get d = (x−y)(1−z/p)/2. Conjugate, replace each unit number by its reciprocal and multiply by σ/p to recover d. Cycling handles every pair. A nonzero d gives twice its argument via d/d*. At least two feet differ. Thus distinct p give distinct directions."]
@view step_3 [layers=main,projections,one,pair,-centre,-bound,-hull] [ask="Write h = x+y+z. Does W = (h+p+q+σ/(pq))/2 lie on both Simson lines for p and q?"] [note="Check the direction from F to W. Twice that difference is x+q+σ/(pq)+yz/p. Multiplication by σ/p after conjugation exchanges the first term with the last, and the middle two. So W lies on the first line. Symmetry gives the second line and the two directions are distinct."]
@view step_4 [layers=main,-projections,-one,-pair,centre,-bound,-hull] [ask="Take τ³ = σ and p = τu, q = τv. How does translating by N = h/2 reduce the problem to a sum of three unit numbers?"] [note="The orthocentre is h because h−x = y+z is perpendicular to z−y, and cyclically. Thus N is the nine-point centre. We have W−N = τ(u+v+w)/2, with w = 1/(uv). Conversely each unit triple with uvw = 1 and u ≠ v arises this way. Rotating all three by 120° preserves the product."]
@view step_5 [layers=main,-projections,-one,-pair,centre,bound,-hull] [ask="Write u,v with arguments α,β. How small can the real part of u+v+w be? Try t = cos((α+β)/2)."] [note="The real part is 2t cos((α−β)/2)+2t²−1, at least 2t²−2|t|−1 = 2(|t|−1/2)²−3/2. Rotate by 120° twice to get the same bound in three directions. These three half-planes form an equilateral triangle with vertices 3, 3ω, 3ω² for ω a cube root of unity other than 1."]
@view step_6 [layers=main,-projections,-one,-pair,centre,-bound,hull] [ask="Do we actually reach the vertices? Why is the limiting triangle still enough to find the area?"] [note="To reach 3, all three unit numbers would have to be 1, contrary to u ≠ v. But taking arguments ε,−ε,0 gives sums tending to 3. The rotated triples approach the other two vertices. Their convex hulls are triangles approaching the whole limiting triangle in area. The convex hull of all sums lies inside it and has the same area."]
@view step_7 [layers=main,-projections,-one,-pair,-centre,bound,hull] [ask="After scaling back, the triangle has circumradius 3R/2. How do you eliminate R from its area?"] [note="An equilateral triangle of circumradius r has side √3 r and area 3√3 r²/4. This gives 27√3 R²/16. For triangle area Δ use R = abc/(4Δ) and Heron’s formula. The result is 27√3 a²b²c² divided by 16(a+b+c)(b+c−a)(c+a−b)(a+b−c). It scales as a length squared."]
# One intersection of two Simson lines of the same triangle
# Source: https://artofproblemsolving.com/community/c6h3805518p37651117
# Test 2, Day 4, Problem 23. Lines ℓ₁ and ℓ₂ correspond to P₁ and P₂, respectively.

A = (2.1, 2.9)
B = (-4, -2) [label_angle=60, label_dist=10]
C = (4, -2)
a = segment(B, C) [label="a", label_angle=270, label_dist=14]
b = segment(C, A) [label="b", label_angle=20, label_dist=16]
c = segment(A, B) [label="c", label_angle=130, label_dist=16]
O = circumcenter(A, B, C) [hidden]
Γ = circle(O, A) [color=gray]
name = text(rotate(C, O, -112), "Γ") [color=gray, label_angle=235, label_dist=16]
P_1 = on(Γ, 93) [color=blue]
P_2 = on(Γ, 306) [color=teal]
X_1 = foot(P_1, B, C) [color=blue, label="", layers=projections]
Y_1 = foot(P_1, C, A) [color=blue, label="", layers=projections]
Z_1 = foot(P_1, A, B) [color=blue, label="", layers=projections]
X_2 = foot(P_2, B, C) [color=teal, label="", layers=projections]
Y_2 = foot(P_2, C, A) [color=teal, label="", layers=projections]
Z_2 = foot(P_2, A, B) [color=teal, label="", layers=projections]
ay = segment(A, Y_1) [color=gray, layers=projections]
cy = segment(C, Y_2) [color=gray, layers=projections]
px_1 = segment(P_1, X_1) [color=blue, dash=dashed, opacity=0.66, layers=projections]
py_1 = segment(P_1, Y_1) [color=blue, dash=dashed, opacity=0.66, layers=projections]
pz_1 = segment(P_1, Z_1) [color=blue, dash=dashed, opacity=0.66, layers=projections]
px_2 = segment(P_2, X_2) [color=teal, dash=dashed, opacity=0.66, layers=projections]
py_2 = segment(P_2, Y_2) [color=teal, dash=dashed, opacity=0.66, layers=projections]
pz_2 = segment(P_2, Z_2) [color=teal, dash=dashed, opacity=0.66, layers=projections]
g_1 = line(X_1, Y_1) [color=blue, width=2]
g_2 = line(X_2, Y_2) [color=teal, width=2]
W = intersect(g_1, g_2) [color=purple, label_angle=300, label_dist=8]
n_1 = text(homothety(X_1, W, 1.75), "ℓ₁") [color=blue, label_angle=135, label_dist=11]
n_2 = text(homothety(Z_2, W, 1.8), "ℓ₂") [color=teal, label_angle=119, label_dist=17]

foot_X_1Y_1 = segment(X_1, Y_1) [color=orange, layers=one]
foot_Y_1Z_1 = segment(Y_1, Z_1) [color=orange, layers=one]

meet_WY_2 = segment(W, Y_2) [color=purple, layers=pair]
meet_WZ_1 = segment(W, Z_1) [color=purple, layers=pair]

H = orthocenter(A, B, C) [label="", layers=centre]
N = midpoint(O, H) [color=orange, label_angle=70, label_dist=8, layers=centre]
cen_NW = segment(N, W) [color=orange, layers=centre]

theta = 2*(angle(A, C, B)-angle(A, B, C))/3 [layers=bound]
U = translate(rotate(homothety(A, O, 1.5), O, theta), O, N) [color=orange, layers=bound]
V = rotate(U, N, 120) [color=orange, layers=bound]
Z = rotate(U, N, -120) [color=orange, layers=bound]
support = line(V, Z) [color=orange, dash=dashed, layers=bound]

tri_UV = segment(U, V) [color=purple, layers=hull]
tri_VZ = segment(V, Z) [color=purple, layers=hull]
tri_ZU = segment(Z, U) [color=purple, layers=hull]
