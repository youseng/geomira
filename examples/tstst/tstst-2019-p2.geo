@version 2
@writeup "## USA TSTST 2019 P2\n\nLet $ABC$ be an acute triangle with circumcircle $\\Omega$ and orthocenter $H$. Points $D$ and $E$ lie on segments $AB$ and $AC$ respectively, such that $AD=AE$. The lines through $B$ and $C$ parallel to $\\overline{DE}$ intersect $\\Omega$ again at $P$ and $Q$, respectively. Denote by $\\omega$ the circumcircle of $\\triangle ADE$.\n\n(a) Show that lines $PE$ and $QD$ meet on $\\omega$.\n\n(b) Prove that if $\\omega$ passes through $H$, then lines $PD$ and $QE$ meet on $\\omega$ as well.\n"
@title "USA TSTST 2019 P2"
# Two pairs of intersections from equal segments
# Source: https://web.evanchen.cc/exams/TSTST-2019.pdf

# Enable general_a in Layers to vary D₁ while AD₁ is at most AC. Chords DE and D₁E₁ are parallel so P,Q are shared. Part (b) keeps its own circle.

A = (-1.75, 7.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=gray, label="Ω"]
H = orthocenter(A, B, C)
U = intersect(bisector(B, A, C), perp_bisector(A, H)) [hidden]
ω = circle(U, A) [color=teal, label="ω"]
D = intersect(ω, line(A, B), other(A))
E = intersect(ω, line(A, C), other(A))
de = segment(D, E)
P = intersect(parallel(B, line(D, E)), Ω, other(B))
Q = intersect(parallel(C, line(D, E)), Ω, other(C))
bp = segment(B, P) [color=gray]
cq = segment(C, Q) [color=gray]
pe = line(P, E) [color=blue]
qd = line(Q, D) [color=blue]
X = intersect(pe, qd) [label=""]
pd = line(P, D) [color=purple]
qe = line(Q, E) [color=purple]
Y = intersect(pd, qe) [label=""]

claim X on ω
claim Y on ω
@layer general_a [visible=false]
D_1 = on(segment(A, B), 1/3) [color=teal, layers=general_a]
E_1 = intersect(segment(A, C), circle(A, D_1), near(C)) [color=teal, layers=general_a]
omega_1 = circumcircle(A, D_1, E_1) [color=teal, layers=general_a]
de_1 = segment(D_1, E_1) [color=teal, layers=general_a]
pe_1 = line(P, E_1) [color=teal, layers=general_a]
qd_1 = line(Q, D_1) [color=teal, layers=general_a]
X_1 = intersect(pe_1, qd_1) [color=teal, layers=general_a]
claim X_1 on omega_1
