@version 2
@writeup "## IGO 2024 Advanced P5\n\nCyclic quadrilateral $ABCD$ with circumcircle $\\omega$ is given. Let $E$ be a fixed point on segment $AC$. $M$ is an arbitrary point on $\\omega$, lines $AM$ and $BD$ meet at a point $P$. $EP$ meets $AB$ and $AD$ at points $R$ and $Q$, respectively, $S$ is the intersection of $BQ,DR$ and lines $MS$ and $AC$ meet at a point $T$. Prove that as $M$ varies the circumcircle of triangle $\\bigtriangleup CMT$ passes through a fixed point other than $C$.\n"
@title "IGO 2024 Advanced P5"
# A variable secant and a family of circumcircles

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray, label="ω"]
A = on(ω, 127)
B = on(ω, 210)
C = on(ω, 304)
D = on(ω, 11)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
E = on(ac, 37/100)
M = on(ω, 45) [color=blue, label_angle=105, label_dist=11]
P = intersect(line(A, M), line(B, D))
ap = segment(A, P) [color=blue]
dp = segment(D, P) [color=gray, dash=dashed]
R = intersect(line(E, P), line(A, B))
Q = intersect(line(E, P), line(A, D))
rp = segment(R, P) [color=teal]
S = intersect(line(B, Q), line(D, R))
bq = segment(B, Q) [color=teal]
dr = segment(D, R) [color=teal]
T = intersect(line(M, S), line(A, C))
mt = segment(M, T) [color=blue]
v = circumcircle(C, M, T) [color=purple]
# Slide M on ω while keeping E fixed.
