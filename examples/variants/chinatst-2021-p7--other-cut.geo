@version 2
@writeup "## China TST 2021 P7\n\nAs shown, quadrilateral $ABCD$ is inscribed in circle $\\Gamma$ and $AB+BC=AD+DC$. Let $E$ be the midpoint of arc $BCD$ and $F$ the point diametrically opposite $A$ ($F$ does not coincide with $C$). Let $I$ be the incenter of $\\triangle ABC$, $J$ the excenter of $\\triangle ABC$ lying inside $\\angle BAC$, and $K$ the incenter of $\\triangle BCD$. Point $P$ is such that $\\triangle BIC$ and $\\triangle KPJ$ are directly similar (vertices correspond in the indicated order). Prove that the intersection of lines $EK$ and $PF$ lies on circle $\\Gamma$.\n"
@title "China TST 2021 P7"
# Other choice of D
# Keep A, B, C, D in cyclic order with C distinct from F.
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=77

O = (0, 0) [hidden]
Γ = circle(O, 5) [color=blue]
U = on(Γ, 0) [hidden]
V = reflect(U, O) [hidden]
name = text(V, "Γ") [color=blue, label_angle=180, label_dist=16]
A = on(Γ, 278)
B = on(Γ, 347)
C = reflect(A, line(O, U)) [label_angle=20, label_dist=12]
r = dist(B, V) * dist(U, A) / dist(V, A)
D = intersect(Γ, circle(U, r), opposite_side(A, line(O, U)))
p = polygon(A, B, C, D)
ac = segment(A, C)
bd = segment(B, D)
E = arc_midpoint(B, C, D)
F = reflect(A, O)
af = segment(A, F) [dash=dashed, color=gray]
I = incenter(A, B, C) [color=teal]
J = excenter(A, B, C) [color=teal]
K = incenter(B, C, D) [color=teal]
P = spiral(I, B, C, K, J) [color=teal]
bi = segment(B, I) [color=teal]
ic = segment(I, C) [color=teal]
kpj = polygon(K, P, J) [color=teal]
T = intersect(line(E, K), line(P, F)) [color=purple, label=""]
et = segment(E, T) [color=purple, width=2]
tf = segment(T, F) [color=purple, width=2]

claim T on Γ
