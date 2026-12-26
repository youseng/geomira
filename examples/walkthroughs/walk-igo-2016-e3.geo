@version 2
@writeup "## IGO 2016 Elementary P3\n\nSuppose that $ABCD$ is a convex quadrilateral with no parallel sides. Make a parallelogram on each two consecutive sides. Show that among these $4$ new points, there is only one point inside the quadrilateral $ABCD$.\n"
@title "IGO 2016 Elementary P3 · Compare how the diagonals split"
@layer cross [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer towardB [visible=false]
@layer towardD [visible=false]
@layer towardAC [visible=false]
@view start [layers=main,-cross,-first,-second,-towardB,-towardD,-towardAC] [ask="Two of the new parallelograms share diagonal AC. Which vertices are paired by a half-turn about its midpoint?"] [note="For the parallelogram on AB and BC the new vertex P is opposite B, so the midpoint of AC is also the midpoint of BP. The same half-turn sends D to R. The other two parallelograms use the midpoint of BD instead."]
@view pair [layers=main,cross,first,-second,-towardB,-towardD,-towardAC] [ask="Let O be the intersection of AC and BD. Reflect O in the midpoint of AC to get T. How are TP and TR related to OB and OD?"] [note="The half-turn sends the whole line BD to PR. From T the point P is OB units toward the D side and R is OD units toward the B side. We need the available lengths inside ABCD along this parallel through T."]
@view scale [layers=main,cross,first,-second,towardB,-towardD,-towardAC] [ask="Put r=min(OA,OC)/max(OA,OC). By similar triangles, what fraction of OB fits along the orange segment from T?"] [note="Suppose OA≥OC. Then T lies on OA with AT=OC. In triangle AOB the parallel through T cuts off length OB·AT/OA=r·OB, and in AOD we get r·OD. If OC≥OA use vertex C instead. When T=O the same formula has r=1."]
@view test [layers=main,cross,first,-second,towardB,towardD,-towardAC] [ask="P fits if OB<r·OD, and R fits if OD<r·OB. Let s=min(OB,OD)/max(OB,OD). When does exactly one fit?"] [note="At most one fits since r≤1. The smaller of OB,OD is strictly below r times the larger precisely when s<r. Thus the pair P,R contributes one point if s<r and none otherwise."]
@view other [layers=main,cross,-first,second,-towardB,-towardD,towardAC] [ask="Reflecting O in the midpoint of BD gives U. What is the corresponding test for Q and S?"] [note="The half-turn sends C to Q and A to S. The available distances from U in the directions of A and C are s·OA and s·OC. Hence Q fits when OC<s·OA and S when OA<s·OC. Together they contribute one exactly when r<s."]
@view finish [layers=main,cross,first,second,towardB,towardD,towardAC] [ask="One pair contributes if s<r, the other if r<s. How would equality force two sides to be parallel?"] [note="Equality means OA/OC is either OB/OD or OD/OB. In the first case a dilation about O with negative ratio maps AB to CD. In the second it maps AD to CB. The ban on parallel sides rules out both, so exactly one new point is inside."]
# Four parallelograms on pairs of consecutive sides

A = (-4, 4)
B = (2.5, 2)
C = (1.5, -1.5)
D = (-1.5, -1.2)
q = polygon(A, B, C, D) [color=blue, width=2]
P = translate(A, B, C)
Q = translate(B, C, D)
R = translate(C, D, A)
S = translate(D, A, B)
s_1 = segment(A, P) [color=teal]
s_2 = segment(C, P) [color=teal]
s_3 = segment(B, Q) [color=purple]
s_4 = segment(D, Q) [color=purple]
s_5 = segment(C, R) [color=teal]
s_6 = segment(A, R) [color=teal]
s_7 = segment(D, S) [color=purple]
s_8 = segment(B, S) [color=purple]

O = intersect(line(A, C), line(B, D)) [layers=cross]
ac = segment(A, C) [color=gray, dash=dashed, layers=cross]
bd = segment(B, D) [color=gray, dash=dashed, layers=cross]

T = reflect(O, midpoint(A, C)) [layers=first]
pr = segment(P, R) [color=teal, width=2, layers=first]
at = segment(A, T) [color=gray, layers=first]

U = reflect(O, midpoint(B, D)) [layers=second]
qs = segment(Q, S) [color=purple, width=2, layers=second]
bu = segment(B, U) [color=gray, layers=second]

rscale = (dist(A, C) - dist(O, T)) / (dist(A, C) + dist(O, T)) [layers=towardB]
tb = segment(T, translate(T, O, homothety(B, O, rscale))) [color=orange, width=4, layers=towardB]

td = segment(T, translate(T, O, homothety(D, O, rscale))) [color=orange, width=4, layers=towardD]

sscale = (dist(B, D) - dist(O, U)) / (dist(B, D) + dist(O, U)) [layers=towardAC]
ua = segment(U, translate(U, O, homothety(A, O, sscale))) [color=orange, width=4, layers=towardAC]
uc = segment(U, translate(U, O, homothety(C, O, sscale))) [color=orange, width=4, layers=towardAC]
