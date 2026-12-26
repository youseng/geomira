@version 2
@writeup "## ISL 2023 G1\n\nLet $ABCDE$ be a convex pentagon such that $\\angle ABC=\\angle AED=90^\\circ$. Suppose that the midpoint of $CD$ is the circumcentre of triangle $ABE$. Let $O$ be the circumcentre of triangle $ACD$.\n\nProve that line $AO$ passes through the midpoint of segment $BE$.\n"
@title "ISL 2023 G1 · Sliding vertices without changing area"
@layer opposite [visible=false]
@layer sides [visible=false]
@layer target [visible=false]
@layer left [visible=false]
@layer first [visible=false]
@layer right [visible=false]
@layer second [visible=false]
@view diameter [layers=main,-opposite,-sides,-target,-left,-first,-right,-second] [ask="Let M be the midpoint of CD. If X is opposite A on the circle, which sides pass through X?"] [note="A diameter creates right angles. Since ∠ABX and ∠AEX are right angles, the given perpendiculars at B and E force X onto lines BC and ED."]
@view diagonals [layers=main,opposite,-sides,-target,-left,-first,-right,-second] [ask="X lies on lines BC and ED. The diagonals AX and CD share midpoint M. Which two pairs of lines are parallel?"] [note="The diagonals bisect one another, so ACXD is a parallelogram. In particular AD ∥ BC and AC ∥ DE. These directions let us move vertices of triangles without changing their signed areas."]
@view target [layers=main,-opposite,sides,target,-left,-first,-right,-second] [ask="AD ∥ BC and AC ∥ DE. For N the midpoint of BE, how does [AON] relate to the signed areas [AOB] and [AOE]?"] [note="Write [UVW] for signed area, positive in counterclockwise order. With AO fixed, signed area is proportional to signed height. Hence 2[AON] = [AOB] + [AOE]. Look for opposite areas."]
@view slide [layers=main,-opposite,sides,-target,left,-first,-right,-second] [ask="We need 2[AON] = [AOB] + [AOE] to vanish. If V bisects AD, why can O slide to V in [AOB]?"] [note="O is on the perpendicular bisector of AD. As BC ∥ AD and AB ⟂ BC, the line through V perpendicular to AD is parallel to AB. O and V have the same signed height above AB, so [AOB] = [AVB]."]
@view halve [layers=main,-opposite,sides,-target,left,first,-right,-second] [ask="Now [AOB] = [AVB]. Slide B along BC to C. Why is [AVC] half of [ADC]?"] [note="BC ∥ AV preserves signed height above AV. With C fixed, changing the base from AD to its first half AV halves the area and keeps its sign. Thus [AOB] = [ADC]/2."]
@view mirror [layers=main,-opposite,sides,-target,-left,-first,right,second] [ask="We have [AOB] = [ADC]/2. If W bisects AC, what does the same argument give for [AOE]?"] [note="OW lies along the perpendicular bisector of AC, parallel to AE. ED ∥ AC then gives [AOE] = [AWE] = [AWD] = [ACD]/2. Reversing C and D reverses the sign."]
@view check [layers=main,-opposite,sides,target,-left,-first,-right,-second] [ask="The signed areas cancel, so [AON] = 0 and N lies on AO. What risk did signed areas avoid?"] [note="Equal unsigned areas could also come from equal heights on the same side of AO. Opposite signed heights put the midpoint on the line, even without knowing the order of A, O and N."]
# Two right angles in a pentagon

C = (4, 0)
D = (-4, 0)
A = (-1, 8)
M = midpoint(C, D)
w = circle(M, A) [color=teal]
B = intersect(w, diameter_circle(A, C), other(A))
E = intersect(w, diameter_circle(A, D), other(A))
q = polygon(A, B, C, D, E)
O = circumcenter(A, C, D) [label_angle=337.5, label_dist=9]
N = midpoint(B, E) [color=blue, layers=target]
s_1 = segment(B, E) [color=blue, layers=target]
v = line(A, O) [color=purple, layers=target]

rb = mark_right(A, B, C)
re = mark_right(A, E, D)

X = reflect(A, M) [layers=opposite]
ax = segment(A, X) [color=orange, layers=opposite]
cx = segment(C, X) [color=teal, layers=opposite]
dx = segment(D, X) [color=teal, layers=opposite]

ad = segment(A, D) [color=teal, layers=sides]
ac = segment(A, C) [color=blue, layers=sides]

ob = segment(O, B) [color=orange, layers=target]
oe = segment(O, E) [color=orange, layers=target]

V = midpoint(A, D) [layers=left]
ov = segment(O, V) [color=purple, layers=left]
vb = segment(V, B) [color=orange, layers=left]
bo = segment(B, O) [color=orange, layers=left]

vc = segment(V, C) [color=orange, layers=first]

W = midpoint(A, C) [layers=right]
ow = segment(O, W) [color=purple, layers=right]
we = segment(W, E) [color=orange, layers=right]
eo = segment(E, O) [color=orange, layers=right]

wd = segment(W, D) [color=orange, layers=second]
