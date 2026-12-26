@version 2
@writeup "## ISL 2021 G7\n\nA point $D$ is chosen inside an acute-angled triangle $ABC$ with $AB>AC$ so that $\\angle BAD=\\angle DAC$. A point $E$ is constructed on the segment $AC$ so that $\\angle ADE=\\angle DCB$. Similarly, a point $F$ is constructed on the segment $AB$ so that $\\angle ADF=\\angle DBC$. A point $X$ is chosen on the line $AC$ so that $CX=BX$. Let $O_1$ and $O_2$ be the circumcentres of the triangles $ADC$ and $DXE$.\n\nProve that the lines $BC$, $EF$, and $O_1O_2$ are concurrent.\n"
@title "ISL 2021 G7 · A tangency and two projections of a common point"
@layer large [visible=false]
@layer small [visible=false]
@layer ring [visible=false]
@layer tangent [visible=false]
@layer first [visible=false]
@layer centers [visible=false]
@layer second [visible=false]
@layer result [visible=false]
@view mapping [layers=main,-large,-small,-ring,-tangent,-first,-centers,-second,-result] [ask="Reflect in AD and then dilate from A to send E to B. Why does the image U of D lie on the circle through B,C,D?"] [note="The angle ∠ADC exceeds ∠BCD by the exterior angle theorem extending AD to BC. Thus E lies strictly between A and C, and similarly F lies inside AB. The dilation factor is AB/AE > 1, so D lies on AU. The reflection gives ∠BUD = ∠ADE = ∠BCD. The points U and C lie on the same side of BD, as D is inside ABC and U is beyond D on AD. Thus B,C,D,U are cyclic."]
@view pair [layers=main,large,-small,-ring,-tangent,-first,-centers,-second,-result] [ask="B,C,D,U are cyclic. Where does F go under this map? Put b = AB and c = AC. What relation links b·AF and c·AE?"] [note="The image of F lies on AC. In directed angles modulo 180°, the angle from the image of DF to UD equals ∠ADF by reflection. This equals ∠CBD by the given angle at D, and ∠CBD = ∠CUD. Thus the image of DF is UC and F maps to C. Hence AB/AE = AC/AF. Write k = AB·AF = AC·AE. This also puts B,C,E,F on a circle."]
@view touch [layers=main,large,small,-ring,-tangent,-first,-centers,-second,-result] [ask="Thus k = b·AF = c·AE. If M,N are the centres of (DEF),(DBC), why does the same map make D,M,N collinear?"] [note="It sends the line DM to UN, reflecting its direction in AD. Because ND = NU and DU lies on AD, the direction of UN reflected in AD is that of DN. Thus DM and DN are the same line. The circles have different radii since the dilation factor exceeds one. They are tangent at D."]
@view power [layers=main,-large,-small,ring,tangent,-first,-centers,-second,-result] [ask="The circles touch at D. For T = BC ∩ EF, why is TD² = TB·TC? Write T = tB + (1−t)C. How does k determine t?"] [note="The circle through B,C,E,F gives TB·TC = TE·TF in directed lengths, so T is on the radical axis of the tangent circles, their common tangent at D. Thus TD² = TB·TC. Use A as origin, b = AB, c = AC and write T = tB+(1−t)C. Since F = (k/b²)B and E = (k/c²)C, membership on EF means tb²+(1−t)c² = k. Here b > c guarantees a unique t."]
@view firstProjection [layers=main,-large,-small,-ring,tangent,first,-centers,-second,-result] [ask="Set d = AD. Let p be signed projection onto AD from A. Use tb² + (1−t)c² = k and TD² = TB·TC to find 2p(T)."] [note="Expand TA² for T = tB+(1−t)C. It is tb²+(1−t)c² − t(1−t)BC². The last term with its minus sign is the directed product TB·TC. Hence TA²−TD² = k. Expanding TD² along AD gives 2p(T) = d+k/d."]
@view centers [layers=main,-large,-small,-ring,tangent,-first,centers,-second,-result] [ask="Write e = AE and x for signed AX. Since 2p(T) = d+k/d, which multiple of p(O₂)−p(O₁) equals p(T)−p(O₁)?"] [note="O₁ projects to the midpoint of AD. The power of A to (DEX) is ex, so AO₂²−DO₂² = ex. Thus 2p(O₂) = d+ex/d. As k = ce, the multiplier is c/x. The point X is not A because AB > AC. Seek the same multiplier in a second direction."]
@view secondProjection [layers=main,-large,-small,-ring,tangent,-first,-centers,second,-result] [ask="Let q project along AC. How does BX = CX give 2x(q(T)−c) = k−c²?"] [note="Expand BX² = CX² to get 2x(q(B)−c) = b²−c². Multiply by t, using T−C = t(B−C) and t(b²−c²) = k−c². Now 2q(O₁) = c and 2q(O₂) = e+x by the chords AC and EX. Therefore 2q(T)−c = c+(ce−c²)/x = (c/x)(e+x−c)."]
@view finish [layers=main,-large,-small,-ring,tangent,-first,-centers,-second,result] [ask="Both projections give the multiplier c/x. Why must T lie on O₁O₂, even though AD and AC are not perpendicular?"] [note="The vector (T−O₁)−(c/x)(O₂−O₁) has zero projection on both nonparallel lines. It must be zero. The centers differ since their projections on AD differ by ex/(2d) ≠ 0. Therefore T = BC ∩ EF lies on the unique line O₁O₂."]
# Two circumcentres and an internal bisector

A = (1.9, 5) [label_angle=78, label_dist=9]
B = (-4, 0)
C = (4, 0) [label_angle=278, label_dist=9]
abc = polygon(A, B, C)
bis = segment(A, intersect(bisector(B, A, C), line(B, C))) [color=gray]
D = on(bis, 0.63) [label_angle=230, label_dist=9]

bd = segment(B, D) [color=gray]
cd = segment(C, D) [color=gray]
E = intersect(line(A, C), rotate(line(D, A), D, -angle(B, C, D))) [label_angle=49, label_dist=7]
F = intersect(line(A, B), rotate(line(D, A), D, angle(D, B, C))) [label_angle=110, label_dist=7]
de = segment(D, E) [color=gray]
df = segment(D, F) [color=gray]
X = intersect(line(A, C), perp_bisector(B, C))
ax = segment(A, X) [color=gray]
O_1 = circumcenter(A, D, C)
O_2 = circumcenter(E, X, D)
b = line(B, C) [color=blue, layers=tangent]
e = line(E, F) [color=teal, layers=tangent]
o = line(O_1, O_2) [color=purple, layers=result]

U = homothety(D, A, dist(A, B) / dist(A, E)) [color=orange, layers=large]
au = segment(A, U) [color=orange, dash=dashed, layers=large]
big = circle(B, C, D) [color=orange, layers=large]
ub = segment(U, B) [color=orange, layers=large]
uc = segment(U, C) [color=orange, layers=large]

small = circle(D, E, F) [color=purple, layers=small]
M = center(small) [color=purple, label_angle=185, label_dist=9, layers=small]
N = center(big) [color=orange, layers=small]
mn = segment(M, N) [color=purple, layers=small]
un = segment(U, N) [color=orange, layers=small]

ring = circle(B, C, E) [color=teal, dash=dashed, layers=ring]
outer = circle(B, C, D) [color=orange, layers=ring]
inner = circle(D, E, F) [color=purple, layers=ring]

T = intersect(b, e) [color=purple, layers=tangent]
td = segment(T, D) [color=purple, width=2, layers=tangent]

ta = segment(T, A) [color=orange, layers=first]
tp = segment(T, foot(T, A, D)) [color=orange, dash=dashed, layers=first]

c1 = circle(O_1, D) [color=blue, layers=centers]
c2 = circle(O_2, D) [color=teal, layers=centers]
pr1 = segment(O_1, foot(O_1, A, D)) [color=blue, dash=dashed, layers=centers]
pr2 = segment(O_2, foot(O_2, A, D)) [color=teal, dash=dashed, layers=centers]

bx = segment(B, X) [color=orange, layers=second]
tx = segment(T, foot(T, A, C)) [color=purple, dash=dashed, layers=second]
q1 = segment(O_1, midpoint(A, C)) [color=blue, dash=dashed, layers=second]
q2 = segment(O_2, midpoint(E, X)) [color=teal, dash=dashed, layers=second]
