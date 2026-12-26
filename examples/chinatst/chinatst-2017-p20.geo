@version 2
@writeup "## China TST 2017 P20\n\nIn $\\triangle ABC$, the excircle of $A$ is tangent to segment $BC$, line $AB$ and line $AC$ at $E,D,F$, respectively. $EZ$ is a diameter of the circle. $B_1$ and $C_1$ are on $DF$, and $BB_1\\perp BC$, $CC_1\\perp BC$. Lines $ZB_1,ZC_1$ intersect $BC$ at $X,Y$, respectively. Line $EZ$ and line $DF$ intersect at $H$, and $ZK$ is perpendicular to $FD$ at $K$. If $H$ is the orthocenter of $\\triangle XYZ$, prove that $H,K,X,Y$ are concyclic.\n"
@title "China TST 2017 P20"
# An A-excircle and the orthocenter of a second triangle
# Source: https://artofproblemsolving.com/community/c6h1409467p7910813
# Test 4, Day 1, Problem 2.

E = (0, 0)
J = (0, -3.5) [hidden]
ω = circle(J, E) [color=blue]
Z = reflect(E, J)
ez = segment(E, Z) [color=blue]
p = param(0.515, 0.585, 0.576)
s = (1+p) * sqrt((3-p)/(2+p))
b = (s + sqrt(s*s - 4*p))/2
c = (s - sqrt(s*s - 4*p))/2
B = homothety(rotate(J, E, -90), E, b)
C = homothety(rotate(J, E, 90), E, c) [label_angle=75]
D = tangent_point(B, ω, far_from(E)) [color=blue]
F = tangent_point(C, ω, far_from(E)) [color=blue]
A = intersect(line(B, D), line(C, F))
ad = segment(A, D)
af = segment(A, F)
df = segment(D, F) [color=teal, width=2]
g = line(B, C) [hidden]
B_1 = intersect(perp(B, g), line(D, F)) [color=teal, label_angle=280, label_dist=11]
C_1 = intersect(perp(C, g), line(D, F)) [color=teal, label_angle=290, label_dist=11]
bb = segment(B, B_1) [color=teal]
cc = segment(C, C_1) [color=teal]
X = intersect(g, line(Z, B_1))
Y = intersect(g, line(Z, C_1))
xy = segment(X, Y)
xz = segment(X, Z)
yz = segment(Y, Z)
H = intersect(line(E, Z), line(D, F)) [color=purple, label_angle=45]
K = foot(Z, D, F) [color=purple, label_angle=145]
zk = segment(Z, K) [color=purple]

claim HKXY cyclic
