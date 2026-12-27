@version 2
@writeup "## ISL 2014 G4\n\nConsider a fixed circle $\\Gamma$ with three fixed points $A$, $B$, and $C$ on it. Also, let us fix a real number $\\lambda\\in(0,1)$. For a variable point $P\\notin\\{A,B,C\\}$ on $\\Gamma$, let $M$ be the point on the segment $CP$ such that $CM=\\lambda\\cdot CP$. Let $Q$ be the second point of intersection of the circumcircles of the triangles $AMP$ and $BMC$.\n\nProve that as $P$ varies, the point $Q$ lies on a fixed circle.\n"
@title "ISL 2014 G4"
# A second intersection as a point moves
# Hold 0 < λ < 1 fixed while tracing P. Avoid A, B and C, and require Q distinct from M.

O = (0, 0) [hidden]
Γ = circle(O, 5) [color=gray, label="Γ"]
A = on(Γ, 134)
B = on(Γ, 205)
C = on(Γ, 302)
P = on(Γ, 20)
λ = param(0, 1, 2/5)
M = on(segment(C, P), λ)
s_1 = segment(C, P) [color=gray]
u = circumcircle(A, M, P) [color=blue]
v = circumcircle(B, M, C) [color=teal]
Q = intersect(u, v, other(M))
