@version 2
@writeup "## IMO 2023 P6\n\nInside an equilateral triangle $ABC$, choose $A_1$, $B_1$ and $C_1$ with $BA_1=A_1C$, $CB_1=B_1A$ and $AC_1=C_1B$. Their angles satisfy\n\n$$\n\\angle BA_1C+\\angle CB_1A+\\angle AC_1B=480^\\circ.\n$$\n\nDefine $A_2=BC_1\\cap CB_1$, $B_2=CA_1\\cap AC_1$ and $C_2=AB_1\\cap BA_1$.\n\nSuppose $A_1B_1C_1$ is scalene, meaning its three sides have different lengths. Show that there are two distinct points common to the circumcircles of $AA_1A_2$, $BB_1B_2$ and $CC_1C_2$.\n"
@title "IMO 2023 P6"

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)

A_1 = on(segment(midpoint(B, C), A), 7/100)
B_1 = on(segment(midpoint(C, A), B), 3/20)
m = perp_bisector(A, B) [hidden]
γ = 480 - angle(B, A_1, C) - angle(C, B_1, A)
C_1 on line m such that angle(A, C_1, B) = γ, closest to C

A_2 = intersect(line(B, C_1), line(C, B_1))
B_2 = intersect(line(C, A_1), line(A, C_1))
C_2 = intersect(line(A, B_1), line(B, A_1))
u = segment(B, A_2) [color=gray]
v = segment(C, A_2) [color=gray]
w = segment(C, B_2) [color=gray]
x = segment(A, B_2) [color=gray]
y = segment(A, C_2) [color=gray]
z = segment(B, C_2) [color=gray]

a = circumcircle(A, A_1, A_2) [color=blue]
b = circumcircle(B, B_1, B_2) [color=teal]
c = circumcircle(C, C_1, C_2) [color=purple]

claim concyclic(C, C_1, C_2, intersect(a, b, orient(+)), intersect(a, b, orient(-)))
