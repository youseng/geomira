@version 2
@writeup "## China TST 2025 P21\n\nGiven a circle $\\omega$ and two points $A$ and $B$ outside $\\omega$, a quadrilateral $PQRS$ is called good if $P,Q,R,S$ are four distinct points on $\\omega$ in this order, the lines $PQ$ and $RS$ intersect at $A$, and the lines $PS$ and $QR$ intersect at $B$. For a quadrilateral $T$, let $S_T$ denote its area. Prove that if a good quadrilateral exists, then there exists a good quadrilateral $T$ such that $S_{T_1}<S_T$ for every good quadrilateral $T_1\\ne T$.\n"
@title "China TST 2025 P21 · One parameter for every good quadrilateral"
@layer diags [visible=false]
@layer poles [visible=false]
@layer sample [visible=false]
@layer areas [visible=false]
@view step_1 [layers=main,-diags,-poles,-sample,-areas] [ask="Where do the diagonals meet? To compare all good quadrilaterals, could we choose coordinates making that point their common centre?"] [note="Use homogeneous vectors (x,y,z) for (x/z,y/z). Scale ω to the unit circle and write [U,V] for the product x₁x₂+y₁y₂−z₁z₂. Write U² for [U,U]. The circle has U² = 0 and interior points have negative square. For the diagonal intersection J choose its representative W with W² = −1 and positive last coordinate."]
@view step_2 [layers=main,diags,-poles,-sample,-areas] [ask="Rescale the four vertex vectors to write P,R = W ± X and Q,S = W ± Y. What follows by expanding their zero squares?"] [note="Since J is inside each diagonal, twice W is a positive combination of the corresponding endpoint vectors. Absorb the coefficients to get the stated sums. Expanding gives [W,X] = [W,Y] = 0 and X² = Y² = 1. Now X−Y represents A, the common point of PQ and RS. Likewise X+Y represents B. These two directions are orthogonal for our product."]
@view step_3 [layers=main,diags,poles,-sample,-areas] [ask="Let U,V represent A,B with U² = V² = 1. Why is W fixed, and how do the four vertices become W ± xU ± yV?"] [note="W is the unique positive-last-coordinate vector of square −1 orthogonal to U,V, since these three vectors form a basis. Hence J is fixed. Resolve X−Y along U and X+Y along V. Up to relabelling the vertices we get the four sign choices W ± xU ± yV where x,y > 0 and x²+y² = 1. We regard quadrilaterals as geometric figures."]
@view step_4 [layers=main,-diags,poles,sample,-areas] [ask="Does every positive pair on x²+y² = 1 work? Write u = U₃/W₃ and v = V₃/W₃ using last coordinates."] [note="Expand (0,0,1) as W₃W−U₃U−V₃V in the orthogonal basis. Squaring gives u²+v² = 1−1/W₃² < 1. Thus d = 1 ± ux ± vy is always positive. Dividing the four vectors by their last coordinates gives four distinct circle points whose opposite pairs contain J on the intervening segment. They occur in cyclic order, with opposite sides through A and B by subtraction. Each positive pair gives exactly one figure."]
@view step_5 [layers=main,diags,-poles,-sample,areas] [ask="For a vertex with signs ε,η let d = 1+εux+ηvy. Why is the area between J and two adjacent vertices proportional to xy/(d₁d₂)?"] [note="Twice the area equals the absolute determinant of the three point vectors after normalizing their last coordinates to 1. Before normalization the determinant has magnitude 2xy |det(W,U,V)| since adjacent vertices differ in one sign. The denominator is W₃³d₁d₂. Summing the four terms over a common denominator leaves numerator factor 4, since the sum of adjacent products dᵢdᵢ₊₁ is (d₁+d₃)(d₂+d₄) = 4."]
@view step_6 [layers=main,-diags,poles,-sample,areas] [ask="Thus area is proportional to xy/∏dᵢ. Set t=x/y, a=1−u², b=1−v². What function of t should we minimize?"] [note="The product is [1−(ux+vy)²][1−(ux−vy)²] = (ax²+by²)²−4u²v²x²y². Divide by xy, substitute x²=t²/(1+t²), y²=1/(1+t²), and obtain f(t) = (a²t⁴+ct²+b²)/(t³+t) with c = 2ab−4u²v². This tends to infinity at both ends of the positive interval, so a minimum exists."]
@view step_7 [layers=main,diags,-poles,sample,-areas] [ask="The derivative has numerator a²t⁶+(3a²−c)t⁴+(c−3b²)t²−b². How many sign changes can it have?"] [note="Three would require c > 3a² and c > 3b², impossible since c ≤ 2ab and a,b > 0. Ignoring zero entries, exactly one sign change remains. By Descartes’ rule there is at most one positive root. Equivalently, divide by the highest power with negative coefficient to get a strictly increasing function. Since a minimum exists it is unique."]
@view step_8 [layers=main,diags,poles,sample,-areas] [ask="Why is a unique minimizing t enough to rule out a second maximizer, even if we start at a different vertex?"] [note="A positive ratio t determines the unique positive pair x,y on the unit circle. The four sign choices then specify a single set of vertices whose circular order is fixed up to starting point and reversal. Every other good figure has larger reciprocal area, so its area is strictly smaller. The two examples illustrate the family without claiming either is optimal."]
# An example of a good quadrilateral for two exterior points
# Source: https://pythagoras.eisatopon.gr/p/cnt.2025.7.21
# Day 7, Problem 21.

O = (-2.8, -1.4) [hidden]
ω = circle(O, 3.1) [color=blue]
A = (4.4, -1.4)
U = foot(O, polar(A, ω)) [hidden]
V = homothety(rotate(A, O, 90), O, radius(ω)/dist(O, A)) [hidden]
B = translate(U, O, homothety(V, O, 1.67))
P = on(ω, 201) [color=teal]
Q = intersect(ω, line(A, P), other(P)) [color=teal]
S = intersect(ω, line(B, P), other(P)) [color=teal]
R = intersect(ω, line(A, S), other(S)) [color=teal]
p = polygon(P, Q, R, S) [color=teal, width=2]
aq = segment(A, Q)
ar = segment(A, R)
bs = segment(B, S)
br = segment(B, R)
name = text(rotate(P, O, 60), "ω") [color=blue, label_angle=261, label_dist=16]

J = intersect(line(P, R), line(Q, S)) [color=orange, layers=diags]
diag_PR = segment(P, R) [color=orange, layers=diags]
diag_QS = segment(Q, S) [color=orange, layers=diags]

axisA = polar(A, ω) [color=purple, dash=dashed, layers=poles]
axisB = polar(B, ω) [color=purple, dash=dashed, layers=poles]

D = rotate(P, O, 67) [color=orange, label="", layers=sample]
E = intersect(ω, line(A, D), other(D)) [color=orange, label="", layers=sample]
F = intersect(ω, line(B, E), other(E)) [color=orange, label="", layers=sample]
G = intersect(ω, line(B, D), other(D)) [color=orange, label="", layers=sample]
samplePoly = polygon(D, E, F, G) [color=orange, layers=sample]
sampleDiag = segment(D, F) [color=orange, dash=dashed, layers=sample]
otherDiag = segment(E, G) [color=orange, dash=dashed, layers=sample]

part = polygon(J, P, Q) [color=purple, layers=areas]
area_JP = segment(J, P) [color=purple, layers=areas]
area_JQ = segment(J, Q) [color=purple, layers=areas]
