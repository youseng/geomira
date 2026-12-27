@version 2
@writeup "## China TST 2024 P17\n\n$ABCDE$ is a convex pentagon with $BD=CD=AC$, and $B$, $C$, $D$, $E$ are concyclic. If $\\angle BAC+\\angle AED=180^{\\circ}$ and $\\angle DCA=\\angle BDE$, prove that $AB=DE$ or $AB=2AE$.\n"
@title "China TST 2024 P17"
# A pentagon with four concyclic vertices. Switch between the first and second layers.
# Source: https://pythagoras.eisatopon.gr/p/cnt.2024.6.17
# Day 6, Problem 17.

# Toggle first and second separately. The parameter layer has two horizontal controls.
# The first runs from 2 arctan(1/3) to 60 degrees. The second runs from 36 to 60.
# Both exclude their endpoints to preserve strict convexity.

@layer first
@layer second [visible=false]
C = (-1.5, -4)
D = (2, 3)
@layer parameter [visible=false]
J_1 = on(line((-5, 2), (-4, 2)), 0.0200279598534769) [color=blue, label="first angle", label_angle=90, label_dist=12, layers=parameter]
t1 = tan(angle((-6, 3), (-5, 3), J_1)/2)
lo = 2*angle((3, 0), (0, 0), (3, 1))
θ = (lo+60*t1)/(1+t1)
J_2 = on(line((-5, 0), (-4, 0)), 0.0919853269976955) [color=blue, label="second angle", label_angle=90, label_dist=12, layers=parameter]
zθ_2 = tan(angle((-6, 1), (-5, 1), J_2)/2)
θ_2 = (36 + 60 * zθ_2)/(1 + zθ_2)
A = rotate(D, C, θ) [layers=first]
ac = segment(A, C) [color=teal, layers=first]
A_2 = rotate(D, C, θ_2) [label="A", layers=second]
ac2 = segment(A_2, C) [color=teal, layers=second]
X = reflect(D, A) [hidden]
Y = reflect(A, D) [hidden]
B = translate(D, C, spiral(X, C, Y, C, A)) [layers=first]
ω = circle(B, C, D) [color=blue, layers=first]
E = intersect(ω, rotate(line(D, B), D, -θ), other(D)) [layers=first]
p = polygon(A, B, C, D, E) [layers=first]
bd = segment(B, D) [color=teal, layers=first]
B_2 = reflect(A_2, perp_bisector(C, D)) [label="B", layers=second]
γ = circle(B_2, C, D) [color=blue, layers=second]
E_2 = intersect(γ, rotate(line(D, B_2), D, -θ_2), other(D)) [label="E", layers=second]
q = polygon(A_2, B_2, C, D, E_2) [layers=second]
bd_2 = segment(B_2, D) [color=teal, layers=second]

assume convex(A, B, C, D, E)
assume convex(A_2, B_2, C, D, E_2)
# Remove the comment marker on an individual check to display its guides.
# claim BD = CD
# claim CD = AC
# claim angle(B, A, C) + angle(A, E, D) = 180
# claim angle(D, C, A) = angle(B, D, E)
# claim AB = 2AE
# claim dist(B_2, D) = dist(C, D)
# claim dist(C, D) = dist(A_2, C)
# claim angle(B_2, A_2, C) + angle(A_2, E_2, D) = 180
# claim angle(D, C, A_2) = angle(B_2, D, E_2)
# claim dist(A_2, B_2) = dist(D, E_2)
