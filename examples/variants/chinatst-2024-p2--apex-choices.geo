@version 2
@writeup "## China TST 2024 P2\n\nIn an acute triangle $ABC$, $\\angle A > \\angle B > \\angle C$. Triangles $AC_1B$ and $CB_1A$ are isosceles triangles such that triangles $AC_1B$ and $CB_1A$ are directly similar. Let the lines $BB_1$ and $CC_1$ intersect at $T$. Prove that if all the points mentioned are distinct, then $\\angle ATC$ is not a right angle.\n"
@title "China TST 2024 P2"
# Different apex choices
# Choose one layer at a time, keep the six points distinct and compare the angle at T for each set of equal sides.
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.1.2

A = (-1, 5.3)
B = (-4, 0)
C = (4.2, 0)
abc = polygon(A, B, C)
M = midpoint(A, B) [hidden]
@layer apex_middle [visible=true]
C_1 = on(line(M, rotate(A, M, 90)), 7/10) [color=blue, layers=apex_middle]
B_1 = spiral(C_1, A, B, C, A) [color=teal, layers=apex_middle]
acb = polygon(A, C_1, B) [color=blue, layers=apex_middle]
cba = polygon(C, B_1, A) [color=teal, layers=apex_middle]
u = mark_segment(A, C_1) [color=blue, layers=apex_middle]
v = mark_segment(C_1, B) [color=blue, layers=apex_middle]
w = mark_segment(C, B_1, 2) [color=teal, layers=apex_middle]
x = mark_segment(B_1, A, 2) [color=teal, layers=apex_middle]
T = intersect(line(B, B_1), line(C, C_1)) [color=purple, layers=apex_middle]
bb = segment(B, B_1) [layers=apex_middle]
cc = segment(C, C_1) [layers=apex_middle]
at = segment(A, T) [color=purple, layers=apex_middle]
α = mark_angle(A, T, C) [color=purple, layers=apex_middle]
θ_1 = angle(A, T, C) [hidden]

@layer apex_B [visible=false]
C_2 = on(circle(B, A), 5, 4) [color=blue, layers=apex_B]
B_2 = spiral(C_2, A, B, C, A) [color=teal, layers=apex_B]
acb_2 = polygon(A, C_2, B) [color=blue, layers=apex_B]
cba_2 = polygon(C, B_2, A) [color=teal, layers=apex_B]
u_2 = mark_segment(B, C_2) [color=blue, layers=apex_B]
v_2 = mark_segment(B, A) [color=blue, layers=apex_B]
w_2 = mark_segment(A, B_2, 2) [color=teal, layers=apex_B]
x_2 = mark_segment(A, C, 2) [color=teal, layers=apex_B]
T_2 = intersect(line(B, B_2), line(C, C_2)) [color=purple, layers=apex_B]
bb_2 = segment(B, B_2) [color=gray, layers=apex_B]
cc_2 = segment(C, C_2) [color=gray, layers=apex_B]
at_2 = segment(A, T_2) [color=purple, layers=apex_B]
α_2 = mark_angle(A, T_2, C) [color=purple, layers=apex_B]
θ_2 = angle(A, T_2, C) [hidden]

@layer apex_A [visible=false]
C_3 = on(circle(A, B), 3, 1) [color=blue, layers=apex_A]
B_3 = spiral(C_3, A, B, C, A) [color=teal, layers=apex_A]
acb_3 = polygon(A, C_3, B) [color=blue, layers=apex_A]
cba_3 = polygon(C, B_3, A) [color=teal, layers=apex_A]
u_3 = mark_segment(A, C_3) [color=blue, layers=apex_A]
v_3 = mark_segment(A, B) [color=blue, layers=apex_A]
w_3 = mark_segment(C, B_3, 2) [color=teal, layers=apex_A]
x_3 = mark_segment(C, A, 2) [color=teal, layers=apex_A]
T_3 = intersect(line(B, B_3), line(C, C_3)) [color=purple, layers=apex_A]
bb_3 = segment(B, B_3) [color=gray, layers=apex_A]
cc_3 = segment(C, C_3) [color=gray, layers=apex_A]
at_3 = segment(A, T_3) [color=purple, layers=apex_A]
α_3 = mark_angle(A, T_3, C) [color=purple, layers=apex_A]
θ_3 = angle(A, T_3, C) [hidden]
