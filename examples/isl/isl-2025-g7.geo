@version 2
@writeup "## ISL 2025 G7\n\nLet $ABCD$ be a cyclic quadrilateral with circumcircle $\\Omega$ such that $CD>BD>BC$. The tangents to $\\Omega$ at $B$ and $C$ meet at a point $S$. A line $\\ell$ is called coastal if:\n\n- $\\ell$ does not pass through $A$,\n\n- $\\ell$ intersects ray $SD$ at a point $X_\\ell$ beyond $D$, and\n\n- there is a circle tangent to line $\\ell$, line $X_\\ell A$, segment $SB$ and segment $SC$.\n\nProve that there is a circle that is tangent to $\\Omega$ and all coastal lines.\n"
@title "ISL 2025 G7"
# A coastal line and its tangent circle

# Drag X along SD to vary the coastal line.
O = (0, 0) [hidden]
Ω = circle(O, 5) [color=blue, label="Ω"]
A = on(Ω, 75)
B = on(Ω, 42)
C = on(Ω, -42)
D = on(Ω, 155)
q = polygon(A, B, C, D)
S = intersect(tangent(B, Ω), tangent(C, Ω))
s_1 = segment(S, B) [color=teal]
s_2 = segment(S, C) [color=teal]
X = on(ray(D, reflect(S, D)), 2/5) [color=purple, label="X_ℓ"]
s_3 = segment(S, X) [color=gray]
a = line(A, X) [color=gray]
L = intersect(a, line(S, B)) [hidden]
I = intersect(line(S, O), bisector(S, L, X)) [hidden]
w = circle(I, foot(I, line(S, B))) [color=teal]
ell = reflect(a, line(X, I)) [color=purple, label="ℓ"]
