@version 1
@viewport 0.5 0.45 320
@title "Move A on the ratio and concurrency loci"
# Move A such that 3MJ = KJ and L lies on circle TAD
C = (0, 0)
B = (1, 0)
A = (0.18, 0.88)
I = incenter(A,B,C)
w = circle(A,B,C) [color=blue]
O = center(w) [hidden]
E = foot(I,line(C,B)) [hidden]
Q = foot(O,line(C,I)) [hidden]
s = dist(I,E) / dist(C,I)
c = dist(C,E) / dist(C,I)
k = 2 * (dist(C,Q) - radius(w) * s) / (c * c)
S = on(line(C,I), k / dist(C,I)) [hidden]
T = on(line(O,S), radius(w) / dist(O,S))
D = foot(S,line(A,C))
M = other(line(T,D),w,T)
F = intersect(line(T,D),line(A,I))
G = intersect(line(T,I),line(A,B))
v = circle(M,D,I)
K = other(line(T,I),v,I)
H = intersect(circle(F,G),circle(T,A,K),inside(v))
J = other(line(M,K),circle(G,H,K),K)
L = intersect(line(G,J),line(A,K))
ab = segment(A,B)
bc = segment(B,C)
ca = segment(C,A)
gamma = circle(S,D) [color=teal]
td = line(T,D) [dash=dashed, opacity=0.45]
ti = line(T,I) [dash=dashed, opacity=0.45]
ak = line(A,K) [dash=dashed, opacity=0.45]
gj = line(G,J) [dash=dashed, opacity=0.45]
# LJ = 30 sets the length unit after solving for the triangle's shape.
scaled_ik = 30 * dist(I,K) / dist(L,J)
ik_squared = scaled_ik * scaled_ik
assume acute(A,B,C)
assume MT > 0
assume IK > 0
assume KJ > 0
