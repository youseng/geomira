@version 2
@writeup "## Iran TST 2019 P8\n\nGiven a triangle $ABC$ with $\\angle A=60^\\circ$. Construct equilateral triangles $ABK,ACL$ outside of $ABC$ (Points $K,C$ lie on opposite sides of $AB$ and points $L,B$ lie on opposite sides of $AC$). Let $T,S$ and $R$ be the intersection of $BL,CK$, $AB,CK$ and $AC,BL$, respectively. Prove that radical center of circumcircle of triangles $KSB,BTC$ and $LRC$ lies on the median of $A$.\n"
@title "Iran TST 2019 P8"
# Equilateral triangles and a radical center
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 1, problem 2.

# 2019 Team Selection Test, p. 14.

A = (0, 4)
B = (-4, -3)
C = on(ray(A, rotate(B, A, 60)), 3/4)
abc = polygon(A, B, C)
K = rotate(B, A, -60)
L = rotate(C, A, 60)
ak = segment(A, K)
bk = segment(B, K)
al = segment(A, L)
cl = segment(C, L)
bl = segment(B, L) [color=gray]
ck = segment(C, K) [color=gray]
T = intersect(bl, ck)
S = intersect(line(A, B), ck) [label_angle=200, label_dist=13]
R = intersect(line(A, C), bl)
u = circumcircle(K, S, B) [color=teal]
v = circumcircle(B, T, C) [color=blue]
w = circumcircle(L, R, C) [color=purple]
P = intersect(radical_axis(u, v), radical_axis(v, w)) [label="", color=purple]
M = midpoint(B, C) [label=""]
am = segment(A, M) [color=purple]
bp = segment(B, P) [color=teal, dash=dashed]
cp = segment(C, P) [color=blue, dash=dashed]

claim AMP collinear
