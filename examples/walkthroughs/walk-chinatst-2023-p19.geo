@version 2
@writeup "## China TST 2023 P19\n\nLet $A,B$ be two fixed points on the unit circle $\\omega$ with $\\sqrt{2}<AB<2$. Let $P$ be a moving point on $\\omega$ such that $\\triangle ABP$ is acute and $AP>AB>BP$. Let $H$ be the orthocenter of $\\triangle ABP$, and let $S$ be a point on the minor arc $AP$ such that $SH=AH$. Let $T$ be a point on the minor arc $AB$ such that $TB\\parallel AP$. Let lines $ST$ and $BP$ meet at $Q$. Prove that the circle with diameter $HQ$ passes through a fixed point.\n"
@title "China TST 2023 P19 · A midpoint inside a moving diameter"
@layer sum [visible=false]
@layer chords [visible=false]
@layer cross [visible=false]
@layer midpointLayer [visible=false]
@layer goal [visible=false]
@view step_1 [layers=main,-sum,-chords,-cross,-midpointLayer,-goal] [ask="On the complex unit circle put A = 1, B = b and P = p. How do we obtain the orthocentre h without intersecting two altitudes?"] [note="Use h = 1+b+p. The vector h−1 = b+p is perpendicular to p−b since |b| = |p|. The analogous identities at B,P place h on all the altitudes. The strict side inequalities ensure this is not the centre O."]
@view step_2 [layers=main,sum,-chords,-cross,-midpointLayer,-goal] [ask="Let s,t denote S,T. What do SH = AH and BT ∥ AP imply about s and t?"] [note="Use * for conjugation. Use the indicated arc point S distinct from A. Since O,H are both equidistant from A,S, OH is the perpendicular bisector of AS. For a unit chord with endpoints x,y its direction d satisfies d/d* = −xy. A perpendicular changes the sign, so s = h/h*. Parallel chords give bt = p. Hence t = p/b and h* = (bp+b+p)/(bp)."]
@view step_3 [layers=main,sum,chords,-cross,-midpointLayer,-goal] [ask="The line through unit x,y has equation z+xy z* = x+y. How can we find q for Q by eliminating q*?"] [note="The equation holds at both endpoints and represents their line. For BP and ST, elimination gives q = [bp(s+t)−st(b+p)]/(bp−st). Since the lines meet the denominator is nonzero. Substitute s = bph/(bp+b+p) and t = p/b."]
@view step_4 [layers=main,-sum,chords,cross,-midpointLayer,-goal] [ask="The expression simplifies to q = p(b+p)/(p+1). Can you verify it directly on both chords?"] [note="Here p ≠ −1 since ABP is acute. The conjugate is (b+p)/[bp(p+1)], so q+bpq* = b+p. Also q−t = p(b−1)h/[b(p+1)]. Since 1−tq* = (b−1)(bp+b+p)/[b²(p+1)], multiplication by s gives q−t. Thus q+stq* = s+t."]
@view step_5 [layers=main,-sum,-chords,cross,midpointLayer,-goal] [ask="Try K at the midpoint of AB, k = (1+b)/2. Factor q−k and compare it with h−k."] [note="Now h−k = (1+b+2p)/2. On the common denominator 2(p+1) the numerator of q−k is (p−1)(1+b+2p). Hence (q−k)/(h−k) = (p−1)/(p+1). The denominator h−k cannot vanish since |1+b| < 2."]
@view step_6 [layers=main,-sum,-chords,-cross,midpointLayer,goal] [ask="Why is (p−1)/(p+1) purely imaginary? Which fixed point have we found?"] [note="Conjugation replaces p by 1/p, sending that quotient to its negative. The quotient is nonzero since P differs from A, so KQ ⟂ KH. Therefore the circle with diameter HQ contains the fixed midpoint K of AB. The moving arc conditions select the stated points, while the right angle follows directly from their chord relations."]
# A variable point on a unit circle and a diameter through the orthocenter
# Source: https://cdn.gaokzx.com/zixunzhan/202403/2c1e1679-a868-4b68-9cd1-6781b81e7bda.pdf#page=2
# Test 2, Day 3, Problem 19. English translation from Chinese.

O = (0, 0) [color=orange, layers=sum]
ω = circle(O, 1) [color=blue]
A = on(ω, 28)
B = on(ω, 152)
P = on(ω, 244) [color=teal]
abc = polygon(A, B, P)
H = orthocenter(A, B, P)
S = intersect(ω, circle(H, A), other(A))
T = intersect(ω, parallel(B, line(A, P)), other(B))
Q = intersect(line(S, T), line(B, P)) [color=teal]
name = text(rotate(P, O, 45), "ω") [color=blue, label_angle=289, label_dist=15]
hs = segment(H, S) [color=teal, dash=dashed]
ha = segment(H, A) [color=teal, dash=dashed]
tb = segment(T, B)
sq = segment(S, Q)
bq = segment(B, Q)
hq = segment(H, Q) [color=purple]
γ = diameter_circle(H, Q) [color=purple]

sum_AH = segment(A, H) [color=orange, layers=sum]
sum_BH = segment(B, H) [color=orange, layers=sum]
sum_OH = segment(O, H) [color=orange, layers=sum]

edge_AS = segment(A, S) [color=teal, layers=chords]
edge_BT = segment(B, T) [color=teal, layers=chords]
edge_AP = segment(A, P) [color=teal, layers=chords]

meet_ST = segment(S, T) [color=orange, layers=cross]
meet_BP = segment(B, P) [color=orange, layers=cross]

K = midpoint(A, B) [color=orange, layers=midpointLayer]
fix_AK = segment(A, K) [color=orange, layers=midpointLayer]
fix_KB = segment(K, B) [color=orange, layers=midpointLayer]
fix_KH = segment(K, H) [color=orange, layers=midpointLayer]
fix_KQ = segment(K, Q) [color=orange, layers=midpointLayer]

r_HKQ = mark_right(H, K, Q) [color=purple, layers=goal]
