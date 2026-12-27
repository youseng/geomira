@version 2
@writeup "## China TST 2018 P3\n\nIn $\\triangle ABC$, circle $\\omega$ is tangent to sides $AB,AC$ at $D,E$, respectively, where $D\\ne B$, $E\\ne C$, and $BD+CE<BC$. Points $F,G$ lie on side $BC$ and satisfy $BF=BD$, $CG=CE$. Segments $DG,EF$ intersect at $K$. Point $L$ lies on the minor arc $\\widehat{DE}$ of $\\omega$, and the tangent to $\\omega$ at $L$ is parallel to $BC$. Prove that the incenter of $\\triangle ABC$ lies on line $KL$.\n"
@title "China TST 2018 P3"
# A tangent parallel to the base of a triangle
# Source: https://www.zyymat.com/wp-content/uploads/2018/05/2018-China-IMO-team-selection-test-part-one.pdf#page=4
# Test 1, Day 1, Problem 3. English translation from Chinese.

# Keep both side contacts interior with BD + CE less than BC.

A = (-1.45, 3.9)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = on(segment(A, B), 49/100) [color=blue]
b = bisector(B, A, C) [hidden]
E = reflect(D, b) [color=blue]
O = intersect(b, perp(D, line(A, B))) [hidden]
ω = circle(O, D) [color=blue, label="ω"]
F = divide(B, C, dist(B, D)/dist(B, C))
G = divide(C, B, dist(C, E)/dist(B, C))
dg = segment(D, G)
ef = segment(E, F)
K = intersect(dg, ef) [color=purple]
L = intersect(ω, perp(O, line(B, C)), near(A)) [color=purple]
g = tangent(L, ω) [color=teal, dash=dashed]
I = incenter(A, B, C) [color=purple]
kl = segment(K, L) [color=purple, width=2]

claim collinear(K, I, L)
