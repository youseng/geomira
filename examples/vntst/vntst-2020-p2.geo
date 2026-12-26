@version 2
@writeup "## Vietnam TST 2020 P2\n\nIn acute $\\triangle ABC$, $O$ is the circumcenter, $I$ is the incenter. The incircle touches $BC,CA,AB$ at $D,E,F$. And the points $K,M,N$ are the midpoints of $BC,CA,AB$ respectively.\n\na) Prove that the lines passing through $D,E,F$ in parallel with $IK,IM,IN$ respectively are concurrent.\n\nb) Points $T,P,Q$ are the middle points of the major arc $BC,CA,AB$ on $\\odot ABC$. Prove that the lines passing through $D,E,F$ in parallel with $IT,IP,IQ$ respectively are concurrent.\n"
@title "Vietnam TST 2020 P2"
# Incircle contacts and parallels through them
# Source: https://artofproblemsolving.com/community/c6h2164996p16075372

# In Layers, switch between part_a and part_b for the two figures.
@layer part_a
@layer part_b [visible=false]

B = (-4, 0)
C = (4, 0)
A = (-0.875, 4.5)
abc = polygon(A, B, C)

O = circumcenter(A, B, C)
I = incenter(A, B, C)
u = circle(I, foot(I, line(B, C))) [color=gray]
D = foot(I, line(B, C)) [label_angle=225]
E = foot(I, line(C, A))
F = foot(I, line(A, B))
K = midpoint(B, C) [layers=part_a]
M = midpoint(C, A) [layers=part_a]
N = midpoint(A, B) [layers=part_a]
ik = segment(I, K) [color=blue, dash=dashed, layers=part_a]
im = segment(I, M) [color=teal, dash=dashed, layers=part_a]
in = segment(I, N) [color=purple, dash=dashed, layers=part_a]
d = parallel(D, line(I, K)) [color=blue, layers=part_a]
e = parallel(E, line(I, M)) [color=teal, layers=part_a]
f = parallel(F, line(I, N)) [color=purple, layers=part_a]
X = intersect(d, e) [color=purple, label="", layers=part_a]
w = circle(O, A) [color=gray, layers=part_b]
T = intersect(perp_bisector(B, C), w, same_side(A, line(B, C))) [layers=part_b]
P = intersect(perp_bisector(C, A), w, same_side(B, line(C, A))) [layers=part_b]
Q = intersect(perp_bisector(A, B), w, same_side(C, line(A, B))) [layers=part_b]
it = segment(I, T) [color=blue, dash=dashed, layers=part_b]
ip = segment(I, P) [color=teal, dash=dashed, layers=part_b]
iq = segment(I, Q) [color=purple, dash=dashed, layers=part_b]
d' = parallel(D, line(I, T)) [color=blue, layers=part_b]
e' = parallel(E, line(I, P)) [color=teal, layers=part_b]
f' = parallel(F, line(I, Q)) [color=purple, layers=part_b]
Y = intersect(d', e') [color=purple, label="", layers=part_b]
