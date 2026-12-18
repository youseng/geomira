@version 2
@writeup "## ISL 2013 G1\n\nLet $ABC$ be an acute-angled triangle with orthocenter $H$, and let $W$ be a point on side $BC$. Denote by $M$ and $N$ the feet of the altitudes from $B$ and $C$, respectively. Denote by $\\omega_1$ the circumcircle of $BWN$, and let $X$ be the point on $\\omega_1$ which is diametrically opposite to $W$. Analogously, denote by $\\omega_2$ the circumcircle of $CWM$, and let $Y$ be the point on $\\omega_2$ which is diametrically opposite to $W$.\n\nProve that $X$, $Y$ and $H$ are collinear.\n"
@title "ISL 2013 G1"
# Two diameters through a point on a side

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
W = on(segment(B, C), 3/5)
M = foot(B, C, A)
N = foot(C, A, B)
s_1 = segment(B, M) [color=gray]
s_2 = segment(C, N) [color=gray]
ω_1 = circumcircle(B, W, N) [color=blue]
ω_2 = circumcircle(C, W, M) [color=teal]
X = reflect(W, center(ω_1))
Y = reflect(W, center(ω_2))
s_3 = segment(W, X) [color=blue]
s_4 = segment(W, Y) [color=teal]

claim X, Y, H collinear
