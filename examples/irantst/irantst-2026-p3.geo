@version 2
@writeup "## Iran TST 2026 P3\n\nIn triangle $ABC$, points $D, E, F$ lie on sides $BC, AC, AB$ such that\n\n$$BD = DE = EA \\quad \\text{and} \\quad CD = DF = FA.$$\n\nLet $BE$ and $CF$ meet at $P$. Prove that the orthocenter of $\\triangle PEF$ lies on $BC$.\n"
@title "Iran TST 2026 P3"
# An orthocenter and two triples of equal segments
# Source: https://artofproblemsolving.com/community/c6h3845443p38333557

# Slide J strictly between D and A in parameter. The signed parameter then ranges between −1 and 1. The midpoint gives the equilateral case.

A = (0, 8)
D = (0, 0)
# Move BC while keeping BD = DE = EA and CD = DF = FA.
@layer parameter [visible=false]
J = on(segment(D, A), 7/10) [color=purple, layers=parameter]
r = 2*ratio(D, J, D, A)-1
v = (4 - r*r) / 3
d = 4*(v - 1)*r / (4 + r*r)
k = 5*r / (4 + r*r)
s = (sqrt(d*d + 4*v) + d) / 2
t = (sqrt(d*d + 4*v) - d) / 2
U = divide(D, A, k/2) [hidden]
W = intersect(perpendicular(U, line(A, D)), circle(D, midpoint(A, D)), near(rotate(A, D, -90))) [hidden]
B = homothety(W, D, -s)
C = homothety(W, D, t) [label_angle=295, label_dist=7]
g = perp_bisector(A, D) [hidden]
E = intersect(segment(A, C), g)
F = intersect(segment(A, B), g)
bd = segment(B, D) [color=blue]
de = segment(D, E) [color=blue]
ea = segment(E, A) [color=blue]
cd = segment(C, D) [color=teal]
df = segment(D, F) [color=teal]
fa = segment(F, A) [color=teal]
bf = segment(B, F)
ce = segment(C, E)
be = segment(B, E)
cf = segment(C, F)
P = intersect(be, cf)
pef = polygon(P, E, F) [color=purple]
H = orthocenter(P, E, F) [color=purple, label=""]
ph = segment(P, H) [color=purple, dash=dashed]

claim B, H, C collinear
