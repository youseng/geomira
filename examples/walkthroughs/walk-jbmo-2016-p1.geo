@version 2
@writeup "## JBMO 2016 P1\n\nA trapezoid $ABCD(AB \\parallel CD, AB>CD)$ is circumscribed. The incircle of the triangle $ABC$ touches the lines $AB$ and $AC$ at the points $M$ and $N$, respectively. Prove that the incenter of the trapezoid $ABCD$ lies on the line $MN$.\n"
@title "JBMO 2016 P1 · Two midpoints and a tangent chord"
@layer level [visible=false]
@layer equal [visible=false]
@layer point [visible=false]
@layer contact [visible=false]
@layer result [visible=false]
@view step_1 [layers=main,-level,-equal,-point,-contact,-result] [ask="Call the trapezoid’s incentre I. What do the parallel bases tell us about its height, and which bisector passes through it?"] [note="I is equidistant from the two parallel base lines, so it is halfway up the trapezoid. It also lies on the internal angle bisector at B, since its distances to BA and BC are equal. These two descriptions suggest constructing a midpoint at the same height."]
@view step_2 [layers=main,level,-equal,-point,-contact,-result] [ask="On the ray BA take Y with BY = BC. Why must I be the midpoint of YC?"] [note="Triangle BYC is isosceles at B, so the internal bisector BI passes through the midpoint of YC. That midpoint lies exactly halfway between the bases as Y is on AB and C on CD. The two lines have just one common point, giving the claim."]
@view step_3 [layers=main,level,equal,-point,-contact,-result] [ask="On the ray AB take W with AW = AC. What direction does CW have relative to the chord MN?"] [note="The tangencies in triangle ABC give AM = AN. Thus AM/AW = AN/AC, so MN ∥ WC. If we can make M a midpoint on YW, triangle YWC will give the desired line through I."]
@view step_4 [layers=main,-level,equal,point,-contact,-result] [ask="Let a = BC, b = CA and c = AB. What are the coordinates of Y and W on the oriented axis from A toward B?"] [note="They are c − a and b. This also covers BC > AB, when Y is beyond A and its coordinate is negative. The coordinate of their midpoint is (b + c − a)/2, the familiar tangent length from A."]
@view step_5 [layers=main,-level,equal,point,contact,-result] [ask="Why does AM equal (b + c − a)/2? What two midpoints have we now found in triangle YWC?"] [note="If the tangent lengths at A,B,C are x,y,z, then c = x + y, b = x + z and a = y + z. Thus AM = x = (b + c − a)/2. So M bisects YW and I bisects YC."]
@view step_6 [layers=main,-level,equal,point,-contact,result] [ask="The midpoint theorem gives MI ∥ WC. How does the direction of the tangent chord finish the argument?"] [note="MN is also parallel to WC, so the two lines through M agree and I lies on MN. What mattered about the trapezoid was its bisector at B and the height of its centre. The exact position of the fourth vertex was unnecessary."]
# The two incircles of a trapezoid and a triangle

I = (0, 0) [color=blue]
U = (0, -4) [hidden]
V = homothety(U, I, -1) [hidden]
ω = circle(I, U) [color=blue]
l = perp(U, line(I, U)) [color=gray, dash=dashed]
m = parallel(V, l) [hidden]
A = on(l, -47/20)
B = on(l, 13/8)
C = intersect(m, reflect(l, line(B, I)))
D = intersect(m, reflect(l, line(A, I)))
q = polygon(A, B, C, D)
a = segment(A, C)
J = incenter(A, B, C) [hidden]
M = foot(J, A, B)
N = foot(J, A, C) [label_angle=330]
u = circle(J, M) [color=teal]
s = line(M, N) [color=purple, layers=result]

midline = parallel(I, line(A, B)) [color=gray, dash=dashed, layers=level]
bis_BI = segment(B, I) [color=orange, layers=level]

Y = homothety(A, B, dist(B, C) / dist(B, A)) [color=teal, layers=equal]
iso_BY = segment(B, Y) [color=teal, layers=equal]
iso_YC = segment(Y, C) [color=teal, layers=equal]

W = homothety(B, A, dist(A, C) / dist(A, B)) [color=orange, layers=point]
pair_AW = segment(A, W) [color=orange, layers=point]
pair_CW = segment(C, W) [color=orange, layers=point]

tan_AM = segment(A, M) [color=purple, layers=contact]
tan_AN = segment(A, N) [color=purple, layers=contact]

end_IM = segment(I, M) [color=purple, layers=result]
end_MN = segment(M, N) [color=purple, layers=result]
