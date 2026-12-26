@version 2
@writeup "## IGO 2020 Intermediate P2\n\nLet $\\triangle ABC$ be an isosceles triangle ($AB = AC$) with its circumcenter $O$. Point $N$ is the midpoint of the segment $BC$ and point $M$ is the reflection of the point $N$ with respect to the side $AC$. Suppose that $T$ is a point so that $ANBT$ is a rectangle. Prove that $\\angle OMT = \\frac{1}{2} \\angle BAC$.\n"
@title "IGO 2020 Intermediate P2 · Two equal turns about the circumcentre"
@layer ring [visible=false]
@layer touch [visible=false]
@layer radii [visible=false]
@layer turn [visible=false]
@layer target [visible=false]
@view start [layers=main,-ring,-touch,-radii,-turn,-target] [ask="Which two angles at C agree because M is a reflection? Which angle at B has the same size?"] [note="Since CA reflects CN onto CM, ∠MCA = ∠NCA = ∠BCA. Isosceles triangle ABC gives ∠CBA the same value. Try reading one angle as an angle in the opposite segment."]
@view tangent [layers=main,ring,touch,-radii,-turn,-target] [ask="What does ∠MCA = ∠CBA say about CM and the circle through A,B,C?"] [note="By the tangent–chord theorem CM is tangent at C. Thus OC ⟂ CM. This reasoning also works with an obtuse apex at A, when O is outside the triangle."]
@view twin [layers=main,-ring,touch,radii,-turn,-target] [ask="AT is perpendicular to OA. Why are the two steps from O to A to T and from O to C to M congruent?"] [note="OA = OC are radii. Rectangle ANBT gives AT = BN = CN, and reflection gives CN = CM. Both turns are right angles. Thus triangles OAT and OCM are congruent."]
@view turn [layers=main,-ring,touch,radii,turn,-target] [ask="Does a single rotation about O carry A to C and T to M? Check the sense of the two right turns."] [note="Both outer steps turn the same way. With C to the right and A above BC, OA to AT is a left turn. OC to CM is also a left turn since the reflected ray CM lies on the tangent on the A side of BC. The rotation OA → OC therefore carries T to M. Hence OT = OM and ∠TOM = ∠AOC."]
@view target [layers=main,-ring,-touch,radii,turn,target] [ask="Compare the base angles of isosceles triangles TOM and AOC. Which angle does AO bisect?"] [note="Their vertex angles agree, so ∠OMT = ∠OAC. Both O and A lie on the perpendicular bisector of BC, and O is on ray AN, which bisects the apex angle. Thus ∠OMT = ½∠BAC."]
# A reflection across the leg of an isosceles triangle

B = (-4, 0)
C = (4, 0)
N = midpoint(B, C)
A = on(perp_bisector(B, C), 4/5)
abc = polygon(A, B, C)
O = circumcenter(A, B, C)
M = reflect(N, line(A, C))
T = translate(A, N, B)
rect = polygon(A, N, B, T) [color=teal]
nm = segment(N, M) [color=gray, dash=dashed]
mt = segment(M, T) [color=purple, layers=target]

w = circumcircle(A, B, C) [color=gray, layers=ring]

sCM = segment(C, M) [color=orange, layers=touch]
sOC = segment(O, C) [color=orange, layers=touch]

sOA = segment(O, A) [color=teal, layers=radii]
sAT = segment(A, T) [color=teal, layers=radii]

sOT = segment(O, T) [color=purple, layers=turn]
om_1 = segment(O, M) [color=purple, layers=turn]

claim CM = AT
claim OM = OT
claim ∠OMT = ∠BAN
