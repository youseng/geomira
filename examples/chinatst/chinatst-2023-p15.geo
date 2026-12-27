@version 2
@writeup "## China TST 2023 P15\n\nFor a convex quadrilateral $ABCD$, call a point $P$ in its interior balanced if\n\n(1) $P$ lies on neither $AC$ nor $BD$,\n\n(2) letting $AP,BP,CP,DP$ meet the boundary of $ABCD$ again at $A',B',C',D'$, respectively, we have\n\n$$AP\\cdot PA'=BP\\cdot PB'=CP\\cdot PC'=DP\\cdot PD'.$$\n\nFind the maximum possible number of balanced points.\n"
@title "China TST 2023 P15"
# An example of a balanced point in a convex quadrilateral
# Source: https://cdn.gaokzx.com/zixunzhan/202403/2c1e1679-a868-4b68-9cd1-6781b81e7bda.pdf#page=1
# Test 2, Day 1, Problem 15. English translation from Chinese.

# This family starts at a balanced point. The free-point trial lets you choose the quadrilateral first and test a candidate.

P = (0, 0) [color=purple]
U = (0, -4) [hidden]
V = rotate(U, P, 90) [hidden]
b = param(0.84, 1.19, 0.91)
c = param(1.1, 1.48, 1.29)
d = (2-b*c)/(b+c)
B = translate(U, P, homothety(V, P, -b))
C = translate(U, P, homothety(V, P, c))
A = homothety(translate(reflect(U, P), P, homothety(V, P, -d)), P, 1/(1+d*d))
D = reflect(A, line(P, U))
p = polygon(A, B, C, D)
A' = intersect(line(A, P), segment(B, C)) [color=blue]
B' = intersect(line(B, P), segment(C, D)) [color=teal]
C' = intersect(line(C, P), segment(A, B)) [color=teal]
D' = intersect(line(D, P), segment(B, C)) [color=blue]
aa = segment(A, A') [color=blue]
bb = segment(B, B') [color=teal]
cc = segment(C, C') [color=teal]
dd = segment(D, D') [color=blue]
