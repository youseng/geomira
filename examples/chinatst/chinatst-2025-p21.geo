@version 2
@writeup "## China TST 2025 P21\n\nGiven a circle $\\omega$ and two points $A$ and $B$ outside $\\omega$, a quadrilateral $PQRS$ is called good if $P,Q,R,S$ are four distinct points on $\\omega$ in this order, the lines $PQ$ and $RS$ intersect at $A$, and the lines $PS$ and $QR$ intersect at $B$. For a quadrilateral $T$, let $S_T$ denote its area. Prove that if a good quadrilateral exists, then there exists a good quadrilateral $T$ such that $S_{T_1}<S_T$ for every good quadrilateral $T_1\\ne T$.\n"
@title "China TST 2025 P21"
# An example of a good quadrilateral for two exterior points
# Source: https://pythagoras.eisatopon.gr/p/cnt.2025.7.21
# Day 7, Problem 21.

O = (-2.8, -1.4) [hidden]
ω = circle(O, 3.1) [color=blue]
A = (4.4, -1.4)
U = foot(O, polar(A, ω)) [hidden]
V = homothety(rotate(A, O, 90), O, radius(ω)/dist(O, A)) [hidden]
B = on(ray(U, translate(U, O, V)), 1.67)
P = on(ω, 201) [color=teal]
Q = intersect(ω, line(A, P), other(P)) [color=teal]
S = intersect(ω, line(B, P), other(P)) [color=teal]
R = intersect(ω, line(A, S), other(S)) [color=teal]
p = polygon(P, Q, R, S) [color=teal, width=2]
aq = segment(A, Q)
ar = segment(A, R)
bs = segment(B, S)
br = segment(B, R)
name = text(rotate(P, O, 60), "ω") [color=blue, label_angle=261, label_dist=16]
