@version 2
@writeup "## Malaysian IMO TST 2026 P2\n\nLet $ABC$ be a triangle with incenter $I$ and $A$-excenter $J$. Let $X$ be a point on $BC$. Define points $P$ and $Q$ such that, in directed angles,\n$$\\measuredangle PAX=\\measuredangle PJA=\\measuredangle XJQ\\quad\\text{and}\\quad\\measuredangle PXA=\\measuredangle PJX=\\measuredangle JXQ.$$\nSuppose the circles $(PIJ)$ and $(QBC)$ intersect at two points $U,V$. Prove that $UVMN$ is cyclic, where $M,N$ are the midpoints of $AB$ and $AC$.\n"
@title "Malaysian IMO TST 2026 P2 · A midpoint with two opposite powers"
@layer base [visible=true]
@layer p [visible=true]
@layer q [visible=true]
@layer mu [visible=true]
@layer nu [visible=true]
@layer mids [visible=true]
@layer pair [visible=true]
@layer goal [visible=false]
@layer lset [visible=false]
@layer tangent [visible=false]
@layer common [visible=false]
@layer image [visible=false]
@layer invx [visible=false]
@layer shifted [visible=false]
@view start [layers=main,base,p,q,mu,nu,mids,pair,-goal,-lset,-tangent,-common,-image,-invx,-shifted] [ask="Suppose the teal circle through Q, B and C also went through A. What would its powers at M and N be?"] [note="Name the circles μ = (PIJ) and ν = (QBC). If A lies on ν, the chord AB gives power −AM² at M, and AC gives −AN² at N. To find another circle through U and V, average powers. Our two targets are now A on ν, and power +AR² in μ at both R = M and R = N."]
@view touch [layers=main,base,p,-q,-mu,-nu,-mids,-pair,-goal,lset,tangent,-common,-image,-invx,-shifted] [ask="Which two circles does AX touch at its endpoints? Where does their common chord meet AX?"] [note="By the tangent and chord theorem, ∠PAX = ∠PJA and ∠PXA = ∠PJX give tangencies at A and X to (PJA) and (PJX). The midpoint L of AX has equal powers LA² and LX², hence lies on PJ. Now its power in μ is LP·LJ = LA², using directed lengths. This is the value we want on MN."]
@view second [layers=main,base,p,-q,mu,-nu,mids,-pair,-goal,lset,-tangent,common,-image,-invx,-shifted] [ask="Why would a second point K on MN with power AK² settle the calculation for the entire line?"] [note="Power in μ minus the squared distance to A is affine, because the quadratic terms cancel. L lies on MN. For another point, intersect MN with AJ at K, the midpoint of AH where H = AJ ∩ BC. We can read its power using I and J. Here X cannot equal H, since the first equality would then put P on AJ, leaving (PIJ) undefined."]
@view harmonic [layers=main,base,-p,-q,-mu,-nu,-mids,-pair,-goal,-lset,-tangent,common,-image,-invx,-shifted] [ask="How are I and J related to A and H by the angle bisectors from B?"] [note="BI and BJ are the internal and external bisectors in ABH, so AI/IH = AJ/JH. Write a = JA, i = JI, h = JH as positive distances. Then 2/i = 1/a + 1/h. Since JK = (a+h)/2, its power JK(JK − i) is (a+h)²/4 − ah = AK². This settles μ on the entire line MN. Keep the reciprocal identity for the second target."]
@view invert [layers=main,-base,-p,-q,-mu,-nu,-mids,-pair,-goal,-lset,-tangent,-common,image,-invx,-shifted] [ask="Invert about J with radius JI. Where do A, H, B and C go? What does the reciprocal identity become?"] [note="Use primes for images. Since IB and JB are perpendicular, and likewise at C, the circle with diameter IJ maps to the line through I perpendicular to JA. Both B′ and C′ lie on it. The relation 2/i = 1/a + 1/h makes I the midpoint of A′H′. Also the line BC maps to (JB′C′), containing H′."]
@view median [layers=main,base,p,q,-mu,-nu,-mids,-pair,-goal,lset,-tangent,-common,-image,-invx,-shifted] [ask="How could the median JP become a parallelogram involving Q after inversion? Use J as complex origin."] [note="Let a and x now denote the nonzero complex coordinates of A and X. JP has direction a + x. From ∠XJQ = ∠PJA, JQ has direction ax/(a+x). From ∠JXQ = ∠PJX, XQ has direction x²/(a+x). Directions are taken modulo 180°. Which point q on the first line has q − x parallel to the second?"]
@view sum [layers=main,-base,-p,-q,-mu,-nu,-mids,-pair,-goal,-lset,-tangent,-common,image,invx,-shifted] [ask="Check q = ax/(a+x). What happens to the sum 1/q = 1/a + 1/x when inverted?"] [note="Indeed q − x = −x²/(a+x), so both lines give Q. Conjugate the reciprocal equation and multiply by the squared inversion radius. This gives the vector identity JQ′ = JA′ + JX′. Thus Q′ is the translate of X′ by JA′."]
@view shift [layers=main,-base,-p,-q,-mu,-nu,-mids,-pair,-goal,-lset,-tangent,-common,image,invx,shifted] [ask="Translate the circle through J, B′, C′ by JA′. Why does it still pass through B′ and C′?"] [note="Its centre was on JA at the midpoint of JH′. Reflection in B′C′ sends J to the point at distance 2JI from J and sends H′ to A′. The reflected centre therefore shifts by 2JI − JH′ = JA′. Reflection and translation give the same new circle. It passes through B′, C′, A′ and Q′. Inverting back puts Q on (ABC)."]
@view combine [layers=main,base,-p,-q,mu,nu,mids,pair,-goal,-lset,-tangent,-common,-image,-invx,-shifted] [ask="Now compare the signs at each midpoint. Why do U and V cost us no extra work?"] [note="At R = M or N the two powers are +AR² and −AR². Their average vanishes. At U and V both powers vanish individually. The average of two circle power functions has the form |z|² plus an affine function, so its zero set here is a circle since it contains distinct points."]
@view close [layers=main,base,-p,-q,mu,nu,mids,pair,goal,-lset,-tangent,-common,-image,-invx,-shifted] [ask="Why did one harmonic division help with both circles? Where was the midpoint used twice?"] [note="It supplied a second equality of powers on MN and a reflection axis after inversion. The tangent argument found L, and the median through L supplied the direction needed for Q. The averaged circle is precisely (UVMN)."]
# Two directed-angle conditions and a cyclic quadrilateral
# Source: https://nghia71.github.io/contests/malaysia-tst-2026#p2
# Day 1, Problem 2.

A = (2.18, 5.96) [layers=base]
B = (-4, 0) [layers=base]
C = (4, 0) [layers=base]
abc = polygon(A, B, C) [layers=base]
I = incenter(A, B, C) [color=blue, label_angle=330, label_dist=7]
J = excenter(A, B, C) [color=blue]
X = on(segment(B, C), 0.245) [label_angle=96, label_dist=10, layers=base]
ax = segment(A, X) [color=gray, layers=base]
aj = segment(A, J) [color=gray, layers=base]
xj = segment(X, J) [color=gray, layers=base]
T = intersect(perp(A, line(A, X)), perp_bisector(A, J)) [hidden]
W = intersect(perp(X, line(A, X)), perp_bisector(X, J)) [hidden]
P = intersect(circle(T, A), circle(W, X), other(J)) [color=blue, label_angle=210, label_dist=7, layers=p]
Q = isogonal(P, A, J, X) [color=teal, label_angle=65, label_dist=6, layers=q]
ap = segment(A, P) [color=blue, layers=p]
xp = segment(X, P) [color=blue, layers=p]
jp = segment(J, P) [color=blue, layers=p]
jq = segment(J, Q) [color=teal, layers=q]
xq = segment(X, Q) [color=teal, layers=q]
μ = circle(P, I, J) [color=blue, layers=mu]
ν = circle(Q, B, C) [color=teal, layers=nu]
U = intersect(μ, ν, orient(-)) [color=purple, layers=pair]
V = intersect(μ, ν, other(U)) [color=purple, label_angle=205, label_dist=8, layers=pair]
M = midpoint(A, B) [color=purple, layers=mids]
N = midpoint(A, C) [color=purple, layers=mids]
Γ = circle(U, V, M) [color=purple, dash=dashed, layers=goal]

sMN = segment(M, N) [color=purple, layers=mids]

sUV = segment(U, V) [color=purple, layers=pair]

L = midpoint(A, X) [color=orange, label_angle=105, label_dist=14, layers=lset]
pj = line(P, J) [color=blue, layers=lset]

one = segment(A, L) [color=orange, width=2.5, layers=tangent]
two = segment(L, X) [color=teal, width=2.5, layers=tangent]

H = intersect(line(B, C), line(A, J)) [color=orange, layers=common]
K = midpoint(A, H) [color=purple, layers=common]
bi = segment(B, I) [color=teal, layers=common]
bj = segment(B, J) [color=teal, layers=common]

inv = inversion(circle(J, I)) [layers=image]
A' = apply(inv, A) [color=orange, layers=image]
H' = apply(inv, H) [color=blue, layers=image]
B' = apply(inv, B) [layers=image]
C' = apply(inv, C) [layers=image]
chord = line(B', C') [color=gray, layers=image]
axis = line(J, H') [color=gray, layers=image]
orig = circle(J, B', C') [color=blue, layers=image]

X' = apply(inv, X) [color=teal, layers=invx]
Q' = apply(inv, Q) [color=teal, layers=invx]
par = polygon(J, A', Q', X') [color=teal, layers=invx]

change = circle(A', B', C') [color=orange, layers=shifted]

claim UVMN cyclic
claim A on ν
claim collinear(J, L, P)
claim collinear(K, M, N)
