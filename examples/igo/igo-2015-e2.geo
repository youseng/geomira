@version 2
@writeup "## IGO 2015 Elementary P2\n\nLet $ABC$ be a triangle with $\\angle A = 60^\\circ$. The points $M,N,K$ lie on $BC,AC,AB$ respectively such that $BK = KM = MN = NC$. If $AN = 2AK$, find the values of $\\angle B$ and $\\angle C$.\n"
@title "IGO 2015 Elementary P2"
# Four equal segments in a triangle

A = (0, 6)
K = (-0.5, 4)
N = homothety(rotate(K, A, 60), A, 2)
B = intersect(ray(K, reflect(A, K)), circle(K, N), along(+))
C = intersect(ray(N, reflect(A, N)), circle(N, K), along(+))
abc = polygon(A, B, C)
M = intersect(segment(B, C), perp_bisector(K, N))
s_1 = segment(K, M) [color=teal]
s_2 = segment(M, N) [color=teal]
t_1 = mark_segment(B, K) [color=blue]
t_2 = mark_segment(K, M) [color=blue]
t_3 = mark_segment(M, N) [color=blue]
t_4 = mark_segment(N, C) [color=blue]
a = angle(B, A, C) [show, digits=0, label_dist=21]
