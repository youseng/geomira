@version 2
@writeup "## ISL 2006 G6\n\nCircles $\\omega_1$ and $\\omega_2$ with centres $O_1$ and $O_2$ are externally tangent at point $D$ and internally tangent to a circle $\\omega$ at points $E$ and $F$, respectively. Line $t$ is the common tangent of $\\omega_1$ and $\\omega_2$ at $D$. Let $AB$ be the diameter of $\\omega$ perpendicular to $t$, so that $A$, $E$ and $O_1$ are on the same side of $t$.\n\nProve that lines $AO_1$, $BO_2$, $EF$ and $t$ are concurrent.\n"
@title "ISL 2006 G6"
# Three tangent circles and a diameter

O_1 = (-3, 0)
O_2 = (2, 0)
D = on(segment(O_1, O_2), 3/5)
ω_1 = circle(O_1, D) [color=blue]
ω_2 = circle(O_2, D) [color=teal]
R = 7
O = intersect(circle(O_1, R-dist(O_1, D)), circle(O_2, R-dist(O_2, D)), orient(+)) [hidden]
ω = circle(O, R) [color=gray, label="ω"]
E = intersect(line(O, O_1), ω, near(O_1))
F = intersect(line(O, O_2), ω, near(O_2))
t = tangent(D, ω_1) [color=purple, label="t"]
m = perp(O, t) [color=gray]
A = intersect(m, ω, same_side(O_1, t))
B = reflect(A, O)
a = line(A, O_1) [color=blue]
b = line(B, O_2) [color=teal]
v = line(E, F) [color=purple]

# Use t and a to obtain the common point. The other three lines can coincide.
T = intersect(t, a) [hidden]
claim T on b
claim T on v
