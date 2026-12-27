@version 2
@writeup "## RMM 2020 P1\n\nLet $ABC$ be a triangle with a right angle at $C$. Let $I$ be the incentre of triangle $ABC$, and let $D$ be the foot of the altitude from $C$ to $AB$. The incircle $\\omega$ of triangle $ABC$ is tangent to sides $BC$, $CA$, and $AB$ at $A_1$, $B_1$, and $C_1$, respectively. Let $E$ and $F$ be the reflections of $C$ in lines $C_1A_1$ and $C_1B_1$, respectively. Let $K$ and $L$ be the reflections of $D$ in lines $C_1A_1$ and $C_1B_1$, respectively.\n\nProve that the circumcircles of triangles $A_1EI$, $B_1FI$, and $C_1KL$ have a common point.\n"
@title "RMM 2020 P1 · Use the reflected feet to complete a rectangle"
@layer given [visible=true]
@layer square [visible=false]
@layer point [visible=false]
@layer box [visible=false]
@layer units [visible=false]
@layer product [visible=false]
@layer test [visible=false]
@layer answer [visible=false]
@view read [layers=main,given,-square,-point,-box,-units,-product,-test,-answer] [ask="Focus first on K and L. How large is the angle between the mirrors C₁A₁ and C₁B₁?"] [note="The quadrilateral CA₁IB₁ is a square since C is a right angle. The radii IA₁ and IB₁ make 90°, so the inscribed angle between the two mirror lines is 45°."]
@view rectangle [layers=main,-given,square,point,box,-units,-product,-test,-answer] [ask="Reflecting the same segment C₁D in two mirrors 45° apart turns one image 90° into the other. Why is P on (C₁KL)?"] [note="C₁K and C₁L are perpendicular with equal lengths. Complete the rectangle C₁KPL. Both C₁ and P subtend KL at a right angle, so P belongs to (C₁KL). We will show that P is also on the incircle."]
@view unit [layers=main,-given,square,point,box,units,-product,-test,-answer] [ask="Use complex coordinates with I=0 and C₁=1. Put A₁=a, B₁=b. Why are C=a+b and (a+b)²=2ab?"] [note="The square gives C=a+b, and b=±ia since the vectors are perpendicular unit radii. Thus a²+b²=0. Write c=a+b. Since AB is the vertical tangent at 1, D=1+iδ where δ is the imaginary part of c."]
@view reflect [layers=main,-given,-square,point,box,units,-product,-test,-answer] [ask="Reflection in the chord through 1 and a sends z to 1+a−a z̄. Apply it to D. What are K,L and P?"] [note="The formula is an orientation-reversing isometry fixing both endpoints. It gives K=1+iδa and L=1+iδb. The parallelogram gives P=K+L−1=1+iδc. Now iδ=(c−c̄)/2 and |c|²=2."]
@view point [layers=main,-given,-square,point,box,units,product,-test,-answer] [ask="So P=1+(c²−2)/2=ab lies on the unit circle. Reflect c in the first mirror. How does E simplify?"] [note="E=1+a−a(ā+b̄)=a−a/b. To test cyclicity of I,A₁,E,P, compare the directed angles viewing IE at A₁ and P. Complex division gives an efficient test."]
@view angles [layers=main,-given,-square,point,-box,-units,-product,test,-answer] [ask="At A₁ the angle from I to E is the argument of (E−a)/(−a)=1/b. What is (E−P)/(−P)?"] [note="It is 1−1/b+1/b²=(b+b̄−1)/b. The numerator is real, so the arguments agree modulo 180°. Thus P lies on (A₁EI). Exchanging a and b places P on (B₁FI) too."]
@view finish [layers=main,given,-square,point,-box,-units,-product,-test,answer] [ask="P belongs to all three named circles. Which use of the right angle forced the extra fact that P is on the incircle?"] [note="The right angle made the two unit radii perpendicular, forcing c²=2ab and |c|²=2. Those identities reduced P to the unit product ab. As usual the proof concerns the stated circumcircles where defined. In the isosceles case D=C₁ and K=L=C₁."]
# Reflections across two chords of the incircle
# Slide B along the perpendicular to CA at C. Exclude the isosceles limit where the last circle collapses.

C = (0, 0)
A = (5, 1)
B = on(perp(C, line(C, A)), -5/12)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = foot(C, A, B)
h = segment(C, D) [color=gray, dash=dashed]
A_1 = foot(I, B, C)
B_1 = foot(I, A, C) [label_angle=155]
C_1 = foot(I, A, B) [label_angle=305]
ω = circle(I, C_1) [color=gray, label="ω"]
a = line(C_1, A_1) [color=teal]
b = line(C_1, B_1) [color=blue]
E = reflect(C, a)
F = reflect(C, b)
K = reflect(D, a) [label_angle=70, label_dist=19]
L = reflect(D, b)
u = circumcircle(A_1, E, I) [color=teal, layers=given]
v = circumcircle(B_1, F, I) [color=blue, layers=given]
w = circumcircle(C_1, K, L) [color=purple, layers=given]

sq = polygon(C, A_1, I, B_1) [color=orange, layers=square]

P = reflect(C_1, midpoint(K, L)) [color=purple, layers=point]

rect = polygon(C_1, K, P, L) [color=purple, layers=box]
kl = segment(K, L) [color=purple, layers=box]
claim on(P, w)

real = line(I, C_1) [color=orange, dash=dashed, layers=units]
vertical = line(A, B) [color=gray, layers=units]
ia = segment(I, A_1) [color=teal, layers=units]
ib = segment(I, B_1) [color=blue, layers=units]

ip = segment(I, P) [color=purple, layers=product]
claim on(P, ω)

first = circumcircle(A_1, E, I) [color=teal, layers=test]
ie = segment(I, E) [color=orange, layers=test]
ep = segment(E, P) [color=teal, layers=test]
ea = segment(E, A_1) [color=teal, layers=test]
ip1 = segment(I, P) [color=teal, layers=test]

claim on(P, u)
claim on(P, v)
