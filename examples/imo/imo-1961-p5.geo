@version 2
@writeup "## IMO 1961 P5\n\nConstruct triangle $ABC$ if $AC=b$, $AB=c$ and $\\angle AMB=\\omega$, where $M$ is the midpoint of segment $BC$ and $\\omega<90^\\circ$. Prove that a solution exists if and only if\n\n$$b\\tan\\frac{\\omega}{2}\\le c<b.$$\n\nIn what case does the equality hold?\n"
@title "IMO 1961 P5"
# Two sides and an angle at the midpoint of the third side
# Drag the tip of the upper arm. Use 0° < ω < 90° and exclude both endpoints.

B = (-4.5, 1.2) [label=""]
E = (0, 1.2) [label=""]
C = (-4.5, -1.2) [label=""]
F = (-1, -1.2) [label=""]
b = segment(B, E) [color=blue, width=2, label="b", label_angle=90]
c = segment(C, F) [color=teal, width=2, label="c", label_angle=90]
O = (1, -1.2) [label=""]
X = translate(O, (0, 0), (3, 0)) [label=""]
k = arc(X, rotate(X, O, 45), rotate(X, O, 90)) [hidden]
Y = on(k, 55) [label="", color=purple]
s_1 = segment(O, X)
s_2 = segment(O, Y)
m = mark_angle(X, O, Y) [label="ω", color=purple, label_dist=30]
