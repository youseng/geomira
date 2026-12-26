@version 2
@writeup "## RMM 2023 P4\n\nGiven an acute triangle $ABC$, let $H$ and $O$ be its orthocentre and circumcentre, respectively. Let $K$ be the midpoint of the line segment $AH$. Also let $\\ell$ be a line through $O$, and let $P$ and $Q$ be the orthogonal projections of $B$ and $C$ onto $\\ell$, respectively. Prove that $KP+KQ \\geq BC$.\n"
@title "RMM 2023 P4"
# The two projections onto a line through the circumcentre

A = (-2, 6)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
O = circumcenter(A, B, C)
K = midpoint(A, H)
s = segment(A, H)
L = (5, 4) [label="", width=2]
ell = line(O, L) [color=gray, label="ℓ"]
P = foot(B, ell)
Q = foot(C, ell)
u = segment(B, P) [color=teal, dash=dashed]
v = segment(C, Q) [color=teal, dash=dashed]
b = segment(K, P) [color=blue]
c = segment(K, Q) [color=blue]
# Drag the small point on ℓ to turn the line.
