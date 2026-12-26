@version 2
@writeup "## ISL 2015 G1\n\nLet $ABC$ be an acute triangle with orthocenter $H$. Let $G$ be the point such that the quadrilateral $ABGH$ is a parallelogram. Let $I$ be the point on the line $GH$ such that $AC$ bisects $HI$. Suppose that the line $AC$ intersects the circumcircle of the triangle $GCI$ at $C$ and $J$.\n\nProve that $IJ=AH$.\n"
@title "ISL 2015 G1 · Trading two right angles for a circle"
@layer mid [visible=false]
@layer lengths [visible=false]
@layer first [visible=false]
@layer auxiliary [visible=false]
@layer done [visible=false]
@view half [layers=main,-mid,-lengths,-first,-auxiliary,-done] [ask="Let M be the midpoint of HI. We know MI = MH. Which triangles would let us turn this into IJ = AH?"] [note="Compare IJM and AHM. The angles at M use the same two lines, so have equal sines. By the sine rule it will suffice to compare the sines at J and A. We will use directed line angles modulo 180° and take absolute sines."]
@view chord [layers=main,mid,lengths,-first,-auxiliary,-done] [ask="In IJM and AHM, the angles at M have equal sines. Where else can we see ∠CJI on the blue circle?"] [note="Chord CI gives ∠CJI = ∠CGI. Since I, H, G are on a line this is ∠CGH. We want to move this angle to B, where another altitude becomes available."]
@view angles [layers=main,mid,-lengths,first,-auxiliary,-done] [ask="∠CJI = ∠CGH. Why do B, G, C and H lie on a circle?"] [note="BG ∥ AH and AH ⟂ BC give ∠GBC = 90°. Likewise GH ∥ AB and CH ⟂ AB give ∠GHC = 90°. Both right angles stand on diameter GC."]
@view turn [layers=main,mid,-lengths,-first,auxiliary,-done] [ask="The new circle gives ∠CGH = ∠CBH. Turn both lines of ∠CBH by 90°. Which angle appears?"] [note="BC is perpendicular to AH and BH is perpendicular to AC, so ∠CBH = ∠HAC. We have ∠CJI = ∠HAC modulo 180°, hence equal absolute sines at J and A."]
@view cancel [layers=main,mid,lengths,-first,-auxiliary,-done] [ask="The two pairs of sines match. Write the sine rule for IJ/IM and AH/HM. What cancels?"] [note="IJ/IM = sin ∠IMJ / sin ∠MJI and AH/HM = sin ∠AMH / sin ∠HAM. The right sides are equal. Since IM = HM we obtain IJ = AH."]
@view check [layers=main,mid,-lengths,-first,-auxiliary,done] [ask="IJ = AH follows from equal ratios and the midpoint. Why was it helpful to use sines instead of guessing the order on AC?"] [note="Switching a ray may replace an angle by its supplement. The sine is unchanged, so the calculation covers either possible order of J and the other points on AC."]
# An orthocentre and a parallelogram

A = (-2, 6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
G = translate(H, A, B)
q = polygon(A, B, G, H) [color=teal]
M = intersect(line(A, C), line(G, H)) [layers=mid]
I = reflect(H, M)
w = circumcircle(G, C, I) [color=blue]
J = intersect(line(A, C), w, other(C))
s_1 = segment(G, I) [color=gray]
s_2 = segment(I, J) [color=purple]
s_3 = segment(A, H) [color=purple]
a = line(A, C) [color=gray]

hm = mark_segment(H, M) [layers=lengths]
mi = mark_segment(M, I) [layers=lengths]
mi1 = segment(M, I) [color=orange, layers=lengths]
mh1 = segment(M, H) [color=orange, layers=lengths]

cg = segment(C, G) [color=orange, layers=first]
ch = segment(C, H) [color=blue, layers=first]
rb = mark_right(G, B, C) [layers=first]
rh = mark_right(G, H, C) [layers=first]

o = diameter_circle(G, C) [color=orange, layers=auxiliary]
bh = segment(B, H) [color=blue, layers=auxiliary]
gc = segment(G, C) [color=orange, layers=auxiliary]
hc = segment(H, C) [color=gray, layers=auxiliary]

ij = mark_segment(I, J) [color=purple, layers=done]
ah = mark_segment(A, H) [color=purple, layers=done]
