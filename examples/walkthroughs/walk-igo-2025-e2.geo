@version 2
@writeup "## IGO 2025 Elementary P2\n\nAn equilateral triangle $ABC$ is given. Points $O_{1}, O_{2}$ lie on the sides $AB,AC$ respectively. It is known that the circle centered at $O_{1}$ and passing through $B$ is externally tangent to the circle centered at $O_{2}$ and passing through $C$ at a point $P$ inside the triangle. Find the angle $\\angle{BPC}$.\n"
@title "IGO 2025 Elementary P2 · Count the same angle from two sides"
@layer centres [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer inner [visible=false]
@view read [layers=main,-centres,-left,-right,-inner] [ask="Which three points are collinear because of external tangency? Which two triangles each have two equal sides?"] [note="The line of centres passes through the contact point P, with P between O₁ and O₂. In the two circles the radii give O₁B=O₁P and O₂C=O₂P. These create two isosceles triangles."]
@view base [layers=main,centres,left,-right,-inner] [ask="Write α=∠PBO₁. What angle at P also equals α? Do the same with β=∠PCO₂."] [note="The base angles give ∠BPO₁=α and ∠CPO₂=β. Since P is on the segment joining points on AB and AC, both B and C lie on the same side of that segment’s line."]
@view straight [layers=main,centres,left,right,-inner] [ask="α, ∠BPC and β fill a straight angle. What expression for ∠BPC follows? Where else could α and β appear?"] [note="From the straight angle, ∠BPC=180°−α−β. Since the larger triangle is equilateral and P is interior, the two angles at B and C in triangle BPC are 60°−α and 60°−β."]
@view second [layers=main,centres,-left,-right,inner] [ask="Triangle BPC has base angles 60°−α and 60°−β. Compare its third angle with 180°−α−β. What is α+β?"] [note="The triangle sum gives ∠BPC=60°+α+β. Equality with 180°−α−β yields 2(α+β)=120°. Only the sum of the two angles is determined."]
@view check [layers=main,centres,left,right,inner] [ask="Now α+β=60°. What is ∠BPC? Would the result change if one circle were much larger?"] [note="Both expressions give 120°. No length comparison entered the argument, so the answer holds for every allowed pair of radii. Equal radii would merely give α=β=30° as a special check."]
# Two externally tangent circles in an equilateral triangle

B = (-4, 0)
C = (4, 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
O_1 = on(segment(A, B), 29/50)
U = divide(A, C, 1 + dist(O_1, B) / dist(A, C)) [hidden]
O_2 = intersect(segment(A, C), perp_bisector(O_1, U))
ω_1 = circle(O_1, B) [color=teal]
ω_2 = circle(O_2, C) [color=blue]
P = divide(O_1, O_2, dist(O_1, B) / dist(O_1, O_2))
bp = segment(B, P) [color=purple]
cp = segment(C, P) [color=purple]
p = mark_angle(B, P, C) [color=purple]

oo = segment(O_1, O_2) [color=orange, layers=centres]
claim collinear(O_1, P, O_2)

triL = polygon(O_1, B, P) [color=teal, layers=left]
claim angle(P, B, O_1) = angle(B, P, O_1)

triR = polygon(O_2, C, P) [color=blue, layers=right]
claim angle(P, C, O_2) = angle(C, P, O_2)

tri = polygon(B, P, C) [color=purple, layers=inner]
