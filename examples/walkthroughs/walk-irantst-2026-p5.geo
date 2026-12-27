@version 2
@writeup "## Iran TST 2026 P5\n\nTwo circles $\\omega_1$ and $\\omega_2$ intersect at points $A$ and $B$. A fixed point $C$ lies on $\\omega_1$ and $P$ is a point varying on the line $AB$ and outside of the segment $AB$. Points $R$ and $S$ are the tangency points of the lines through $P$ and tangent to $\\omega_2$ and $Q$ is the second intersection of the line $CP$ with $\\omega_1$. Let $O$ be the center of $\\omega_2$. Prove that as $P$ is varying, the circumcircle of $\\triangle QRS$ always passes through a fixed point on the line $OC$.\n"
@title "Iran TST 2026 P5 · Two inverse points and a fixed circle pencil"
@layer new [visible=false]
@layer fixed [visible=false]
@layer pair [visible=false]
@layer chord [visible=false]
@layer result [visible=false]
@view start [layers=main,-new,-fixed,-pair,-chord,-result] [ask="Put r = OR. Which product shows that Q is the inverse of C in the circle centered at P through R and S?"] [note="P lies on the radical axis outside both circles. Hence PR² = PS² = PA·PB = PC·PQ. As Q,C lie on the same ray from P, the circle γ centered at P with radius PR exchanges them by inversion."]
@view other [layers=main,new,-fixed,-pair,-chord,-result] [ask="The circles γ and ω₂ meet orthogonally. What point fixed independently of P pairs naturally with Q?"] [note="Take T on ray OC with OT·OC = r², the inverse of C in ω₂. The line OC is given, so C ≠ O. We will compare powers of Q and T in these two orthogonal circles."]
@view powers [layers=main,new,fixed,-pair,-chord,-result] [ask="Call the powers in ω₂ and γ respectively f and g. Let λ = PR²/PC². Express f(Q) and g(Q) using f(C),g(C)."] [note="With origin P let C have vector c and O vector o. Put k = PR² = |o|²−r². Then g(X) = |X|²−k and f(X) = |X|²−2o·X+k. Substituting Q = λc with λ|c|² = k gives g(Q) = −λg(C) and f(Q) = λf(C). Only the power in the inverting circle changes sign."]
@view swap [layers=main,-new,fixed,pair,-chord,-result] [ask="Put μ = r²/OC². Interchange the circles. How does the pair of powers at T compare with that at Q?"] [note="The same expansion from O gives f(T) = −μf(C), g(T) = μg(C). Thus the pair at T equals −μ/λ times the pair at Q. There is no division by a power, so this includes C = A or C = B."]
@view pencil [layers=main,new,fixed,-pair,chord,-result] [ask="Every circle through R,S has power af+bg for some a+b = 1. Why, and what does the proportionality give?"] [note="The difference between its power and f is an affine function vanishing on line RS, hence a multiple of g−f. For (QRS) the combination vanishes at Q, so it vanishes at T as well. Thus T is on every defined member of the family."]
@view check [layers=main,-new,fixed,-pair,chord,result] [ask="Why is T unchanged as P varies? Which positions must be understood as excluded by the construction?"] [note="Only C,O,r enter OT = r²/OC. A position with no second intersection Q or with Q,R,S collinear does not define the requested circle. The argument applies on both extensions of AB wherever all named objects exist."]
# A moving point on the common chord extended
# Source: https://artofproblemsolving.com/community/c6h3845446p38333587

J = (-3.5, 0) [hidden]
O = (4, 0)
A = (0, 4)
w_1 = circle(J, A) [color=blue, label="ω_1", label_angle=20, label_dist=9]
w_2 = circle(O, A) [color=teal, label="ω_2"]
B = intersect(w_1, w_2, other(A))
C = on(w_1, 195)
ab = line(A, B) [color=gray]
P = on(ray(B, reflect(A, B)), 7/20) [label_angle=35, label_dist=11]
R = tangent_point(P, w_2, orient(+))
S = tangent_point(P, w_2, other(R))
pr = segment(P, R) [color=teal]
ps = segment(P, S) [color=teal]
cp = line(C, P) [color=blue]
Q = intersect(cp, w_1, other(C))
oc = line(O, C) [color=gray, dash=dashed]
u = circumcircle(Q, R, S) [color=purple, layers=result]

gamma = circle(P, R) [color=orange, layers=new]
or1 = segment(O, R) [color=orange, layers=new]
right = mark_right(O, R, P) [color=orange, layers=new]

T = homothety(C, O, dist(O,R)*dist(O,R)/(dist(O,C)*dist(O,C))) [color=purple, layers=fixed]
ot1 = segment(O, T) [color=purple, layers=fixed]

pq = segment(P, Q) [color=orange, width=2, layers=pair]
ct = segment(C, T) [color=teal, layers=pair]

rs = segment(R, S) [color=orange, layers=chord]
