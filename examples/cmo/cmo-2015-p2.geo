@version 2
@writeup "## CMO 2015 P2\n\nAs shown in the figure, let $A,B,D,E,F,C$ be six points in this order on a circle, with $AB=AC$. Lines $AD$ and $BE$ meet at $P$, lines $AF$ and $CE$ at $R$, lines $BF$ and $CD$ at $Q$, lines $AD$ and $BF$ at $S$, and lines $AF$ and $CD$ at $T$. Point $K$ lies on segment $ST$ such that $\\angle SKQ=\\angle ACE$. Prove that\n\n$$\\frac{SK}{KT}=\\frac{PQ}{QR}.$$\n"
@title "CMO 2015 P2"
# A ratio on two transversals of an inscribed hexagon
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=56
# 30th CMO, held in 2014. Day 1, Problem 2. English translation from Chinese.

O = (0, 0) [hidden]
γ = circle(O, 5) [color=blue]
A = on(γ, 90)
B = on(γ, 144)
C = reflect(B, line(A, O))
D = on(γ, 218)
E = on(γ, 257)
F = on(γ, 300)
ab = segment(A, B)
ac = segment(A, C)
ad = segment(A, D)
be = segment(B, E)
af = segment(A, F)
ce = segment(C, E)
bf = segment(B, F)
cd = segment(C, D)
P = intersect(ad, be) [color=teal, label_angle=180]
R = intersect(af, ce) [color=teal]
Q = intersect(bf, cd) [color=teal]
S = intersect(ad, bf)
T = intersect(af, cd)
st = segment(S, T) [color=purple, width=2]
g = rotate(parallel(Q, line(S, T)), Q, angle(A, C, E)) [hidden]
K = intersect(g, st) [color=purple]
qk = segment(Q, K) [color=purple]
m = mark_angle(S, K, Q) [color=purple]
n = mark_angle(A, C, E) [color=purple]

claim SK·QR = KT·PQ
