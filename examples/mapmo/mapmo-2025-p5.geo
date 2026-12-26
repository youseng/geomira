@version 2
@writeup "## Malaysian APMO Camp Selection Test 2025 P5\n\nFix a positive integer $n\\ge 2$. For any cyclic $2n$-gon $P_1 P_2 \\cdots P_{2n}$ in this order, define its score as the maximal possible value of\n\n$$\\angle P_i X P_{i+1} + \\angle P_{i+n} X P_{i+n+1}$$\n\nacross all $1\\le i\\le n$ (indices modulo $n$), and over all points $X$ inside the $2n$-gon including its boundary.\n\nProve that there exist a real number $r$ such that a cyclic $2n$-gon is regular if and only if it has score $r$.\n"
@title "Malaysian APMO Camp Selection Test 2025 P5"
# Two angles in a cyclic polygon with an even number of sides
# Source: https://artofproblemsolving.com/community/c4250311
# February 23, 2025. The diagram shows n = 3, i = 1. Drag X within the hexagon or to its boundary.

w = circle((0, 0), 4) [color=gray]
P_1 = on(w, 5)
P_2 = on(w, 82)
P_3 = on(w, 125)
P_4 = on(w, 189)
P_5 = on(w, 236)
P_6 = on(w, 318)
q = polygon(P_1, P_2, P_3, P_4, P_5, P_6)
X = (1.25, 0.75)
a = segment(X, P_1) [color=blue]
b = segment(X, P_2) [color=blue]
c = segment(X, P_4) [color=teal]
e = segment(X, P_5) [color=teal]
α = mark_angle(P_1, X, P_2) [color=blue]
β = mark_angle(P_4, X, P_5, 2) [color=teal]
