@version 2
@writeup "## IGO 2025 Intermediate P5\n\nLet $ABC$ be a triangle with $AB<AC$, and let $\\omega$ be an arbitrary circle passing through $B$ and $C$. Denote by $F$ and $E$ the intersections of $\\omega$ with $AB$ and $AC$, respectively. Let $M$ and $N$ be the intersections of the perpendicular bisectors of segments $BF$ and $CE$ with side $BC$, respectively. Let $P$ be the intersection of the perpendicular bisector of $MN$ with $EF$. Prove that as $\\omega$ varies, the point $P$ lies on a fixed line.\n"
@title "IGO 2025 Intermediate P5 · Eliminate the height of a moving centre"
@layer chords [visible=false]
@layer power [visible=false]
@layer chordline [visible=false]
@layer middle [visible=false]
@layer fixed [visible=false]
@layer bounds [visible=false]
@layer locus [visible=false]
@view read [layers=main,-chords,-power,-chordline,-middle,-fixed,-bounds,-locus] [ask="Set B=(−1,0), C=(1,0), A=(u,v) with v>0. Write O=(0,t) for the moving centre. Why do both perpendicular bisectors pass through O?"] [note="BF and CE are chords. Their perpendicular bisectors pass through O and are perpendicular to AB and AC respectively. As AB<AC, we have u<0. We consider positions where the named intersections and bisectors are defined."]
@view mid [layers=main,chords,-power,-chordline,-middle,-fixed,-bounds,-locus] [ask="Find the abscissas of M,N using OM⊥AB and ON⊥AC. What is the abscissa x of P?"] [note="For M=(m,0), the dot product (m,−t)·(u+1,v)=0 gives m=tv/(u+1). Similarly n=tv/(u−1). Their mean is x=tvu/(u²−1). If u=−1 then the first bisector is parallel to BC or coincides with it, so M is undefined."]
@view power [layers=main,chords,power,-chordline,-middle,-fixed,-bounds,-locus] [ask="Thus vt=(u²−1)x/u. Write p for the power of A. How does it locate F on AB and E on AC?"] [note="The radius squared is 1+t², so p=AO²−(1+t²)=u²+v²−1−2vt. The directed product AF·AB equals p. In vectors F−A=p(B−A)/AB². Likewise E−A=p(C−A)/AC²."]
@view normal [layers=main,-chords,power,chordline,-middle,-fixed,-bounds,-locus] [ask="Since F−A=p(B−A)/AB², seek n with n·(B−A)=AB² and n·(C−A)=AC². How do we find n, and why is it normal to EF?"] [note="Subtract to get n·(2,0)=AC²−AB²=−4u. Thus n=(−2u,k) with k=(u²−1−v²)/v by substitution. Both E and F now satisfy n·(point−A)=p, so this equation describes their line."]
@view cancel [layers=main,-chords,-power,chordline,middle,-fixed,-bounds,-locus] [ask="With k=(u²−1−v²)/v, EF is −2u(x−u)+k(y−v)=p. For P insert p=u²+v²−1−2vt and vt=(u²−1)x/u. What remains?"] [note="Expanding with kv=u²−1−v² gives −2ux+ky=−2−2vt. Replacing vt and collecting terms yields 2x/u−ky=2. This line involves only A in the chosen fixed frame, so it is independent of the moving circle."]
@view locate [layers=main,-chords,-power,-chordline,middle,fixed,bounds,-locus] [ask="The line 2x/u−ky=2 meets BC at the foot H of A. How can we find its point R at x=0 using a circle on diameter BC?"] [note="Set t=0 in the equation for EF, without constructing P there. That chord meets the vertical axis at R=(0,−2/k). Its endpoints are the projections of C and B onto AB and AC. If k=0, EF would always be vertical, parallel to the bisector of MN, so no unique P would exist."]
@view check [layers=main,-chords,-power,-chordline,-middle,-fixed,bounds,locus] [ask="At t=0 the chord EF cuts x=0 at R. Why may we use it to draw HR even though that circle gives no valid P?"] [note="When t=0 both M and N are the midpoint of BC, so their bisector is not defined. We used only the valid chord EF there. The independent computation shows that every defined P satisfies the equation of HR, without requiring every point of HR to occur."]
# A variable circle and three perpendicular bisectors

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
O = on(perp_bisector(B, C), -1/8) [color=blue]
ω = circle(O, B) [color=blue, label="ω"]
F = intersect(ω, line(A, B), other(B))
E = intersect(ω, line(A, C), other(C))
ef = segment(E, F) [color=blue]
m = perp_bisector(B, F) [color=teal]
n = perp_bisector(C, E) [color=teal]
M = intersect(m, line(B, C))
N = intersect(n, line(B, C))
p = perp_bisector(M, N) [color=purple]
P = intersect(p, line(E, F)) [color=purple]
# Drag O on the perpendicular bisector of BC to vary ω.

om = segment(O, M) [color=orange, width=2, layers=chords]
onSeg = segment(O, N) [color=orange, width=2, layers=chords]
claim perpendicular(OM, BF)
claim perpendicular(ON, CE)

ao = segment(A, O) [color=orange, layers=power]
ob = segment(O, B) [color=orange, layers=power]

fullEF = line(E, F) [color=blue, layers=chordline]

Z = midpoint(M, N) [color=purple, label_angle=75, label_dist=12, layers=middle]
zp = segment(Z, P) [color=purple, layers=middle]
claim MZ = ZN

aux = diameter_circle(B, C) [color=gray, dash=dashed, layers=fixed]
t0 = line(foot(B, A, C), foot(C, A, B)) [color=orange, layers=fixed]
axis = perp_bisector(B, C) [color=orange, layers=fixed]

H = foot(A, B, C) [color=orange, layers=bounds]
R = intersect(line(foot(B, A, C), foot(C, A, B)), perp_bisector(B, C)) [color=orange, layers=bounds]

target = line(H, R) [color=orange, width=2, layers=locus]
claim collinear(H, R, P)
