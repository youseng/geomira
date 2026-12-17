@version 2
@writeup "## ISL 2018 G3\n\nA circle $\\omega$ of radius $1$ is given. A collection $T$ of triangles is called good, if the following conditions hold:\n\n(i) each triangle from $T$ is inscribed in $\\omega$;\n\n(ii) no two triangles from $T$ have a common interior point.\n\nDetermine all positive real numbers $t$ such that, for each positive integer $n$, there exists a good collection of $n$ triangles, each of perimeter greater than $t$.\n"
@title "ISL 2018 G3"
# Inscribed triangles with disjoint interiors

# A sample good family of three triangles.
O = (0, 0) [hidden]
ω = circle(O, 1) [color=gray, label="ω"]
A = on(ω, 20)
B = on(ω, 67)
C = on(ω, 127)
D = on(ω, 208)
E = on(ω, 257)
F = on(ω, 322)
u = polygon(A, B, C) [color=blue]
v = polygon(A, C, D) [color=teal]
w = polygon(D, E, F) [color=purple]
