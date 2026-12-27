@version 2
@writeup "## IGO 2023 Advanced P3\n\nWe have chosen a finite number of points, $A_1, A_2, \\ldots, A_n$ on the segment $S$ with length $L$. For each point $A_i$, let $c_i$ be a closed disk with center $A_i$ and radius less than or equal to $1$. Denote the union of $c_i$’s by $C$. Prove that the perimeter of $C$ is less than $4L+8$.\n"
# Explore with A_1, A_2, A_3, A_4. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2023 Advanced P3 · Paying for each rise with horizontal width"
@layer perimeter [visible=true]
@layer upper [visible=false]
@layer piece [visible=false]
@layer legs [visible=false]
@layer direct [visible=false]
@layer bound [visible=false]
@view start [layers=main,perimeter,-upper,-piece,-legs,-direct,-bound] [ask="Take S horizontal. Why can we work with just the upper half of the boundary, even if the union is disconnected?"] [note="Every disk is symmetric in S’s line. Each vertical slice of a disk is an interval centered on that line. Hence each nonempty slice of the union is one such interval, with no holes. The upper boundary is a graph on finitely many intervals. Reflection gives the same total length below."]
@view graph [layers=main,perimeter,upper,-piece,-legs,-direct,-bound] [ask="Split the graph at each local high and low point, including component endpoints. Why is there a disk whose top is each peak?"] [note="The graph is the upper envelope of finitely many semicircles. After ignoring duplicates, they switch only finitely often. A disk reaching a local maximum must itself have a local maximum there, or its arc would exceed the graph’s peak nearby. Its center is directly below."]
@view peak [layers=main,perimeter,upper,piece,-legs,-direct,-bound] [ask="Take the marked descending stretch from one peak to the next valley. For width w and drop d, why aim for d ≤ w?"] [note="A monotone stretch has length at most w+d, from its horizontal and vertical changes. If d ≤ w, twice its width pays for its full length. The same comparison applies to a rising stretch read backwards."]
@view width [layers=main,perimeter,upper,piece,legs,-direct,-bound] [ask="If the peak disk has radius r, then d ≤ r. What stronger estimate works when the valley is only w < r away?"] [note="The valley lies at least as high as that disk’s upper semicircle. Hence d ≤ r−√(r²−w²) ≤ w, since r²−w² ≥ (r−w)². For w ≥ r the easier bound d ≤ r already suffices."]
@view strict [layers=main,perimeter,upper,piece,legs,direct,-bound] [ask="Why is the arc length strictly less than w+d on every nontrivial monotone stretch?"] [note="Split at changes of disk. Along a circular subarc, the speed √(x′²+y′²) is strictly less than |x′|+|y′| except at isolated axis-parallel tangents. Integration gives strict inequality. Monotonicity makes the two total changes exactly w and d."]
@view sum [layers=main,perimeter,upper,-piece,-legs,-direct,bound] [ask="All upper stretches have combined width at most L+2. How does this finish the estimate?"] [note="Their horizontal interiors are disjoint. Each disk projects at most one unit beyond either end of S. Summing gives upper length strictly below 2(L+2), so the perimeter is less than 4L+8. A union consisting only of isolated points has perimeter zero."]
@view check [layers=main,perimeter,-upper,-piece,-legs,-direct,bound] [ask="Would the argument still work if the common radius bound were R instead of 1?"] [note="Only the projection limit changes. With positive R we get combined width at most L+2R, hence perimeter less than 4L+8R. Separated components only leave unused width between them."]
# The perimeter of a union of disks
# One example with four disks. The blue arcs outline the union in this example.

X = (-2, 0) [label=""]
Y = (2, 0) [label=""]
S = segment(X, Y) [label="S", label_angle=270, label_dist=8]
A_1 = on(segment(divide(X, Y, 5/100), divide(X, Y, 11/100)), 1/2) [label_angle=230, label_dist=8]
A_2 = on(segment(divide(X, Y, 33/100), divide(X, Y, 39/100)), 1/2) [label_angle=90, label_dist=14]
A_3 = on(segment(divide(X, Y, 61/100), divide(X, Y, 67/100)), 1/2) [label_angle=90, label_dist=14]
A_4 = on(segment(divide(X, Y, 89/100), divide(X, Y, 95/100)), 1/2) [label_angle=90, label_dist=14]
c_1 = circle(A_1, 0.8) [color=gray, dash=dashed]
c_2 = circle(A_2, 0.78) [color=gray, dash=dashed]
c_3 = circle(A_3, 0.8) [color=gray, dash=dashed]
c_4 = circle(A_4, 0.8) [color=gray, dash=dashed]

n_1 = text(on(c_1, 90), "c_1") [label_angle=90, label_dist=16]
n_2 = text(on(c_2, 90), "c_2") [label_angle=90, label_dist=16]
n_3 = text(on(c_3, 90), "c_3") [label_angle=90, label_dist=16]
n_4 = text(on(c_4, 90), "c_4") [label_angle=90, label_dist=16]

P_1 = intersect(c_1, c_2, orient(+)) [hidden]
Q_1 = intersect(c_1, c_2, other(P_1)) [hidden]
P_2 = intersect(c_2, c_3, orient(+)) [hidden]
Q_2 = intersect(c_2, c_3, other(P_2)) [hidden]
P_3 = intersect(c_3, c_4, orient(+)) [hidden]
Q_3 = intersect(c_3, c_4, other(P_3)) [hidden]
a = arc(P_1, reflect(P_1, A_1), Q_1) [color=blue, width=2.4, layers=perimeter]
b = arc(P_1, intersect(perp(A_2, line(X, Y)), c_2, near(P_1)), P_2) [color=blue, width=2.4, layers=perimeter]
c = arc(Q_1, intersect(perp(A_2, line(X, Y)), c_2, near(Q_1)), Q_2) [color=blue, width=2.4, layers=perimeter]
d = arc(P_2, intersect(perp(A_3, line(X, Y)), c_3, near(P_2)), P_3) [color=blue, width=2.4, layers=perimeter]
e = arc(Q_2, intersect(perp(A_3, line(X, Y)), c_3, near(Q_2)), Q_3) [color=blue, width=2.4, layers=perimeter]
f = arc(P_3, reflect(P_3, A_4), Q_3) [color=blue, width=2.4, layers=perimeter]

ar1 = arc(on(c_1,180), on(c_1,90), P_1) [color=teal, width=3, layers=upper]
ar2 = arc(P_1, on(c_2,90), P_2) [color=teal, width=3, layers=upper]
ar3 = arc(P_2, on(c_3,90), P_3) [color=teal, width=3, layers=upper]
ar4 = arc(P_3, on(c_4,90), on(c_4,0)) [color=teal, width=3, layers=upper]

V = on(c_1, 90) [color=orange, label="", layers=piece]
peak = arc(V, on(c_1,70), P_1) [color=orange, width=4, layers=piece]
rad = segment(A_1, V) [color=orange, layers=piece]

U = foot(V, parallel(P_1, line(X, Y))) [label="", layers=legs]
drop = segment(V, U) [color=purple, width=2, layers=legs]
width1 = segment(U, P_1) [color=orange, width=2, layers=legs]

vp = segment(V, P_1) [color=gray, dash=dashed, layers=direct]

l1 = perp(translate(X, A_1, homothety(on(c_1, 180), A_1, 1.25)), line(X, Y)) [color=purple, dash=dashed, layers=bound]
l2 = perp(translate(Y, A_4, homothety(on(c_4, 0), A_4, 1.25)), line(X, Y)) [color=purple, dash=dashed, layers=bound]
