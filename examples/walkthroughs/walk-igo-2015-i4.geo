@version 2
@writeup "## IGO 2015 Intermediate P4\n\nLet $ABC$ be an equilateral triangle with circumcircle $\\omega$ and circumcenter $O$. Let $P$ be the point on the arc $BC$ (the arc which $A$ doesn’t lie). Tangent to $\\omega$ at $P$ intersects extensions of $AB$ and $AC$ at $K$ and $L$ respectively. Show that $\\angle KOL > 90^\\circ$.\n"
@title "IGO 2015 Intermediate P4 · Compare the angles beside a tangent"
@layer radii [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer goal [visible=false]
@view start [layers=main,-radii,-left,-right,-goal] [ask="We want the angle at O in triangle KOL. How small must the other two angles be together? Where is P on line KL?"] [note="Their sum must be below 90°. For P on the open arc BC, B and C each project farther along OP than A does, since their angular separations from P are below 120° and A’s is above 120°. So the rays AB and AC reach the tangent beyond B and C. As AP is inside ∠BAC, P is between K and L. Thus O lies inside triangle AKL, which contains ABC."]
@view radii [layers=main,radii,-left,-right,-goal] [ask="Let U and V be the midpoints of AB and AC. What are OU and OV compared with the radius OP?"] [note="Each is perpendicular to its chord. In isosceles triangles AOB and AOC, OU and OV bisect the 120° vertex angles. Thus OU=OV=OP cos 60°=OP/2. The centre is twice as far from the tangent as from either side."]
@view left [layers=main,radii,left,-right,-goal] [ask="Write α=∠OKP and β=∠AKO. With KO as a common hypotenuse, how do sin α and sin β compare?"] [note="The right triangles KOP and KOU give sin α=OP/KO=2 sin β. Since K is exterior to the circle, KO>OP, so 0°<β<30°. We seek a bound on α in terms of β that also works at L."]
@view triple [layers=main,-radii,left,-right,-goal] [ask="With 0°<β<30° and sin α=2 sin β, compare sin(3β) with sin α. Which of the acute angles 3β and α is larger?"] [note="The triple-angle identity gives sin(3β)−2 sin β=sin β(1−4 sin²β)>0. Both 3β and α are acute, so α<3β. In other words, α takes less than three quarters of the full angle at K."]
@view both [layers=main,-radii,left,right,-goal] [ask="At K, α is less than three quarters of ∠AKL. What happens when you add the matching bound at L?"] [note="At L the same two right triangles with V replacing U give ∠OLP<(3/4)∠ALK. The angles AKL and ALK sum to 120° because ∠KAL=60°. Hence ∠OKL+∠OLK<(3/4)120°=90°."]
@view strict [layers=main,radii,-left,-right,goal] [ask="Therefore ∠KOL>90°. Can you see why the strict bound can come arbitrarily close to equality as P approaches B?"] [note="As P approaches B, K approaches B so OP/OK approaches 1 and α approaches 90°. The limiting tangent at B is perpendicular to OB and parallel to AC. Thus L recedes without bound and ∠OLP approaches 0°. The sum approaches 90°, but at B the intersection L would no longer exist."]
# A tangent to the circumcircle of an equilateral triangle

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
ω = circumcircle(A, B, C) [color=blue, label="ω"]
O = center(ω)
P = on(ω, 282)
t = tangent(P, ω) [color=teal]
K = intersect(t, line(A, B))
L = intersect(t, line(A, C))
s_1 = segment(B, K)
s_2 = segment(C, L)
s_3 = segment(K, O) [color=purple, layers=goal]
s_4 = segment(L, O) [color=purple, layers=goal]
a = mark_angle(K, O, L) [color=purple, layers=goal]

U = midpoint(A, B) [layers=radii]
V = midpoint(A, C) [layers=radii]
ou = segment(O, U) [color=blue, layers=radii]
ov = segment(O, V) [color=blue, layers=radii]
op = segment(O, P) [color=orange, layers=radii]
r1 = mark_right(O, U, K) [color=blue, layers=radii]
r2 = mark_right(O, V, L) [color=blue, layers=radii]
r3 = mark_right(O, P, K) [color=orange, layers=radii]

ko = segment(K, O) [color=purple, layers=left]
alpha = mark_angle(O, K, P) [color=orange, layers=left]
beta = mark_angle(A, K, O) [color=blue, layers=left]

lo = segment(L, O) [color=purple, layers=right]
gamma = mark_angle(O, L, P) [color=orange, layers=right]
delta = mark_angle(A, L, O) [color=blue, layers=right]

claim OU = OV
claim OU + OV = OP
