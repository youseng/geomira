@version 2
@writeup "## USA TSTST 2018 P3\n\nLet $ABC$ be an acute triangle with incenter $I$, circumcenter $O$, and circumcircle $\\Gamma$. Let $M$ be the midpoint of $\\overline{AB}$. Ray $AI$ meets $\\overline{BC}$ at $D$. Denote by $\\omega$ and $\\gamma$ the circumcircles of $\\triangle BIC$ and $\\triangle BAD$, respectively. Line $MO$ meets $\\omega$ at $X$ and $Y$, while line $CO$ meets $\\omega$ at $C$ and $Q$. Assume that $Q$ lies inside $\\triangle ABC$ and $\\angle AQM=\\angle ACB$. Consider the tangents to $\\omega$ at $X$ and $Y$ and the tangents to $\\gamma$ at $A$ and $D$. Given that $\\angle BAC \\neq 60^\\circ$, prove that these four lines are concurrent on $\\Gamma$.\n"
@title "USA TSTST 2018 P3"
# Four tangents to two circles through a common vertex
# Source: https://web.evanchen.cc/exams/TSTST-2018.pdf

A = (-5.169306822168612, -0.875)
B = (0, -4)
C = (0, 4)
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=155, label_dist=12]
O = circumcenter(A, B, C) [label_angle=165, label_dist=7]
Γ = circle(O, A) [color=gray, label="Γ"]
M = midpoint(A, B)
D = intersect(ray(A, I), segment(B, C))
ad = segment(A, D) [color=gray]
ω = circumcircle(B, I, C) [color=blue, label="ω"]
γ = circumcircle(B, A, D) [color=teal]
name = text(rotate(A, center(γ), 93), "γ") [color=teal, label_angle=230, label_dist=13]
X = intersect(line(M, O), ω, along(+))
Y = intersect(line(M, O), ω, other(X)) [label_angle=170, label_dist=8]
Q = intersect(line(C, O), ω, other(C)) [label_angle=345, label_dist=9]
mx = segment(M, X) [color=gray, dash=dashed]
cq = segment(C, Q) [color=gray, dash=dashed]
aq = segment(A, Q)
qm = segment(Q, M)
# Move A such that angle(A, Q, M) = angle(A, C, B)
x = tangent(X, ω) [color=blue]
y = tangent(Y, ω) [color=blue]
a = tangent(A, γ) [color=teal]
d = tangent(D, γ) [color=teal]
T = intersect(a, d) [label=""]

claim x, y, a, d concurrent
claim T on Γ
