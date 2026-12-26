@version 2
@writeup "## Malaysian Squad Selection Test 2024 P1\n\nA cyclic quadrilateral $ABCD$ has diameter $AC$ with circumcircle $\\omega$. Let $K$ be the foot of the perpendicular from $C$ to $BD$, and the tangent to $\\omega$ at $A$ meets $BD$ at $T$. Let the line $AK$ meets $\\omega$ at $X$ and choose a point $Y$ on line $AK$ such that $\\angle TYA=90^{\\circ}$. Prove that $AY=KX$.\n"
@title "Malaysian Squad Selection Test 2024 P1 · Project the ends of a second diameter"
@layer guide [visible=false]
@layer diam [visible=false]
@layer centre [visible=false]
@layer pieces [visible=false]
@view read [layers=main,-guide,-diam,-centre,-pieces] [ask="AC is a diameter. Which right angle does this give at X? What does that tell us about X and Y on the same line?"] [note="Since X is on the circle, AX⊥CX. Because A,K,X,Y are collinear and TY⊥AY, X and Y are the perpendicular projections of C and T onto AK. We want to compare the projected segment with chord AK."]
@view feet [layers=main,guide,-diam,-centre,-pieces] [ask="Let O be the midpoint of CT. If X,Y are the projections of C,T, where does O project? Can it bisect AK too?"] [note="Orthogonal projection onto one line preserves midpoints. So O, the midpoint of CT, projects to the midpoint of XY. If O also happens to be the centre of a circle through A and K, this projection bisects chord AK."]
@view diameter [layers=main,-guide,diam,-centre,-pieces] [ask="Which two right angles put A and K on the circle of diameter CT?"] [note="At A the tangent to the original circle is perpendicular to its diameter AC, giving ∠CAT=90°. At K the perpendicular from C to BD gives ∠CKT=90°. Thus A and K belong to the new circle centred at O."]
@view middle [layers=main,-guide,diam,centre,-pieces] [ask="We have OA=OK. Where does the perpendicular from O to AK meet that chord? Why is this point also the midpoint of XY?"] [note="The centre lies on the perpendicular bisector of chord AK, so it projects to the midpoint M. Since O is the mean of C and T, its projection M is the mean of their projections X and Y. Equivalently, take the mean of their signed coordinates along AK."]
@view turn [layers=main,-guide,-diam,centre,pieces] [ask="Both AK and XY have midpoint M. Which isometry about M interchanges A with K and Y with X?"] [note="A half-turn around M swaps both endpoint pairs. It carries segment AY to KX, so the two segments have equal lengths."]
@view check [layers=main,guide,-diam,centre,pieces] [ask="Why does the half-turn argument still work when one of the perpendicular feet is outside segment AK?"] [note="The midpoint identity A+K=X+Y along the line does not use a left-to-right order. It gives equal unsigned lengths for AY and KX even when either projection lies on the extension."]
# A diameter, a chord and a tangent
# Source: https://artofproblemsolving.com/community/c6h3393461p32405965

# Day 1, August 24, 2024.

A = (-4, 0)
C = (4, 0)
w = diameter_circle(A, C) [label="ω", color=blue]
B = on(w, 152) [label_angle=25, label_dist=14]
D = on(w, 233)
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = line(B, D) [color=gray]
K = foot(C, bd) [label_angle=65, label_dist=8]
ck = segment(C, K) [color=teal]
g = tangent(A, w) [color=blue]
T = intersect(g, bd)
ak = line(A, K) [color=purple]
X = intersect(ak, w, other(A))
Y = foot(T, ak)
ty = segment(T, Y) [color=teal]

cx = segment(C, X) [color=orange, layers=guide]
claim perpendicular(AX, CX)
claim parallel(CX, TY)

w2 = diameter_circle(C, T) [color=orange, layers=diam]
ct = segment(C, T) [color=orange, layers=diam]
claim on(A, w2)
claim on(K, w2)

O = midpoint(C, T) [color=orange, layers=centre]
M = foot(O, ak) [color=purple, layers=centre]
om = segment(O, M) [color=purple, layers=centre]
claim AM = MK
claim XM = MY

ay = segment(A, Y) [color=blue, width=2, layers=pieces]
kx = segment(K, X) [color=teal, width=2, layers=pieces]
claim AY = KX
