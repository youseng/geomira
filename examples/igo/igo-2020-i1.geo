@version 2
@writeup "## IGO 2020 Intermediate P1\n\nA trapezoid $ABCD$ is given where $AB$ and $CD$ are parallel. Let $M$ be the midpoint of the segment $AB$. Point $N$ is located on the segment $CD$ such that $\\angle ADN = \\frac{1}{2} \\angle MNC$ and $\\angle BCN = \\frac{1}{2} \\angle MND$. Prove that $N$ is the midpoint of the segment $CD$.\n"
@title "IGO 2020 Intermediate P1"
# Two half-angle conditions in a trapezoid

D = (-5, 0)
C = (5, 0)
A = (-3, 3)
B = intersect(parallel(A, line(D, C)), perp(C, line(A, D)))
quad = polygon(A, B, C, D)
M = midpoint(A, B)
l = parallel(M, reflect(line(D, C), line(D, A))) [hidden]
N = intersect(l, segment(D, C))
mn = segment(M, N) [color=teal]
a = mark_angle(A, D, N) [color=blue]
b = mark_angle(B, C, N, 2) [color=purple]
m = mark_segment(A, M)
n = mark_segment(M, B)

claim DN = NC
