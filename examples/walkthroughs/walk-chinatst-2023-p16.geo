@version 2
@writeup "## China TST 2023 P16\n\nAs shown, circles $\\Gamma$, $\\Gamma_1$, $\\Gamma_2$ are pairwise externally tangent and are all tangent to line $l$. Let $\\Gamma$ and $\\Gamma_1$ touch at $B_1$, $\\Gamma$ and $\\Gamma_2$ at $B_2$, and $\\Gamma_1$ and $\\Gamma_2$ at $C$. Circles $\\Gamma$, $\\Gamma_1$, $\\Gamma_2$ are tangent to $l$ at $A,A_1,A_2$, respectively, where $A$ lies on segment $A_1A_2$. Let lines $A_1C$ and $A_2B_2$ meet at $D_1$, and lines $A_2C$ and $A_1B_1$ meet at $D_2$. Prove that $D_1D_2\\parallel l$.\n"
@title "China TST 2023 P16 · Comparing horizontal runs at one height"
@layer centres [visible=false]
@layer contact [visible=false]
@layer rays [visible=false]
@layer other [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-centres,-contact,-rays,-other,-goal] [ask="Give Γ₁,Γ₂,Γ radii a²,b²,c². What does a right triangle between the centres say about A₁A₂?"] [note="Take the common tangent horizontal and all three circles above it. The centres are a²+b² apart with height difference |a²−b²|. Subtracting squares gives A₁A₂² = 4a²b², so the horizontal separation is 2ab."]
@view step_2 [layers=main,centres,-contact,-rays,-other,-goal] [ask="Since A lies between A₁ and A₂, what relation do the three square roots of the radii satisfy?"] [note="Applying the same calculation to each smaller gap gives A₁A = 2ac and AA₂ = 2bc. Hence ab = ac+bc, or 1/c = 1/a+1/b. This will match the horizontal runs for the crossing lines."]
@view step_3 [layers=main,centres,contact,-rays,-other,-goal] [ask="Set A₁=(0,0), A₂=(2ab,0). How does C divide the line of centres? What slope does A₁C have?"] [note="The division ratio is a² to b² by tangency. Thus C has coordinates (2a³b,2a²b²)/(a²+b²), giving slope b/a. The opposite ray from A₂ to C has slope −a/b."]
@view step_4 [layers=main,-centres,contact,rays,-other,-goal] [ask="At height y, how far horizontally have the two rays leading to D₁ moved? What equation determines this height?"] [note="A₁C has run ya/b. The ray A₂B₂ has slope −c/b by the same contact calculation, so its run toward the left is yb/c. At their crossing these add to 2ab. Thus the height of D₁ is 2ab/(a/b+b/c)."]
@view step_5 [layers=main,-centres,-contact,rays,other,-goal] [ask="D₂ has height 2ab/(b/a+a/c). Why are the denominators equal?"] [note="Use b/c = 1+b/a and a/c = 1+a/b. Both denominators are 1+a/b+b/a. The two points are distinct because the slopes of A₁C and A₁B₁ have different magnitudes b/a and c/a. Their line is therefore horizontal."]
@view step_6 [layers=main,-centres,-contact,-rays,other,goal] [ask="What height does the formula predict when the two outer circles have equal radii?"] [note="Setting a=b gives c=a/2 and both heights become 2a²/3. This checks the equal case directly. Reflection symmetry alone would not have established the unequal case."]
# Three externally tangent circles with a common tangent line
# Source: https://cdn.gaokzx.com/zixunzhan/202403/2c1e1679-a868-4b68-9cd1-6781b81e7bda.pdf#page=2
# Test 2, Day 2, Problem 16. English translation from Chinese.

A_1 = (-3.9, -2.1) [label_angle=257]
A_2 = (3, -2.1) [label_angle=278]
g = line(A_1, A_2)
v = param(1.03, 1.65, 1.22)
U = rotate(A_2, A_1, 90) [hidden]
O_1 = divide(A_1, U, 1/(2*v)) [hidden]
O_2 = translate(A_2, A_1, divide(A_1, U, v/2)) [hidden]
A = divide(A_1, A_2, 1/(1+v)) [label_angle=270]
k = v*v/((1+v)*(1+v))
O = translate(A, A_1, divide(A_1, O_1, k)) [hidden]
Γ = circle(O, A) [color=purple]
Γ_1 = circle(O_1, A_1) [color=blue]
Γ_2 = circle(O_2, A_2) [color=teal]
name = text(rotate(A, O, 120), "Γ") [color=purple, label_angle=195, label_dist=11]
name_1 = text(rotate(A_1, O_1, -135), "Γ_1") [color=blue, label_angle=135, label_dist=18]
name_2 = text(rotate(A_2, O_2, 132), "Γ_2") [color=teal, label_angle=42, label_dist=18]
name_3 = text(divide(A_1, A, -0.83), "l") [label_angle=90, label_dist=13]
B_1 = divide(O_1, O, 1/(1+k)) [label_angle=170, label_dist=11]
B_2 = divide(O_2, O, v*v/(v*v+k)) [label_angle=3, label_dist=11]
C = divide(O_1, O_2, 1/(1+v*v))
D_1 = intersect(line(A_1, C), line(A_2, B_2)) [color=purple]
D_2 = intersect(line(A_2, C), line(A_1, B_1)) [color=purple]
ac_1 = segment(A_1, C)
ac_2 = segment(A_2, C)
ad_1 = segment(A_1, D_2)
ad_2 = segment(A_2, D_1)
dd = segment(D_1, D_2) [color=purple, width=2, layers=goal]

rad_O_1O_2 = segment(O_1, O_2) [color=orange, layers=centres]
rad_O_1A_1 = segment(O_1, A_1) [color=orange, layers=centres]
rad_O_2A_2 = segment(O_2, A_2) [color=orange, layers=centres]
rad_OA = segment(O, A) [color=orange, layers=centres]

cont_O_1C = segment(O_1, C) [color=orange, layers=contact]
cont_O_2C = segment(O_2, C) [color=orange, layers=contact]
cont_A_1C = segment(A_1, C) [color=orange, layers=contact]

U_1 = foot(D_1, A_1, A_2) [color=orange, label="", layers=rays]
left_D_1U_1 = segment(D_1, U_1) [color=orange, layers=rays]
left_A_1D_1 = segment(A_1, D_1) [color=orange, layers=rays]
left_A_2D_1 = segment(A_2, D_1) [color=orange, layers=rays]

U_2 = foot(D_2, A_1, A_2) [color=teal, label="", layers=other]
right_D_2U_2 = segment(D_2, U_2) [color=teal, layers=other]
right_A_1D_2 = segment(A_1, D_2) [color=teal, layers=other]
right_A_2D_2 = segment(A_2, D_2) [color=teal, layers=other]
