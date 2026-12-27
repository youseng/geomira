@version 2
@writeup "## Malaysian APMO Camp Selection Test 2025 P5\n\nFix a positive integer $n\\ge 2$. For any cyclic $2n$-gon $P_1 P_2 \\cdots P_{2n}$ in this order, define its score as the maximal possible value of\n\n$$\\angle P_i X P_{i+1} + \\angle P_{i+n} X P_{i+n+1}$$\n\nacross all $1\\le i\\le n$ (indices modulo $n$), and over all points $X$ inside the $2n$-gon including its boundary.\n\nProve that there exist a real number $r$ such that a cyclic $2n$-gon is regular if and only if it has score $r$.\n"
@title "Malaysian APMO Camp Selection Test 2025 P5"
# Two angles in a cyclic polygon with an even number of sides
# Source: https://artofproblemsolving.com/community/c4250311
# February 23, 2025. This hexagon uses indices modulo 2n for opposite edges. The literal reading modulo n repeats one edge.
# Keep cyclic order and X in or on the polygon, off the vertices. Compare the sums in Objects. bestAtX maximizes over i for this X.

w = circle((0, 0), 4) [color=gray]
P_1 = on(w, 5)
P_2 = on(w, 90)
P_3 = on(w, 180)
P_4 = on(w, 218)
P_5 = on(w, 267)
P_6 = on(w, 318)
q = polygon(P_1, P_2, P_3, P_4, P_5, P_6)
X = (1.25, 0.75)
@layer pair1 [visible=true]
a = segment(X, P_1) [color=blue, layers=pair1]
b = segment(X, P_2) [color=blue, layers=pair1]
c = segment(X, P_4) [color=teal, layers=pair1]
e = segment(X, P_5) [color=teal, layers=pair1]
α = mark_angle(P_1, X, P_2) [color=blue, layers=pair1]
β = mark_angle(P_4, X, P_5, 2) [color=teal, layers=pair1]

command larger(x: number, y: number)
  result m = (x + y + sqrt((x - y) * (x - y))) / 2
end

sum_1 = angle(P_1, X, P_2) + angle(P_4, X, P_5)

@layer pair2 [visible=false]
a_2 = segment(X, P_2) [color=blue, layers=pair2]
b_2 = segment(X, P_3) [color=blue, layers=pair2]
c_2 = segment(X, P_5) [color=teal, layers=pair2]
e_2 = segment(X, P_6) [color=teal, layers=pair2]
α_2 = mark_angle(P_2, X, P_3) [color=blue, layers=pair2]
β_2 = mark_angle(P_5, X, P_6, 2) [color=teal, layers=pair2]
sum_2 = angle(P_2, X, P_3) + angle(P_5, X, P_6)

@layer pair3 [visible=false]
a_3 = segment(X, P_3) [color=blue, layers=pair3]
b_3 = segment(X, P_4) [color=blue, layers=pair3]
c_3 = segment(X, P_6) [color=teal, layers=pair3]
e_3 = segment(X, P_1) [color=teal, layers=pair3]
α_3 = mark_angle(P_3, X, P_4) [color=blue, layers=pair3]
β_3 = mark_angle(P_6, X, P_1, 2) [color=teal, layers=pair3]
sum_3 = angle(P_3, X, P_4) + angle(P_6, X, P_1)

bestAtX = larger(sum_1, larger(sum_2, sum_3))
