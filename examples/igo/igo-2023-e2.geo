@version 2
@writeup "## IGO 2023 Elementary P2\n\nIn an isosceles triangle $ABC$ with $AB = AC$ and $\\angle A = 30^\\circ$, points $L$ and $M$ lie on the sides $AB$ and $AC$, respectively such that $AL = CM$. Point $K$ lies on $AB$ such that $\\angle AMK = 45^\\circ$. If $\\angle LMC = 75^\\circ$, prove that $KM +ML = BC$.\n"
@title "IGO 2023 Elementary P2"
# Three angles in an isosceles triangle

A = (0, 4)
B = (-2, -3.5)
C = rotate(B, A, 30)
abc = polygon(A, B, C)
t = sin(45) / (sin(45) + sin(105))
M = divide(A, C, t)
L = intersect(segment(A, B), circle(A, dist(C, M)), near(B))
K = intersect(segment(A, B), rotate(ray(M, A), M, 45))
km = segment(K, M) [color=blue]
ml = segment(M, L) [color=teal]
a = mark_angle(B, A, C)
k = mark_angle(A, M, K) [color=blue]
l = mark_angle(L, M, C) [color=teal]
s_1 = mark_segment(A, L)
s_2 = mark_segment(C, M)

claim KM + ML = BC
