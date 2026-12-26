@version 2
@writeup "## IGO 2015 Intermediate P3\n\nIn triangle $ABC$, the points $M, N, K$ are the midpoints of $BC, CA, AB$ respectively. Let $\\omega_B$ and $\\omega_C$ be two semicircles with diameter $AC$ and $AB$ respectively, outside the triangle. Suppose that $MK$ and $MN$ intersect $\\omega_C$ and $\\omega_B$ at $X$ and $Y$ respectively. Let the tangents at $X$ and $Y$ to $\\omega_C$ and $\\omega_B$ respectively, intersect at $Z$. Prove that $AZ \\perp BC$.\n"
@title "IGO 2015 Intermediate P3 · Follow a ratio through two projections"
@layer radii [visible=false]
@layer feet [visible=false]
@layer wide [visible=false]
@layer small [visible=false]
@layer goal [visible=false]
@view start [layers=main,-radii,-feet,-wide,-small,-goal] [ask="MK and MN join midpoints. Which directions do the radii KX and NY take, given that the semicircles are exterior?"] [note="MK ∥ AC and MN ∥ AB. From K the exterior radius KX points parallel to CA. From N the exterior radius NY points parallel to BA. This identifies the vertex angles in two isosceles triangles."]
@view equal [layers=main,radii,-feet,-wide,-small,-goal] [ask="Write α=∠BAC. Why do triangles AKX and ANY each have vertex angle α, and what is AX/AY?"] [note="AK=KX and AN=NY by the two diameters. The parallel directions give ∠AKX=∠ANY=α. The isosceles triangles are similar, so AX/AY=AK/AN=AB/AC. Each base angle is θ=(180°−α)/2."]
@view straight [layers=main,radii,feet,-wide,-small,-goal] [ask="The base angles θ=(180°−α)/2 flank α, making X,A,Y collinear. Why do the tangents meet AC and AB on their extensions past A?"] [note="The tangents at X and Y are perpendicular to AC and AB respectively. Call the intersections U and V. Since ∠XAC=∠YAB=α+θ>90°, the feet U and V lie beyond A. Thus ∠XAU=∠YAV=θ."]
@view similar [layers=main,radii,feet,-wide,-small,-goal] [ask="Right triangles AXU and AYV are similar. Which product equality follows from AU/AV=AX/AY=AB/AC?"] [note="We obtain AU·AC=AV·AB. Both products use the opposite rays of a line through A. By the converse of intersecting chords, U,V,B,C lie on one circle."]
@view twocircles [layers=main,-radii,feet,wide,small,-goal] [ask="We also have a circle with diameter AZ through U and V. How can chord AU move ∠AVU to Z?"] [note="For Z distinct from U and V, use directed angles modulo 180°. Since AU ⟂ UZ and AV ⟂ VZ, we get ∠AVU=∠AZU. The other circle gives ∠BCU=∠BVU=∠AVU."]
@view finish [layers=main,-radii,feet,wide,small,goal] [ask="We have ∠(BC,CA)=∠(AZ,ZU). How does the right angle between CA and ZU finish the argument?"] [note="Subtract the two directed turns. The turn from BC to AZ is the turn from ZU to CA, a right angle. Hence AZ ⟂ BC. The line AZ exists since U≠A is the projection of Z onto AC."]
@view endpoint [layers=main,-radii,feet,wide,-small,goal] [ask="If Z happens to be U, how can the larger circle alone give the right angle? What changes if Z=V?"] [note="For Z=U, VU ⟂ AB. Then ∠BVU=90° gives ∠BCU=90° on the circle BCUV, and CU lies along AZ. For Z=V, UV ⟂ AC and ∠CUV=90° similarly gives ∠CBV=90°, with BV along AZ."]
# Tangents to two exterior semicircles

A = (-1.6, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M = midpoint(B, C)
N = midpoint(C, A)
K = midpoint(A, B)
X = intersect(line(M, K), diameter_circle(A, B), opposite_side(C, line(A, B)))
Y = intersect(line(M, N), diameter_circle(A, C), opposite_side(B, line(A, C)))
ω_C = arc(A, X, B) [color=blue, label="ω_C", label_angle=325, label_dist=14]
ω_B = arc(A, Y, C) [color=teal, label="ω_B", label_angle=270, label_dist=15]
s_1 = segment(M, X) [color=gray]
s_2 = segment(M, Y) [color=gray]
t = tangent(X, ω_C) [color=blue]
u = tangent(Y, ω_B) [color=teal]
Z = intersect(t, u) [label_angle=9, label_dist=12]
s_3 = segment(A, Z) [color=purple, layers=goal]

kx = segment(K, X) [color=blue, layers=radii]
ny = segment(N, Y) [color=teal, layers=radii]
ax = segment(A, X) [color=blue, layers=radii]
ay = segment(A, Y) [color=teal, layers=radii]

U = foot(X, A, C) [layers=feet]
V = foot(Y, A, B) [layers=feet]
au = segment(A, U) [color=orange, layers=feet]
av = segment(A, V) [color=orange, layers=feet]
ru = mark_right(A, U, X) [color=orange, layers=feet]
rv = mark_right(A, V, Y) [color=orange, layers=feet]

v1 = circumcircle(B, C, U) [color=purple, layers=wide]
uv = segment(U, V) [color=orange, layers=wide]

v2 = diameter_circle(A, Z) [color=orange, layers=small]

claim collinear(A, X, Y)
claim V on v1
claim perpendicular(line(A, Z), line(B, C))
