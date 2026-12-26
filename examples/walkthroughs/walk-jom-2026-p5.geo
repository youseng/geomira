@version 2
@writeup "## JOM 2026 P5\n\nLet $ABC$ be an acute scalene triangle with orthocenter $H$ and circumcenter $O$. Let $M$ and $N$ denote the midpoints of $BC$ and $AH$ respectively. Lines $MN$ and $AC$ meet at $L$. Suppose $M_c$ and $M_b$ are the midpoints of $AB$ and $AC$.\n\nProve that there exist a point $P$ such that $OP\\parallel BC$ and $\\triangle PM_cB\\sim\\triangle PM_bL$ in that order.\n"
@title "JOM 2026 P5 · Find a centre for two matching turns"
@layer radii [visible=false]
@layer point [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer angles [visible=false]
@view start [layers=main,-radii,-point,-first,-second,-angles] [ask="Set M at the origin, B=(−1,0), C=(1,0) and A=(x,y) above the base. Where do the perpendiculars place O and H?"] [note="Write O=(0,k). Equating OA² and OB² gives 2ky=x²+y²−1. The altitude from A is vertical. Perpendicularity of BH and AC gives H=(x,(1−x²)/y)=(x,y−2k). Acuteness gives −1<x<1, k>0 and y−2k>0."]
@view parallel [layers=main,radii,-point,-first,-second,-angles] [ask="Now N=(x,y−k). Which radius is parallel to MN, and how can you locate L with one parameter?"] [note="The vector MN is OA. Thus L=t(x,y−k). The equation of AC is yX+(1−x)Y=y in running coordinates (X,Y), so t=y/[y−k(1−x)]. The denominator is positive because 1−x<2 and y>2k."]
@view candidate [layers=main,radii,point,-first,-second,-angles] [ask="Try the intersection P of AH with the parallel through O. How can one rotation and scaling at P establish the similarity?"] [note="Split OA=(x,y−k) into the horizontal step OP followed by the vertical step PA. This gives P=(x,k), distinct from O since the triangle is scalene. Look for a complex multiplier taking PM_c to PB and PM_b to PL as vectors. This makes the ordered angles at P equal and the corresponding side ratios equal."]
@view force [layers=main,-radii,point,first,second,-angles] [ask="Use complex coordinates with the same point names. Subtract the two equations B−P=w(M_c−P) and L−P=w(M_b−P). What is w?"] [note="We have M_b−M_c=(C−B)/2=1. Hence w=L−B=L+1. It is enough to check B−M_c=L(M_c−P), since this gives the first equation and subtraction then gives the second."]
@view product [layers=main,radii,point,first,-second,-angles] [ask="Write d=1+x−i(y−2k). Why is the single equation to check Ld=1+x+iy?"] [note="From M_c=(A+B)/2 we obtain M_c−P=−d/2 and B−M_c=−(1+x+iy)/2. We know L=t[x+i(y−k)]. Multiply before substituting for t, since its denominator should reappear."]
@view simplify [layers=main,radii,point,-first,second,-angles] [ask="For h=y−k(1−x), the imaginary part of [x+i(y−k)]d is h. Can you simplify its real part with 2ky=x²+y²−1?"] [note="The real part is x(1+x)+(y−k)(y−2k)=1+x−k(y−2k). Using y−2k=(1−x²)/y, this equals (1+x)h/y. Multiplying by t=y/h gives Ld=1+x+iy, as needed."]
@view finish [layers=main,-radii,point,first,second,angles] [ask="The same w takes both midpoint vectors to their partners. Why are the two triangles nondegenerate and similar in order?"] [note="The imaginary part of w is t(y−k)>0. Both midpoint vectors have positive vertical component y/2−k, so neither is zero. Multiplication by w applies the same nonzero turn and length factor in the pairs PM_c,PB and PM_b,PL. Thus PM_cB and PM_bL are similar in the required order."]
# Four midpoints and a parallel through the circumcenter
# Source: https://nghia71.github.io/contests/jom-2026#p5
# Day 1, January 8, 2026. P is the point to find on the dashed line.

A = (-1.75, 7.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
O = circumcenter(A, B, C)
ah = segment(A, H) [color=gray]
M = midpoint(B, C)
N = midpoint(A, H)
L = intersect(line(M, N), line(A, C))
ml = segment(M, L) [color=blue]
al = segment(A, L) [color=gray]
M_c = midpoint(A, B)
M_b = midpoint(A, C)
l = parallel(O, line(B, C)) [color=purple, dash=dashed]

oa = segment(O, A) [color=orange, layers=radii]
mn = segment(M, N) [color=orange, layers=radii]
bh = segment(B, H) [color=gray, dash=dashed, layers=radii]

P = intersect(l, line(A, H)) [label_angle=210, label_dist=12, layers=point]
op = segment(O, P) [color=purple, width=2, layers=point]

p1 = polygon(P, M_c, B) [color=teal, width=2, layers=first]

p2 = polygon(P, M_b, L) [color=orange, width=2, layers=second]

a1 = mark_angle(M_c, P, B) [color=teal, layers=angles]
a2 = mark_angle(M_b, P, L) [color=orange, layers=angles]

claim ∠M_cPB = ∠M_bPL
claim dist(P, M_c) * dist(P, L) = dist(P, M_b) * dist(P, B)
