@version 2
@writeup "## Iran TST 2025 P5\n\nIn the scalene triangle $ABC$, the in-circle touches side $BC$ at the point $D$. The angle bisectors of $\\angle ABC$ and $\\angle ACB$ meet the circumcircle of the triangle at the points $T_B$ and $T_C$, respectively. Let $AX_B$ and $AX_C$ be diameters in the circumcircles of triangles $ACD$ and $ABD$, respectively. Prove that the triangles $BT_CX_C$ and $CT_BX_B$ are similar.\n"
@title "Iran TST 2025 P5 · Normalize the two sides separately"
@layer perp [visible=false]
@layer height [visible=false]
@layer halves [visible=false]
@layer both [visible=false]
@view start [layers=main,-perp,-height,-halves,-both] [ask="The two diameters produce right angles at B and C. Which two segments should be compared after scaling BA and CA to unit length?"] [note="Compare BX_C and CX_B. Put B = (0,0), C = (L,0), D = (d,0), A = (u,v), v > 0. Write J for a counterclockwise quarter turn. The right angles give X_C = B + λJ(A−B) and X_B = C + μJ(A−C). We need the signs as well as the lengths."]
@view turn [layers=main,perp,-height,-halves,-both] [ask="At D both DX_C and DX_B are perpendicular to AD. Find λ and μ by taking dot products with A−D."] [note="For X_C the equation is −d(u−d)+λvd = 0. For X_B it is (L−d)(u−d)−μv(L−d) = 0. Both factors d and L−d are positive, so λ = μ = (u−d)/v."]
@view signed [layers=main,-perp,height,-halves,-both] [ask="Let p = tan(B/2), q = tan(C/2). How can equal tangents from A express the signed distance u−d in two ways?"] [note="Call the tangent length from A s. Then AB = d+s and AC = L−d+s. Since AB(1−cos B) = v tan(B/2), we get u−d = s−vp. Viewed from C the same difference is vq−s. Add to obtain 2λ = q−p. In particular λ is nonzero by the scalene assumption."]
@view arcs [layers=main,-perp,-height,halves,-both] [ask="Take separate direct similarities sending BA and CA each to the unit interval. Where do T_C and T_B go?"] [note="The bisectors give arc midpoints. Triangle BAT_C is isosceles with base angles C/2 since ∠ABT_C subtends arc AT_C. Thus T_C becomes (1/2,q/2) on the left of BA, opposite C. Similarly T_B becomes (1/2,−p/2) on the right of CA, opposite B. This uses the arcs away from the bisected vertices."]
@view match [layers=main,-perp,-height,-halves,both] [ask="In each normalized picture the antipode has coordinates (0,λ). Which reflection exchanges that point and the origin?"] [note="Reflect in y = λ/2. This sends (0,0) to (0,λ) and conversely. It also takes (1/2,q/2) to (1/2,λ−q/2) = (1/2,−p/2). The two normalized triangles are congruent."]
@view order [layers=main,perp,-height,-halves,both] [ask="Undo the scalings. Which vertices correspond, and what is the similarity ratio from the first triangle to the second?"] [note="B goes to X_B, T_C to T_B and X_C to C. The scale factor is AC/AB. Taking B to C by default would miss the reversal along the two short perpendiculars."]
# The antipodes of A in two circles
# Source: https://www.scribd.com/document/1045360268/IRN-Booklet-2025

# Exam 1, problem 5.

# 2025 Team Selection Test, p. 16.

B = (-4, 0)
C = (4, 0)
A = (-1.9, 7.3)
abc = polygon(A, B, C)

I = incenter(A, B, C) [hidden]
D = foot(I, line(B, C))
i = circle(I, D) [color=gray]
w = circumcircle(A, B, C) [color=purple]
T_B = intersect(line(B, I), w, other(B))
T_C = intersect(line(C, I), w, other(C))
bt = segment(B, T_B) [color=gray]
ct = segment(C, T_C) [color=gray]
U = circumcenter(A, C, D) [hidden]
V = circumcenter(A, B, D) [hidden]
u = circle(U, A) [color=blue]
v = circle(V, A) [color=teal]
X_B = reflect(A, U)
X_C = reflect(A, V)
ax_b = segment(A, X_B) [color=blue, dash=dashed]
ax_c = segment(A, X_C) [color=teal, dash=dashed]
btc = polygon(B, T_C, X_C) [color=teal, layers=both]
ctb = polygon(C, T_B, X_B) [color=blue, layers=both]

dx1 = segment(D, X_C) [color=orange, layers=perp]
dx2 = segment(D, X_B) [color=orange, layers=perp]
da = segment(D, A) [color=orange, layers=perp]
bx = segment(B, X_C) [color=teal, layers=perp]
cx = segment(C, X_B) [color=blue, layers=perp]

H = foot(A, line(B, C)) [color=orange, label_angle=280, label_dist=16, layers=height]
ah = segment(A, H) [color=orange, layers=height]
hd = segment(H, D) [color=orange, width=2, layers=height]
i1 = segment(I, D) [color=gray, layers=height]

atc = segment(A, T_C) [color=teal, layers=halves]
atb = segment(A, T_B) [color=blue, layers=halves]
bt1 = segment(B, T_C) [color=teal, layers=halves]
ct1 = segment(C, T_B) [color=blue, layers=halves]
