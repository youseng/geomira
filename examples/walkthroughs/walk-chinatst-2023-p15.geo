@version 2
@writeup "## China TST 2023 P15\n\nFor a convex quadrilateral $ABCD$, call a point $P$ in its interior balanced if\n\n(1) $P$ lies on neither $AC$ nor $BD$,\n\n(2) letting $AP,BP,CP,DP$ meet the boundary of $ABCD$ again at $A',B',C',D'$, respectively, we have\n\n$$AP\\cdot PA'=BP\\cdot PB'=CP\\cdot PC'=DP\\cdot PD'.$$\n\nFind the maximum possible number of balanced points.\n"
@title "China TST 2023 P15 · Which regions can contain a balanced point?"
@layer base [visible=true]
@layer sectors [visible=false]
@layer inverse [visible=false]
@layer axis [visible=false]
@layer parallelSides [visible=false]
@layer example [visible=false]
@view step_1 [layers=main,base,-sectors,-inverse,-axis,-parallelSides,-example] [ask="Let O be the diagonal intersection. Relabel so P lies inside OBC. Which sides contain the four primed points?"] [note="The diagonals split the interior into four sectors. In OBC, rays from A,D through P exit on BC, while the rays from B,C exit on CD,AB respectively. Denote the common positive product by k. With P as origin, the operation sending each vertex to its primed point is X ↦ −kX/|X|², an involution."]
@view step_2 [layers=main,base,sectors,-inverse,-axis,-parallelSides,-example] [ask="Normalize BC to y = −1 and write A′,D′,B,C at abscissas u,v,m,n. What are A,D,B′,C′?"] [note="Each is obtained by applying f(z) = k(−z,1)/(1+z²) to the appropriate abscissa. Thus A = f(u), D = f(v), B′ = f(m), C′ = f(n). These four points lie on the circle x²+y² = ky. The side incidences give two equations on this circle."]
@view step_3 [layers=main,base,-sectors,inverse,-axis,-parallelSides,-example] [ask="A and C′ are f(u), f(n). Their line passes through B. What equation does this give, and what does its partner imply?"] [note="A line through f(u),f(n) has equation (u+n)x+(un−1)y+k = 0 by substitution. At B we obtain m(u+n)−un+1+k = 0. Similarly n(m+v)−mv+1+k = 0. Subtract to get (m−n)(u+v)=0. Therefore v = −u, so AD is parallel to BC and P lies on the perpendicular bisector of AD."]
@view step_4 [layers=main,base,-sectors,-inverse,axis,-parallelSides,-example] [ask="Reset coordinates to A=(−a,h), D=(a,h), B=(−b,0), C=(c,0), P=(0,t). What bounds and common product follow?"] [note="A′ and D′ have abscissas ±at/(h−t) inside BC. Thus b,c > 0 and, interchanging left and right if needed, b ≤ c and 0 < t < L = hb/(a+b). From the product AP·PA′ we get k = t[a²+(h−t)²]/(h−t)."]
@view step_5 [layers=main,base,sectors,-inverse,axis,-parallelSides,-example] [ask="The incidence at B now reads t²+k = bc+(b+c)at/(h−t). Which quadratic controls this sector?"] [note="The earlier normalized equation uses m = −b/t, n = c/t, u = a/(h−t), and product k/t². Substitution gives the stated relation. Inserting k and clearing h−t yields F(t) = t²−[h+(b−a)(c−a)/h]t+bc = 0. Conversely a root in (0,L) puts P in this sector, and the same line equations put B′,C′ on the required opposite sides. Thus this sector has at most two points."]
@view step_6 [layers=main,base,-sectors,inverse,axis,-parallelSides,-example] [ask="If BC is the shorter base or equal, 2a ≥ b+c. Why can at most one root lie below L ≤ h/2?"] [note="The quadratic vertex is at t₀ = [h+(b−a)(c−a)/h]/2. For a ≥ c we have t₀ ≥ h/2. Otherwise b ≤ a < c. If there is a positive root, t₀ ≥ √(bc), so h ≥ √(bc)+√(bc+(a−b)(c−a)). Thus h² > a(b+c−a) ≥ (a+b)(c−a), the last difference being b(2a−c). This gives t₀ ≥ L by substitution. Hence at most one root is admissible. With just one parallel pair only these two opposite sectors can work, giving at most three points."]
@view step_7 [layers=main,base,sectors,-inverse,-axis,parallelSides,-example] [ask="What about a parallelogram, where both pairs are parallel? Put b = a−s, c = a+s. Which sign must F(L) have?"] [note="Each sector can contribute only on the decreasing part of its quadratic, as just shown. Since F(0)>0 and the endpoint is excluded, a root requires F(L)<0. For the parallelogram, F(L) = ab(4a²−h²−s²)/(a+b)². Thus the other side length √(h²+s²) must strictly exceed this base length 2a. At most one pair of opposite sectors qualifies, yielding at most two points."]
@view step_8 [layers=main,-base,-sectors,-inverse,-axis,-parallelSides,example] [ask="Can three points occur? Try the symmetric trapezoid with bases 20 and 10 and height 19. Which roots pass the bounds?"] [note="For the longer base use b = c = 10 and a = 5. The two heights (193 ± √1149)/19 both lie between 0 and 38/3. For the shorter base swap 5 and 10. The smaller root 25/19 measured from that base lies below 19/3. Each satisfies the reversible incidence equations. The three distinct points shown attain the upper bound, so the maximum is three."]
# An example of a balanced point in a convex quadrilateral
# Source: https://cdn.gaokzx.com/zixunzhan/202403/2c1e1679-a868-4b68-9cd1-6781b81e7bda.pdf#page=1
# Test 2, Day 1, Problem 15. English translation from Chinese.

P = (0, 0) [color=purple, layers=base]
U = (0, -4) [hidden]
V = rotate(U, P, 90) [hidden]
b = param(0.84, 1.19, 0.91)
c = param(1.1, 1.48, 1.29)
d = (2-b*c)/(b+c)
B = translate(U, P, homothety(V, P, -b)) [layers=base]
C = translate(U, P, homothety(V, P, c)) [layers=base]
A = homothety(translate(reflect(U, P), P, homothety(V, P, -d)), P, 1/(1+d*d)) [layers=base]
D = reflect(A, line(P, U)) [layers=base]
p = polygon(A, B, C, D) [layers=base]
A' = intersect(line(A, P), segment(B, C)) [color=blue, layers=base]
B' = intersect(line(B, P), segment(C, D)) [color=teal, layers=base]
C' = intersect(line(C, P), segment(A, B)) [color=teal, layers=base]
D' = intersect(line(D, P), segment(B, C)) [color=blue, layers=base]
aa = segment(A, A') [color=blue, layers=base]
bb = segment(B, B') [color=teal, layers=base]
cc = segment(C, C') [color=teal, layers=base]
dd = segment(D, D') [color=blue, layers=base]

O = intersect(line(A, C), line(B, D)) [color=orange, layers=sectors]
sector_AC = segment(A, C) [color=orange, layers=sectors]
sector_BD = segment(B, D) [color=orange, layers=sectors]
sector_OB = segment(O, B) [color=orange, layers=sectors]
sector_OC = segment(O, C) [color=orange, layers=sectors]

aux = circumcircle(P, A, D) [color=orange, layers=inverse]
invLeft = segment(A, C') [color=orange, layers=inverse]
invRight = segment(D, B') [color=orange, layers=inverse]

bis = perp_bisector(A, D) [color=orange, dash=dashed, layers=axis]
edge_AB = segment(A, B) [color=purple, layers=axis]
edge_CD = segment(C, D) [color=purple, layers=axis]

base_AD = segment(A, D) [color=purple, layers=parallelSides]
base_BC = segment(B, C) [color=purple, layers=parallelSides]

A_2 = (-2.5, 4.5) [label="A", layers=example]
B_2 = (-5, -5) [label="B", layers=example]
C_2 = (5, -5) [label="C", layers=example]
D_2 = (2.5, 4.5) [label="D", layers=example]
quad2 = polygon(A_2, B_2, C_2, D_2) [layers=example]
dia1 = segment(A_2, C_2) [color=gray, dash=dashed, layers=example]
dia2 = segment(B_2, D_2) [color=gray, dash=dashed, layers=example]
P_1 = (0, (193-sqrt(1149))/19/2-5) [color=purple, layers=example]
P_2 = (0, (193+sqrt(1149))/19/2-5) [color=teal, layers=example]
P_3 = (0, 4.5-25/19/2) [color=orange, layers=example]
