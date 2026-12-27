@version 2
@writeup "## CMO 2016 P2\n\nIn a convex quadrilateral $ABCD$, the points $K,L,M,N$ lie on sides $AB,BC,CD,DA$, respectively, and satisfy\n\n$$\\frac{AK}{KB}=\\frac{DA}{BC},\\quad \\frac{BL}{LC}=\\frac{AB}{CD},\\quad \\frac{CM}{MD}=\\frac{BC}{DA},\\quad \\frac{DN}{NA}=\\frac{CD}{AB}.$$\n\nExtend $AB$ and $DC$ to meet at $E$, and extend $AD$ and $BC$ to meet at $F$. The incircle of $\\triangle AEF$ touches sides $AE$ and $AF$ at $S$ and $T$, respectively. The incircle of $\\triangle CEF$ touches sides $CE$ and $CF$ at $U$ and $V$, respectively. Prove that if $K,L,M,N$ are concyclic, then $S,T,U,V$ are concyclic.\n"
@title "CMO 2016 P2"
# Four division points and four points of tangency
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=58
# 31st CMO, held in 2015. English translation from Chinese.

# The unlabeled turquoise point J slides inside XI. Check convexity, all extension orders and cyclicity of KLMN after moving it.

@layer incircles
A = (-2.2, 4.3)
E = (-5, -2)
F = (5, -2)
I = incenter(A, E, F) [hidden]
X = foot(I, E, F) [hidden]
J = on(segment(X, I), 16/25) [label="", color=teal, layers=incircles]
C = intersect(reflect(line(E, F), line(E, J)), reflect(line(E, F), line(F, J))) [label_angle=0]
B = intersect(line(A, E), line(C, F))
D = intersect(line(A, F), line(C, E))
a = dist(A, B)
b = dist(B, C)
c = dist(C, D)
d = dist(D, A)
K = divide(A, B, d/(b+d)) [color=blue]
L = divide(B, C, a/(a+c)) [color=blue]
M = divide(C, D, b/(b+d)) [color=blue]
N = divide(D, A, c/(a+c)) [color=blue]
p = polygon(A, B, C, D)
be = segment(B, E) [color=gray]
df = segment(D, F) [color=gray]
ce = segment(C, E) [color=gray]
cf = segment(C, F) [color=gray]
ef = segment(E, F) [color=gray]
k = circumcircle(K, L, M) [color=blue, width=1.8]
u = incircle(A, E, F) [color=teal, layers=incircles]
v = incircle(C, E, F) [color=teal, layers=incircles]
S = foot(I, A, E) [color=purple]
T = foot(I, A, F) [color=purple]
U = foot(J, C, E) [color=purple, label_angle=270]
V = foot(J, C, F) [color=purple]
w = circumcircle(S, T, U) [color=purple, dash=dashed]

claim STUV cyclic
