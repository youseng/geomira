@version 2
@writeup "## Iran TST 2025 P5\n\nIn the scalene triangle $ABC$, the in-circle touches side $BC$ at the point $D$. The angle bisectors of $\\angle ABC$ and $\\angle ACB$ meet the circumcircle of the triangle at the points $T_B$ and $T_C$, respectively. Let $AX_B$ and $AX_C$ be diameters in the circumcircles of triangles $ACD$ and $ABD$, respectively. Prove that the triangles $BT_CX_C$ and $CT_BX_B$ are similar.\n"
@title "Iran TST 2025 P5"
# The antipodes of A in two circles
# Source: https://www.scribd.com/document/1045360268/IRN-Booklet-2025

# The similarity sends B to X_B, T_C to T_B and X_C to C.

# Exam 1, problem 5.

# 2025 Team Selection Test, p. 16.

B = (-4, 0)
C = (4, 0)
A = (-2.75, 5.75)
abc = polygon(A, B, C)

I = incenter(A, B, C) [hidden]
D = foot(I, line(B, C))
i = circle(I, D) [color=gray]
w = circumcircle(A, B, C) [color=purple]
T_B = intersect(line(B, I), w, other(B))
T_C = intersect(line(C, I), w, other(C))
bt = segment(B, T_B) [color=gray]
ct = segment(C, T_C) [color=gray]
u = circumcircle(A, C, D) [color=blue]
v = circumcircle(A, B, D) [color=teal]
X_B = reflect(A, center(u))
X_C = reflect(A, center(v))
ax_b = segment(A, X_B) [color=blue, dash=dashed]
ax_c = segment(A, X_C) [color=teal, dash=dashed]
btc = polygon(B, T_C, X_C) [color=teal]
ctb = polygon(C, T_B, X_B) [color=blue]

claim similar(B, T_C, X_C, X_B, T_B, C)
