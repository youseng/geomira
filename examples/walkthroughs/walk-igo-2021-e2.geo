@version 2
@writeup "## IGO 2021 Elementary P2\n\nPoints $K, L, M, N$ lie on the sides $AB, BC, CD, DA$ of a square $ABCD$, respectively, such that the area of $KLMN$ is equal to one half of the area of $ABCD$. Prove that some diagonal of $KLMN$ is parallel to some side of $ABCD$.\n"
# Explore with K, L, N. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2021 Elementary P2 · Changing one vertex without changing area"
@layer level [visible=false]
@layer compare [visible=false]
@layer fixed [visible=false]
@layer original [visible=false]
@layer heights [visible=false]
@layer finish [visible=false]
@view start [layers=main,-level,-compare,-fixed,-original,-heights,-finish] [ask="If we could replace N by a point R on AD so that LR is parallel to AB, how much area would KLMR have?"] [note="This change makes LR a diagonal of length equal to the side of the square. It splits the new quadrilateral into two triangles with a particularly simple sum of heights. If R already equals N, the first desired parallelism holds. If either diagonal lies on a square side, use the opposite side and we are done."]
@view split [layers=main,level,compare,-fixed,-original,-heights,-finish] [ask="Let the side length be s. What do the heights from K and M to the common base LR add up to?"] [note="The heights are the distances from LR to the two opposite sides AB and CD. Together they give s. Since LR also equals s, the areas add to s·s/2. So both the replacement quadrilateral and the original have the same area."]
@view subtract [layers=main,level,-compare,fixed,-original,-heights,-finish] [ask="The original and replacement areas agree. If we cut both along KM, which triangle can we subtract from both?"] [note="Both contain triangle KLM on one side of KM. Removing it leaves triangles KMN and KMR with equal area. We now have the same base KM and two points N,R on the same side of its line."]
@view altitudes [layers=main,level,-compare,fixed,original,heights,-finish] [ask="Assume N and R are different. What do the equal areas say about the perpendicular distances NV and RU to KM?"] [note="Dividing twice the area by KM gives the same height for both triangles. The feet U,V can lie on the extended line KM. Since N and R lie on the same side, the equal perpendiculars point the same way. Thus N and R lie on one parallel to KM."]
@view finish [layers=main,level,-compare,-fixed,-original,-heights,finish] [ask="If N differs from R, we get KM ∥ NR. If N equals R, what do we get? Which properties of the square mattered?"] [note="Since N,R lie on AD, the first case gives KM ∥ AD. When N = R, we instead have LN ∥ AB. The same argument applies to a rectangle because the base length times the distance between the opposite sides is its area. The square side lengths need not all agree."]
# A quadrilateral with half the area of its enclosing square

A = (-4, -4)
B = (4, -4)
D = rotate(B, A, 90)
C = translate(B, A, D)
sq = polygon(A, B, C, D)
K = on(segment(A, B), 3/10)
L = on(segment(B, C), 3/8)
M = translate(K, A, D)
N = on(segment(D, A), 1/4)
quad = polygon(K, L, M, N) [color=blue]
km = segment(K, M) [color=teal, dash=dashed, layers=finish]
ln = segment(L, N) [color=teal, dash=dashed, layers=finish]

R = foot(L, line(A, D)) [color=orange, layers=level]
lr = segment(L, R) [color=orange, width=2, layers=level]

low = polygon(K, L, R) [color=blue, layers=compare]
high = polygon(R, L, M) [color=teal, layers=compare]

klm = polygon(K, L, M) [color=gray, layers=fixed]
kmr = polygon(K, M, R) [color=orange, layers=fixed]

kmn = polygon(K, M, N) [color=purple, layers=original]

U = foot(R, line(K, M)) [color=orange, layers=heights]
V = foot(N, line(K, M)) [color=purple, layers=heights]
ru = segment(R, U) [color=orange, width=2, layers=heights]
nv = segment(N, V) [color=purple, width=2, layers=heights]
