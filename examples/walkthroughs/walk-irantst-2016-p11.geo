@version 2
@writeup "## Iran TST 2016 P11\n\nLet $P$ and $P'$ be two unequal regular $n$-gons and $A$ and $A'$ two points inside $P$ and $P'$, respectively. Suppose $\\{d_1,d_2,\\ldots,d_n\\}$ are the distances from $A$ to the vertices of $P$ and $\\{d'_1,d'_2,\\ldots,d'_n\\}$ are the distances from $A'$ to the vertices of $P'$. Is it possible for $\\{d'_1,d'_2,\\ldots,d'_n\\}$ to be a permutation of $\\{d_1,d_2,\\ldots,d_n\\}$?\n"
@title "Iran TST 2016 P11 · Recover the radius from unordered distances"
@layer radius [visible=false]
@layer single [visible=false]
@layer spokes [visible=false]
@layer circles [visible=false]
@view read [layers=main,-radius,-single,-spokes,-circles] [ask="A permutation loses the order of the vertices. Which statistics of the two lists would still agree?"] [note="Every sum of powers agrees. The mean of the squared distances is a natural start because the cosine rule makes each square linear in a cosine. The drawings show n=5. The calculation works for every n≥3."]
@view first [layers=main,radius,single,-spokes,-circles] [ask="For one polygon use circumradius R, centre O and r=OA. How does dⱼ² depend on the central angle θⱼ from OA?"] [note="The cosine rule gives dⱼ²=R²+r²−2Rr cos θⱼ. If A=O use any starting direction for the angles. The formula still holds because the cosine term vanishes."]
@view sum [layers=main,radius,single,spokes,-circles] [ask="The angles are evenly spaced. Why do the cosines average to zero even when n is odd?"] [note="The vectors exp(iθⱼ) form a rotated set of nth roots of unity. Their sum is zero by the finite geometric series, since the ratio e^(2πi/n) differs from 1. Taking real parts gives mean cos θⱼ=0. Thus the mean m of dⱼ² equals R²+r²."]
@view squares [layers=main,-radius,single,spokes,-circles] [ask="How can the mean of (dⱼ²−m)² separate R and r? What is the mean of cos² θⱼ?"] [note="Use cos² θ=(1+cos 2θ)/2. The doubled angles also have vanishing cosine sum because e^(4πi/n)≠1 for n≥3. Thus the mean squared deviation v is 4R²r²/2=2R²r²."]
@view roots [layers=main,-radius,-single,-spokes,circles] [ask="We know R²+r²=m and R²r²=v/2. Which two numbers are roots of t²−mt+v/2? How does interiority order them?"] [note="The roots are R² and r². An interior point of the polygon is strictly inside its circumcircle, so R² is always the larger root. The argument includes r=0."]
@view check [layers=main,radius,single,-spokes,circles] [ask="Two permuted lists force the same R. Why is the answer no? What if one point could lie outside?"] [note="A regular n-gon is determined up to congruence by its circumradius. The polygons would therefore be equal in size. Choose 0<r<R cos(π/n), so the point is interior for any direction. Swapping R and r in the cosine formula keeps every distance unchanged but puts the new point outside."]
# Distances to the vertices of two regular polygons
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 2, day 2, problem 5.

# 2016 Team Selection Test, p. 15, problem 7.

# The diagram shows n = 5. Drag A and A' inside the two pentagons.
O = (-4, 0) [color=gray]
P_1 = (-4, 3.25) [label=""]
A = (-4.875, 0.375)
O' = (3.125, 0) [color=gray]
P_1' = (3.625, 2.5) [label=""]
A' = (3.75, -0.625)
P_2 = rotate(P_1, O, 72) [label=""]
P_3 = rotate(P_1, O, 144) [label=""]
P_4 = rotate(P_1, O, 216) [label=""]
P_5 = rotate(P_1, O, 288) [label=""]
poly = polygon(P_1, P_2, P_3, P_4, P_5) [color=blue]
d_1 = segment(A, P_1) [color=blue, dash=dashed]
d_2 = segment(A, P_2) [color=blue, dash=dashed]
d_3 = segment(A, P_3) [color=blue, dash=dashed]
d_4 = segment(A, P_4) [color=blue, dash=dashed]
d_5 = segment(A, P_5) [color=blue, dash=dashed]
P_2' = rotate(P_1', O', 72) [label=""]
P_3' = rotate(P_1', O', 144) [label=""]
P_4' = rotate(P_1', O', 216) [label=""]
P_5' = rotate(P_1', O', 288) [label=""]
poly' = polygon(P_1', P_2', P_3', P_4', P_5') [color=teal]
d_1' = segment(A', P_1') [color=teal, dash=dashed]
d_2' = segment(A', P_2') [color=teal, dash=dashed]
d_3' = segment(A', P_3') [color=teal, dash=dashed]
d_4' = segment(A', P_4') [color=teal, dash=dashed]
d_5' = segment(A', P_5') [color=teal, dash=dashed]

oa = segment(O, A) [color=orange, layers=radius]
ap = segment(A, P_1) [color=purple, layers=radius]
oa1 = segment(O', A') [color=orange, layers=radius]
op1 = segment(O', P_1') [color=orange, layers=radius]

op = segment(O, P_1) [color=orange, layers=single]

op2 = segment(O, P_2) [color=orange, layers=spokes]
op3 = segment(O, P_3) [color=orange, layers=spokes]
op4 = segment(O, P_4) [color=orange, layers=spokes]
op5 = segment(O, P_5) [color=orange, layers=spokes]
claim dist(O, P_1) = dist(O, P_3)

left = circle(O, P_1) [color=blue, layers=circles]
right = circle(O', P_1') [color=teal, layers=circles]
claim on(P_4, left)
claim on(P_4', right)
