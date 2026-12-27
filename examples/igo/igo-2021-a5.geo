@version 2
@writeup "## IGO 2021 Advanced P5\n\nGiven a triangle $ABC$ with incenter $I$. The incircle of triangle $ABC$ is tangent to $BC$ at $D$. Let $P$ and $Q$ be points on the side $BC$ such that $\\angle PAB = \\angle BCA$ and $\\angle QAC = \\angle ABC$, respectively. Let $K$ and $L$ be the incenter of triangles $ABP$ and $ACQ$, respectively. Prove that $AD$ is the Euler line of triangle $IKL$.\n\n(The Euler line of a triangle is the line going through the circumcenter and orthocenter of that triangle.)\n"
@title "IGO 2021 Advanced P5"
# The Euler line of a triangle formed by three incenters
# Keep both cuts inside BC and the Euler line defined.

B = (-4, 0)
C = (4, 0)
A = (-0.9, 4.9)
abc = polygon(A, B, C)
I = incenter(A, B, C)
w = incircle(A, B, C) [color=gray]
D = foot(I, line(B, C))
P = intersect(segment(B, C), circle(B, dist(B, A) * ratio(B, A, B, C)), along(+))
Q = intersect(segment(C, B), circle(C, dist(C, A) * ratio(C, A, B, C)), along(+))
ap = segment(A, P) [color=blue]
aq = segment(A, Q) [color=blue]
K = incenter(A, B, P)
L = incenter(A, C, Q)
ikl = polygon(I, K, L) [color=teal]
O = circumcenter(I, K, L)
H = orthocenter(I, K, L) [label_angle=205, label_dist=7]
ad = line(A, D) [color=purple]

claim on(O, ad)
claim on(H, ad)
