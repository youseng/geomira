@version 2
@writeup "## IMO 1970 P1\n\nLet $M$ be a point on the side $AB$ of $\\triangle ABC$. Let $r_1,r_2$ and $r$ be the radii of the inscribed circles of triangles $AMC,BMC$ and $ABC$. Let $q_1,q_2$ and $q$ be the radii of the escribed circles of the same triangles that lie in the angle $ACB$. Prove that\n\n$$\\frac{r_1}{q_1}\\cdot\\frac{r_2}{q_2}=\\frac{r}{q}.$$\n"
@title "IMO 1970 P1"
# Inradii and exradii for three triangles

# Toggle the three pairs of circles separately in Layers.
@layer abc
@layer amc
@layer bmc
A = (0, -4) [label_angle=263]
B = (0, 4) [label_angle=97]
C = (-8.3, 0.5) [label_angle=180]
M = on(segment(A, B), 3/5) [label_angle=304, label_dist=3]
p = polygon(A, B, C)
cm = segment(C, M)

I = incenter(C, A, B) [label="", width=2, color=blue, layers=abc]
J = excenter(C, A, B) [label="", width=2, color=blue, layers=abc]
u = incircle(C, A, B) [color=blue, width=1.7, layers=abc]
v = excircle(C, A, B) [color=blue, width=1.7, layers=abc]
R = reflect(foot(I, A, B), I) [hidden]
Q = reflect(foot(J, A, B), J) [hidden]
s_r = segment(I, R) [color=blue, label="r", label_angle=245, label_dist=10, layers=abc]
s_q = segment(J, Q) [color=blue, label="q", label_angle=90, layers=abc]
e_a = segment(A, foot(J, C, A)) [color=gray, dash=dashed]
e_b = segment(B, foot(J, C, B)) [color=gray, dash=dashed]

I_1 = incenter(C, A, M) [label="", width=2, color=teal, layers=amc]
J_1 = excenter(C, A, M) [label="", width=2, color=teal, layers=amc]
u_1 = incircle(C, A, M) [color=teal, layers=amc]
v_1 = excircle(C, A, M) [color=teal, layers=amc]
R_1 = reflect(foot(I_1, A, B), I_1) [hidden]
Q_1 = reflect(foot(J_1, A, B), J_1) [hidden]
s_1 = segment(I_1, R_1) [color=teal, label="r_1", label_angle=33, label_dist=7, layers=amc]
s_2 = segment(J_1, Q_1) [color=teal, label="q_1", label_angle=90, layers=amc]
e_1 = segment(M, foot(J_1, C, M)) [color=gray, dash=dashed, layers=amc]

I_2 = incenter(C, B, M) [label="", width=2, color=purple, layers=bmc]
J_2 = excenter(C, B, M) [label="", width=2, color=purple, layers=bmc]
u_2 = incircle(C, B, M) [color=purple, layers=bmc]
v_2 = excircle(C, B, M) [color=purple, layers=bmc]
R_2 = reflect(foot(I_2, A, B), I_2) [hidden]
Q_2 = reflect(foot(J_2, A, B), J_2) [hidden]
s_3 = segment(I_2, R_2) [color=purple, label="r_2", label_angle=290, label_dist=2, layers=bmc]
s_4 = segment(J_2, Q_2) [color=purple, label="q_2", label_angle=90, label_dist=6, layers=bmc]
e_2 = segment(M, foot(J_2, C, M)) [color=gray, dash=dashed, layers=bmc]

claim dist(I_1, R_1)·dist(I_2, R_2) = dist(J_1, Q_1)·dist(J_2, homothety(Q_2, J_2, dist(I, R)/dist(J, Q)))
