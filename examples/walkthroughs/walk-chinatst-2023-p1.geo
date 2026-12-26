@version 2
@writeup "## China TST 2023 P1\n\nGiven an integer $n \\geq 2$, suppose there is a point $P$ inside a convex cyclic $2n$-gon $A_1 \\ldots A_{2n}$ satisfying\n\n$$\\angle PA_1A_2 = \\angle PA_2A_3 = \\ldots = \\angle PA_{2n}A_1.$$\n\nProve that\n\n$$\\prod_{i=1}^{n} \\left|A_{2i - 1}A_{2i} \\right| = \\prod_{i=1}^{n} \\left|A_{2i}A_{2i+1} \\right|,$$\n\nwhere $A_{2n + 1} = A_1$.\n"
@title "China TST 2023 P1 · A map that advances one vertex"
@layer rays [visible=false]
@layer move [visible=false]
@layer odd [visible=false]
@layer even [visible=false]
@view step_1 [layers=main,-rays,-move,-odd,-even] [ask="Use the complex unit circle. At a vertex z with successor w, how can a single rotation compare the directions to P and to w?"] [note="Let p represent P and α be the common angle. All turns from P toward the next vertex have the same sense by convexity and the interior condition. For counterclockwise order a direction of the chord is d = exp(−iα)(p−z). The chord length is still unknown, so divide d by its conjugate to remove its magnitude."]
@view step_2 [layers=main,rays,-move,-odd,-even] [ask="For unit z,w, simplify (w−z)/(w*−z*) where * denotes conjugation. How does this give one formula for the successor?"] [note="The ratio is −zw since z* = 1/z and w* = 1/w. Set k = exp(−2iα). The same ratio for the rotated direction d is k(p−z)/(p*−1/z). Cancelling −z gives w = T(z) = k(p−z)/(1−p*z). The denominator is nonzero because |p| < 1."]
@view step_3 [layers=main,rays,move,-odd,-even] [ask="Subtract T(x)−T(y) for two vertices. How does the length factor separate into a part for x and a part for y?"] [note="Combining the fractions gives numerator k(1−|p|²)(y−x). Hence |T(x)−T(y)| = f(x)f(y)|x−y| where f(x) = √(1−|p|²)/|1−p*x|. The illustrated chord moves forward by one side."]
@view step_4 [layers=main,-rays,-move,odd,-even] [ask="Take the product over every other side, starting at A₁. How often is each vertex counted by the factors f?"] [note="Every vertex is an endpoint exactly once. If U is the odd product and V is the even product, the one-step map gives V = FU where F is the product of f over all vertices. The six-vertex illustration uses exactly the same count as the general polygon."]
@view step_5 [layers=main,-rays,-move,-odd,even] [ask="Shift the even sides forward too. Why is the multiplier still F, and what does that force?"] [note="The even sides also partition all vertices into pairs, including the closing side. Thus U = FV. Since all lengths are positive, F² = 1 and F is positive, so F = 1 and the two products are equal."]
@view step_6 [layers=main,-rays,-move,odd,even] [ask="Which part used that there are an even number of vertices? Could we still derive the same successor formula with an odd number?"] [note="The complex map uses only the common rotation and the circle, so it also works for an odd number. Evenness was needed for both alternating collections to use each vertex exactly once and to exchange places under one shift."]
# Alternating sides of an inscribed polygon, illustrated with n = 3
# Source: https://pythagoras.eisatopon.gr/p/cnt.2023.1.1
# Test 1, Day 1, Problem 1.

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray]
U = on(ω, 0) [hidden]
P = divide(O, U, 1/sqrt(3)) [color=purple]
A_1 = on(ω, 10)
A_2 = intersect(ω, line(A_1, rotate(P, A_1, -45)), other(A_1))
A_3 = intersect(ω, line(A_2, rotate(P, A_2, -45)), other(A_2))
A_4 = intersect(ω, line(A_3, rotate(P, A_3, -45)), other(A_3))
A_5 = intersect(ω, line(A_4, rotate(P, A_4, -45)), other(A_4))
A_6 = intersect(ω, line(A_5, rotate(P, A_5, -45)), other(A_5))
a = segment(A_1, A_2) [color=blue, width=2]
b = segment(A_2, A_3) [color=teal, width=2]
c = segment(A_3, A_4) [color=blue, width=2]
d = segment(A_4, A_5) [color=teal, width=2]
e = segment(A_5, A_6) [color=blue, width=2]
f = segment(A_6, A_1) [color=teal, width=2]
p_1 = segment(P, A_1)
p_2 = segment(P, A_2)
p_3 = segment(P, A_3)
p_4 = segment(P, A_4)
p_5 = segment(P, A_5)
p_6 = segment(P, A_6)
m_1 = mark_angle(P, A_1, A_2) [color=purple]
m_2 = mark_angle(P, A_2, A_3) [color=purple]
m_3 = mark_angle(P, A_3, A_4) [color=purple]
m_4 = mark_angle(P, A_4, A_5) [color=purple]
m_5 = mark_angle(P, A_5, A_6) [color=purple]
m_6 = mark_angle(P, A_6, A_1) [color=purple]

r_PA_1 = segment(P, A_1) [color=orange, layers=rays]
r_PA_2 = segment(P, A_2) [color=orange, layers=rays]

shift_A_1A_2 = segment(A_1, A_2) [color=purple, layers=move]
shift_A_2A_3 = segment(A_2, A_3) [color=purple, layers=move]

odd_A_1A_2 = segment(A_1, A_2) [color=orange, layers=odd]
odd_A_3A_4 = segment(A_3, A_4) [color=orange, layers=odd]
odd_A_5A_6 = segment(A_5, A_6) [color=orange, layers=odd]

even_A_2A_3 = segment(A_2, A_3) [color=purple, layers=even]
even_A_4A_5 = segment(A_4, A_5) [color=purple, layers=even]
even_A_6A_1 = segment(A_6, A_1) [color=purple, layers=even]
