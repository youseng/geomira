@version 2
@writeup "## ISL 2021 G5\n\nLet $ABCD$ be a cyclic quadrilateral whose sides have pairwise different lengths. Let $O$ be the circumcentre of $ABCD$. The internal angle bisectors of $\\angle ABC$ and $\\angle ADC$ meet $AC$ at $B_1$ and $D_1$, respectively. Let $O_B$ be the centre of the circle which passes through $B$ and is tangent to $AC$ at $D_1$. Similarly, let $O_D$ be the centre of the circle which passes through $D$ and is tangent to $AC$ at $B_1$. Assume that $BD_1\\parallel DB_1$.\n\nProve that $O$ lies on the line $O_BO_D$.\n"
@title "ISL 2021 G5 · A dilation and two signed projections"
@layer diagonal [visible=false]
@layer edges [visible=false]
@layer split [visible=false]
@layer shadows [visible=false]
@layer radii [visible=false]
@layer centerline [visible=false]
@view start [layers=main,-diagonal,-edges,-split,-shadows,-radii,-centerline] [ask="Let H be the intersection of AC and BD. How does BD₁ ∥ DB₁ relate the two given tangent circles?"] [note="The dilation about H sending B to D has a negative factor. It sends D₁ to B₁ by parallelism. The image of the circle through B tangent at D₁ is the unique circle through D tangent at B₁. Thus H, O_B and O_D are collinear. It remains to put O on this line."]
@view parameters [layers=main,diagonal,-edges,-split,-shadows,-radii,-centerline] [ask="Take H as origin, with unit vectors u toward C and v toward B. Write A = −au, C = cu, B = bv, D = −dv. What products agree?"] [note="Here a,b,c,d are positive. Intersecting chords give ac = bd. The dilation factor is −d/b. Writing D₁ = bt u for a signed scalar t then gives B₁ = −dt u. We have encoded the parallels and now need the two angle bisectors."]
@view areas [layers=main,diagonal,edges,-split,-shadows,-radii,-centerline] [ask="Why does the area ratio [ABD]/[CBD] equal both a/c and AB·AD/(CB·CD)?"] [note="Use common base BD and the heights from A and C, proportional to AH and CH. Alternatively, use the two sides at A or at C and the sine of the included angle. Those angles are supplementary. The resulting product of ratios is just what the two angle bisectors give."]
@view balance [layers=main,diagonal,-edges,split,-shadows,-radii,-centerline] [ask="The bisector ratios multiply to a/c. Substitute B₁ = −dt u and D₁ = bt u. What identity in t results?"] [note="Write x = −dt and y = bt. Then (a+x)(a+y)/((c−x)(c−y)) = a/c by the angle bisector theorem. Expanding gives 2ac(x+y) = (c−a)(ac−xy). Use ac = bd to obtain 2(b−d)t = (c−a)(1+t²). We seek these factors in projections of the centers."]
@view center [layers=main,diagonal,-edges,-split,shadows,-radii,-centerline] [ask="We have 2(b−d)t = (c−a)(1+t²). Why are the signed projections of O onto u and v half-differences?"] [note="The perpendicular from a circle center to a chord bisects it. Thus O·u = (c−a)/2 and O·v = (b−d)/2, where vectors start at H. Projections in two nonparallel directions determine a vector even if the directions are not orthogonal."]
@view radius [layers=main,diagonal,-edges,-split,-shadows,radii,-centerline] [ask="For W = O_B, tangency gives W·u = bt. How does |W−B|² = |W−D₁|² give W·v?"] [note="Expand the squares and cancel |W|². We get 2b W·v − 2bt W·u = b²(1−t²). Substitute W·u = bt and divide by 2b. This yields W·v = b(1+t²)/2."]
@view finish [layers=main,diagonal,-edges,-split,-shadows,-radii,centerline] [ask="O projects to ((c−a)/2,(b−d)/2) and W to (bt,b(1+t²)/2). Why are H, O and W collinear?"] [note="The determinant of the two projection pairs is b((c−a)(1+t²)−2(b−d)t)/4, which vanishes by the bisector identity. The projection map is invertible, so the vectors O and W are dependent. W is nonzero by its positive v-projection. Thus O lies on HW, the line O_BO_D."]
@view check [layers=main,-diagonal,-edges,-split,-shadows,-radii,centerline] [ask="Why did the determinant avoid a separate check on the projections?"] [note="Equating ratios would require checking each chosen denominator. The determinant identity involves only products of components. It uses just the nonparallel directions and the fact W is not H."]
# Angle bisectors and circles tangent to a diagonal
# Vary t₀ strictly between 0 and 1 and p strictly between −1 and 1. Exclude t₀ = 1/2 and any equal side lengths.

s_0 = sqrt(20)
t_0 = param(0, 1, 0.43902914096755197)
p = param(-1, 1, 0.5069700460829493)
b = s_0*t_0/(1-t_0)
d = 20/b
q_0 = 20*p*(b-d)/(b*b+d*d)
a = sqrt(20+q_0*q_0)+q_0
c = 20/a
h = sqrt(1-p*p)
A = point(-a, 0)
B = point(b*p, -b*h)
C = point(c, 0)
D = point(-d*p, d*h)
O = circumcenter(A, B, C)
w = circle(O, A) [color=gray]
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=gray]
B_1 = intersect(bisector(A, B, C), line(A, C))
D_1 = intersect(bisector(A, D, C), line(A, C))
s_2 = segment(B, B_1) [color=gray, dash=dashed]
s_3 = segment(D, D_1) [color=gray, dash=dashed]
O_B = intersect(perp_bisector(B, D_1), perp(D_1, line(A, C))) [color=blue]
O_D = intersect(perp_bisector(D, B_1), perp(B_1, line(A, C))) [color=teal]
u = circle(O_B, B) [color=blue]
z = circle(O_D, D) [color=teal]
s_4 = segment(B, D_1) [color=purple]
s_5 = segment(D, B_1) [color=purple]
m = line(O_B, O_D) [color=gray, layers=centerline]

H = intersect(line(A, C), line(B, D)) [color=purple, label_angle=99, label_dist=11, layers=diagonal]
bd = segment(B, D) [color=purple, layers=diagonal]

ab = segment(A, B) [color=blue, width=2, layers=edges]
ad = segment(A, D) [color=blue, width=2, layers=edges]
bc = segment(B, C) [color=teal, width=2, layers=edges]
cd = segment(C, D) [color=teal, width=2, layers=edges]

hb = segment(H, B_1) [color=orange, width=3, layers=split]
hd = segment(H, D_1) [color=orange, width=3, layers=split]

omu = segment(O, midpoint(A, C)) [color=orange, dash=dashed, layers=shadows]
omv = segment(O, midpoint(B, D)) [color=orange, dash=dashed, layers=shadows]

wb = segment(O_B, B) [color=orange, layers=radii]
wd = segment(O_B, D_1) [color=orange, layers=radii]
