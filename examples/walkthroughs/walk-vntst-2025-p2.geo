@version 2
@writeup "## Vietnam TST 2025 P2\n\nLet $ABC$ be an acute, non-isosceles triangle with orthocenter $H$ . Let $D, E, F$ be the reflections of $H$ over $BC, CA, AB$ , respectively, and let $A', B', C'$ be the reflections of $A, B, C$ over $BC, CA, AB$ , respectively. Let $S$ be the circumcenter of triangle $A'B'C'$ , and let $H'$ be the orthocenter of triangle $DEF$ . Define $J$ as the center of the circle passing through the three projections of $H$ onto the lines $B'C', C'A', A'B'$ . Prove that $HJ$ is parallel to $H'S$ .\n"
@title "Vietnam TST 2025 P2 · Find the direction of the pedal centre"
@layer reflections [visible=false]
@layer original [visible=true]
@layer feet [visible=true]
@layer result [visible=false]
@layer reflected [visible=false]
@layer outer [visible=false]
@layer axis [visible=false]
@layer candidate [visible=false]
@layer origin [visible=false]
@layer tpoint [visible=false]
@view read [layers=main,-reflections,original,feet,-result,-reflected,-outer,-axis,-candidate,-origin,-tpoint] [ask="Use the unit circumcircle centred at O. Write p=a+b+c, q=ab+bc+ca, r=abc. What are the coordinates of H,D and A′?"] [note="We have h=p and the reflection in BC is z↦b+c−bc·z̄, as it fixes b,c. Thus d=−bc/a and A′ has coordinate u=b+c−bc/a. From a³−pa²+qa−r=0 this also equals 2p−2a−q/a. Write v,w for B′,C′."]
@view ortho [layers=main,-reflections,original,-feet,-result,reflected,-outer,-axis,-candidate,origin,-tpoint] [ask="D,E,F are on the unit circle. How can we express h′=d+e+f, then the sum u+v+w?"] [note="We get h′=−r(1/a²+1/b²+1/c²)=2p−q²/r. Since u=d+p−a and cyclically, u+v+w=2p+h′. Our aim is to put S on OH′ and to find the vector HJ as a multiple of h′."]
@view centre [layers=main,-reflections,-original,-feet,-result,reflected,outer,-axis,-candidate,origin,-tpoint] [ask="Write s for S. Subtract |u−s|²=|v−s|². Can comparing the coefficients of c also use the other two pairs?"] [note="Use u=2p−2a−q/a and ū=2q/r−2/a−pa/r. Subtraction gives r(u−v)/(a−b)=qc−2r and r(ū−v̄)/(a−b)=2c−p. Expanding gives |u|²=pq/r+4−2qa/r−2p/a. Hence s(2c−p)+s̄(qc−2r)=2pc−2q, a linear identity valid for c,a,b."]
@view solve [layers=main,-reflections,-original,-feet,-result,-reflected,outer,axis,-candidate,origin,tpoint] [ask="Thus 2s+qs̄=2p and ps+2rs̄=2q. Why does this put S on OH′? What point T has coordinate (u+v+w)/2?"] [note="Eliminating s̄ gives (4−|p|²)s=2h′ since q/r=p̄. Also 0<|p|<1 because H is inside the unit circle and ABC is scalene. Hence h′≠0 and S differs from H′. The proposed point has t=p+h′/2, so HT is parallel to H′S."]
@view candidate [layers=main,-reflections,-original,-feet,-result,-reflected,-outer,-axis,candidate,-origin,tpoint] [ask="We have HT∥H′S. To show J is the midpoint of HT, try isogonality. What quotient tests the two rays from A′?"] [note="It suffices that (p−u)(t−u)/((v−u)(w−u)) be real, since arguments then say that A′H and A′T make opposite turns from A′B′ and A′C′. For the same reason this tests the corresponding lines even if the rays lie outside the angle."]
@view factor [layers=main,-reflections,-original,-feet,-result,-reflected,-outer,-axis,candidate,-origin,tpoint] [ask="Check v+w−u=(bc+ab−ac)(bc+ac−ab)/r. What cancels in the isogonality quotient?"] [note="Since u−v=(b−a)(ab−bc−ac)/(ab), and similarly for u−w, the quotient reduces to (a²+bc)/(2(a−b)(a−c)). Conjugation fixes this expression because ā=1/a and cyclically. Thus H,T are isogonal at all three vertices of A′B′C′."]
@view pedal [layers=main,-reflections,-original,feet,-result,-reflected,-outer,-axis,candidate,-origin,tpoint] [ask="For the midpoint L of HT and foot X from H to one side, why is LX²=HT²/4 plus the product of signed distances to that side?"] [note="Use the side as horizontal axis. With H=(h₁,h₂), T=(t₁,t₂) and X=(h₁,0), expanding LX² gives HT²/4+h₂t₂. At each vertex isogonality makes the products for adjacent sides equal, by multiplying the two distances from the vertex by the two equal pairs of sines."]
@view finish [layers=main,-reflections,-original,feet,result,-reflected,-outer,axis,-candidate,origin,tpoint] [ask="The signed products agree, so L is J. Can you now read off the exact vector HJ and verify the desired parallelism?"] [note="Since t=p+h′/2, the midpoint gives j=p+h′/4. Thus HJ is one quarter of OH′ as vectors. We already proved S lies on OH′, so HJ∥H′S."]
# Two reflected triangles and three projections
# Source: https://artofproblemsolving.com/community/c6h3534826

B = (-4, 0) [label_angle=255, label_dist=6]
C = (4, 0)
A = (-3.375, 4.625)
abc = polygon(A, B, C)

H = orthocenter(A, B, C)
D = reflect(H, line(B, C)) [label_angle=30, label_dist=7, layers=original]
E = reflect(H, line(C, A)) [label_dist=10, layers=original]
F = reflect(H, line(A, B)) [label_angle=225, label_dist=7, layers=original]
A' = reflect(A, line(B, C))
B' = reflect(B, line(C, A))
C' = reflect(C, line(A, B))
aa = segment(A, A') [color=gray, dash=dashed, layers=reflections]
bb = segment(B, B') [color=gray, dash=dashed, layers=reflections]
cc = segment(C, C') [color=gray, dash=dashed, layers=reflections]
def = polygon(D, E, F) [color=teal, layers=original]
image = polygon(A', B', C') [color=blue]
S = circumcenter(A', B', C') [label_angle=115, label_dist=8]
H' = orthocenter(D, E, F) [label_dist=10]
X = foot(H, line(B', C')) [color=blue, layers=feet]
Y = foot(H, line(C', A')) [label="", color=blue, layers=feet]
Z = foot(H, line(A', B')) [label="", color=blue, layers=feet]
hx = segment(H, X) [color=blue, dash=dashed, layers=feet]
hy = segment(H, Y) [color=blue, dash=dashed, layers=feet]
hz = segment(H, Z) [color=blue, dash=dashed, layers=feet]
J = circumcenter(X, Y, Z) [label_angle=225]
j = circle(J, X) [color=blue, layers=feet]
hj = line(H, J) [color=purple, layers=result]
hs = line(H', S) [color=purple, layers=result]

O = circumcenter(A, B, C) [color=orange, layers=origin]
T = homothety(centroid(A', B', C'), O, 3/2) [color=purple, layers=tpoint]

u0 = circumcircle(A, B, C) [color=gray, layers=reflected]
claim on(D, u0)
claim on(E, u0)
claim on(F, u0)

circ = circumcircle(A', B', C') [color=blue, layers=outer]

direction = line(O, H') [color=orange, layers=axis]
claim collinear(O, S, H')
claim parallel(hj, hs)

ah = segment(A', H) [color=orange, layers=candidate]
at = segment(A', T) [color=purple, layers=candidate]
ht = segment(H, T) [color=purple, layers=candidate]
claim collinear(H, J, T)
claim JH = JT
