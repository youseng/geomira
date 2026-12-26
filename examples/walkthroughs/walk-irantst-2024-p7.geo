@version 2
@writeup "## Iran TST 2024 P7\n\nTwo triangles $ABC$ and $C'B'A$ are congruent. $M$ is the midpoint of $AB$ and the extension of $CB'$ beyond $B'$ passes through $M$. Point $F$ lies on the arc $MC$ (which does not contain $B$) of circumcircle of $BMC$ in such a way that $\\angle FB'A=90^\\circ$, $\\angle C'CB'\\ne90^\\circ$. Prove that $\\angle B'C'C=\\angle CAF$.\n"
@title "Iran TST 2024 P7 · Use the antipode to select the right congruence"
@layer diam [visible=false]
@layer pair [visible=false]
@layer base [visible=false]
@layer similar [visible=false]
@view start [layers=main,-diam,-pair,-base,-similar] [ask="Take M as origin and MC as the positive real axis. Set B = a+ib, A = −B, C = c, B′ = d. What does AB′ = BC say?"] [note="We have 0 < d < c and b ≠ 0. Squaring gives (d+a)² = (c−a)². Since c+d > 0, the only choice is c−d = 2a. Put h = (c+d)/2, so c = h+a, d = h−a with h > a > 0."]
@view guess [layers=main,diam,-pair,-base,-similar] [ask="The antipode of B in (BMC) makes right angles at C and M. Can it also give the prescribed right angle at B′?"] [note="For the antipode f, the equations f·B = 0 and (f−C)·(B−C) = 0 yield f = h−iah/b, using planar dot products. Then f−d has components (a,−ah/b), perpendicular to B′A = (−h,−b)."]
@view select [layers=main,diam,pair,-base,-similar] [ask="Why must that antipode be F? What fixes the sign of its imaginary part?"] [note="The point B′ lies inside chord MC. The line through B′ perpendicular to B′A therefore cuts each open arc MC once. The antipode has imaginary part opposite in sign to b. That places it on the arc away from B. Thus F = f and CF = FB′."]
@view congruence [layers=main,-diam,-pair,base,-similar] [ask="A congruence sends B to B′ and C to A. Which choice for C′ is excluded by the angle condition?"] [note="The orientation-reversing map is z ↦ d−conj(z−B), where conj means complex conjugation. It sends C to A, but sends A to c−2ib, directly perpendicular to MC at C. The remaining congruence is a rotation and translation with multiplier (A−d)/(c−B) = −(h+ib)/(h−ib)."]
@view ratio [layers=main,-diam,pair,base,-similar] [ask="Use the direct multiplier to compute C′−C. Compare the two ratios (C′−C)/(A−C) and (B′−C)/(F−C)."] [note="We get C′ = d+2(a+ib)(h+ib)/(h−ib). Subtracting c and collecting terms gives C′−C = 2ib(h+2a+ib)/(h−ib). Since A−C = −(h+2a+ib), the first ratio is −2ib/(h−ib). The second is (−2a)/(−a−iah/b), exactly the same."]
@view match [layers=main,-diam,-pair,-base,similar] [ask="Which single similarity centered at C takes triangle AFC to C′B′C? Translate it back to the desired ordinary angles."] [note="Multiplication about C by the common complex ratio takes A to C′ and F to B′ while fixing C. Hence ∠CAF equals ∠CC′B′, which as an ordinary angle equals ∠B′C′C. The right-angle exclusion selected the required orientation."]
# Two congruent triangles with a common vertex
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Exam 2, day 1, problem 1.

# 2024 Team Selection Test, p. 14.

A = (-4, 0)
B = (4, 0)
C = (3.25, 8)
abc = polygon(A, B, C)
M = midpoint(A, B) [label_angle=25, label_dist=14]
B' = intersect(segment(C, M), circle(A, dist(B, C)), near(C))
C' = intersect(circle(A, C), circle(B', dist(A, B)), same_side(B, line(A, B')))
abc' = polygon(C', B', A) [color=teal]
cm = segment(C, M) [color=gray]
u = circumcircle(B, M, C) [color=blue]
F = intersect(perpendicular(B', line(B', A)), u, opposite_side(B, line(M, C)))
fb = segment(F, B') [color=gray]
cc = segment(C, C') [color=purple, layers=similar]
af = segment(A, F) [color=purple, layers=similar]

bf = segment(B, F) [color=orange, layers=diam]
fc = segment(F, C) [color=orange, layers=diam]
fm = segment(F, M) [color=orange, layers=diam]

v = circle(F, C) [color=orange, dash=dashed, layers=pair]
fb1 = segment(F, B') [color=orange, layers=pair]

bb1 = segment(C, B') [color=purple, width=2, layers=base]
ac1 = segment(A, C') [color=teal, width=2, layers=base]

t1 = polygon(A, F, C) [color=orange, layers=similar]
t2 = polygon(C', B', C) [color=purple, layers=similar]
