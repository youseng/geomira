@version 2
@writeup "## USAMO 2016 P3\n\nLet $\\triangle ABC$ be an acute triangle, and let $I_B$, $I_C$, and $O$ denote its $B$-excenter, $C$-excenter, and circumcenter, respectively. Points $E$ and $Y$ are selected on $\\overline{AC}$ such that $\\angle ABY = \\angle CBY$ and $\\overline{BE}\\perp\\overline{AC}$. Similarly, points $F$ and $Z$ are selected on $\\overline{AB}$ such that $\\angle ACZ = \\angle BCZ$ and $\\overline{CF}\\perp\\overline{AB}$.\n\nLines $\\overleftrightarrow{I_BF}$ and $\\overleftrightarrow{I_CE}$ meet at $P$. Prove that $\\overline{PO}$ and $\\overline{YZ}$ are perpendicular.\n"
@title "USAMO 2016 P3"
# Two excenters, altitude feet and angle bisectors
# Source: https://artofproblemsolving.com/community/c5h1230491p6213572

A = (-2, 4.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I_B = excenter(B, C, A)
I_C = excenter(C, A, B)
O = circumcenter(A, B, C)
E = foot(B, A, C) [label_angle=290, label_dist=17]
Y = intersect(bisector(A, B, C), segment(A, C))
F = foot(C, A, B)
Z = intersect(bisector(A, C, B), segment(A, B))
be = segment(B, E) [color=gray, dash=dashed]
cf = segment(C, F) [color=gray, dash=dashed]
by = segment(B, Y) [color=gray]
cz = segment(C, Z) [color=gray]
l = segment(I_B, F) [color=teal]
m = line(I_C, E) [color=teal]
P = intersect(l, m)
po = segment(P, O) [color=purple]
yz = segment(Y, Z) [color=purple]
a = mark_right(B, E, C)
b = mark_right(C, F, A)

claim PO perpendicular YZ
