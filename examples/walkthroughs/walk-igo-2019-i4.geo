@version 2
@writeup "## IGO 2019 Intermediate P4\n\nLet $ABCD$ be a parallelogram and let $K$ be a point on line $AD$ such that $BK=AB$. Suppose that $P$ is an arbitrary point on $AB$, and the perpendicular bisector of $PC$ intersects the circumcircle of triangle $APD$ at points $X$, $Y$. Prove that the circumcircle of triangle $ABK$ passes through the orthocenter of triangle $AXY$.\n"
@title "IGO 2019 Intermediate P4 · Characterise the orthocentre by one scalar"
@layer goal [visible=false]
@layer normal [visible=false]
@layer radius [visible=false]
@layer center [visible=false]
@layer chord [visible=false]
@layer last [visible=false]
@view start [layers=main,-goal,-normal,-radius,-center,-chord,-last] [ask="Which line through A must contain the orthocentre H, before we know anything about the blue circle?"] [note="The altitude from A is normal to XY, so it is parallel to PC. Passing this information into the target circle only requires one scalar. Choose A as the origin and write b,d,p for B,D,P, with p = t b."]
@view target [layers=main,goal,normal,-radius,-center,-chord,-last] [ask="Let W be the centre of (ABK). For w = AW and g = PC = (1−t)b+d, what is the circle test for λg?"] [note="A point z is on that circle when |z−w|² = |w|², or |z|² = 2w·z. For λg this holds if λ = 0 or λ|g|² = 2w·g. Work out the right side without finding W."]
@view height [layers=main,goal,-normal,radius,-center,-chord,-last] [ask="Since K is on AD and BK = BA, express AK in terms of b,d. How does this determine 2w·d?"] [note="Write k = AK = μd. From |μd−b|² = |b|² and K distinct from A, μ = 2b·d/|d|². Since K is also on the target circle, 2w·d = μ|d|² = 2b·d. Also 2w·b = |b|². Hence 2w·g = (1−t)|b|²+2b·d."]
@view chord [layers=main,-goal,-normal,-radius,center,chord,-last] [ask="For O the centre of (APD), put o = AO, x = AX and y = AY. Why is h = AH equal to x+y−2o?"] [note="Perpendicularity to XY follows as x+y−2o is twice the vector from O to the chord midpoint. Also (h−x)·y = (y−2o)·y = 0 since Y lies on the circle through A centred at O. Thus the altitude from X agrees. This identifies H even for a diameter chord."]
@view power [layers=main,-goal,normal,-radius,center,chord,-last] [ask="X and Y are both on the perpendicular bisector of PC. With c = AC, how can we compute h·g?"] [note="From |x−p|² = |x−c|², we have 2x·g = |c|²−|p|². The same holds for y. So h·g = |c|²−|p|²−2o·(c−p). Use 2o·p = |p|² to cancel the p terms."]
@view reduce [layers=main,-goal,normal,-radius,center,-chord,last] [ask="What does |c|²−2o·c become with c = b+d? Compare with 2w·g from the other circle."] [note="The points P,D on the blue circle imply 2o·b = t|b|² and 2o·d = |d|². Expansion gives (1−t)|b|²+2b·d, precisely 2w·g. Thus h = λg satisfies λ|g|² = 2w·g and the circle test holds."]
@view finish [layers=main,goal,-normal,-radius,-center,-chord,last] [ask="Which of the two circles did you use to calculate H, and which supplied the independent test?"] [note="The blue circle gave the exact altitude vector via the midpoint of XY. The purple circle supplied the independent projection to compare. As usual, the argument assumes both named circles and triangle AXY are defined, so P ≠ A and K ≠ A."]
# Two circles through a vertex of a parallelogram

A = (0, 0)
B = (6, 0)
D = (1, 7)
C = translate(B, A, D)
quad = polygon(A, B, C, D)
K = intersect(line(A, D), circle(B, A), other(A)) [label_angle=295]
bk = segment(B, K) [color=gray]
P = on(segment(A, B), 2/3)
pc = segment(P, C) [color=gray, dash=dashed]
l = perp_bisector(P, C) [color=teal]
u = circumcircle(A, P, D) [color=blue]
X = intersect(l, u, along(+))
Y = intersect(l, u, along(-))
ax = segment(A, X) [color=teal]
ay = segment(A, Y) [color=teal]
v = circumcircle(A, B, K) [color=purple, layers=goal]
H = orthocenter(A, X, Y) [layers=last]

alt = parallel(A, line(P, C)) [color=orange, dash=dashed, layers=normal]

W = circumcenter(A, B, K) [color=purple, layers=radius]
wb = segment(W, B) [color=purple, layers=radius]
wk = segment(W, K) [color=purple, layers=radius]

O = circumcenter(A, P, D) [color=blue, layers=center]
od = segment(O, D) [color=gray, layers=center]
op = segment(O, P) [color=gray, layers=center]

M = midpoint(X, Y) [color=orange, layers=chord]
om = segment(O, M) [color=orange, width=2, layers=chord]

sAH = segment(A, H) [color=orange, layers=last]

claim on(H, v)
