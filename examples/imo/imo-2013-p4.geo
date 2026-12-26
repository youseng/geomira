@version 2
@writeup "## IMO 2013 P4\n\nLet $ABC$ be an acute-angled triangle with orthocentre $H$, and let $W$ be a point on the side $BC$, lying strictly between $B$ and $C$. The points $M$ and $N$ are the feet of the altitudes from $B$ and $C$, respectively. Denote by $\\omega_1$ the circumcircle of $BWN$, and let $X$ be the point on $\\omega_1$ such that $WX$ is a diameter of $\\omega_1$. Analogously, denote by $\\omega_2$ the circumcircle of $CWM$, and let $Y$ be the point on $\\omega_2$ such that $WY$ is a diameter of $\\omega_2$. Prove that $X$, $Y$ and $H$ are collinear.\n"
@title "IMO 2013 P4"
# Two diameters through a point on a side

A = (-1, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
W = on(segment(B, C), 3/5) [label_angle=285, label_dist=11]
M = foot(B, C, A)
N = foot(C, A, B)
s_1 = segment(B, M) [color=gray]
s_2 = segment(C, N) [color=gray]
ω_1 = circumcircle(B, W, N) [color=blue, label="ω_1", label_angle=340, label_dist=13]
ω_2 = circumcircle(C, W, M) [color=teal, label="ω_2", label_angle=0, label_dist=20]
X = reflect(W, center(ω_1))
Y = reflect(W, center(ω_2))
s_3 = segment(W, X) [color=blue]
s_4 = segment(W, Y) [color=teal]

claim X, Y, H collinear
