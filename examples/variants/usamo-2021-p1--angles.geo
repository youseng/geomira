@version 2
@writeup "## USAMO 2021 P1\n\nRectangles $BCC_1B_2$, $CAA_1C_2$, and $ABB_1A_2$ are erected outside an acute triangle $ABC$. Suppose that\n\n$$\n\\angle BC_1C + \\angle CA_1A + \\angle AB_1B = 180^\\circ.\n$$\n\nProve that lines $B_1C_2$, $C_1A_2$, and $A_1B_2$ are concurrent.\n"
@title "USAMO 2021 P1"
# All rectangle angles
# Choose 0° < α < 90° and 0 < t₀ < 1. Keep ABC counterclockwise and acute. All three positive heights then follow from the angle sum.
# Source: https://web.evanchen.cc/exams/USAMO-2021-notes.pdf#page=2

A = (-2.25, 5.5)
B = (-4, 0)
C = (4, 0)
α = param(0, 90, 69)
t_0 = param(0, 1, 28/69)
β = 90 - t_0*α
γ = 180 - α - β
C_1 = rotate(divide(C, B, cos(α)/sin(α)), C, 90)
B_2 = translate(B, C, C_1)
A_1 = rotate(divide(A, C, cos(β)/sin(β)), A, 90)
C_2 = translate(C, A, A_1)
B_1 = rotate(divide(B, A, cos(γ)/sin(γ)), B, 90)
A_2 = translate(A, B, B_1)
u = polygon(B, C, C_1, B_2) [color=blue]
v = polygon(C, A, A_1, C_2) [color=blue]
w = polygon(A, B, B_1, A_2) [color=blue]
abc = polygon(A, B, C)
bc = segment(B, C_1) [color=gray, dash=dashed]
ca = segment(C, A_1) [color=gray, dash=dashed]
ab = segment(A, B_1) [color=gray, dash=dashed]
a = mark_angle(B, C_1, C) [color=teal]
b = mark_angle(C, A_1, A) [color=teal]
c = mark_angle(A, B_1, B) [color=teal]
l = line(B_1, C_2) [color=purple]
m = line(C_1, A_2) [color=purple]
n = line(A_1, B_2) [color=purple]
T = intersect(l, m) [label=""]

claim l, m, n concurrent
