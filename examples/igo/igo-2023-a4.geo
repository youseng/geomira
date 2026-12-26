@version 2
@writeup "## IGO 2023 Advanced P4\n\nLet $ABC$ be a triangle with bisectors $BE$ and $CF$ meet at $I$. Let $D$ be the projection of $I$ on the $BC$. Let $M$ and $N$ be the orthocenters of triangles $AIF$ and $AIE$, respectively. Lines $EM$ and $FN$ meet at $P$. Let $X$ be the midpoint of $BC$. Let $Y$ be the point lying on the line $AD$ such that $XY \\perp IP$. Prove that line $AI$ bisects the segment $XY$.\n"
@title "IGO 2023 Advanced P4"
# Orthocenters of two triangles at the incenter

A = (-4, 7)
B = (-5, 0)
C = (5, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
E = intersect(line(B, I), segment(A, C))
F = intersect(line(C, I), segment(A, B))
be = segment(B, E) [color=teal]
cf = segment(C, F) [color=teal]
D = foot(I, B, C)
id = segment(I, D) [color=gray]
r = mark_right(I, D, B)
M = orthocenter(A, I, F)
N = orthocenter(A, I, E) [label_angle=120, label_dist=10]
em = segment(E, M) [color=blue]
fn = segment(F, N) [color=blue]
P = intersect(line(E, M), line(F, N))
X = midpoint(B, C)
ip = line(I, P) [color=gray, dash=dashed]
Y = intersect(line(A, D), perp(X, ip))
ay = segment(A, Y) [color=gray]
xy = segment(X, Y) [color=purple]
ai = line(A, I) [color=purple]

claim on(midpoint(X, Y), AI)
