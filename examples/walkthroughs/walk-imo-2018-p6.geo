@version 2
@writeup "## IMO 2018 P6\n\nA convex quadrilateral $ABCD$ satisfies $AB\\cdot CD = BC\\cdot DA$. Point $X$ lies inside $ABCD$ so that\n\n$$\n\\angle XAB = \\angle XCD \\quad\\text{and}\\quad \\angle XBC = \\angle XDA.\n$$\n\nProve that $\\angle BXA + \\angle DXC = 180^\\circ$.\n"
@title "IMO 2018 P6 · An inversion with a shifted match"
@layer spokes [visible=false]
@layer images [visible=false]
@layer trial [visible=false]
@layer turns [visible=false]
@view read [layers=main,-spokes,-images,-trial,-turns] [ask="Keep X fixed. If two angles must add to 180°, why might matching their sines be a useful first target?"] [note="X is placed numerically to satisfy both angle conditions. In AXB and CXD the sine rule gives sin ∠AXB = AB sin ∠XAB / XB and sin ∠CXD = CD sin ∠XCD / XD. The given angles match. Seek XB/XD = AB/CD."]
@view ratios [layers=main,spokes,-images,-trial,-turns] [ask="We want XB/XD = AB/CD. Which transformation makes lengths like AB/(XA·XB) appear and keeps all four rays through X?"] [note="Invert about X with any positive power k. The length formula is A′B′ = k·AB/(XA·XB), by similarity of XA′B′ and XBA. Joining inverse points by straight segments makes a new quadrilateral."]
@view turn [layers=main,-spokes,images,-trial,-turns] [ask="At B′, the angles on either side of B′X are ∠XAB and ∠XCB. Which corner of ABCD has their sum?"] [note="Replacing ∠XAB by ∠XCD gives ∠BCD. Similarly the angles at A′, C′ and D′ match those at B, D and A. The inverse vertices remain in cyclic order around X and the matched angles are convex. Thus ABCD matches D′A′B′C′ in angle."]
@view product [layers=main,-spokes,images,-trial,-turns] [ask="The two opposite-side products pick up the same factor. Do four angles and this product equality determine the shape?"] [note="The factor is k²/(XA·XB·XC·XD). Equal angles alone allow a side to slide. Normalize the first sides to agree and orient both quadrilaterals on the same side of AB. Now D can only move on AD, C on BC, and CD can only translate parallel to itself."]
@view slide [layers=main,-spokes,-images,trial,-turns] [ask="Imagine a second, nearer edge UV ∥ DC, with U on AD, V on BC. Let W = UV ∩ AC. Compare AU/UV and AB/BV."] [note="If two positions differ, name the outer one CD. Since W is between U and V, AU/UV < AU/UW = AD/DC = AB/BC < AB/BV. This rules out AU·BV = AB·UV. So the matched quadrilaterals are similar."]
@view cancel [layers=main,-spokes,images,-trial,-turns] [ask="Now BC/AB = A′B′/D′A′. Substitute the inverted lengths. What cancels? Which second ratio follows by cycling?"] [note="The right side is (AB/AD)(XD/XB). Thus XB/XD = AB²/(AD·BC) = AB/CD. Cycling gives XA/XC = DA/BC. The first sine comparison now works, as does the second for ∠BXC and ∠DXA."]
@view ambiguity [layers=main,-spokes,-images,-trial,turns] [ask="Each opposite pair of angles at X has equal sines. If neither pair is supplementary, what must the two diagonals do?"] [note="If one pair is supplementary, the other is too by the full turn. Otherwise opposite angles are equal, so adjacent angles sum to 180°. Thus X is the intersection of the diagonals. The two given angle equalities now imply AB ∥ CD and AD ∥ BC."]
@view finish [layers=main,-spokes,-images,-trial,turns] [ask="The remaining case is a parallelogram. What does AB·CD = BC·DA force, and why does this finish the sine argument?"] [note="It forces a rhombus, whose diagonals are perpendicular. The angles at X are all right angles after all. The last case illustrates why a proof ending at equal sines would be incomplete."]
# A quadrilateral and two angle conditions

A = (-2, 4)
B = (-4, 0)
C = (2, -1)
g = circle(A, 11/2) [hidden]
D on circle g such that CD/DA = BC/AB, orient(-)
q = polygon(A, B, C, D)
# X is a numerical position. After dragging, the angle equalities can change.
# Guided lesson for imo-2018-p6
# Move X such that angle XAB = angle XCD and angle XBC = angle XDA
X = (-0.5288908536066983, 1.2891571067340304)
ax = segment(A, X) [color=blue]
bx = segment(B, X) [color=teal]
cx = segment(C, X) [color=blue]
dx = segment(D, X) [color=teal]

xa = mark_angle(X, A, B) [color=orange, layers=spokes]
xc = mark_angle(X, C, D) [color=orange, layers=spokes]
ab = segment(A, B) [color=orange, layers=spokes]
cd = segment(C, D) [color=orange, layers=spokes]

inv = inversion(X, 4) [layers=images]
A' = apply(inv, A) [layers=images]
B' = apply(inv, B) [layers=images]
C' = apply(inv, C) [layers=images]
D' = apply(inv, D) [layers=images]
iq = polygon(A', B', C', D') [color=orange, layers=images]
a1 = mark_angle(A', B', X) [color=purple, layers=images]
a2 = mark_angle(X, C, D) [color=purple, layers=images]

U = on(segment(A, D), 2/5) [layers=trial]
V = intersect(parallel(U, line(C, D)), line(B, C)) [layers=trial]
W = intersect(line(U, V), line(A, C)) [layers=trial]
diag = segment(A, C) [color=purple, layers=trial]
uv = segment(U, V) [color=orange, layers=trial]
uw = segment(U, W) [color=teal, layers=trial]

p1 = mark_angle(A, X, B) [color=purple, layers=turns]
p2 = mark_angle(C, X, D) [color=purple, layers=turns]
p3 = mark_angle(B, X, C) [color=orange, layers=turns]
p4 = mark_angle(D, X, A) [color=orange, layers=turns]

claim ∠XAB = ∠XCD
claim ∠XBC = ∠XDA
claim ∠AXB + ∠CXD = 180°
