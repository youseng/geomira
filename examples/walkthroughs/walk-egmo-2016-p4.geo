@version 2
@writeup "## EGMO 2016 P4\n\nTwo circles, $\\omega_{1}$ and $\\omega_{2}$, of equal radius intersect at different points $X_{1}$ and $X_{2}$. Consider a circle $\\omega$ externally tangent to $\\omega_{1}$ at a point $T_{1}$, and internally tangent to $\\omega_{2}$ at a point $T_{2}$. Prove that lines $X_{1}T_{1}$ and $X_{2}T_{2}$ intersect at a point lying on $\\omega$.\n"
@title "EGMO 2016 P4 · Two dilations and one image point"
@layer turn [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-turn,-first,-second,-goal] [ask="Name the large centres O₁,O₂ and their radius R. What symmetry exchanges both the centres and X₁,X₂?"] [note="Both centres lie on the perpendicular bisector of X₁X₂. Conversely both intersection points lie on the perpendicular bisector of O₁O₂ because the radii agree. Hence the segments have the same midpoint M. The half-turn about M exchanges the two pairs."]
@view step_2 [layers=main,turn,-first,-second,-goal] [ask="The vectors O₁X₁ and O₂X₂ are opposites. What map sends the first circle onto ω while keeping T₁ fixed?"] [note="Let K and r be the centre and radius of ω. The centres O₁ and K are on opposite sides of the external contact T₁, so the homothety about T₁ with factor −r/R sends O₁ to K and the first circle to ω. The negative sign is useful because the two radius vectors are opposite."]
@view step_3 [layers=main,turn,first,-second,-goal] [ask="Call the image of X₁ under this dilation P. Where does P lie, and how can we express the vector KP?"] [note="P lies on ω and on X₁T₁ since the homothety centre, a point and its image are collinear. In vectors KP = −(r/R) O₁X₁ = (r/R) O₂X₂. This positive coefficient suggests using internal tangency for the second circle."]
@view step_4 [layers=main,turn,first,second,-goal] [ask="Why is the homothety about T₂ taking the second circle to ω positive, and where does it send X₂?"] [note="The centres are on the same ray from T₂, so the factor is +r/R. Its image of X₂ has position vector (r/R) O₂X₂ from K. That is precisely KP, so the image is P and P belongs to X₂T₂ as well."]
@view step_5 [layers=main,-turn,first,second,goal] [ask="Both maps land at P on ω. Why are the two lines distinct, and where was the equal-radius assumption used?"] [note="Coincident lines would be X₁X₂, forcing T₁ to be X₁ or X₂. This would be a common contact of all three circles, impossible because the first two cross. Thus P is the intersection. Equal radii provided both a common midpoint for the half-turn and equal absolute scale factors."]
# Internal and external tangency to equal circles

O_1 = (-3, 0) [color=blue, layers=turn,first]
O_2 = (3, 0) [color=blue, layers=turn,second]
O = midpoint(O_1, O_2) [label="M", color=purple, layers=turn]
ω_1 = circle(O_1, 5) [color=blue, label="ω_1"]
ω_2 = circle(O_2, radius(ω_1)) [color=blue, label="ω_2", label_angle=105, label_dist=11]
X_1 = intersect(ω_1, ω_2, orient(+))
X_2 = intersect(ω_1, ω_2, other(X_1)) [label_angle=285]
# The two centre distances add to twice the common radius.
U = on(circle(O, radius(ω_1)), 19) [hidden]
V = foot(U, O_1, O_2) [hidden]
K = homothety(U, V, dist(O, X_1) / radius(ω_1)) [color=teal, layers=first,second]
T_1 = intersect(ω_1, ray(O_1, K), near(K))
T_2 = intersect(ω_2, ray(O_2, K), near(K))
ω = circle(K, T_1) [color=teal, label="ω"]
a = line(X_1, T_1) [color=purple]
b = line(X_2, T_2) [color=purple]
P = intersect(a, b) [layers=goal]

turn_O_1O_2 = segment(O_1, O_2) [color=orange, layers=turn]
turn_X_1X_2 = segment(X_1, X_2) [color=orange, layers=turn]
turn_O_1X_1 = segment(O_1, X_1) [color=orange, layers=turn]
turn_O_2X_2 = segment(O_2, X_2) [color=orange, layers=turn]

s1_O_1K = segment(O_1, K) [color=teal, layers=first]
s1_O_1X_1 = segment(O_1, X_1) [color=teal, layers=first]

s2_O_2K = segment(O_2, K) [color=orange, layers=second]
s2_O_2X_2 = segment(O_2, X_2) [color=orange, layers=second]

target_KP = segment(K, P) [color=purple, layers=goal]
