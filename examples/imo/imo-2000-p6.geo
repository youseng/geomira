@version 2
@writeup "## IMO 2000 P6\n\n$A_1A_2A_3$ is an acute-angled triangle. The foot of the altitude from $A_i$ is $K_i$ and the incircle touches the side opposite $A_i$ at $L_i$. The line $K_1K_2$ is reflected in the line $L_1L_2$. Similarly, the line $K_2K_3$ is reflected in $L_2L_3$ and $K_3K_1$ is reflected in $L_3L_1$. Show that the three new lines form a triangle with vertices on the incircle.\n"
@title "IMO 2000 P6"
# Reflected sides of the orthic triangle

A_1 = (-3.25, 5.25)
A_2 = (-4, 0)
A_3 = (4, 0)
a = polygon(A_1, A_2, A_3)
K_1 = foot(A_1, A_2, A_3)
K_2 = foot(A_2, A_3, A_1)
K_3 = foot(A_3, A_1, A_2)
k = polygon(K_1, K_2, K_3) [color=gray, dash=dashed]
ω = incircle(A_1, A_2, A_3) [color=teal]
L_1 = foot(center(ω), A_2, A_3)
L_2 = foot(center(ω), A_3, A_1)
L_3 = foot(center(ω), A_1, A_2)
m = polygon(L_1, L_2, L_3) [color=teal, dash=dashed]

l_1 = reflect(line(K_2, K_3), line(L_2, L_3)) [hidden]
l_2 = reflect(line(K_3, K_1), line(L_3, L_1)) [hidden]
l_3 = reflect(line(K_1, K_2), line(L_1, L_2)) [hidden]
X = intersect(l_2, l_3)
Y = intersect(l_3, l_1)
Z = intersect(l_1, l_2) [label_angle=155, label_dist=15]
xyz = polygon(X, Y, Z) [color=blue]

claim X on ω
claim Y on ω
claim Z on ω
