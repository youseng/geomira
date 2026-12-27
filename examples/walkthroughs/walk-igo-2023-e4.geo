@version 2
@writeup "## IGO 2023 Elementary P4\n\nLet $ABCD$ be a convex quadrilateral. Let $E$ be the intersection of its diagonals. Suppose that $CD = BC = BE$. Prove that $AD + DC\\ge AB$.\n"
# Explore with A, E. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2023 Elementary P4 · Fitting a broken path under a bound"
@layer angle [visible=false]
@layer split [visible=false]
@layer mirror [visible=false]
@layer sas [visible=false]
@layer path [visible=false]
@layer disk [visible=false]
@view start [layers=main,-angle,-split,-mirror,-sas,-path,-disk] [ask="The triangle inequality can bound AB using a path through a new point. Which reflection could keep the first length AD?"] [note="Reflect D across AC. This keeps its distances to A and C and moves it to the side of B. Before drawing the reflected point, study how the diagonal AC divides the angle at C."]
@view base [layers=main,angle,-split,-mirror,-sas,-path,-disk] [ask="Write θ = ∠CBD = ∠BDC. Since BC = BE too, what are ∠BCE and ∠ECD?"] [note="In BCE the vertex angle at B is θ, so ∠BCE = 90° − θ/2. In BCD the angle at C is 180° − 2θ. Subtracting gives ∠ECD = 90° − 3θ/2."]
@view reflect [layers=main,angle,split,-mirror,-sas,-path,-disk] [ask="The two angles at C differ by θ. If D reflects in AC to F, where does CF lie and what is ∠BCF?"] [note="Reflection copies ∠ECD onto the B side of CE. Since ∠BCE is larger, CF is inside ∠BCE. The angle left between CB and CF is θ. This is exactly the angle CBE."]
@view match [layers=main,angle,-split,mirror,-sas,-path,-disk] [ask="∠BCF = ∠CBE and CF = BE. Which triangles now identify BF with a length on AC?"] [note="Triangles CBF and BCE have their common side BC, equal sides CF and BE, and equal included angles. By SAS, BF = CE. Also AF = AD from the reflection. This is the broken path we wanted."]
@view bound [layers=main,-angle,-split,mirror,sas,-path,-disk] [ask="The path through F has length AD + CE. Why is CE smaller than CD? Look at the circle centred at C through D."] [note="Both B and D lie on that circle. Since ABCD is convex, E is strictly inside the chord BD and hence inside the disk. Its distance CE from the centre is less than CD."]
@view finish [layers=main,-angle,-split,mirror,-sas,path,disk] [ask="How does AB compare with AF + FB? Could equality in the printed inequality occur in a convex quadrilateral?"] [note="The triangle inequality gives AB ≤ AF + FB = AD + CE < AD + CD. Even if the path through F is straight, the strict comparison at E rules out equality for a nondegenerate convex quadrilateral."]
# Three equal lengths at a diagonal intersection

B = (-4, 0)
C = (2, -2)
E = on(circle(B,C), 21.56505117707799)
D = intersect(line(B, E), circle(C, B), other(B))
A = on(ray(C, E), 9/5)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=blue]
u = mark_segment(B, C)
v = mark_segment(C, D)
w = mark_segment(B, E)

t = mark_angle(C, B, E) [color=orange, layers=angle]
twin = mark_angle(B, D, C) [color=orange, layers=angle]

bce = mark_angle(B, C, E) [color=blue, layers=split]
ecd = mark_angle(E, C, D) [color=teal, layers=split]
ce = segment(C, E) [color=purple, width=2, layers=split]

F = reflect(D, line(A, C)) [color=orange, layers=mirror]
cf = segment(C, F) [color=orange, width=2, layers=mirror]
df = segment(D, F) [color=gray, dash=dashed, layers=mirror]

left = polygon(B, C, E) [color=teal, layers=sas]
right = polygon(C, B, F) [color=orange, layers=sas]

af = segment(A, F) [color=orange, width=3, layers=path]
bf = segment(B, F) [color=orange, width=3, layers=path]
ab = segment(A, B) [color=purple, width=2, layers=path]

ring = circle(C, D) [color=teal, dash=dashed, layers=disk]
