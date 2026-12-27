@version 2
@writeup "## USA TSTST 2020 P6\n\nLet $A, B, C, D$ be four points such that no three are collinear and $D$ is not the orthocenter of triangle $ABC$. Let $P, Q, R$ be the orthocenters of $\\triangle BCD, \\triangle CAD$, $\\triangle ABD$, respectively. Suppose that lines $AP, BQ, CR$ are pairwise distinct and are concurrent. Show that the four points $A, B, C, D$ lie on a circle.\n"
@title "USA TSTST 2020 P6"
# Concurrent family
# Drag D on this derived locus, keeping D distinct from H and the three lines distinct.
# Source: https://web.evanchen.cc/exams/TSTST-2020.pdf

A = (-2.6, 4.2) [label_angle=128, label_dist=19]
B = (-4, 0) [label_angle=185, label_dist=20]
C = (4, 0)
H = orthocenter(A, B, C) [hidden]
B_0 = translate(B, H, A) [hidden]
D = on(diameter_circle(B_0, C), -1, 2)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = orthocenter(B, C, D)
Q = orthocenter(C, A, D)
R = orthocenter(A, B, D)
ap = segment(A, P) [color=teal]
bq = segment(B, Q) [color=teal]
cr = segment(C, R) [color=teal]
T = intersect(line(A, P), line(B, Q)) [label=""]

claim concurrent(line(A, P), line(B, Q), line(C, R))
claim ABCD cyclic
