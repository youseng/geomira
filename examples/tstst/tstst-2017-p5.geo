@version 2
@writeup "## USA TSTST 2017 P5\n\nLet $ABC$ be a triangle with incenter $I$. Let $D$ be a point on side $BC$ and let $\\omega_B$ and $\\omega_C$ be the incircles of $\\triangle ABD$ and $\\triangle ACD$, respectively. Suppose that $\\omega_B$ and $\\omega_C$ are tangent to segment $BC$ at points $E$ and $F$, respectively. Let $P$ be the intersection of segment $AD$ with the line joining the centers of $\\omega_B$ and $\\omega_C$. Let $X$ be the intersection point of lines $BI$ and $CP$ and let $Y$ be the intersection point of lines $CI$ and $BP$. Prove that lines $EX$ and $FY$ meet on the incircle of $\\triangle ABC$.\n"
@title "USA TSTST 2017 P5"
# Incircle contacts for two triangles with a common side
# Source: https://web.evanchen.cc/exams/TSTST-2017.pdf

A = (-2.75, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
w = incircle(A, B, C)
D = on(segment(B, C), 39/100)
ad = segment(A, D)
ω_B = incircle(A, B, D) [color=teal]
ω_C = incircle(A, C, D) [color=blue, label="ω_C"]
J = center(ω_B) [hidden]
K = center(ω_C) [hidden]
E = foot(J, B, C)
F = foot(K, B, C)
name = text(rotate(E, J, 180), "ω_B") [color=teal, label_angle=72, label_dist=15]
jk = segment(J, K) [color=gray, dash=dashed]
P = intersect(ad, line(J, K)) [label_angle=330, label_dist=16]
X = intersect(line(B, I), line(C, P))
Y = intersect(line(C, I), line(B, P))
bi = segment(B, I) [color=gray]
ci = segment(C, I) [color=gray]
cx = segment(C, X) [color=gray]
by = segment(B, Y) [color=gray]
ex = line(E, X) [color=purple]
fy = line(F, Y) [color=purple]
T = intersect(ex, fy) [label=""]

claim T on w
