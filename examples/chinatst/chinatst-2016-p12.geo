@version 2
@writeup "## China TST 2016 P12\n\nThe diagonals of a cyclic quadrilateral $ABCD$ intersect at $P$, and there exist a circle $\\Gamma$ tangent to the extensions of $AB,BC,AD,DC$ at $X,Y,Z,T$ respectively. Circle $\\Omega$ passes through points $A,B$, and is externally tangent to circle $\\Gamma$ at $S$. Prove that $SP\\perp ST$.\n"
@title "China TST 2016 P12"
# A circle tangent to four extensions of a cyclic quadrilateral
# Source: https://artofproblemsolving.com/community/c6h1215108p6043311
# Test 2, Day 2, Problem 6.

# Retain all four contact orders on the prescribed extensions.

@layer cyclic
O = (0, 0) [hidden]
Γ = circle(O, 3) [color=blue, label="Γ"]
X = on(Γ, 181) [color=blue]
Y = on(Γ, 259) [color=blue]
T = on(Γ, 203) [color=blue]
Z = intersect(Γ, perp(Y, line(X, T)), other(Y)) [color=blue]
g = tangent(X, Γ) [hidden]
h = tangent(Y, Γ) [hidden]
k = tangent(Z, Γ) [hidden]
l = tangent(T, Γ) [hidden]
A = intersect(g, k)
B = intersect(g, h)
C = intersect(h, l) [label_angle=70, label_dist=24]
D = intersect(k, l) [label_angle=165, label_dist=11]
p = polygon(A, B, C, D)
ω = circumcircle(A, B, C) [color=gray, dash=dashed, layers=cyclic]
bx = segment(B, X) [dash=dashed]
cy = segment(C, Y) [dash=dashed]
dz = segment(D, Z) [dash=dashed]
ct = segment(C, T) [dash=dashed]
ac = segment(A, C)
bd = segment(B, D)
P = intersect(ac, bd) [label_angle=285, label_dist=17]
r = dist(X, A) * dist(X, B) / (2 * dist(X, O) * dist(X, O))
H = translate(midpoint(A, B), X, homothety(O, X, r)) [hidden]
S = intersect(Γ, line(X, H), other(X)) [color=teal, label_angle=103]
Ω = circumcircle(A, B, S) [color=teal, label="Ω", label_angle=60, label_dist=9]
sp = segment(S, P) [color=purple, width=2]
st = segment(S, T) [color=purple, width=2]

claim SP ⟂ ST
