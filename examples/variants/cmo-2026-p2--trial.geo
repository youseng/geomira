@version 2
@writeup "## CMO 2026 P2\n\nLet convex quadrilateral $ABCD$ be inscribed in a circle with center $O$ and radius $1$ and satisfy $\\angle ABC<\\angle BCD<90^\\circ$. Let $P$ be the intersection of lines $BA$ and $CD$, and $Q$ be the intersection of diagonals $AC$ and $BD$. Suppose there exists a point $K$ on segment $BC$ such that $P,A,K,D$ are concyclic, and $KB\\cdot KC=\\frac12 OP^2$. The line perpendicular to $BC$ and passing through $Q$ intersects line $OP$ at point $T$.\n\n(1) Find all possible values of $OP$.\n\n(2) Find all possible values of $TB+TC$.\n"
@title "CMO 2026 P2"
# Exterior point trial
# Keep P exterior, ABCD convex and ∠ABC < ∠BCD < 90°, then look for both g₁ and g₂ equal to zero.
# Source: https://artofproblemsolving.com/community/c6h3723339

O = (0, 0)
ω = circle(O, 1) [color=blue]
P = (1.1547005383792515, 0)
B = on(ω, 66)
C = on(ω, -44.84263322121898)
K = on(segment(B, C), 0.5643672386083205) [color=teal, label_angle=225]
A = intersect(ω, line(B, P), other(B))
D = intersect(ω, line(C, P), other(C)) [label_angle=345, label_dist=12]
abcd = polygon(A, B, C, D)
pa = segment(P, A) [dash=dashed]
pd = segment(P, D) [dash=dashed]
ac = segment(A, C)
bd = segment(B, D)
Q = intersect(ac, bd) [label_angle=155, label_dist=8]
u = circumcircle(P, A, D) [color=teal]
g = perp(Q, line(B, C)) [hidden]
T = intersect(g, line(O, P)) [color=purple]
ot = segment(O, T) [color=purple]
H = foot(Q, B, C) [hidden]
qt = segment(H, T) [color=purple]
r = mark_right(Q, H, C) [color=purple]
tb = segment(T, B) [dash=dashed, color=gray]
tc = segment(T, C) [dash=dashed, color=gray]
# Test cyclicity and the product separately. Use T only when both residuals vanish.
s = dist(O, P)*dist(O, P)
g_1 = power(K, u)
g_2 = dist(K, B)*dist(K, C) - s/2
p = dist(O, P)
total = dist(T, B) + dist(T, C)

# In the search interval 1 < s < 2 the two circles are possible loci of K.
# At s = 2 replace the second circle by O. For s > 2 the product is impossible.
@layer feasibility [visible=false]
k_1 = circle(P, sqrt(s-1)) [color=purple, dash=dashed, layers=feasibility]
k_2 = circle(O, sqrt(1-s/2)) [color=teal, dash=dashed, layers=feasibility]
