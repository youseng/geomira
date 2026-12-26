@version 2
@writeup "## APMO 2026 P4\n\nLet $ABCD$ be a quadrilateral with an incircle $\\omega$ of centre $I$. The diagonals $AC$ and $BD$ intersect at $E$. Let $J$ be the incentre of triangle $ABD$. The extension of the ray $EJ$ intersects $\\omega$ at $P$. Prove that $PI \\perp BD$.\n"
@title "APMO 2026 P4 · Project both incentres onto the diagonal"
@layer areas [visible=false]
@layer radii [visible=false]
@layer base [visible=false]
@layer feet [visible=false]
@layer aim [visible=false]
@layer hom [visible=false]
@layer final [visible=false]
@view reverse [layers=main,-areas,-radii,-base,-feet,-aim,-hom,-final] [ask="Instead of starting with the line EJ, where on the circle could P be? Choose a candidate on the A side of the centre."] [note="Take the point P on ω a radius above I, measuring heights perpendicular to BD and positive towards A. We must show P lies on ray EJ. We shall compare the horizontal and vertical displacements from E."]
@view ratio [layers=main,areas,-radii,-base,-feet,-aim,-hom,-final] [ask="Let a,b,c,d be the tangent lengths at A,B,C,D to ω. How can we find BE/ED from the areas of ABC and ADC?"] [note="These areas have common base AC. The ratio of their heights is BE/ED. Write R for the inradius. Since cot(B/2) = b/R, we have sin B = 2bR/(b² + R²). Hence [ABC] = bR(a+b)(b+c)/(b²+R²). Write down the corresponding expression at D."]
@view angles [layers=main,areas,radii,-base,-feet,-aim,-hom,-final] [ask="We want those areas in ratio b/d. What relation between a,b,c,d and R follows from the four half-angles?"] [note="Opposite pairs of half-angle sums are supplementary. The cotangent addition formula gives (ac−R²)/(a+c) = −(bd−R²)/(b+d). Thus R²(a+b+c+d) = ac(b+d) + bd(a+c). Substitute to simplify the two area expressions."]
@view entry [layers=main,areas,-radii,base,-feet,-aim,-hom,-final] [ask="Both factors (a+b)(b+c)/(b²+R²) and (a+d)(d+c)/(d²+R²) equal (a+b+c+d)/(b+d). What does that fix?"] [note="We now have BE/ED = b/d. Use M, the midpoint of BD, as origin. Set L = BD, s = (b+d)/L and t = (b−d)/2. With positive direction from B to D the signed coordinate of E is Lb/(b+d) − L/2 = t/s."]
@view foot [layers=main,-areas,-radii,base,feet,-aim,-hom,-final] [ask="Let H and K be the feet of J and I on BD. Which tangent lengths give the coordinate of H?"] [note="The smaller incircle has BH − DH = AB − AD = b − d. Thus H has coordinate t. For K, the same radius R occurs twice in IB² and ID², so their difference is b² − d²."]
@view factor [layers=main,-areas,-radii,base,feet,aim,-hom,-final] [ask="Since IB² − ID² = 2L · MK with directed MK, we get MK = st. What scale from E sends H to K?"] [note="The identity st − t/s = (1+s)(t − t/s) works even when t = 0. A dilation of factor 1+s about E gets the horizontal position right. We need the height of P to be (1+s)r where r is the inradius of ABD."]
@view altitude [layers=main,-areas,-radii,-base,-feet,-aim,hom,-final] [ask="Call the tangent length from A to the smaller incircle q. How does the area of ABD express the height h of A?"] [note="The semiperimeter of ABD is L+q. Thus h = 2r(L+q)/L. The dilation about A taking the smaller incircle to ω has ratio a/q since the circles touch the same two rays. It maps the top point U of the smaller circle to our candidate P."]
@view top [layers=main,-areas,-radii,-base,-feet,aim,hom,-final] [ask="U has height 2r, so P has height h + (a/q)(2r − h). Simplify with 2q = 2a + b + d − L."] [note="As 2r − h = −2rq/L, the new height is 2r(L+q−a)/L = r(1+s). Both coordinates now show P = E + (1+s)(J−E). The factor exceeds 1, so P lies beyond J."]
@view identify [layers=main,-areas,-radii,-base,-feet,aim,-hom,final] [ask="Why is this the crossing specified in the question? Which coordinate argument also covers b = d?"] [note="Since 1+s > 1, the point is beyond J. The horizontal identity avoided division by b−d. To see uniqueness compare twice the area of ABCD using J and I. The side lines are all at least r from J and some farther, so r < R. Hence q < a and L > b+d."]
@view inside [layers=main,areas,-radii,-base,-feet,aim,-hom,final] [ask="How do the powers of B and D now tell us whether E is inside the circle?"] [note="For the point E dividing BD in ratio b/d the weighted mean of the endpoint powers is (db²+bd²)/(b+d) = bd. Subtract BE·ED by Stewart’s theorem to get the power of E. This equals bd(1−1/s²) < 0. Thus the ray has just one crossing."]
# The diagonal intersection and a second incentre

I = (0, 0)
ω = circle(I, 3) [color=blue, label="ω"]
T_1 = on(ω, 151) [hidden]
T_2 = on(ω, 280) [hidden]
T_3 = on(ω, 357) [hidden]
T_4 = on(ω, 32) [hidden]
u = tangent(T_1, ω) [hidden]
v = tangent(T_2, ω) [hidden]
w = tangent(T_3, ω) [hidden]
x = tangent(T_4, ω) [hidden]
A = intersect(x, u)
B = intersect(u, v)
C = intersect(v, w)
D = intersect(w, x)
q = polygon(A, B, C, D)
s_1 = segment(A, C) [color=gray]
s_2 = segment(B, D) [color=teal]
E = intersect(s_1, s_2)
J = incenter(A, B, D)
P = intersect(ray(E, J), ω, far_from(E)) [layers=aim]
s_3 = segment(E, P) [color=gray, layers=final]
s_4 = segment(P, I) [color=purple, layers=aim]

ba = polygon(B, A, C) [color=teal, layers=areas]
da = polygon(D, A, C) [color=orange, layers=areas]

bf = segment(B, T_1) [color=teal, layers=radii]
df = segment(D, T_4) [color=orange, layers=radii]
it = segment(I, T_1) [color=purple, layers=radii]
iu = segment(I, T_4) [color=purple, layers=radii]
bi = segment(B, I) [color=gray, layers=radii]
di = segment(D, I) [color=gray, layers=radii]

M = midpoint(B, D) [color=teal, layers=base]

H = foot(J, B, D) [color=orange, layers=feet]
K = foot(I, B, D) [color=purple, layers=feet]
jh = segment(J, H) [color=orange, layers=feet]
ik = segment(I, K) [color=purple, layers=feet]
inner = incircle(A, B, D) [color=orange, layers=feet]

U = translate(J, foot(J, B, D), J) [color=orange, layers=hom]
small = incircle(A, B, D) [color=orange, layers=hom]
ai = segment(A, I) [color=purple, layers=hom]
up = line(A, P) [color=orange, dash=dashed, layers=hom]
ju = segment(J, U) [color=orange, layers=hom]

claim PI ⟂ BD
claim collinear(E, J, P)
claim collinear(A, U, P)
claim JH = JU
claim on(P, ω)
