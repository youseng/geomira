@version 2
@writeup "## China TST 2021 P20\n\nAs shown, acute triangle $ABC$ ($AB<AC$) has incenter $I$ and circumcircle $\\odot O$. Let $M$ and $N$ be the midpoints of arcs $BAC$ and $BC$, respectively. Point $D$ lies on arc $AC$ and satisfies $AD\\parallel BC$. The excircle of $\\triangle ABC$ lying inside $\\angle BAC$ is tangent to side $BC$ at $E$. Point $F$ lies inside $\\triangle ABC$ and satisfies $IF\\parallel BC$ and $\\angle BAF=\\angle CAE$. Let $R$ be the second intersection of line $NF$ with $\\odot O$, let lines $AF$ and $DI$ intersect at $K$, and let lines $AR$ and $IF$ intersect at $L$. Prove that $NK\\perp ML$.\n"
@title "China TST 2021 P20"
# An excircle contact and the midpoints of the two arcs between B and C
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=80
# Test 4, Day 1, Problem 2. English translation from Chinese.

# Retain an acute triangle with AB shorter than AC.

@layer excircle [visible=false]
O = (0, 0) [label_angle=265]
ω = circle(O, 5) [color=blue]
A = on(ω, 120)
B = on(ω, 201)
C = on(ω, 339)
abc = polygon(A, B, C)
I = incenter(A, B, C) [color=teal]
M = arc_midpoint(B, A, C)
N = reflect(M, O)
D = reflect(A, line(M, N))
ad = segment(A, D)
J = excenter(A, B, C) [hidden]
E = foot(J, B, C) [color=teal]
u = circle(J, E) [color=teal, dash=dashed, layers=excircle]
ae = segment(A, E) [color=teal, dash=dashed]
F = intersect(reflect(line(A, E), line(A, I)), parallel(I, line(B, C))) [color=teal, label_angle=43]
R = intersect(ω, line(N, F), other(N))
nr = segment(N, R)
K = intersect(line(A, F), line(D, I)) [color=purple]
ak = segment(A, K) [color=teal]
dk = segment(D, K)
L = intersect(line(A, R), line(I, F)) [color=purple]
al = segment(A, L)
il = segment(I, L) [color=teal]
nk = line(N, K) [color=purple, width=2]
ml = line(M, L) [color=purple, width=2]

claim NK ⟂ ML
