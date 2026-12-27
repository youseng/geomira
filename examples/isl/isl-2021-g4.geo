@version 2
@writeup "## ISL 2021 G4\n\nLet $ABCD$ be a quadrilateral inscribed in a circle $\\Omega$. Let the tangent to $\\Omega$ at $D$ intersect the rays $BA$ and $BC$ at points $E$ and $F$, respectively. A point $T$ is chosen inside the triangle $ABC$ so that $TE\\parallel CD$ and $TF\\parallel AD$. Let $K\\ne D$ be a point on the segment $DF$ such that $TD=TK$.\n\nProve that the lines $AC$, $DT$ and $BK$ intersect at one point.\n"
@title "ISL 2021 G4"
# Parallels from a tangent to a cyclic quadrilateral

O = (0, 0) [hidden]
Ω = circle(O, 5) [color=blue, label="Ω"]
A = on(Ω, 158)
B = on(Ω, 221)
C = on(Ω, 34)
D = on(Ω, 90)
q = polygon(A, B, C, D)
m = tangent(D, Ω) [color=gray]
E = intersect(m, ray(B, A))
F = intersect(m, ray(B, C))
T = intersect(parallel(E, line(C, D)), parallel(F, line(A, D)))
K = intersect(segment(D, F), circle(T, D), other(D))
s_1 = segment(A, E) [color=teal]
s_2 = segment(C, F) [color=teal]
s_3 = segment(T, E) [color=teal]
s_4 = segment(T, F) [color=teal]
s_5 = segment(T, K) [color=teal]
x = line(A, C) [color=gray]
y = line(D, T) [color=purple]
z = line(B, K) [color=purple]

claim AC, DT, BK concurrent
