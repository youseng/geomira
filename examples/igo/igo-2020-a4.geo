@version 2
@writeup "## IGO 2020 Advanced P4\n\nConvex circumscribed quadrilateral $ABCD$ with incenter $I$ is given such that its incircle is tangent to $\\overline{AD},\\overline{DC},\\overline{CB},$ and $\\overline{BA}$ at $K$, $L$, $M$, and $N$. Lines $\\overline{AD}$ and $\\overline{BC}$ meet at $E$ and lines $\\overline{AB}$ and $\\overline{CD}$ meet at $F$. Let $\\overline{KM}$ intersects $\\overline{AB}$ and $\\overline{CD}$ at $X$ and $Y$, respectively. Let $\\overline{LN}$ intersects $\\overline{AD}$ and $\\overline{BC}$ at $Z$ and $T$, respectively. Prove that the circumcircle of triangle $\\triangle XFY$ and the circle with diameter $EI$ are tangent if and only if the circumcircle of triangle $\\triangle TEZ$ and the circle with diameter $FI$ are tangent.\n"
@title "IGO 2020 Advanced P4"
# Opposite contact chords in a circumscribed quadrilateral

I = (0, 0) [label_angle=20, label_dist=10]
w = circle(I, 3) [color=gray]
K = on(w, 180)
L = on(w, 230)
M = on(w, 315) [label_angle=15, label_dist=17]
N = on(w, 85) [label_angle=39, label_dist=14]
ad = tangent(K, w) [color=gray]
cd = tangent(L, w) [color=gray]
bc = tangent(M, w) [color=gray]
ab = tangent(N, w) [color=gray]
A = intersect(ad, ab)
B = intersect(ab, bc)
C = intersect(bc, cd)
D = intersect(cd, ad) [label_angle=210]
quad = polygon(A, B, C, D)
E = intersect(ad, bc) [label_angle=305, label_dist=11]
F = intersect(ab, cd) [label_angle=110, label_dist=12]
km = line(K, M) [color=gray, dash=dashed]
ln = line(L, N) [color=gray, dash=dashed]
X = intersect(km, ab)
Y = intersect(km, cd)
Z = intersect(ln, ad)
T = intersect(ln, bc)
u = circumcircle(X, F, Y) [color=teal]
g = diameter_circle(E, I) [color=teal, dash=dashed]
v = circumcircle(T, E, Z) [color=purple]
h = diameter_circle(F, I) [color=purple, dash=dashed]
# Slide any contact point to vary the quadrilateral.
