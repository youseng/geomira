@version 2
@writeup "## IMO 1969 P4\n\nA semicircular arc $\\gamma$ is drawn on $AB$ as diameter. $C$ is a point on $\\gamma$ other than $A$ and $B$, and $D$ is the foot of the perpendicular from $C$ to $AB$. We consider three circles, $\\gamma_1,\\gamma_2,\\gamma_3$, all tangent to the line $AB$. Of these, $\\gamma_1$ is inscribed in $\\triangle ABC$, while $\\gamma_2$ and $\\gamma_3$ are both tangent to $CD$ and to $\\gamma$, one on each side of $CD$. Prove that $\\gamma_1,\\gamma_2$ and $\\gamma_3$ have a second tangent in common.\n"
@title "IMO 1969 P4"
# Three circles tangent to a diameter

A = (-5, -2)
B = (5, -2)
O = midpoint(A, B) [hidden]
γ = arc(B, rotate(B, O, 90), A) [label="γ", color=blue, label_angle=45, label_dist=14]
C = on(γ, 116)
abc = polygon(A, B, C)
D = foot(C, A, B)
cd = segment(C, D)
m = mark_right(C, D, B)
I = incenter(A, B, C) [hidden]
γ_1 = incircle(A, B, C) [color=purple, width=2]
T_2 = intersect(line(A, B), circle(B, C), along(-)) [hidden]
T_3 = intersect(line(A, B), circle(A, C), along(+)) [hidden]
I_2 = rotate(D, T_2, 90) [hidden]
I_3 = rotate(D, T_3, -90) [hidden]
γ_2 = circle(I_2, T_2) [color=teal]
γ_3 = circle(I_3, T_3) [color=teal]
l_1 = text(divide(I, foot(I, A, B), 3/4), "γ_1") [color=purple, label_dist=0]
l_2 = text(divide(I_2, rotate(T_2, I_2, -45), 1/2), "γ_2") [color=teal, label_dist=0]
l_3 = text(divide(I_3, rotate(T_3, I_3, 45), 1/2), "γ_3") [color=teal, label_dist=0]
t = tangent(γ_2, γ_3, along(-), orient(+)) [hidden]
s = segment(foot(I_2, t), foot(I_3, t)) [color=gray, dash=dashed]

claim tangent(t, γ_1)
