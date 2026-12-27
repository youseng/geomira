@version 2
@writeup "## Malaysian IMO TST 2025 P12\n\nTwo circles $\\omega_1$ and $\\omega_2$ are externally tangent at a point $A$. Let $\\ell$ be a line tangent to $\\omega_1$ at $B\\ne A$ and $\\omega_2$ at $C\\ne A$. Let $BX$ and $CY$ be diameters in $\\omega_1$ and $\\omega_2$ respectively. Suppose points $P$ and $Q$ lies on $\\omega_2$ such that $XP$ and $XQ$ are tangent to $\\omega_2$, and points $R$ and $S$ lies on $\\omega_1$ such that $YR$ and $YS$ are tangent to $\\omega_1$.\n\na) Prove that the points $P,Q,R,S$ lie on a circle $\\Gamma$.\n\nb) Prove that the four segments $XP,XQ,YR,YS$ determine a quadrilateral with an incircle $\\gamma$, and its radius is $\\frac{1}{\\sqrt{5}}$ times the radius of $\\Gamma$.\n"
@title "Malaysian IMO TST 2025 P12"
# Four tangent segments and two circles
# Show radii and move O₁ above B. Either circle can be larger. Use the separate equal-radii drawing for part a.
# Source: https://artofproblemsolving.com/community/c4305847
# Day 4, March 6, 2025. Proposed by Ivan Chan Kai Chin.

B = (-2, 0)
C = (2, 0)
ell = line(B, C)
ellName = text(homothety(C, B, -0.38), "ℓ") [label_angle=270, label_dist=8]
@layer radii [visible=false]
O_1 = on(ray(B, rotate(C, B, 90)), 0.75) [layers=radii]
k = ratio(B, O_1, B, C)
O_2 = homothety(rotate(B, C, -90), C, 1 / (4 * k)) [hidden]
ω_1 = circle(O_1, B) [color=blue]
ω_2 = circle(O_2, C) [color=blue]
A = divide(O_1, O_2, radius(ω_1) / (radius(ω_1) + radius(ω_2))) [color=blue]
name1 = text(on(ω_1, 150), "ω_1") [color=blue, label_angle=150, label_dist=11]
name2 = text(on(ω_2, 340), "ω_2") [color=blue, label_angle=344, label_dist=9]
X = reflect(B, O_1)
Y = reflect(C, O_2)
bx = segment(B, X)
cy = segment(C, Y)
P = tangent_point(X, ω_2, orient(-))
Q = tangent_point(X, ω_2, orient(+))
R = tangent_point(Y, ω_1, orient(-))
S = tangent_point(Y, ω_1, orient(+))
xp = segment(X, P)
xq = segment(X, Q)
yr = segment(Y, R)
ys = segment(Y, S)
M = intersect(xp, ys) [hidden]
N = intersect(xq, yr) [hidden]
Γ = circle(P, Q, R) [color=teal, width=2]
I = intersect(bisector(P, X, Q), bisector(R, Y, S)) [hidden]
γ = circle(I, foot(I, X, P)) [color=purple, width=2]
largeName = text(on(Γ, 176), "Γ") [color=teal, label_angle=176, label_dist=9]
smallName = text(on(γ, 174), "γ") [color=purple, label_angle=350, label_dist=8]

claim S on Γ
