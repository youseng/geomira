@version 2
@writeup "## IMO 2021 P4\n\nA circle $\\Gamma$ with centre $I$ touches all four sides of a convex quadrilateral $ABCD$. Draw the circumcircle $\\Omega$ of $AIC$.\n\nExtend $BA$ past $A$ to meet $\\Omega$ at $X$, and $BC$ past $C$ to meet it at $Z$. Extend $AD$ and $CD$ past $D$ to meet $\\Omega$ at $Y$ and $T$, respectively.\n\nShow that\n\n$$\n\\begin{aligned}\n&AD+DT+TX+XA\\\\\n&\\quad=CD+DY+YZ+ZC.\n\\end{aligned}\n$$\n"
@title "IMO 2021 P4"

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
