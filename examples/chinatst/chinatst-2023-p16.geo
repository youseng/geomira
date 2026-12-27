@version 2
@writeup "## China TST 2023 P16\n\nAs shown, circles $\\Gamma$, $\\Gamma_1$, $\\Gamma_2$ are pairwise externally tangent and are all tangent to line $l$. Let $\\Gamma$ and $\\Gamma_1$ touch at $B_1$, $\\Gamma$ and $\\Gamma_2$ at $B_2$, and $\\Gamma_1$ and $\\Gamma_2$ at $C$. Circles $\\Gamma$, $\\Gamma_1$, $\\Gamma_2$ are tangent to $l$ at $A,A_1,A_2$, respectively, where $A$ lies on segment $A_1A_2$. Let lines $A_1C$ and $A_2B_2$ meet at $D_1$, and lines $A_2C$ and $A_1B_1$ meet at $D_2$. Prove that $D_1D_2\\parallel l$.\n"
@title "China TST 2023 P16"
# Three externally tangent circles with a common tangent line
# Source: https://cdn.gaokzx.com/zixunzhan/202403/2c1e1679-a868-4b68-9cd1-6781b81e7bda.pdf#page=2
# Test 2, Day 2, Problem 16. English translation from Chinese.

# Slide A strictly between A₁ and A₂ for the full positive range of v. The midpoint gives equal outer radii.

A_1 = (-3.9, -2.1) [label_angle=257]
A_2 = (3, -2.1) [label_angle=278]
g = line(A_1, A_2)
A = on(segment(A_1, A_2), 50/111) [label_angle=270]
v = ratio(A, A_2, A, A_1)
U = rotate(A_2, A_1, 90) [hidden]
O_1 = divide(A_1, U, 1/(2*v)) [hidden]
O_2 = translate(A_2, A_1, divide(A_1, U, v/2)) [hidden]
k = v*v/((1+v)*(1+v))
O = translate(A, A_1, divide(A_1, O_1, k)) [hidden]
Γ = circle(O, A) [color=purple]
Γ_1 = circle(O_1, A_1) [color=blue]
Γ_2 = circle(O_2, A_2) [color=teal]
name = text(rotate(A, O, 120), "Γ") [color=purple, label_angle=195, label_dist=11]
name_1 = text(rotate(A_1, O_1, -135), "Γ_1") [color=blue, label_angle=135, label_dist=18]
name_2 = text(rotate(A_2, O_2, 132), "Γ_2") [color=teal, label_angle=42, label_dist=18]
name_3 = text(divide(A_1, A, -0.83), "l") [label_angle=90, label_dist=13]
B_1 = insimilicenter(Γ_1, Γ) [label_angle=170, label_dist=11]
B_2 = insimilicenter(Γ_2, Γ) [label_angle=3, label_dist=11]
C = insimilicenter(Γ_1, Γ_2)
D_1 = intersect(line(A_1, C), line(A_2, B_2)) [color=purple]
D_2 = intersect(line(A_2, C), line(A_1, B_1)) [color=purple]
ac_1 = segment(A_1, C)
ac_2 = segment(A_2, C)
ad_1 = segment(A_1, D_2)
ad_2 = segment(A_2, D_1)
dd = segment(D_1, D_2) [color=purple, width=2]

claim A_1A_2 ∥ D_1D_2
