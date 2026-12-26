@version 2
@writeup "## USA TSTST 2019 P5\n\nLet $ABC$ be an acute triangle with orthocenter $H$ and circumcircle $\\Gamma$. A line through $H$ intersects segments $AB$ and $AC$ at $E$ and $F$, respectively. Let $K$ be the circumcenter of $\\triangle AEF$, and suppose line $AK$ intersects $\\Gamma$ again at a point $D$. Prove that line $HK$ and the line through $D$ perpendicular to $\\overline{BC}$ meet on $\\Gamma$.\n"
@title "USA TSTST 2019 P5"
# An orthocenter transversal and a second circumcenter
# Source: https://web.evanchen.cc/exams/TSTST-2019.pdf

A = (-1, 6.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
θ = param(-22, 25, -12)
l = rotate(parallel(H, line(B, C)), H, θ) [hidden]
E = intersect(l, segment(A, B))
F = intersect(l, segment(A, C))
ef = segment(E, F)
w = circumcircle(A, E, F) [color=blue]
K = center(w)
D = intersect(Γ, line(A, K), other(A))
ad = segment(A, D) [color=teal]
hk = line(H, K) [color=purple]
m = perp(D, line(B, C)) [color=purple]
T = intersect(hk, m) [label=""]

claim T on Γ
