@version 2
@writeup "## USA TSTST 2022 P7\n\nLet $ABCD$ be a parallelogram. Point $E$ lies on segment $CD$ such that\n\n$$\n2 \\angle AEB=\\angle ADB+\\angle ACB,\n$$\n\nand point $F$ lies on segment $B C$ such that\n\n$$\n2 \\angle DFA=\\angle DCA+\\angle DBA.\n$$\n\nLet $K$ be the circumcenter of triangle $A B D$. Prove that $K E=K F$.\n"
@title "USA TSTST 2022 P7"
# Two angle averages in a parallelogram
# Source: https://web.evanchen.cc/exams/TSTST-2022.pdf

# Use the displayed counterclockwise order. Reverse both turn signs if the order is reversed.

A = (-4, 0)
B = (4, 0)
D = (0.5, 7.75)
C = translate(D, A, B)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray, dash=dashed]
bd = segment(B, D) [color=gray, dash=dashed]
α = (angle(A, D, B)+angle(A, C, B))/2
β = (angle(D, C, A)+angle(D, B, A))/2
U = intersect(perp_bisector(A, B), rotate(line(A, B), A, 90 - α)) [hidden]
V = intersect(perp_bisector(D, A), rotate(line(D, A), D, 90 - β)) [hidden]
E = intersect(circle(U, A), segment(C, D), near(C))
F = intersect(circle(V, D), segment(B, C), near(B))
ae = segment(A, E) [color=teal]
be = segment(B, E) [color=teal]
df = segment(D, F) [color=blue]
af = segment(A, F) [color=blue]
K = circumcenter(A, B, D)
ke = segment(K, E) [color=purple]
kf = segment(K, F) [color=purple]

claim KE = KF
