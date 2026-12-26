@version 2
@writeup "## USA TST 2017 P5\n\nLet $ABC$ be a triangle with altitude $\\overline{AE}$. The $A$-excircle touches $\\overline{BC}$ at $D$, and intersects the circumcircle at two points $F$ and $G$. Prove that one can select points $V$ and $N$ on lines $DG$ and $DF$ such that quadrilateral $EVAN$ is a rhombus.\n"
@title "USA TST 2017 P5 · Inverting the excircle onto a midline"
@layer mid [visible=false]
@layer images [visible=false]
@layer base [visible=false]
@layer axis [visible=false]
@view step_1 [layers=main,-mid,-images,-base,-axis] [ask="If EVAN is a rhombus, which line must carry V and N? What still needs to be shown after we intersect it with DG and DF?"] [note="Its diagonals are perpendicular bisectors of one another. Through the midpoint K of AE draw the parallel to BC. Its intersections with DG and DF are the only candidates for V and N. We still need K to bisect VN."]
@view step_2 [layers=main,mid,-images,-base,-axis] [ask="The lines all pass through D. Which transformation centred there could turn the excircle into our new parallel?"] [note="Use a scaled inversion. Take D as origin, BC as the horizontal axis from B to C and let A lie above it at height h. Write r for the exradius, so the excentre J is at (0,−r). The excircle has equation u² + v² = −2rv. A half-turn after inversion sends it above BC."]
@view step_3 [layers=main,mid,images,-base,-axis] [ask="Send each vector X to −rh X/|X|². What height do the images of F and G have?"] [note="For any excircle point (u,v) other than D the new ordinate is −rhv/(u² + v²) = h/2. Thus F and G map exactly to N and V. This also confirms that the lines meet the parallel. The original circumcircle avoids D, so its image is a circle containing N,V."]
@view step_4 [layers=main,-mid,images,base,-axis] [ask="Let a = BC, s be the semiperimeter and (x,y,z) = (s−a,s−CA,s−AB). What are the coordinates of B,C,E?"] [note="Equal external tangents give BD = z and CD = y. Indeed AB + BD = AC + CD and BD + CD = a. Thus B,C have coordinates −z,y. Writing E at e, subtract AB² − AC² = 2ae + z² − y² = (x+y)² − (x+z)². This gives e = s(y−z)/a."]
@view step_5 [layers=main,-mid,-images,base,axis] [ask="B,C map to U,V′ at rh/z,−rh/y. Use Heron’s formula to simplify rh and locate the midpoint of UV′."] [note="For area Δ, h = 2Δ/a and r = Δ/x by subtracting the two outer triangles appropriately, or by the exradius formula. Thus rh = 2syz/a since Δ² = sxyz. The midpoint coordinate rh(y−z)/(2yz) is exactly e. Therefore AE is the perpendicular bisector of the image chord UV′."]
@view step_6 [layers=main,mid,images,-base,axis] [ask="The image circle has axis AE. Why does that settle the rhombus, even if D = E?"] [note="VN is a chord parallel to BC, so the same perpendicular axis bisects it at K. Its endpoints are distinct because inversion is injective. The diagonals bisect each other at right angles, hence EVAN is a rhombus. No step required y ≠ z. The half-turn was essential for placing VN on the A side of BC."]
# An altitude and two excircle intersections
# Source: https://web.evanchen.cc/exams/IMO-2017-TST.pdf

A = (-4.75, -2)
B = (0, -4)
C = (0, 4)
abc = polygon(A, B, C)
E = foot(A, B, C) [label_angle=25, label_dist=10]
ae = segment(A, E) [color=teal]
a = mark_right(A, E, B) [color=teal]
J = excenter(A, B, C) [color=teal, layers=base]
D = foot(J, B, C) [label_angle=185, label_dist=10]
w = circle(J, D) [color=blue]
u = circumcircle(A, B, C) [color=gray]
F = intersect(w, u, near(B))
G = intersect(w, u, other(F)) [label_angle=20, label_dist=8]
dg = line(D, G) [color=purple]
df = line(D, F) [color=purple]

K = midpoint(A, E) [color=orange, label_angle=115, label_dist=6, layers=mid]
midline = parallel(K, line(B, C)) [color=orange, layers=mid]

N = intersect(df, midline) [color=orange, layers=images]
V = intersect(dg, midline) [color=orange, layers=images]
rh_EV = segment(E, V) [color=orange, layers=images]
rh_VA = segment(V, A) [color=orange, layers=images]
rh_AN = segment(A, N) [color=orange, layers=images]
rh_NE = segment(N, E) [color=orange, layers=images]

base_BD = segment(B, D) [color=teal, layers=base]
base_DC = segment(D, C) [color=teal, layers=base]
base_JD = segment(J, D) [color=teal, layers=base]

U = homothety(B, D, -radius(w)*dist(A,E)/(dist(B,D)*dist(B,D))) [color=teal, layers=axis]
U_2 = homothety(C, D, -radius(w)*dist(A,E)/(dist(C,D)*dist(C,D))) [label="V′", color=teal, layers=axis]
image = circumcircle(U, U_2, V) [color=teal, layers=axis]
axisline = line(A, E) [color=purple, dash=dashed, layers=axis]
