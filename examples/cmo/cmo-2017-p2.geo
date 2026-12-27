@version 2
@writeup "## CMO 2017 P2\n\nAs shown in the figure, in acute triangle $ABC$, $AB>AC$. Circles $O$ and $I$ are the circumcircle and incircle of $\\triangle ABC$, respectively. Circle $I$ is tangent to side $BC$ at $D$. Line $AO$ meets side $BC$ at $X$, and $AY$ is the altitude to side $BC$. The tangents to circle $O$ at $B$ and $C$ meet at $L$. The segment $PQ$ is a diameter of circle $O$ passing through $I$. Prove that $A,D,L$ are collinear if and only if $P,X,Y,Q$ are concyclic.\n"
@title "CMO 2017 P2"
# A diameter through the incenter and two tangents
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=59
# 32nd CMO, held in 2016. English translation from Chinese.

# Keep ABC acute with AB longer than AC and X on BC. Compare D on AL with Q on the circle through P,X,Y.

# The opening satisfies both conditions to floating-point precision.
A = (2.35, 3.5)
B = (-3.7, -2.4)
C = (3.732831993635306, -2.3384737455416036)
abc = polygon(A, B, C)
O = circumcenter(A, B, C) [label_angle=270, label_dist=10]
I = incenter(A, B, C)
ω = circumcircle(A, B, C) [color=blue]
u = incircle(A, B, C) [color=teal]
D = foot(I, B, C) [color=teal, label_angle=135, label_dist=7]
X = intersect(line(A, O), segment(B, C))
Y = foot(A, B, C) [label_angle=240]
L = intersect(tangent(B, ω), tangent(C, ω))
P = intersect(line(O, I), ω, near(I))
Q = reflect(P, O)
ax = segment(A, X) [color=gray]
ay = segment(A, Y) [color=gray]
h = mark_right(A, Y, C) [color=gray]
lb = segment(L, B)
lc = segment(L, C)
pq = segment(P, Q) [color=blue, width=1.6]
al = segment(A, L) [color=purple]
k = circumcircle(P, X, Y) [color=purple, dash=dashed]
