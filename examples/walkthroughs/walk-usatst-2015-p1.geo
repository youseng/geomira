@version 2
@writeup "## USA TST 2015 P1\n\nLet $ABC$ be a scalene triangle with incenter $I$ whose incircle is tangent to $\\overline{BC}$, $\\overline{CA}$, $\\overline{AB}$ at $D, E, F$, respectively. Denote by $M$ the midpoint of $\\overline{BC}$ and let $P$ be a point in the interior of $\\triangle ABC$ so that $MD=MP$ and $\\angle PAB=\\angle PAC$. Let $Q$ be a point on the incircle such that $\\angle AQD=90^\\circ$. Prove that either $\\angle PQE=90^\\circ$ or $\\angle PQF=90^\\circ$.\n"
@title "USA TST 2015 P1 · Finding a tangent point by its projection"
@layer chord [visible=false]
@layer base [visible=false]
@layer centre [visible=false]
@layer search [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-chord,-base,-centre,-search,-goal] [ask="Use the unit incircle with I = 0 and A = a > 1 real. Why would a new point on the circle with real part 1/a solve our search?"] [note="Since IE ⟂ AE, the dot product of IE with IA is IE² = 1. Thus E has real part 1/a and so does F. They are exactly the two unit points with this coordinate. Seek a point on the line through Q perpendicular to PQ and test just that one coordinate."]
@view step_2 [layers=main,chord,-base,-centre,-search,-goal] [ask="Let D = d = u + iv and Q = q. How does AQ ⟂ QD turn q into a simple function of a and d?"] [note="Under complex conjugation the chord direction q−d goes to −(q−d)/(qd). A perpendicular direction a−q therefore satisfies a−q = qd(a−1/q). Solving gives q = (a+d)/(1+ad), so w = Re q = [2a+(a²+1)u]/[1+a²+2au]."]
@view step_3 [layers=main,chord,base,-centre,-search,-goal] [ask="Let m be the real part of M. The line BC has equation ux+vy = 1. Can we find m without computing B and C separately?"] [note="The two tangent lines through A have equations y = ±(a−x)/√(a²−1) from their unit distances to I. Substitute into the line BC and square. The two vertex abscissas are the roots of (a²−1)(1−ux)² = (1−u²)(a−x)². The quadratic coefficient a²u²−1 is nonzero because BC is parallel to neither tangent."]
@view step_4 [layers=main,-chord,base,centre,-search,-goal] [ask="The average of the roots is m = (a+u)/(1+au). Simplify w in terms of m, then use MP = MD to constrain P = p."] [note="Vieta gives m = [(a²−1)u−a(1−u²)]/(a²u²−1), which reduces as stated. Substitution yields w = (a+m)/(1+am). Also p is real by the internal bisector condition. Since ID ⟂ MD, we have MP² = MD² = MI²−1. Expanding gives 2mp = 1+p², in particular p ≠ 0."]
@view step_5 [layers=main,-chord,-base,centre,search,-goal] [ask="Solve p−q = qe(p−1/q) for a unit point e. What is its real part in terms of w and m?"] [note="This is the same perpendicularity test, now requiring PQ ⟂ QE or QF. It gives e = (q−p)/(1−pq), of unit modulus because p is real. Thus Re e = [(1+p²)w−2p]/[1+p²−2pw] = (mw−1)/(m−w). Scaleneness keeps D and hence Q off the real axis, so 1−pq ≠ 0 and e differs from q."]
@view step_6 [layers=main,chord,-base,-centre,search,goal] [ask="Insert w = (a+m)/(1+am). Which two points can e be, and why is there no need to choose one beforehand?"] [note="The numerator mw−1 reduces to (m²−1)/(1+am) and the denominator m−w to a times that. Here |m| > 1 since 2mp = 1+p² and m²−1 = (a²−1)(1−u²)/(1+au)² > 0. Thus Re e = 1/a. Our unit point is E or F, exactly the alternatives sought."]
# A point on an angle bisector and an incircle chord
# Source: https://web.evanchen.cc/exams/IMO-2015-TST.pdf

A = (-2.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
w = circle(I, D) [color=blue]
M = midpoint(B, C)
P = intersect(ray(A, I), circle(M, D), same_side(A, line(B, C)))
ap = segment(A, P) [color=teal]
mp = segment(M, P) [color=gray]
Q = intersect(w, diameter_circle(A, D), other(D))
aq = segment(A, Q)
dq = segment(D, Q)
a = mark_right(A, Q, D)
pq = segment(P, Q) [color=purple]
qe = segment(Q, E) [color=purple, layers=goal]
qf = segment(Q, F) [color=purple, layers=goal]

r_IE = segment(I, E) [color=teal, layers=chord]
r_IF = segment(I, F) [color=teal, layers=chord]
r_IQ = segment(I, Q) [color=teal, layers=chord]
r_IEA = mark_right(I, E, A) [color=teal, layers=chord]
r_IFA = mark_right(I, F, A) [color=teal, layers=chord]

base_ID = segment(I, D) [color=orange, layers=base]
base_BD = segment(B, D) [color=orange, layers=base]
base_DC = segment(D, C) [color=orange, layers=base]
r_IDB = mark_right(I, D, B) [color=teal, layers=base]

circleM = circle(M, D) [color=orange, layers=centre]
med_MI = segment(M, I) [color=orange, layers=centre]
med_MP = segment(M, P) [color=orange, layers=centre]
med_MD = segment(M, D) [color=orange, layers=centre]

trial = perp(Q, line(P, Q)) [color=orange, dash=dashed, layers=search]

ends_EF = segment(E, F) [color=purple, layers=goal]
