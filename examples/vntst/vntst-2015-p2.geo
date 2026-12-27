@version 2
@writeup "## Vietnam TST 2015 P2\n\nLet $(O)$ be a circle with a fixed chord $BC$ which is not a diameter. Let $A$ move on the major arc $BC$ such that triangle $ABC$ is acute and $AB<AC$. Let $I$, $H$ be the midpoint of $BC$ and the orthocenter of triangle $ABC$, respectively. The ray $IH$ meets the circle $(O)$ at $K$, the line $AH$ meets the line $BC$ at $D$, and the line $KD$ meets the circle $(O)$ again at $M$. The line through $M$ perpendicular to the line $BC$ meets $AI$ at $N$.\n\na) Prove that the point $N$ always lies on a fixed circle as $A$ varies.\n\nb) The circle tangent to $AK$ at $A$ and passing through $N$ meets $AB$, $AC$ at $P$, $Q$, respectively. Let $J$ be the midpoint of $PQ$. Prove that the line $AJ$ always passes through a fixed point.\n"
@title "Vietnam TST 2015 P2"
# An altitude, a moving vertex and a tangent circle
# Source: https://o2.edu.vn/wp-content/uploads/2020/08/Epsilon_No2.pdf#page=97

# Hold B, C and O fixed while varying A for the fixed-point assertions.

# English translation of the Vietnamese text.

B = (-4, 0)
C = (4, 0)
O = on(perp_bisector(B, C), 7/32)
w = circle(O, B) [color=gray]
A = on(w, 124)
abc = polygon(A, B, C)
I = midpoint(B, C)
H = orthocenter(A, B, C)
K = intersect(ray(I, H), w, near(H))
D = foot(A, B, C)
M = intersect(line(K, D), w, other(K))
N = intersect(perp(M, line(B, C)), line(A, I)) [label_angle=210, label_dist=7]
ik = segment(I, K) [color=gray]
ad = segment(A, D) [color=gray]
km = segment(K, M) [color=gray]
ai = segment(A, I) [color=blue]
mn = segment(M, N) [color=blue]
ak = segment(A, K) [color=teal]
S = intersect(perp(A, line(A, K)), perp_bisector(A, N)) [hidden]
v = circle(S, A) [color=teal]
P = intersect(line(A, B), v, other(A))
Q = intersect(line(A, C), v, other(A))
pq = segment(P, Q) [color=teal]
J = midpoint(P, Q)
aj = line(A, J) [color=purple]
