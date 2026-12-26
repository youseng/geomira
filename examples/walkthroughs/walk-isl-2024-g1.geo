@version 2
@writeup "## ISL 2024 G1\n\nLet $ABCD$ be a cyclic quadrilateral such that $AC<BD<AD$ and $\\angle DBA<90^\\circ$. Point $E$ lies on the line through $D$ parallel to $AB$ such that $E$ and $C$ lie on opposite sides of line $AD$, and $AC=DE$. Point $F$ lies on the line through $A$ parallel to $CD$ such that $F$ and $C$ lie on opposite sides of line $AD$, and $BD=AF$.\n\nProve that the perpendicular bisectors of segments $BC$ and $EF$ intersect on the circumcircle of $ABCD$.\n"
@title "ISL 2024 G1 · A rotation between two chords"
@layer pick [visible=false]
@layer compare [visible=false]
@layer sides [visible=false]
@layer angles [visible=false]
@layer reach [visible=false]
@layer end [visible=false]
@view step_1 [layers=main,-pick,-compare,-sides,-angles,-reach,-end] [ask="One bisector meets the circle twice. Which arc midpoint could also be equidistant from E and F?"] [note="First isolate the two distance tests. We need TB = TC and TE = TF. A rotation fixing T and carrying B to C and E to F would explain both at once. Choose T on the arc BC through A, so its angle BTC sees the same chord from the same side as angle BDC."]
@view step_2 [layers=main,pick,-compare,-sides,-angles,-reach,-end] [ask="The arc midpoint T has TB = TC. Which angle turns TB into TC?"] [note="Orient the plane so A, B, C, D occur counterclockwise. Both ∠BTC and ∠BDC stand on the arc BC missing A, so the counterclockwise turn is θ = ∠BDC. To carry E to F as well, the same turn must change the vector BE into CF."]
@view step_3 [layers=main,pick,compare,-sides,-angles,-reach,-end] [ask="A turn of θ = ∠BDC sends TB to TC. Where can the given length pairs help us compare BE and CF?"] [note="Look for triangles having those segments as their third sides. Triangle ACF uses AC and AF. Triangle DEB uses DE and DB. These sides match in that order. A direct congruence will tell us both the lengths and the directions of the third sides."]
@view step_4 [layers=main,-pick,compare,sides,angles,-reach,-end] [ask="AC = DE and AF = DB. Why do the included angles match with the same orientation?"] [note="The side conditions orient AF like CD and DE like BA. Hence ∠CAF supplements ∠ACD, and ∠EDB supplements ∠ABD. The latter two angles see the same chord AD. Both turns from AC to AF and from DE to DB are counterclockwise, so SAS matches A, C, F to D, E, B by a direct motion."]
@view step_5 [layers=main,-pick,compare,sides,-angles,-reach,-end] [ask="The congruence sends CF to EB. What turn sends CF to BE instead?"] [note="The congruence sends AF to DB as it sends CF to EB. Reversing one vector adds a half-turn. Thus the turn from CF to BE equals the turn from FA to DB. Since FA points along DC, this last turn is clockwise by θ. Equivalently, rotating BE counterclockwise by θ gives CF, including its length."]
@view step_6 [layers=main,pick,compare,-sides,-angles,reach,-end] [ask="BE rotates into CF through θ. With center T and B going to C, where must E go?"] [note="The image of E is the endpoint of the rotated vector starting at C, namely F. The rotation fixes T, so TE = TF. We already have TB = TC and T on the original circle. This establishes the required common point."]
@view step_7 [layers=main,pick,-compare,-sides,-angles,reach,end] [ask="Both bisectors pass through T. How do the strict inequalities rule out a collapsed or parallel pair?"] [note="Write δ = ∠DBA. The arc AD missing B is less than a semicircle. Since AC < AD, the arc AC through B is shorter still, as the other arc contains AD. Thus 0 < θ < δ < 90°. Put α = ∠DAB and β = ∠ADC. By the sine rule AF = 2R sin α and DE = 2R sin β, where R is the original radius. F and E have equal heights above AD since AF sin β = DE sin α. The signed projection of FE along AD is AD − AF cos β − DE cos α = 2R(sin δ − sin(α + β)). Now α + β = 180° − δ + θ by the triangle angle sum and ∠ADC − ∠ADB = θ. Hence FE is positive and parallel to AD. If BC were parallel to AD, the cyclic trapezoid would have equal diagonals, contradicting AC < BD."]
# Two lengths copied across a cyclic quadrilateral

O = (0, 0) [hidden]
w = circle(O, 5) [color=gray]
A = on(w, 170)
B = on(w, 235)
C = on(w, 286)
D = on(w, 366)
q = polygon(A, B, C, D)
E = intersect(parallel(D, line(A, B)), circle(D, dist(A, C)), opposite_side(C, line(A, D)))
F = intersect(parallel(A, line(C, D)), circle(A, dist(B, D)), opposite_side(C, line(A, D)))
s_1 = segment(D, E) [color=teal]
s_2 = segment(A, C) [color=teal]
s_3 = segment(A, F) [color=blue]
s_4 = segment(B, D) [color=blue]
s_5 = segment(E, F) [color=gray]
u = perp_bisector(B, C) [color=purple, layers=pick]
v = perp_bisector(E, F) [color=purple, layers=end]

T = arc_midpoint(w, B, C, A) [color=orange, layers=pick]
tb = segment(T, B) [color=orange, layers=pick]
tc = segment(T, C) [color=orange, layers=pick]

c_BE = segment(B, E) [color=purple, layers=compare]
c_CF = segment(C, F) [color=purple, layers=compare]

guide_CD = segment(C, D) [color=orange, layers=sides]
guide_AB = segment(A, B) [color=orange, layers=sides]

m_CAF = mark_angle(C, A, F) [color=teal, layers=angles]
m_EDB = mark_angle(E, D, B) [color=teal, layers=angles]

last_TE = segment(T, E) [color=orange, layers=reach]
last_TF = segment(T, F) [color=orange, layers=reach]
