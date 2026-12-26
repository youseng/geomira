@version 2
@writeup "## IGO 2025 Intermediate P1\n\nA right trapezoid $PYXQ$ $(PY \\perp PQ \\perp QX)$ is given. Points $A$ and $B$ lie on the line $PQ$ such that $\\angle{AYQ}=\\angle{BXP}=90^\\circ$. If $S$ is the intersection point of the diagonals of the trapezoid, prove that $\\bigtriangleup AYS \\sim \\bigtriangleup BXS$.\n"
@title "IGO 2025 Intermediate P1"
# Two right angles on the base line of a trapezoid

P = (-3, 0)
Q = (3, 0)
Y = on(perp(P, line(P, Q)), 3/4)
X = on(perp(Q, line(P, Q)), 1/2)
trapezoid = polygon(P, Y, X, Q)
A = intersect(line(P, Q), perp(Y, line(Y, Q)))
B = intersect(line(P, Q), perp(X, line(X, P)))
ap = segment(A, P) [color=gray]
bq = segment(B, Q) [color=gray]
px = segment(P, X) [color=teal]
yq = segment(Y, Q) [color=blue]
S = intersect(px, yq)
ays = polygon(A, Y, S) [color=blue]
bxs = polygon(B, X, S) [color=teal]
r = mark_right(A, Y, Q)
s = mark_right(B, X, P)
p = mark_right(Y, P, Q)
q = mark_right(P, Q, X)

claim similar(AYS, BXS)
