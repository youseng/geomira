@version 2
@writeup "## USA TSTST 2019 P5\n\nLet $ABC$ be an acute triangle with orthocenter $H$ and circumcircle $\\Gamma$. A line through $H$ intersects segments $AB$ and $AC$ at $E$ and $F$, respectively. Let $K$ be the circumcenter of $\\triangle AEF$, and suppose line $AK$ intersects $\\Gamma$ again at a point $D$. Prove that line $HK$ and the line through $D$ perpendicular to $\\overline{BC}$ meet on $\\Gamma$.\n"
@title "USA TSTST 2019 P5"
# An orthocenter transversal and a second circumcenter
# Source: https://web.evanchen.cc/exams/TSTST-2019.pdf

# Keep ABC acute. Move E from B to the foot of CH on AB. Allow E = B or F = C if endpoints count. Require D distinct from A and the two final lines distinct with finite intersection.

A = (-1, 6.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
W = foot(C, A, B) [hidden]
E = on(segment(B, W), 0.8800861144402327)
F = intersect(line(E, H), segment(A, C))
ef = segment(E, F)
w = circumcircle(A, E, F) [color=blue]
K = center(w)
D = intersect(Γ, line(A, K), other(A))
ad = segment(A, D) [color=teal]
hk = line(H, K) [color=purple]
m = perp(D, line(B, C)) [color=purple]
T = intersect(hk, m) [label=""]

claim T on Γ
