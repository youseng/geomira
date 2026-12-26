@version 2
@writeup "## JBMO 2022 P2\n\nLet $ABC$ be an acute triangle such that $AH=HD$, where $H$ is the orthocenter of $ABC$ and $D \\in BC$ is the foot of the altitude from the vertex $A$. Let $\\ell$ denote the line through $H$ which is tangent to the circumcircle of the triangle $BHC$. Let $S$ and $T$ be the intersection points of $\\ell$ with $AB$ and $AC$, respectively. Denote the midpoints of $BH$ and $CH$ by $M$ and $N$, respectively. Prove that the lines $SM$ and $TN$ are parallel.\n"
@title "JBMO 2022 P2 · A stronger claim about the tangent"
@layer alt [visible=false]
@layer centre [visible=false]
@layer tangent [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@view step_1 [layers=main,-alt,-centre,-tangent,-left,-right] [ask="Could both SM and TN be perpendicular to ℓ? Choose D = (0,0), H = (0,1). Where is A?"] [note="The orthocentre lies inside this acute triangle. Since AH = HD, the point A is (0,2). Put B = (−b,0), C = (c,0), where b and c are positive. One more altitude will link b and c."]
@view step_2 [layers=main,alt,-centre,-tangent,-left,-right] [ask="What does BH ⟂ AC say about bc? How does it simplify the equation of AB?"] [note="The vectors (b,1) and (c,−2) have zero dot product, so bc = 2. Thus the slope of AB is 2/b = c, giving y = 2 + cx. The same product makes the centre of the tangent circle easy to calculate."]
@view step_3 [layers=main,alt,centre,-tangent,-left,-right] [ask="Let O be the circumcentre of BHC. Its horizontal coordinate is (c−b)/2. What does OB = OH give for its height?"] [note="Write O = ((c−b)/2,k). The equality of squares is (b+c)²/4 + k² = (c−b)²/4 + (1−k)². Thus 2k = 1−bc = −1. So twice the vector OH is (b−c,3), a direction perpendicular to ℓ."]
@view step_4 [layers=main,-alt,centre,tangent,-left,-right] [ask="Since ℓ is perpendicular to (b−c,3), its equation is 3(y−1) = (c−b)x. Where does it meet AB?"] [note="Substitute y = 2 + cx. We get 3 + (2c+b)x = 0, hence S = (−3/(2c+b), 2−3c/(2c+b)). Compare this with M = (−b/2,1/2)."]
@view step_5 [layers=main,-alt,centre,-tangent,left,-right] [ask="Multiply the vector MS by 2(2c+b). Why is the result b times (b−c,3)?"] [note="Its first component is b(2c+b) − 6 = b² − 2 = b(b−c), by bc = 2. Its second is 3(2c+b) − 6c = 3b. Thus MS is a nonzero multiple of OH, and perpendicular to ℓ."]
@view step_6 [layers=main,-alt,centre,-tangent,left,right] [ask="We have SM ⟂ ℓ. What does interchanging B and C tell us about TN, even when b = c?"] [note="Reflect the coordinate system in the altitude and exchange b,c. The same calculation at T gives NT = c(b−c,3)/(2(2b+c)) in the original axes. Both lines are perpendicular to ℓ and therefore parallel to each other. For b = c the common direction is vertical, covered without division by b−c."]
# A tangent through the midpoint of an altitude

B = (-4, 0)
C = (4, 0)
base = segment(B, C)
D = on(base, 2/5)
r = sqrt(2 * dist(B, D) / dist(C, D))
A = rotate(homothety(C, D, r), D, 90)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
a = segment(A, D)
ω = circumcircle(B, H, C) [color=blue]
O = circumcenter(B, H, C) [color=teal, layers=centre]
l = perp(H, line(O, H)) [color=purple, label="ℓ"]
S = intersect(l, line(A, B))
T = intersect(l, line(A, C))
b = segment(B, H) [color=gray]
c = segment(C, H) [color=gray]
M = midpoint(B, H)
N = midpoint(C, H)
s = line(S, M) [color=teal, layers=left]
t = line(T, N) [color=teal, layers=right]

alt_BH = segment(B, H) [color=orange, layers=alt]
alt_AC = segment(A, C) [color=orange, layers=alt]

rad_OB = segment(O, B) [color=teal, layers=centre]
rad_OC = segment(O, C) [color=teal, layers=centre]
rad_OH = segment(O, H) [color=teal, layers=centre]

t_SH = segment(S, H) [color=orange, layers=tangent]
t_AS = segment(A, S) [color=orange, layers=tangent]

one_MS = segment(M, S) [color=orange, layers=left]
r_MSH = mark_right(M, S, H) [color=teal, layers=left]

two_NT = segment(N, T) [color=orange, layers=right]
r_NTH = mark_right(N, T, H) [color=teal, layers=right]
