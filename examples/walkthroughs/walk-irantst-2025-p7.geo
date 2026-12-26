@version 2
@writeup "## Iran TST 2025 P7\n\nGiven is a right triangle $ABC$ with $\\angle A=90^\\circ$. Let $M$ be the midpoint of $BC$ and $P$ be an arbitrary point on $AM$. The reflection of $BP$ with respect to $AB$ intersects the lines $AC$ and $AM$ at $T$ and $Q$, respectively. Let the circumcircles of $BPQ$ and $ABC$ meet for the second time at $F$. Prove that the circumcenter of $CFT$ lies on $BQ$.\n"
@title "Iran TST 2025 P7 · Read a common chord from the median"
@layer vertex [visible=false]
@layer axes [visible=false]
@layer pair [visible=false]
@layer chord [visible=false]
@layer result [visible=false]
@view start [layers=main,-vertex,-axes,-pair,-chord,-result] [ask="If J is the point of BQ equidistant from C and T, what remains to be checked? Which other circle goes through C and F?"] [note="We need JF = JC. The circles with centers J and M already share C. Their common chord would lie perpendicular to JM. Since BF ⟂ CF by the diameter BC, our goal becomes JM ∥ BF."]
@view candidate [layers=main,vertex,-axes,-pair,-chord,-result] [ask="Take A = (0,0), B = (1,0), C = (0,h). Write BQ as y = hq(x−1). Find T and the candidate J."] [note="Reflection gives BP slope −hq. We have T = (0,−hq). The perpendicular bisector of CT is horizontal at y = h(1−q)/2. Intersecting with BQ gives J = ((1+q)/(2q), h(1−q)/2). A defined construction has q ≠ 0,±1, since P or Q would coincide or fail to exist."]
@view direction [layers=main,vertex,axes,-pair,-chord,-result] [ask="Subtract M = (1/2,h/2) from J. What slope must BF have? How might the two points on AM determine it?"] [note="J−M = (1/(2q),−hq/2) has slope −hq². Use the difference of circle powers, an affine expression vanishing at B and F. Its restriction to AM is determined by P and Q."]
@view median [layers=main,-vertex,-axes,pair,-chord,-result] [ask="On AM, put y = hx. Find the x-coordinates of P,Q and hence the power in (BPQ) along that line."] [note="The two intersections have coordinates p = q/(q+1) and r = q/(q−1). The power on AM is (1+h²)(x−p)(x−r), with leading coefficient from the squared length of (1,h). Power in (ABC) is (1+h²)x(x−1)."]
@view subtract [layers=main,-vertex,-axes,pair,chord,-result] [ask="Write the power difference as a(x−1)+by because it vanishes at B. What are a and b from the calculation on AM?"] [note="Here pr = q²/(q²−1) and p+r = 2pr. Comparing constants gives a = (1+h²)q²/(1−q²). Comparing x coefficients gives a+bh = (1+h²)(1+q²)/(1−q²). Hence b = (1+h²)/(h(1−q²)), and BF has slope −a/b = −hq²."]
@view finish [layers=main,vertex,axes,-pair,chord,result] [ask="BF ∥ JM. Why does this settle the claim even without calculating the coordinates of F?"] [note="M lies on the perpendicular bisector of CF. Since BF ⟂ CF, the line through M parallel to BF is that bisector. It contains J, which already satisfies JC = JT. Thus J is the required center on BQ."]
# The reflection of a line through a vertex
# Source: https://www.scribd.com/document/1045360268/IRN-Booklet-2025

# Exam 2, problem 1.

# 2025 Team Selection Test, p. 17.

A = (0, 0) [label_angle=300, label_dist=12]
B = (6, 0) [label_angle=340, label_dist=12]
k = param(1, 3, 13/6)
C = homothety(rotate(B, A, 90), A, k)
abc = polygon(A, B, C)
M = midpoint(B, C)
am = segment(A, M) [color=gray]
P = on(am, 27/50) [label_angle=285, label_dist=5]
bp = segment(B, P)
R = reflect(P, line(A, B)) [hidden]
bq = line(B, R) [color=teal]
T = intersect(bq, line(A, C))
Q = intersect(bq, line(A, M))
qa = segment(Q, A) [color=gray]
at = segment(A, T)
w = circumcircle(A, B, C) [color=blue]
u = circumcircle(B, P, Q) [color=teal]
F = intersect(u, w, other(B)) [label_angle=160, label_dist=10]
O = intersect(perp_bisector(C, T), bq) [label="J", color=purple, layers=vertex]
v = circle(O, C) [color=purple, layers=result]
cf = segment(C, F) [color=gray]
ft = segment(F, T) [color=gray]

N = midpoint(C, T) [color=orange, layers=vertex]
nj = segment(N, O) [color=orange, layers=vertex]
jc = segment(O, C) [color=orange, layers=vertex]
jt = segment(O, T) [color=orange, layers=vertex]

jm = segment(O, M) [color=purple, width=2, layers=axes]

pq1 = segment(P, Q) [color=orange, width=2, layers=pair]
ac1 = segment(A, M) [color=blue, layers=pair]

bf = segment(B, F) [color=purple, width=2, layers=chord]
