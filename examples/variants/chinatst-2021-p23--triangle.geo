@version 2
@writeup "## China TST 2021 P23\n\nFind the smallest positive real number $\\alpha$ such that, for any convex polygon $P$ of area $1$, there exists a point $M$ in the plane such that the area of the convex hull of $P\\cup Q$ does not exceed $\\alpha$. Here $Q$ is the image of $P$ under central symmetry about $M$.\n"
@title "China TST 2021 P23"
# Triangle with a free center
# Drag M to compare the reflected hull area for any triangle of area one.
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=81

A = (0, 0)
B = (2, 0)
H = divide(A, rotate(B, A, 90), 2/(dist(A, B)*dist(A, B))) [hidden]
C = on(parallel(H, line(A, B)), 0)
M = (0.61, 0.36) [color=purple]
P = polygon(A, B, C) [color=blue, width=2]
A' = reflect(A, M) [color=teal]
B' = reflect(B, M) [color=teal]
C' = reflect(C, M) [color=teal]
Q = polygon(A', B', C') [color=teal, width=2]

# The three pairs of opposite vertices form a hexagon unless one pair lies in the parallelogram of the other two.
command larger(x: number, y: number)
  result m = (x+y+sqrt((x-y)*(x-y)))/2
end
a = 2*area(M, A, B)
b = 2*area(M, B, C)
c = 2*area(M, C, A)
hull = larger(a+b+c, 2*larger(a, larger(b, c))) [show, digits=5]
