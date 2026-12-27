@version 2
@writeup "## Malaysian APMO Camp Selection Test 2025 P5\n\nFix a positive integer $n\\ge 2$. For any cyclic $2n$-gon $P_1 P_2 \\cdots P_{2n}$ in this order, define its score as the maximal possible value of\n\n$$\\angle P_i X P_{i+1} + \\angle P_{i+n} X P_{i+n+1}$$\n\nacross all $1\\le i\\le n$ (indices modulo $n$), and over all points $X$ inside the $2n$-gon including its boundary.\n\nProve that there exist a real number $r$ such that a cyclic $2n$-gon is regular if and only if it has score $r$.\n"
@title "Malaysian APMO Camp Selection Test 2025 P5"
# 8 vertices · indices modulo 2n
# Keep cyclic order and X in or on the polygon, off the vertices. Compare the sums in Objects. bestAtX maximizes over i for this X.
# Source: https://artofproblemsolving.com/community/c4250311

w = circle((0, 0), 4) [color=gray]
P_1 = on(w, 15)
P_2 = on(w, 60)
P_3 = on(w, 105)
P_4 = on(w, 150)
P_5 = on(w, 195)
P_6 = on(w, 240)
P_7 = on(w, 285)
P_8 = on(w, 330)
q = polygon(P_1, P_2, P_3, P_4, P_5, P_6, P_7, P_8)
X = (0.5, 0.3)

command larger(x: number, y: number)
  result m = (x + y + sqrt((x - y) * (x - y))) / 2
end

@layer pair1 [visible=true]
a_1 = segment(X, P_1) [color=blue, layers=pair1]
b_1 = segment(X, P_2) [color=blue, layers=pair1]
c_1 = segment(X, P_5) [color=teal, layers=pair1]
e_1 = segment(X, P_6) [color=teal, layers=pair1]
α_1 = mark_angle(P_1, X, P_2) [color=blue, layers=pair1]
β_1 = mark_angle(P_5, X, P_6, 2) [color=teal, layers=pair1]
sum_1 = angle(P_1, X, P_2) + angle(P_5, X, P_6)

@layer pair2 [visible=false]
a_2 = segment(X, P_2) [color=blue, layers=pair2]
b_2 = segment(X, P_3) [color=blue, layers=pair2]
c_2 = segment(X, P_6) [color=teal, layers=pair2]
e_2 = segment(X, P_7) [color=teal, layers=pair2]
α_2 = mark_angle(P_2, X, P_3) [color=blue, layers=pair2]
β_2 = mark_angle(P_6, X, P_7, 2) [color=teal, layers=pair2]
sum_2 = angle(P_2, X, P_3) + angle(P_6, X, P_7)

@layer pair3 [visible=false]
a_3 = segment(X, P_3) [color=blue, layers=pair3]
b_3 = segment(X, P_4) [color=blue, layers=pair3]
c_3 = segment(X, P_7) [color=teal, layers=pair3]
e_3 = segment(X, P_8) [color=teal, layers=pair3]
α_3 = mark_angle(P_3, X, P_4) [color=blue, layers=pair3]
β_3 = mark_angle(P_7, X, P_8, 2) [color=teal, layers=pair3]
sum_3 = angle(P_3, X, P_4) + angle(P_7, X, P_8)

@layer pair4 [visible=false]
a_4 = segment(X, P_4) [color=blue, layers=pair4]
b_4 = segment(X, P_5) [color=blue, layers=pair4]
c_4 = segment(X, P_8) [color=teal, layers=pair4]
e_4 = segment(X, P_1) [color=teal, layers=pair4]
α_4 = mark_angle(P_4, X, P_5) [color=blue, layers=pair4]
β_4 = mark_angle(P_8, X, P_1, 2) [color=teal, layers=pair4]
sum_4 = angle(P_4, X, P_5) + angle(P_8, X, P_1)

bestAtX = larger(sum_1, larger(sum_2, larger(sum_3, sum_4)))
