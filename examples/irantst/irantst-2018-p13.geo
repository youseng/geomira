@version 2
@writeup "## Iran TST 2018 P13\n\nTwo circles $\\omega_1(O)$ and $\\omega_2$ intersect each other at $A,B$. And $O$ lies on $\\omega_2$. Let $S$ be the foot of perpendicular line to $AB$ from $O$. Line $OS$ intersects $\\omega_2$ for the second time at $P$. The bisector of $\\angle ASP$ intersects $\\omega_1$ at $L$ ($A$ and $L$ are on the same side of the line $OP$). Let $K$ be a point on $\\omega_2$ such that $PS=PK$ ($A$ and $K$ are on the same side of the line $OP$). Prove that $SL=KL$.\n"
@title "Iran TST 2018 P13"
# Two points on one side of the line of centers
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 1, problem 1.

# 2018 Team Selection Test, p. 15.

O = (0, 0)
U = (3.2, -2.4) [label=""]
w_1 = circle(O, 4.75) [color=teal, label="ω_1"]
w_2 = circle(U, O) [color=blue, label="ω_2", label_angle=18, label_dist=20]
A = intersect(w_1, w_2, orient(+))
B = intersect(w_1, w_2, other(A))
ab = segment(A, B) [color=gray]
S = foot(O, line(A, B))
P = intersect(line(O, S), w_2, other(O))
op = segment(O, P)
L = intersect(bisector(A, S, P), w_1, same_side(A, line(O, P)))
K = intersect(w_2, circle(P, S), same_side(A, line(O, P))) [label_angle=180, label_dist=14]
pk = segment(P, K)
sl = segment(S, L) [color=purple]
kl = segment(K, L) [color=purple]

claim SL = KL
