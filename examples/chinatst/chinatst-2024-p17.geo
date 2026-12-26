@version 2
@writeup "## China TST 2024 P17\n\n$ABCDE$ is a convex pentagon with $BD=CD=AC$, and $B$, $C$, $D$, $E$ are concyclic. If $\\angle BAC+\\angle AED=180^{\\circ}$ and $\\angle DCA=\\angle BDE$, prove that $AB=DE$ or $AB=2AE$.\n"
@title "China TST 2024 P17"
# A pentagon with four concyclic vertices. Switch between the first and second layers.
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.6.17
# Day 6, Problem 17.

@layer first
@layer second [visible=false]
C = (-1.5, -4)
D = (2, 3)
t = param(0.36, 0.55, 0.451)
x = (1-t*t)/(1+t*t)
y = 2*t/(1+t*t)
A = translate(homothety(D, C, x), C, homothety(rotate(D, C, 90), C, y))
ac = segment(A, C) [color=teal]
X = reflect(D, A) [hidden]
Y = reflect(A, D) [hidden]
B = translate(D, C, spiral(X, C, Y, C, A)) [layers=first]
ω = circle(B, C, D) [color=blue, layers=first]
E = intersect(ω, line(D, rotate(B, D, -angle(D, C, A))), other(D)) [layers=first]
p = polygon(A, B, C, D, E) [layers=first]
bd = segment(B, D) [color=teal, layers=first]
B_2 = reflect(A, perp_bisector(C, D)) [label="B", layers=second]
γ = circle(B_2, C, D) [color=blue, layers=second]
E_2 = intersect(γ, line(D, rotate(B_2, D, -angle(D, C, A))), other(D)) [label="E", layers=second]
q = polygon(A, B_2, C, D, E_2) [layers=second]
bd_2 = segment(B_2, D) [color=teal, layers=second]
