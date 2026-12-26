@version 2
@writeup "## Malaysian IMO TST 2023 P3\n\nLet $ABC$ be an acute triangle with $AB\\neq AC$. Let $D, E, F$ be the midpoints of the sides $BC$, $CA$, and $AB$ respectively, and $M, N$ be the midpoints of minor arc $BC$ not containing $A$ and major arc $BAC$ respectively. Suppose $W, X, Y, Z$ are the incenter, $D$-excenter, $E$-excenter, and $F$-excenter of triangle $DEF$ respectively.\n\nProve that the circumcircles of the triangles $ABC$, $WNX$, $YMZ$ meet at a common point.\n"
@title "Malaysian IMO TST 2023 P3 · Two perpendicular radical axes"
@layer first [visible=false]
@layer middle [visible=false]
@layer powers [visible=false]
@layer axis [visible=false]
@layer copies [visible=false]
@layer centres [visible=false]
@layer perps [visible=false]
@layer finish [visible=false]
@view start [layers=main,-first,-middle,-powers,-axis,-copies,-centres,-perps,-finish] [ask="MN is a diameter of the blue circle. If a third point T lies on all three circles, what angle should the common chords make?"] [note="The common chords through N and M would meet at right angles by the diameter theorem. We will show the two radical axes are perpendicular by working with the centres. First find the midpoints K,L of WX,YZ using the bisectors of DEF."]
@view angles [layers=main,first,-middle,-powers,-axis,-copies,-centres,-perps,-finish] [ask="Why do WX and YZ meet at right angles at D? Why do the circles with these diameters both contain E and F?"] [note="The internal bisector at D contains W,X and the external one contains Y,Z. At E and F each pair uses one internal and one external bisector, so each pair subtends a right angle there. Thus the two diameter circles contain E and F, and their centres K,L lie on the perpendicular bisector of EF."]
@view middle [layers=main,first,middle,-powers,axis,-copies,-centres,-perps,-finish] [ask="K,L are on the two bisectors at D and the perpendicular bisector of EF. Where are they on circle DEF? How long is KL?"] [note="They are the two arc midpoints of EF, since those points lie on the internal and external bisector lines. The given AB ≠ AC ensures D is off the perpendicular bisector of EF. K is opposite D across EF. Thus KL is a diameter of the medial circumcircle, of length R, the circumradius of ABC. The vector LK points toward N parallel to DN."]
@view powers [layers=main,first,middle,powers,-axis,-copies,-centres,-perps,-finish] [ask="The powers at D to the teal and purple original circles are DK²−KE² and DL²−LE². Why do these sum to zero?"] [note="The teal circle shares its secant pair W,X with the diameter circle centred at K, giving the first power. Similarly use Y,Z for the purple circle. Both D and E lie on the circle of diameter KL, so DK²+DL² = KL² = EK²+EL². The two powers therefore cancel."]
@view copies [layers=main,-first,middle,-powers,axis,copies,-centres,-perps,-finish] [ask="Put DP = LK and DQ = KL as vectors. Why is P on the perpendicular bisector of WX and Q on that of YZ?"] [note="The vector KP equals LD, perpendicular to WX. Similarly LQ equals KD, perpendicular to YZ. Let U,V be the teal and purple centres. Then the two bisector lines through P,U and Q,V are perpendicular. Also DP = ON and DQ = OM, so OP = MD and OQ = ND as vectors."]
@view centres [layers=main,-first,-middle,-powers,axis,copies,centres,perps,-finish] [ask="Set u = OU, v = OV, n = DN, m = DM as vectors. Why does (u+m)·(v+n) vanish? How can we find the two cross terms?"] [note="The factors are PU and QV, along perpendicular bisectors, so the product is zero even if a factor vanishes. The difference between teal and blue powers is affine, zero at N, and at D equals 2u·n by expanding squared distances. Similarly purple minus blue at D is 2v·m. Blue power at D is n·m since M,D,N are collinear."]
@view cancel [layers=main,-first,-middle,-powers,axis,-copies,centres,-perps,-finish] [ask="The first two powers cancel and blue power is n·m. Thus 2u·n + 2v·m = −2n·m. What remains after expansion?"] [note="We have 0 = u·v + u·n + m·v + m·n = u·v. Hence OU and OV are perpendicular. Both are nonzero. Otherwise O lies on one of the two bisectors through P or Q, forcing it to coincide with MN since P,Q differ from O. That would make a bisector at D parallel or perpendicular to EF, impossible for DE ≠ DF."]
@view finish [layers=main,-first,-middle,-powers,axis,-copies,centres,-perps,finish] [ask="The radical axes through N and M are perpendicular. Where do they meet, and why does that give equal power zero?"] [note="Let T be their intersection. If T is M or N it is already on the blue circle. Otherwise ∠NTM = 90° puts T on the circle with diameter NM. By the defining equalities of powers along each axis, it then has zero power to all three circles. This argument also handles an axis tangent at an endpoint."]
# The arc midpoints and the centers of the medial triangle
# Source: https://artofproblemsolving.com/community/c6h3062608p27620755
# Day 1, April 29, 2023. Proposed by Ivan Chan Kai Chin.

A = (2.27, 4.45) [label_angle=55, label_dist=10]
B = (-4, 0)
C = (4, 0) [label_angle=212, label_dist=10]
abc = polygon(A, B, C)
D = midpoint(B, C)
E = midpoint(C, A) [label_angle=300, label_dist=10]
F = midpoint(A, B)
def = polygon(D, E, F) [color=gray]
ω = circle(A, B, C) [color=blue]
M = intersect(ω, perp_bisector(B, C), opposite_side(A, line(B, C))) [color=blue, label_angle=205, label_dist=10]
N = intersect(ω, perp_bisector(B, C), other(M)) [color=blue]
W = incenter(D, E, F) [color=teal, label_angle=40, label_dist=8]
X = excenter(D, E, F) [color=teal]
Y = excenter(E, F, D) [color=purple, label_angle=180, label_dist=7]
Z = excenter(F, D, E) [color=purple, label_angle=335, label_dist=9]
μ = circle(W, N, X) [color=teal]
ν = circle(Y, M, Z) [color=purple]
T = intersect(ω, μ, other(N)) [color=purple, layers=finish]

wx = line(W, X) [color=teal, width=2, layers=first]
yz = line(Y, Z) [color=purple, width=2, layers=first]
we = segment(W, E) [color=teal, layers=first]
ex = segment(E, X) [color=teal, layers=first]
ey = segment(E, Y) [color=purple, layers=first]
ez = segment(E, Z) [color=purple, layers=first]

K = midpoint(W, X) [color=teal, layers=middle]
L = midpoint(Y, Z) [color=purple, layers=middle]
kl = segment(K, L) [color=orange, width=2, layers=middle]
medial = circumcircle(D, E, F) [color=orange, dash=dashed, layers=middle]

kw = circle(K, E) [color=teal, dash=dashed, layers=powers]
ly = circle(L, E) [color=purple, dash=dashed, layers=powers]

O = center(ω) [color=blue, label_angle=165, label_dist=10, layers=axis]
nm = line(M, N) [color=blue, dash=dashed, layers=axis]

P = translate(D, L, K) [color=teal, layers=copies]
Q = translate(D, K, L) [color=purple, layers=copies]
kp = segment(K, P) [color=teal, width=2, layers=copies]
lq = segment(L, Q) [color=purple, width=2, layers=copies]

U = center(μ) [color=teal, label_angle=12, label_dist=10, layers=centres]
V = center(ν) [color=purple, layers=centres]
ou = segment(O, U) [color=teal, width=2, layers=centres]
ov = segment(O, V) [color=purple, width=2, layers=centres]

up = line(P, U) [color=teal, dash=dashed, layers=perps]
vq = line(Q, V) [color=purple, dash=dashed, layers=perps]

nt = line(N, T) [color=teal, width=2, layers=finish]
mt = line(M, T) [color=purple, width=2, layers=finish]
