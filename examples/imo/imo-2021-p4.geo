@version 2
@writeup "## IMO 2021 P4\n\nLet $\\Gamma$ be a circle with centre $I$, and $ABCD$ a convex quadrilateral such that each of the segments $AB$, $BC$, $CD$ and $DA$ is tangent to $\\Gamma$. Let $\\Omega$ be the circumcircle of the triangle $AIC$. The extension of $BA$ beyond $A$ meets $\\Omega$ at $X$, and the extension of $BC$ beyond $C$ meets $\\Omega$ at $Z$. The extensions of $AD$ and $CD$ beyond $D$ meet $\\Omega$ at $Y$ and $T$, respectively.\n\nProve that\n\n$$\n\\begin{aligned}\n&AD+DT+TX+XA\\\\\n&\\quad=CD+DY+YZ+ZC.\n\\end{aligned}\n$$\n"
@title "IMO 2021 P4"
# Two equal perimeters

I = (0, 0)
Γ = circle(I, 3) [color=teal, label="Γ", label_angle=225, label_dist=12]
A = (-3, 7/2)
C = (15/4, -1)
a = tangent_from(A, Γ, orient(-)) [hidden]
d = tangent_from(A, Γ, orient(+)) [hidden]
b = tangent_from(C, Γ, orient(+)) [hidden]
c = tangent_from(C, Γ, orient(-)) [hidden]
B = intersect(a, b)
D = intersect(c, d)
q = polygon(A, B, C, D)
Ω = circumcircle(A, I, C) [color=blue, label="Ω"]
X = intersect(a, Ω, other(A))
Z = intersect(b, Ω, other(C))
Y = intersect(d, Ω, other(A))
T = intersect(c, Ω, other(C))
ax = segment(A, X) [color=gray]
cz = segment(C, Z) [color=gray]
dy = segment(D, Y) [color=gray]
dt = segment(D, T) [color=gray]
tx = segment(T, X) [color=purple]
yz = segment(Y, Z) [color=purple]
