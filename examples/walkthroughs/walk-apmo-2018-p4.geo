@version 2
@writeup "## APMO 2018 P4\n\nLet $ABC$ be an equilateral triangle. From the vertex $A$ we draw a ray towards the interior of the triangle such that the ray reaches one of the sides of the triangle. When the ray reaches a side, it then bounces off following the law of reflection, that is, if it arrives with a directed angle $\\alpha$, it leaves with a directed angle $180^{\\circ}-\\alpha$. After $n$ bounces, the ray returns to $A$ without ever landing on any of the other two vertices. Find all possible values of $n$.\n"
@title "APMO 2018 P4 · Unfold the seven-bounce path"
@layer folded [visible=true]
@layer row [visible=false]
@layer columns [visible=false]
@layer slants [visible=false]
@layer beam [visible=false]
@view trace [layers=main,folded,-row,-columns,-slants,-beam] [viewport=0,3.45,35] [frame=370,450] [ask="Can we remove a bounce by moving the triangle instead of turning the ray? Try the first reflection across BC."] [note="Reflect the next triangle through the side hit. The law of reflection makes the continued path a single straight line. Repeat until it reaches an image of A. The displayed seven bounces unfold into the segment to lattice point (4,1)."]
@view unfold [layers=main,-folded,row,columns,slants,beam] [ask="Use AB and AC as basis vectors with A at the origin. What do the repeated A, B, C labels tell you about a vertex (u,v)?"] [note="The residue u−v modulo 3 gives the label, with 0 for A, 1 for B, 2 for C. This works at the first triangle. Each elementary triangle has the three residues, so reflection across any shared edge forces that same labelling throughout the triangular lattice."]
@view return [layers=main,-folded,row,-columns,-slants,beam] [ask="Why must u,v be positive and coprime? What congruence makes the first vertex reached a copy of A?"] [note="The initial ray points strictly inside, so both coordinates are positive. Any common factor would put an earlier vertex on the path, and conversely any earlier lattice vertex gives a common factor. A vertex ends the path. The endpoint must satisfy u ≡ v modulo 3."]
@view families [layers=main,-folded,row,columns,-slants,beam] [ask="Count crossings with lines where the first or second coordinate is an integer. Why are there no double counts?"] [note="There are u−1 first-coordinate crossings and v−1 second-coordinate crossings. In the picture v = 1, so the second family contributes none. Intersections of any two families are lattice vertices and there are none inside the segment."]
@view diagonal [layers=main,-folded,row,-columns,slants,beam] [ask="The third family has x + y integral. How many further bounces occur, and what is n in terms of s = u + v?"] [note="The third family contributes s−1, including the original side BC. Hence n = 2s−3. In the example, three plus zero plus four makes seven. Coprime u,v congruent modulo 3 must have a common nonzero residue. Thus 3 cannot divide s."]
@view construct [layers=main,-folded,row,columns,slants,beam] [ask="For s ≡ 2 modulo 3 try (1,s−1). If s ≡ 1 and s is odd, what equally simple pair works?"] [note="The first pair has both residues 1. In the second case take (2,s−2), both residues 2 and coprime since s is odd. Each such pair unfolds a valid orbit. It remains to consider even s ≡ 1 modulo 3."]
@view even [layers=main,-folded,row,-columns,-slants,beam] [ask="Write s = 2m, m ≡ 2 modulo 3. Try u,v = m ± 3 or m ± 6. Which choice keeps both odd?"] [note="For even m use m ± 3. For odd m use m ± 6. Their gcd divides 6 or 12, yet neither 2 nor 3 divides either entry. Both choices give positive coordinates except when m is 2 or 5."]
@view exceptions [layers=main,folded,-row,-columns,-slants,-beam] [viewport=0,3.45,35] [frame=370,450] [ask="Why do s = 4 and 10 fail? Translate all restrictions back to the number of bounces."] [note="Both summands would be odd and congruent to 2 modulo 3. The smallest is 5, so 4 fails and 10 can only be 5+5. We obtain precisely the positive odd n not divisible by 3, excluding 5 and 17. The single bounce n = 1 comes from (1,1)."]
# A returning ray in an equilateral triangle

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
P_1 = homothety(C, B, 1/5) [layers=folded]
P_2 = intersect(segment(A, B), line(P_1, reflect(A, line(B, C)))) [layers=folded]
P_3 = intersect(segment(A, C), line(P_2, reflect(P_1, line(A, B)))) [layers=folded]
P_4 = intersect(segment(B, C), line(P_3, reflect(P_2, line(A, C)))) [layers=folded]
P_5 = intersect(segment(A, B), line(P_4, reflect(P_3, line(B, C)))) [layers=folded]
P_6 = intersect(segment(A, C), line(P_5, reflect(P_4, line(A, B)))) [layers=folded]
P_7 = intersect(segment(B, C), line(P_6, reflect(P_5, line(A, C)))) [layers=folded]
s_1 = segment(A, P_1) [color=blue, layers=folded]
s_2 = segment(P_1, P_2) [color=blue, layers=folded]
s_3 = segment(P_2, P_3) [color=blue, layers=folded]
s_4 = segment(P_3, P_4) [color=blue, layers=folded]
s_5 = segment(P_4, P_5) [color=teal, layers=folded]
s_6 = segment(P_5, P_6) [color=teal, layers=folded]
s_7 = segment(P_6, P_7) [color=teal, layers=folded]
s_8 = segment(P_7, A) [color=teal, layers=folded]
# One orbit, with the successive reflections numbered in travel order.

V_11 = translate(homothety(B, A, 1), A, C) [label="A", color=orange, layers=row]
V_20 = translate(homothety(B, A, 2), A, A) [label="C", color=blue, layers=row]
V_21 = translate(homothety(B, A, 2), A, C) [label="B", color=teal, layers=row]
V_30 = translate(homothety(B, A, 3), A, A) [label="A", color=orange, layers=row]
V_31 = translate(homothety(B, A, 3), A, C) [label="C", color=blue, layers=row]
V_40 = translate(homothety(B, A, 4), A, A) [label="B", color=teal, layers=row]
V_41 = translate(homothety(B, A, 4), A, C) [label="A", color=orange, layers=row]
bottom = segment(A, V_40) [color=gray, layers=row]
top = segment(C, V_41) [color=gray, layers=row]
edge = segment(V_40, V_41) [color=gray, layers=row]

z_1 = segment(B, V_11) [color=teal, layers=columns]
z_2 = segment(V_20, V_21) [color=teal, layers=columns]
z_3 = segment(V_30, V_31) [color=teal, layers=columns]

d_2 = segment(V_11, V_20) [color=blue, layers=slants]
d_3 = segment(V_21, V_30) [color=blue, layers=slants]
d_4 = segment(V_31, V_40) [color=blue, layers=slants]

beam = segment(A, V_41) [color=orange, layers=beam]

claim collinear(A, P_1, V_41)
claim on(P_7, BC)
