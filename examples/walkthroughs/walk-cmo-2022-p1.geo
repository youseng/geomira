@version 2
@writeup "## CMO 2022 P1\n\nGiven positive numbers $a,b$ and a segment $AB$ of length $a$ in the plane, let $C,D$ be two moving points in this plane such that $ABCD$ is a nondegenerate convex quadrilateral with $BC=CD=b$ and $DA=a$. It is known that there is a circle $I$ tangent to all four sides of $ABCD$. Find the locus of its center $I$.\n"
@title "CMO 2022 P1 · Separate the circle from its admissible arcs"
@layer spine [visible=true]
@layer angles [visible=false]
@layer givenOrbit [visible=false]
@layer target [visible=false]
@layer crosscut [visible=false]
@layer cutA [visible=false]
@layer cutC [visible=false]
@view mirror [layers=main,spine,-angles,-givenOrbit,-target,-crosscut,-cutA,-cutC] [ask="Why does the kite have a line of symmetry? Once you pick C, how much freedom is left for D?"] [note="A and C are each equidistant from B and D. Thus AC is the perpendicular bisector of BD. In particular D is obtained by reflection. As C varies it must stay on the circle about B of radius b. Convexity will exclude some positions."]
@view inc [layers=main,spine,angles,-givenOrbit,-target,-crosscut,-cutA,-cutC] [ask="The incircle gives the intersection I of the symmetry axis and a bisector. Which ratio is independent of C?"] [note="At B apply the angle bisector theorem in triangle ABC. Since I is on AC, AI/IC = a/b. Therefore I is the image of C under the homothety of centre A and fixed ratio a/(a+b)."]
@view image [layers=main,-spine,-angles,givenOrbit,target,-crosscut,-cutA,-cutC] [ask="Where does the circle of C go? Which point does the image circle necessarily pass through?"] [note="Put A at (0,0), B at (a,0). The image circle has centre G = (a²/(a+b),0) and radius ab/(a+b), so it passes through B. Decide which arcs are allowed by recovering C from a proposed I."]
@view test [layers=main,spine,-angles,-givenOrbit,-target,crosscut,-cutA,-cutC] [ask="What has to be true of H, the projection of B on AC, for reflection to give a strictly convex quadrilateral?"] [note="H is the midpoint of BD. The diagonals meet in their interiors precisely when H is strictly between A and C and C is off AB. Equivalently the angles of ABC at both A and C are acute."]
@view atA [layers=main,-spine,-angles,-givenOrbit,target,-crosscut,cutA,-cutC] [ask="Write C = (x,y). How does the acute angle at A restrict the first coordinate of I?"] [note="The dot product AB·AC is ax, so x > 0. If I = (s,t) then s = ax/(a+b), and we obtain s > 0. The condition at C gives another boundary."]
@view atC [layers=main,-spine,-angles,-givenOrbit,target,-crosscut,-cutA,cutC] [ask="Use BC = b to expand CA·CB. How does its positivity translate into a second vertical cut on the circle of I?"] [note="We get x²+y²−ax = b²+ax−a². Positivity is ax > (a−b)(a+b). Divide by a+b to obtain s > a−b. Both inequalities are strict."]
@view arcs [layers=main,-spine,-angles,-givenOrbit,target,-crosscut,cutA,cutC] [ask="Give the locus for any a,b, including a = b. Why must you explicitly rule out B?"] [note="Take the points (s,t) on the circle about G with s > max(0,a−b) and t ≠ 0. These are two open arcs, one above and one below AB. B would map back to a collinear position. If a = b the circle has diameter AB and only A and B are missing."]
@view converse [layers=main,spine,angles,-givenOrbit,target,crosscut,-cutA,-cutC] [ask="Choose any point of those arcs. Why does reflecting B now give a kite with the required incircle, including contact on all four sides?"] [note="Undo the homothety to get C. Reflect B in AC. The cuts ensure strict convexity and reflection gives both side equalities. The converse bisector theorem puts I on the bisector at B. The symmetry then gives equal distances to all sides. I is interior, so its disk lies in all four inward half-planes and touches every side segment."]
# The center of a circle tangent to a moving quadrilateral
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=69
# 37th CMO, held in 2021. English translation from Chinese.

A = (-3, -2)
B = (2, -2)
b = param(3.5, 6.5, 4)
D = on(circle(A, B), 72)
C = intersect(circle(B, b), circle(D, b), opposite_side(A, line(B, D)))
ab = segment(A, B) [color=blue, width=2, label="a", label_angle=270, label_dist=14]
da = segment(D, A) [color=blue, width=2]
bc = segment(B, C) [color=teal, width=2, label="b", label_angle=352, label_dist=14]
cd = segment(C, D) [color=teal, width=2]
m = mark_segment(A, B) [color=blue]
n = mark_segment(D, A) [color=blue]
p = mark_segment(B, C, 2) [color=teal]
q = mark_segment(C, D, 2) [color=teal]
I = intersect(bisector(A, B, C), line(A, C)) [color=purple]
u = circle(I, foot(I, B, C)) [color=purple]

ac = segment(A, C) [color=purple, layers=spine]
bd = segment(B, D) [color=purple, dash=dashed, layers=spine]

bi = segment(B, I) [color=orange, layers=angles]
di = segment(D, I) [color=orange, layers=angles]

orbit = circle(B, b) [color=teal, dash=dashed, layers=givenOrbit]

G = homothety(B, A, dist(A, B)/(dist(A, B)+b)) [color=orange, layers=target]
locusRing = circle(G, B) [color=orange, width=2, layers=target]
gi = segment(G, I) [color=orange, layers=target]

H = foot(B, A, C) [color=orange, layers=crosscut]
bh = segment(B, H) [color=orange, layers=crosscut]
mark = mark_right(A, H, B) [color=orange, layers=crosscut]

tA = perp(A, line(A, B)) [color=blue, dash=dashed, layers=cutA]

tC = perp(homothety(A, B, b/dist(A, B)), line(A, B)) [color=teal, dash=dashed, layers=cutC]

claim on(I, locusRing)
claim GB = GI
claim BH = HD
