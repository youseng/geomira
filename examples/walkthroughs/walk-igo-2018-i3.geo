@version 2
@writeup "## IGO 2018 Intermediate P3\n\nLet $\\omega_1,\\omega_2$ be two circles with centers $O_1$ and $O_2$, respectively. These two circles intersect each other at points $A$ and $B$. Line $O_1B$ intersects $\\omega_2$ for the second time at point $C$, and line $O_2A$ intersects $\\omega_1$ for the second time at point $D$. Let $X$ be the second intersection of $AC$ and $\\omega_1$. Also $Y$ is the second intersection point of $BD$ and $\\omega_2$. Prove that $CX = DY$.\n"
@title "IGO 2018 Intermediate P3 · Make a power formula symmetric"
@layer axis [visible=false]
@layer chord [visible=false]
@layer secant [visible=false]
@layer pair [visible=false]
@view start [layers=main,-axis,-chord,-secant,-pair] [ask="To compare CX and DY, which circle has a useful power at C? What length would still have to be found?"] [note="Line CAX is a secant of the first circle. Thus CX = |CO₁²−r²|/CA, where r is its radius. A formula symmetric in r and the second radius s will also give DY. Use absolute values because secant orders can vary."]
@view axis [layers=main,axis,-chord,-secant,-pair] [ask="Put L at the midpoint of AB and d = O₁O₂. If m is the signed coordinate of L from O₁ towards O₂, what is 2dm?"] [note="The line of centres is perpendicular to AB through L. Subtracting the squared distances from A gives r²−s² = m²−(d−m)². Therefore 2dm = d²+r²−s². The coordinate m need not be positive."]
@view chord [layers=main,axis,chord,-secant,-pair] [ask="View AC as a chord of the second circle. How can the angle at B give CA in terms of r,s and m?"] [note="By the extended sine rule CA = 2s sin ∠CBA. Since B,C,O₁ are collinear, the sine equals that of the angle between BO₁ and BA, namely |m|/r by right triangle BO₁L. Thus CA = 2s|m|/r. If m = 0 then A = C and AC would not define a line."]
@view power [layers=main,axis,-chord,secant,-pair] [ask="Measure from O₁ towards B and call the signed coordinate of C t. What is the product rt?"] [note="Power at O₁ with respect to the second circle gives rt = d²−s². Our numerator at C is |t²−r²|. Factor it to bring back m and cancel a length."]
@view factor [layers=main,-axis,chord,secant,-pair] [ask="Expand (t+r)(t−r). Which of these two factors contains exactly 2dm?"] [note="We have t+r = (d²+r²−s²)/r = 2dm/r and t−r = (d²−s²−r²)/r. Dividing the absolute product by 2s|m|/r leaves CX = d|d²−r²−s²|/(rs)."]
@view finish [layers=main,-axis,-chord,-secant,pair] [ask="Exchange A with B and the two circle names. Which expression will you find for DY?"] [note="The exchange takes C to D and X to Y. It swaps r,s but preserves d, so it gives exactly the same expression. Therefore CX = DY independently of which secant starts inside its circle."]
# Two secants through the centers of intersecting circles

O_1 = (-1.6, -1.2) [label_angle=90]
O_2 = (1.6, 1.2)
A = (-1.22, 0.96)
ω_1 = circle(O_1, A) [color=blue, label="ω_1"]
ω_2 = circle(O_2, A) [color=teal, label="ω_2"]
B = intersect(ω_1, ω_2, other(A))
C = intersect(line(O_1, B), ω_2, other(B))
D = intersect(line(O_2, A), ω_1, other(A))
s_1 = segment(O_1, C) [color=gray]
s_2 = segment(O_2, D) [color=gray]
s_3 = segment(A, C) [color=purple]
s_4 = segment(B, D) [color=purple]
X = intersect(line(A, C), ω_1, other(A))
Y = intersect(line(B, D), ω_2, other(B))

L = midpoint(A, B) [color=orange, layers=axis]
ab = segment(A, B) [color=gray, dash=dashed, layers=axis]
axis = line(O_1, O_2) [color=orange, dash=dashed, layers=axis]

ac = segment(A, C) [color=orange, width=2, layers=chord]
bo = segment(B, O_1) [color=blue, layers=chord]

oc = segment(O_1, C) [color=orange, width=2, layers=secant]

sCX = segment(C, X) [color=orange, width=2, layers=pair]
sDY = segment(D, Y) [color=orange, width=2, layers=pair]

claim CX = DY
