@version 2
@writeup "## China TST 2024 P22\n\n$ABC$ is an isosceles triangle with $AB=AC$. A moving point $D$ satisfies $AD\\parallel BC$ and $BD>CD$. A moving point $E$ lies on the arc $BC$ of the circumcircle of $ABC$ not containing $A$, with $EB<EC$. The point $F$ on ray $BC$ satisfies $\\angle ADE=\\angle DFE$. If ray $FD$ meets ray $BA$ at $X$ and ray $CA$ at $Y$, prove that $\\angle XEY$ is constant.\n"
@title "China TST 2024 P22"
# Two moving points and a line meeting two rays from the base
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.8.22
# Day 8, Problem 22.

# Keep E strictly between B and N on the selected arc, with X and Y both on the required rays.

B = (-2.5, 0)
C = (2.5, 0)
A = on(perp_bisector(B, C), 3/5)
ω = circle(A, B, C) [color=blue]
D = on(ray(A, translate(A, B, C)), 1.15) [color=teal]
N = reflect(arc_midpoint(B, A, C), center(ω)) [hidden]
E = on(arc(B, arc_midpoint(ω, B, N), N), 237) [color=teal]
ad = segment(A, D)
de = segment(D, E) [color=teal]
H = intersect(perp(D, ad), perp_bisector(D, E)) [hidden]
F = intersect(circle(H, D), ray(B, C), far_from(B))
bf = segment(B, F)
fe = segment(F, E) [color=teal]
X = intersect(ray(F, D), ray(B, A)) [color=purple]
Y = intersect(ray(F, D), ray(C, A)) [color=purple]
bx = segment(B, X)
cy = segment(C, Y)
fy = segment(F, Y)
ex = segment(E, X) [color=purple]
ey = segment(E, Y) [color=purple]
α = mark_angle(X, E, Y) [color=purple]
