@version 2
@writeup "## USA TST 2018 P5\n\nLet $ABCD$ be a convex cyclic quadrilateral which is not a kite, but whose diagonals are perpendicular and meet at $H$. Denote by $M$ and $N$ the midpoints of $\\overline{BC}$ and $\\overline{CD}$. Rays $MH$ and $NH$ meet $\\overline{AD}$ and $\\overline{AB}$ at $S$ and $T$, respectively. Prove there exists a point $E$, lying outside quadrilateral $ABCD$, such that\n\n- ray $EH$ bisects both angles $\\angle BES, \\angle TED$, and\n\n- $\\angle BEN=\\angle MED$.\n"
@title "USA TST 2018 P5 · Two angle bisectors from one reciprocal sum"
@layer base [visible=false]
@layer halves [visible=false]
@layer candidate [visible=false]
@layer pair [visible=false]
@layer chords [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-base,-halves,-candidate,-pair,-chords,-goal] [ask="Take H = 0, C = 1 in the complex plane. Write B = −ib and D = id with b,d positive. Why is A = −bd?"] [note="Orient the plane so B is below the real axis. Intersecting chords give HA·HC = HB·HD, so A = −a with a = bd = BD in complex multiplication. Here capital letters are coordinates. The midpoints are M = (1+B)/2 and N = (1+D)/2."]
@view step_2 [layers=main,base,-halves,-candidate,-pair,-chords,-goal] [ask="S lies on the opposite ray from M. Write S = −k(1+B). How does the side AD determine k?"] [note="In real coordinates S = (−k,kb), and AD has equation −x/a + y/d = 1. Thus k = a/(1+b²). In complex notation this gives S = −a/(1−B). Similarly T = −a/(1−D). Taking reciprocals turns these two formulas into linear expressions."]
@view step_3 [layers=main,base,halves,-candidate,-pair,-chords,-goal] [ask="Why do 1/B + 1/S and 1/D + 1/T agree? Call their common value 1/E."] [note="Since BD = a, the first sum is D/a + (B−1)/a, and the second is B/a + (D−1)/a. Both equal (B+D−1)/a, which is nonzero. Thus E = a/(B+D−1). Our construction uses its real coordinates (−a,a(b−d))/(1+(b−d)²)."]
@view step_4 [layers=main,-base,halves,candidate,-pair,-chords,-goal] [ask="Multiply 1/E = 1/B + 1/S through. Why does (B−E)(S−E) = (H−E)² give an internal angle bisector?"] [note="The product says that the directions from E to B and S make opposite turns from EH. To choose the internal ray, note that (B−E)/(H−E) = −B/S = B(1−B)/a has positive real part b²/a. The other ratio is its reciprocal, also with positive real part. So both turns have magnitude below 90°."]
@view step_5 [layers=main,-base,-halves,candidate,pair,-chords,-goal] [ask="The pair D,T works identically. How can we check that E is outside the quadrilateral?"] [note="For D,T the real part is d²/a > 0. The non-kite condition implies b ≠ d. When b > d, substituting E in −x/a + y/d gives 1 + d(b−d)/(1+(b−d)²) > 1, beyond AD. For d > b use the same argument across AB."]
@view step_6 [layers=main,-base,-halves,candidate,-pair,chords,-goal] [ask="For ∠BEN = ∠MED, what does it suffice to show about (M−E)(N−E) divided by (B−E)(D−E)?"] [note="A positive real ratio will give the same directed turn from EB to EN as from EM to ED. Set g = B+D−1. Substitution yields M−E = (B−1)(1+B−D)/(2g), N−E = (D−1)(1+D−B)/(2g), B−E = B(B−1)/g and D−E = D(D−1)/g."]
@view step_7 [layers=main,-base,-halves,-candidate,pair,chords,goal] [ask="Cancellation leaves [1−(B−D)²]/(4BD). Why does its sign settle the ordinary angle equality?"] [note="B−D is purely imaginary and BD = bd is positive. Thus the quotient is strictly positive, so (N−E)/(B−E) and (D−E)/(M−E) have the same argument. Their ordinary angles agree too. The reciprocal-sum construction therefore meets both requirements."]
# Rays through the intersection of perpendicular diagonals
# Source: https://web.evanchen.cc/exams/IMO-2018-TST.pdf

A = (-7, 0)
B = (0, -6.75)
C = (5, 0)
w = circumcircle(A, B, C) [color=gray]
H = foot(B, A, C) [label_angle=20, label_dist=16]
D = intersect(w, line(B, H), other(B))
q = polygon(A, B, C, D)
U = translate(translate(C, H, B), H, D) [hidden]
E = foot(A, H, U) [color=orange, layers=candidate,pair,chords]
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
a = mark_right(A, H, D)
M = midpoint(B, C)
N = midpoint(C, D)
S = intersect(ray(M, H), segment(A, D))
T = intersect(ray(N, H), segment(A, B))
ms = segment(M, S) [color=blue]
nt = segment(N, T) [color=teal]

arms_HA = segment(H, A) [color=teal, layers=base]
arms_HC = segment(H, C) [color=teal, layers=base]
arms_HB = segment(H, B) [color=teal, layers=base]
arms_HD = segment(H, D) [color=teal, layers=base]

half_HM = segment(H, M) [color=orange, layers=halves]
half_HN = segment(H, N) [color=orange, layers=halves]
half_HS = segment(H, S) [color=orange, layers=halves]
half_HT = segment(H, T) [color=orange, layers=halves]

first_BE = segment(B, E) [color=orange, layers=candidate]
first_SE = segment(S, E) [color=orange, layers=candidate]
first_HE = segment(H, E) [color=orange, layers=candidate]

sec_ED = segment(E, D) [color=teal, layers=pair]
sec_ET = segment(E, T) [color=teal, layers=pair]
sec_EH = segment(E, H) [color=teal, layers=pair]

angle_EB = segment(E, B) [color=purple, layers=chords]
angle_EN = segment(E, N) [color=purple, layers=chords]
angle_EM = segment(E, M) [color=purple, layers=chords]
angle_ED = segment(E, D) [color=purple, layers=chords]

fin_BEN = mark_angle(B, E, N) [color=orange, layers=goal]
fin_MED = mark_angle(M, E, D) [color=orange, layers=goal]
