@version 2
@writeup "## IGO 2021 Intermediate P2\n\nLet $ABCD$ be a parallelogram. Points $E, F$ lie on the sides $AB, CD$ respectively, such that $\\angle EDC = \\angle FBC$ and $\\angle ECD = \\angle FAD$. Prove that $AB \\geq 2BC$.\n"
@title "IGO 2021 Intermediate P2 · Comparing the two divisions of parallel sides"
@layer one [visible=false]
@layer product [visible=false]
@layer two [visible=false]
@layer other [visible=false]
@layer parallel [visible=false]
@layer finish [visible=false]
@view start [layers=main,-one,-product,-two,-other,-parallel,-finish] [ask="Can the marked angle at D move to E by parallelism? Which triangle could then be similar to AED?"] [note="The alternate angles AED and EDC agree. Thus ∠AED = ∠FBC. Also ∠EAD and ∠BCF are opposite parallelogram angles. Both division points are interior. F at an end would force a zero marked angle, and E at an end would force BF or AF along AB, impossible as F is on CD."]
@view first [layers=main,one,-product,-two,-other,-parallel,-finish] [ask="Triangles AED and CBF are similar in that order. Write b = BC. How does AE/CB = AD/CF give a product equal to b²?"] [note="Cross-multiplication gives AE·CF = CB·AD = b². It links pieces on opposite parallel sides. Now use the other marked pair to find a product of the two remaining pieces."]
@view second [layers=main,-one,product,two,-other,-parallel,-finish] [ask="We have AE·CF = b². Why is ∠BEC = ∠FAD? Which similarity gives a second product?"] [note="Since AB ∥ CD, ∠BEC = ∠ECD = ∠FAD. Also ∠EBC = ∠ADF as opposite angles. Thus EBC and ADF are similar, giving EB/AD = BC/DF. Hence EB·DF = b²."]
@view solve [layers=main,-one,product,-two,other,-parallel,-finish] [ask="Set a = AB, x = AE and y = DF. The products say x(a−y) = b² = (a−x)y. What follows when you expand?"] [note="The common term −xy cancels, so ax = ay and x = y. In particular AE = DF, which makes EF parallel to AD. Either product now becomes x(a−x) = b². Think of a fixed sum split into two factors."]
@view bound [layers=main,-one,product,-two,-other,parallel,-finish] [ask="Why can x(a−x) be no larger than a²/4? What does that give for AB and BC?"] [note="The gap a²/4 − x(a−x) is (x − a/2)², the square of the distance from E to the midpoint of AB. Hence b² ≤ a²/4. Positivity gives a ≥ 2b, or AB ≥ 2BC."]
@view finish [layers=main,-one,-product,-two,-other,parallel,finish] [ask="Equality forces the divisions to be at midpoints. Can the angle conditions hold there? Find an example."] [note="Take a rectangle of width 2 and height 1, with E,F the midpoints of the horizontal sides. Each marked angle is then 45° by the equal legs of its right triangle, so the bound is attained."]
# Two pairs of equal angles in a parallelogram

A = (0, 0)
D = (1.2, 4)
E = (2.4, 0)
R = apply(inversion(circle(A, D)), E) [hidden]
B = translate(E, A, R)
C = translate(B, A, D)
F = translate(E, A, D)
quad = polygon(A, B, C, D)
ed = segment(E, D) [color=teal]
fb = segment(F, B) [color=teal]
ec = segment(E, C) [color=blue]
fa = segment(F, A) [color=blue]
j = mark_angle(E, D, C) [color=teal]
k = mark_angle(F, B, C) [color=teal]
l = mark_angle(E, C, D, 2) [color=blue]
m = mark_angle(F, A, D, 2) [color=blue]

aed = polygon(A, E, D) [color=blue, layers=one]
cbf = polygon(C, B, F) [color=teal, layers=one]
aed1 = mark_angle(A, E, D) [color=teal, layers=one]

ae = segment(A, E) [color=orange, width=3, layers=product]
cf = segment(C, F) [color=orange, width=3, layers=product]
ad = segment(A, D) [color=purple, width=2, layers=product]
bc = segment(B, C) [color=purple, width=2, layers=product]

ebc = polygon(E, B, C) [color=teal, layers=two]
adf = polygon(A, D, F) [color=blue, layers=two]
bec = mark_angle(B, E, C) [color=blue, layers=two]

eb = segment(E, B) [color=blue, width=3, layers=other]
df = segment(D, F) [color=blue, width=3, layers=other]

ef = segment(E, F) [color=teal, width=2, layers=parallel]
xe = mark_segment(A, E) [color=teal, layers=parallel]
xf = mark_segment(D, F) [color=teal, layers=parallel]

M = midpoint(A, B) [color=purple, layers=finish]
ma = segment(M, E) [color=purple, width=3, layers=finish]
