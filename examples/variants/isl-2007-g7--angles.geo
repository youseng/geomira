@version 2
@writeup "## ISL 2007 G7\n\nGiven an acute triangle $ABC$ with angles $\\alpha$, $\\beta$ and $\\gamma$ at vertices $A$, $B$ and $C$, respectively, such that $\\beta>\\gamma$. Point $I$ is the incenter, and $R$ is the circumradius. Point $D$ is the foot of the altitude from vertex $A$. Point $K$ lies on line $AD$ such that $AK=2R$, and $D$ separates $A$ and $K$. Finally, lines $DI$ and $KI$ meet sides $AC$ and $BC$ at $E$ and $F$, respectively.\n\nProve that if $IE=IF$ then $\\beta\\le3\\gamma$.\n"
@title "ISL 2007 G7"
# Two angle families
# Choose a view and vary its angle strictly between the indicated limits.

@layer reflected [visible=true]
@layer cyclic [visible=false]
@view reflection [layers=main,reflected,-cyclic] [note="E and F reflect across CI. Use 0° < α < 90°."]
@view circle [layers=main,-reflected,cyclic] [note="For the other family use 22.5° < γ < 30°."]
B = (-4, 0)
C = (4, 0)
# The branch where E and F reflect across CI. Vary α strictly between 0° and 90°.
# The other branch with a cyclic quadrilateral CFIE is in the second view.
α = param(0, 90, 67.95053569606554)
u = (180 - α)/2
m = tan(u/2)*sin(α/2)
p = 1/2 - m*sqrt(1-m*m)/sin(α)
q = (sin(u)*sin(u) - m*m)/sin(α)
A = translate(divide(B, C, p), B, rotate(divide(B, C, q), B, 90)) [layers=reflected]
abc = polygon(A, B, C) [layers=reflected]
I = incenter(A, B, C) [layers=reflected]
w = circumcircle(A, B, C) [hidden]
R = radius(w)
D = foot(A, B, C) [layers=reflected]
K = intersect(ray(A, D), circle(A, 2*R), far_from(A)) [layers=reflected]
E = intersect(line(D, I), segment(A, C)) [layers=reflected]
F = intersect(line(K, I), segment(B, C)) [layers=reflected]
s_1 = segment(A, K) [color=gray, layers=reflected]
s_2 = segment(D, E) [color=gray, layers=reflected]
s_3 = segment(K, I) [color=gray, layers=reflected]
s_4 = segment(I, E) [color=teal, layers=reflected]
s_5 = segment(I, F) [color=teal, layers=reflected]

claim IE = IF

γ = param(22.5, 30, 25)
A_2 = intersect(rotate(line(B, C), B, 3*γ), rotate(line(C, B), C, -γ)) [label="A", layers=cyclic]
I_2 = incenter(A_2, B, C) [label="I", layers=cyclic]
D_2 = foot(A_2, B, C) [label="D", layers=cyclic]
K_2 = intersect(ray(A_2, D_2), circle(A_2, 2*radius(circumcircle(A_2, B, C))), far_from(A_2)) [label="K", layers=cyclic]
E_2 = intersect(line(D_2, I_2), segment(A_2, C)) [label="E", layers=cyclic]
F_2 = intersect(line(K_2, I_2), segment(B, C)) [label="F", layers=cyclic]
caseABC = polygon(A_2, B, C) [layers=cyclic]
caseAK = segment(A_2, K_2) [color=gray, layers=cyclic]
caseDE = segment(D_2, E_2) [color=teal, layers=cyclic]
caseKI = segment(K_2, I_2) [color=teal, layers=cyclic]
claim I_2E_2 = I_2F_2
