@version 2
@writeup "## ISL 2023 G3\n\nLet $ABCD$ be a cyclic quadrilateral with $\\angle BAD<\\angle ADC$. Let $M$ be the midpoint of the arc $CD$ not containing $A$. Suppose there is a point $P$ inside $ABCD$ such that $\\angle ADB=\\angle CPD$ and $\\angle ADP=\\angle PCB$.\n\nProve that lines $AD,PM,BC$ are concurrent.\n"
@title "ISL 2023 G3 · Reading a line from two distances"
@layer legs [visible=false]
@layer arcs [visible=false]
@layer flat [visible=false]
@layer compare [visible=false]
@layer lines [visible=false]
@layer meet [visible=false]
@view wedge [layers=main,-legs,-arcs,-flat,-compare,-lines,-meet] [ask="Suppose T is where AD and BC meet. What ratio of distances stays constant as a point moves along a ray from T?"] [note="AD and BC cannot be parallel. For parallel lines, ∠BAD + ∠ABC = 180°, which by cyclicity would give ∠BAD = ∠ADC. On a ray from T, distances to both lines scale by the same factor. Compare these ratios for P and M."]
@view fromP [layers=main,legs,-arcs,-flat,-compare,-lines,-meet] [ask="Write R(Y) = distance to AD divided by distance to BC. Since ∠ADP = ∠PCB, how can we express R(P)?"] [note="Put ν = ∠ADP = ∠PCB. The orange perpendiculars have lengths PD sin ν and PC sin ν, so R(P) = PD/PC. We used the equal angles to cancel the common sine."]
@view fromM [layers=main,-legs,arcs,flat,-compare,-lines,-meet] [ask="R(P) = PD/PC. Equal arcs give ∠MAD = ∠MBC = x. Which two lengths give R(M)?"] [note="The two distances are MA sin x and MB sin x, so R(M) = MA/MB. Compare triangles PDC and MAB. Their angles at P and M already agree since ∠CPD = ∠ADB = ∠AMB."]
@view count [layers=main,-legs,arcs,-flat,-compare,-lines,-meet] [ask="Now R(M) = MA/MB. Set m = ∠ADB and ν = ∠ADP. Using the angle sum in PDC, what is ν in terms of m and x?"] [note="Write a = ∠BAC and b = ∠DBA. Halving the four arcs AB, BC, CD, DA gives m + a + 2x + b = 180°. Also ∠PDC = m + a − ν and ∠PCD = m + b − ν. Their sum with m is 180°. Subtract to get ν = m − x."]
@view triangles [layers=main,-legs,arcs,-flat,compare,-lines,-meet] [ask="With ν = m − x, how do ∠PDC and ∠PCD match the angles of triangle MAB?"] [note="Now ∠PDC = a + x = ∠MAB and ∠PCD = b + x = ∠MBA, using the arcs cut off by the chords. Therefore PDC and MAB are similar in that order, giving PD/PC = MA/MB."]
@view ratio [layers=main,legs,-arcs,flat,-compare,lines,-meet] [ask="Similarity gives R(P) = R(M). Why do P and M lie in the same angle between AD and BC?"] [note="P is interior. Relative to the chord AD, M lies on the arc containing B and C. Relative to BC it lies on the arc containing A and D. Thus both points lie on the same side of each of the two lines."]
@view transfer [layers=main,-legs,-arcs,-flat,-compare,lines,meet] [ask="Equal ratios in one angle put P and M on the same ray. Why could another ray work if we dropped the side condition?"] [note="Dilate the angle about T until the image of P has the same distance to AD as M. The ratio gives the same distance to BC as well. The two parallels at those distances on the specified sides meet uniquely at M, so T, P, M are collinear. Opposite sides would allow different parallels."]
# An interior point and an arc midpoint

O = (0, 0) [hidden]
w = circle(O, 5) [color=blue]
A = on(w, 123)
B = on(w, 264)
C = on(w, 330)
D = on(w, 40)
q = polygon(A, B, C, D)
M = intersect(perp_bisector(C, D), w, opposite_side(A, line(C, D)))
θ = (angle(A, D, C)+angle(D, C, B)+angle(A, D, B)-180)/2
P = intersect(line(D, rotate(A, D, θ)), line(C, rotate(B, C, -θ)))
s_1 = segment(D, P) [color=teal]
s_2 = segment(C, P) [color=teal]
s_3 = segment(B, D) [color=teal]
u = line(A, D) [color=gray, layers=lines]
v = line(B, C) [color=gray, layers=lines]
z = line(P, M) [color=purple, layers=meet]

pa = segment(P, foot(P, A, D)) [color=orange, layers=legs]
pb = segment(P, foot(P, B, C)) [color=orange, layers=legs]

am = segment(A, M) [color=orange, layers=arcs]
bm = segment(B, M) [color=orange, layers=arcs]
mc = segment(M, C) [color=gray, layers=arcs]
md = segment(M, D) [color=gray, layers=arcs]
cm = mark_segment(C, M) [layers=arcs]
dm = mark_segment(D, M) [layers=arcs]

ma = segment(M, foot(M, A, D)) [color=purple, layers=flat]
mb = segment(M, foot(M, B, C)) [color=purple, layers=flat]

red = polygon(P, D, C) [color=teal, layers=compare]
gold = polygon(M, A, B) [color=orange, layers=compare]

T = intersect(u, v) [layers=lines]
