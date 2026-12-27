@version 2
@writeup "## Iran TST 2021 P6\n\nPoint $D$ is chosen on the Euler line of triangle $ABC$, inside the triangle. Let $E,F$ be the intersection points of $BD,AC$ and $CD,AB$, respectively. Point $X$ lies on the line $AD$ such that $\\angle EXF=180-\\angle A$, also $A$ and $X$ are on the same side of $EF$. If $P$ is the second intersection of circumcircles of $CXF,BXE$, prove that the lines $XP$ and $EF$ meet on the altitude of $A$. (the Euler line is the line connecting the orthocenter to the circumcenter.)\n"
@title "Iran TST 2021 P6"
# Two circles through a point on a cevian
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Choose D inside ABC and check XP and EF have a finite intersection.

# Test 1, day 2, problem 6.

# 2021 Team Selection Test, p. 14.

B = (-4, 0)
C = (4, 0)
A = (-1.25, 5.5)
abc = polygon(A, B, C)

O = circumcenter(A, B, C) [hidden]
H = orthocenter(A, B, C) [hidden]
e = line(O, H) [color=gray, dash=dashed]
D = on(e, -1/4)
E = intersect(line(B, D), segment(A, C))
F = intersect(line(C, D), segment(A, B)) [label_angle=295, label_dist=9]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
ad = segment(A, D)
X = intersect(line(A, D), reflect(circumcircle(A, E, F), line(E, F)), same_side(A, line(E, F)))
xe = segment(X, E) [color=teal]
xf = segment(X, F) [color=blue]
u = circumcircle(C, X, F) [color=blue]
v = circumcircle(B, X, E) [color=teal]
P = intersect(u, v, other(X))
ef = segment(E, F) [color=purple]
xp = segment(X, P) [color=purple]
T = intersect(line(X, P), line(E, F)) [label="", color=purple]
ah = segment(A, foot(A, line(B, C))) [color=purple]

claim AT perp BC
