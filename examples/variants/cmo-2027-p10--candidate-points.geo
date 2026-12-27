@version 2
@writeup "## CMO 2027 P10\n\nLet $ABC$ be a triangle whose three side lengths are pairwise distinct. Let $(O)$ be the circumcircle of triangle $ABC$. Find the largest positive integer $m$ such that there exist $m$ distinct points $P$ in the plane satisfying both of the following conditions.\n\n(1) $P$ does not lie on $(O)$.\n\n(2) If lines $AP,BP,CP$ meet $(O)$ again at $A',B',C'$, respectively, then triangles $A'B'C'$ and $ABC$ have the same incircle.\n"
@title "CMO 2027 P10"
# Compare candidate points
# Show the second choice in Layers and check for three genuine second cuts and the same incircle.
# Source: https://nttuan.org/wp-content/uploads/2026/12/cmo2027.day3_.pdf

@layer interior [visible=true]
@layer exterior [visible=false]
# Choose a scalene ABC. Toggle the interior and exterior layers separately.
# A repeated second cut at any vertex excludes that root, even for a true incircle test.

O = (0, 0)
ω = circle(O, 5) [color=blue]
A = on(ω, 104)
B = on(ω, 211)
C = on(ω, 330)
abc = polygon(A, B, C)
I = incenter(A, B, C) [hidden]
u = circle(I, foot(I, B, C)) [color=purple, width=2]
J = intersect(line(O, I), radical_axis(ω, u)) [hidden]
k = circle(J, sqrt(dist(J, O)*dist(J, O) - dist(O, A)*dist(O, A))) [hidden]
P = intersect(k, line(O, I), near(O)) [color=purple, layers=interior]
A' = intersect(line(A, P), ω, other(A)) [color=teal, layers=interior]
B' = intersect(line(B, P), ω, other(B)) [color=teal, layers=interior]
C' = intersect(line(C, P), ω, other(C)) [color=teal, layers=interior]
p = polygon(A', B', C') [color=teal, width=2, layers=interior]
aa = segment(A, A') [dash=dashed, color=gray, layers=interior]
bb = segment(B, B') [dash=dashed, color=gray, layers=interior]
cc = segment(C, C') [dash=dashed, color=gray, layers=interior]

Q = apply(inversion(ω), P) [color=purple, layers=exterior]
X = intersect(line(A, Q), ω, other(A)) [color=teal, layers=exterior]
Y = intersect(line(B, Q), ω, other(B)) [color=teal, layers=exterior]
Z = intersect(line(C, Q), ω, other(C)) [color=teal, layers=exterior]
qa = segment(Q, A) [color=gray, dash=dashed, layers=exterior]
qb = segment(Q, B) [color=gray, dash=dashed, layers=exterior]
qc = segment(Q, C) [color=gray, dash=dashed, layers=exterior]
q = polygon(X, Y, Z) [color=teal, width=2, layers=exterior]
assume scalene(A, B, C)
# Remove the comment marker on an individual check to display its guides.
# claim on(Q, k)
# claim I = incenter(A', B', C')
# claim I = incenter(X, Y, Z)
# claim tangent(line(A', B'), u)
# claim tangent(line(B', C'), u)
# claim tangent(line(C', A'), u)
# claim tangent(line(X, Y), u)
# claim tangent(line(Y, Z), u)
# claim tangent(line(Z, X), u)

# For each root require a positive product of cut lengths and both residuals zero.
cuts1 = dist(A, A')*dist(B, B')*dist(C, C')
cuts2 = dist(A, X)*dist(B, Y)*dist(C, Z)
center1 = dist(I, incenter(A', B', C'))
center2 = dist(I, incenter(X, Y, Z))
radius1 = dist(I, line(B', C')) - radius(u)
radius2 = dist(I, line(Y, Z)) - radius(u)
