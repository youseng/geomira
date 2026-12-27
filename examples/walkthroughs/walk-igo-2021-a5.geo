@version 2
@writeup "## IGO 2021 Advanced P5\n\nGiven a triangle $ABC$ with incenter $I$. The incircle of triangle $ABC$ is tangent to $BC$ at $D$. Let $P$ and $Q$ be points on the side $BC$ such that $\\angle PAB = \\angle BCA$ and $\\angle QAC = \\angle ABC$, respectively. Let $K$ and $L$ be the incenter of triangles $ABP$ and $ACQ$, respectively. Prove that $AD$ is the Euler line of triangle $IKL$.\n\n(The Euler line of a triangle is the line going through the circumcenter and orthocenter of that triangle.)\n"
@title "IGO 2021 Advanced P5 · Let the centroid locate the Euler line"
@layer feet [visible=false]
@layer centers [visible=false]
@layer centroid [visible=false]
@layer lines [visible=false]
@layer result [visible=false]
@view start [layers=main,-feet,-centers,-centroid,-lines,-result] [ask="Normalize ID to 1. Put D at the origin, B = (−u,0), C = (v,0). Let t be the tangent length from A. How do u,v,t relate?"] [note="The sides are AB = u+t, AC = v+t, BC = u+v = j. Write s = j+t for the semiperimeter. The area is s since the inradius is 1. By Heron it is also √(suvt), so uvt = s and uv−1 = j/t. We assume IKL is a genuine triangle as in the question."]
@view vertex [layers=main,feet,-centers,-centroid,-lines,-result] [ask="Thus uvt = s = u+v+t. Find A = (x,y) by area and the difference AB²−AC²."] [note="We have jy = 2s. Subtracting gives 2jx+u²−v² = (u+t)²−(v+t)², so x = t(u−v)/j. With I = (0,1), it follows that A·(B−I) = −ux−y = −ut, and similarly A·(C−I) = −vt."]
@view similar [layers=main,-feet,centers,-centroid,-lines,-result] [ask="ABP is similar to CBA. What does the ratio of inradii tell us about K on BI? Repeat for L."] [note="The angles at A,B in ABP are C,B of the large triangle. Its inradius is (u+t)/j. K is on BI, so its height gives K = I+p(B−I) with p = (v−t)/j. Likewise ACQ is similar to BCA and L = I+q(C−I) with q = (u−t)/j."]
@view sum [layers=main,-feet,centers,centroid,-lines,-result] [ask="Add I,K,L as position vectors from D. Compare their sum to A. What does this say about the centroid G?"] [note="The sum is (−up+vq,3−p−q) = (t(u−v)/j,2+2t/j), precisely A. Thus G = A/3 lies on AD. One more Euler-line center will suffice. We use altitudes since the directions BI and CI are known."]
@view altitude [layers=main,-feet,centers,-centroid,lines,-result] [ask="To find H on AD, compute K·(C−I). Use (B−I)·(C−I) = 1−uv = −j/t."] [note="We obtain K·(C−I) = −1−pj/t = −v/t. Compare A·(C−I) = −vt, so (A/t²−K)·(C−I) = 0. Therefore A/t² lies on the altitude through K. Interchanging the two sides gives L·(B−I) = −u/t and puts that same point on the altitude through L."]
@view finish [layers=main,-feet,-centers,centroid,lines,result] [ask="The orthocenter is H = A/t². How can you recover the circumcenter O without another system of equations?"] [note="For a triangle with circumcenter at the origin, the sum of its vertex vectors is the orthocenter. Indeed, subtracting one vertex leaves the sum of two equal-length vectors, perpendicular to their difference. Translating to D gives H = I+K+L−2O, hence O = (1−1/t²)A/2. Both O and H lie on AD."]
@view check [layers=main,-feet,-centers,centroid,-lines,result] [ask="Could H and O coincide in a nondegenerate instance? Use t = cot(∠A/2)."] [note="Equality requires t² = 3, giving ∠A = 60° by the right triangle at an incircle contact. But interior P,Q force A greater than both B and C in angle measure. At a far endpoint P = C or Q = B, one smaller incenter equals I and IKL is degenerate. Thus the Euler line is unique whenever the requested triangle is defined."]
# The Euler line of a triangle formed by three incenters

B = (-4, 0)
C = (4, 0)
A = (-1.95, 4.55)
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=65, label_dist=16]
w = incircle(A, B, C) [color=gray]
D = foot(I, line(B, C)) [label_angle=255, label_dist=13]
P = intersect(segment(B, C), circle(B, dist(B, A) * ratio(B, A, B, C)), along(+))
Q = intersect(segment(C, B), circle(C, dist(C, A) * ratio(C, A, B, C)), along(+))
ap = segment(A, P) [color=blue]
aq = segment(A, Q) [color=blue]
K = incenter(A, B, P) [label_angle=95, label_dist=9]
L = incenter(A, C, Q) [label_angle=25, label_dist=9]
ikl = polygon(I, K, L) [color=teal]
O = circumcenter(I, K, L) [label_angle=305, label_dist=5, layers=result]
H = orthocenter(I, K, L) [label_angle=205, label_dist=7, layers=result]

di = segment(D, I) [color=orange, layers=feet]
right = mark_right(I, D, B) [color=orange, layers=feet]
base = segment(B, C) [color=orange, layers=feet]

bi = segment(B, I) [color=blue, layers=centers]
ci = segment(C, I) [color=teal, layers=centers]

G = centroid(I, K, L) [color=orange, layers=centroid]
ig = segment(I, midpoint(K, L)) [color=orange, layers=centroid]
kg = segment(K, midpoint(I, L)) [color=orange, dash=dashed, layers=centroid]
axis = line(A, D) [color=purple, layers=centroid]

hk = perp(K, line(C, I)) [color=teal, layers=lines]
hl = perp(L, line(B, I)) [color=blue, layers=lines]

circle1 = circumcircle(I, K, L) [color=purple, layers=result]
