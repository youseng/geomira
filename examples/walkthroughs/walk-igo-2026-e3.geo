@version 2
@writeup "## IGO 2026 Elementary P3\n\nLet $ABCD$ be a parallelogram such that $\\angle DAC = 90^\\circ$ and $BD = \\sqrt{3}\\,AC$. The line through $A$ perpendicular to $CD$ meets the line $BD$ at $K$. Prove that $BD = 4AK$.\n"
@title "IGO 2026 Elementary P3 · A right triangle inside the parallelogram"
@layer half [visible=false]
@layer similar [visible=false]
@layer given [visible=true]
@layer disc [visible=false]
@layer line [visible=false]
@layer ratio [visible=false]
@view read [layers=main,-half,-similar,given,-disc,-line,-ratio] [ask="Let O be the intersection of the diagonals. Which two lengths can you halve to use BD=√3 AC in triangle AOD?"] [note="Diagonals of a parallelogram bisect one another. Thus OD=BD/2 and AO=AC/2 give OD=√3 AO. Also AD⊥AC, so we have a right triangle with known hypotenuse-to-leg ratio."]
@view legs [layers=main,half,-similar,given,-disc,-line,-ratio] [ask="Since OD=√3 AO, how does Pythagoras turn AD² into a product of two lengths on AC?"] [note="Pythagoras gives AD²=OD²−AO²=2AO²=AO·AC. The product suggests comparing the small right triangle AOD with the large one ADC."]
@view compare [layers=main,half,similar,given,-disc,-line,-ratio] [ask="Now AO/AD=AD/AC. Which angle of the large triangle agrees with ∠ADO?"] [note="Triangles AOD and ADC are similar by the two lengths at the right angle. In particular ∠ADO=∠ACD. If a ray from A makes that same angle with AD inside ADO, it will be perpendicular to CD."]
@view mid [layers=main,half,-similar,-given,disc,-line,-ratio] [ask="Let U be the midpoint of OD. Why is AU=DU? Which angle does that give at A?"] [note="A lies on the circle of diameter OD. Its centre U satisfies UA=UD=UO. Thus ∠DAU=∠ADU=∠ADO=∠ACD. This suggests identifying U with K. We still have to justify that identification."]
@view identify [layers=main,half,-similar,-given,disc,line,-ratio] [ask="We have ∠DAU=∠ACD. Why must AU be the perpendicular to CD through A?"] [note="U is interior to DO, so AU is inside the right angle DAC. Thus ∠UAC=90°−∠ACD. The two angles at A and C in the triangle formed by AC, AU and CD sum to 90°. Hence AU⊥CD and U=K."]
@view check [layers=main,half,-similar,given,-disc,line,ratio] [ask="K bisects DO and AK=DK. How many copies of AK fit into BD, and where was the factor √3 needed?"] [note="Since DO=BD/2, we obtain AK=DK=DO/2=BD/4. The midpoint on the hypotenuse always gives equal radii. The numerical condition was what made the median from A perpendicular to CD."]
# A right angle between a side and a diagonal

A = (-4, 0)
C = (4, 0)
D = rotate(homothety(C, A, 1/sqrt(2)), A, 90)
B = translate(C, D, A)
q = polygon(A, B, C, D)
a = segment(A, C)
b = segment(B, D) [color=blue]
K = intersect(perp(A, line(C, D)), line(B, D)) [layers=given]
k = segment(A, K) [color=purple, layers=given]
r = mark_right(D, A, C)

O = midpoint(A, C) [color=orange, layers=half]
tri = polygon(A, D, O) [color=orange, layers=half]
claim on(O, b)
claim BO = DO

adc = polygon(A, D, C) [color=blue, layers=similar]
claim angle(A, D, O) = angle(A, C, D)

U = midpoint(D, O) [color=teal, layers=disc]
au = segment(A, U) [color=teal, layers=disc]
claim U = K
u = diameter_circle(D, O) [color=teal, layers=disc]
claim on(A, u)

ak = line(A, K) [color=purple, layers=line]
dc = line(D, C) [color=teal, layers=line]
claim perpendicular(ak, dc)

ad = mark_segment(A, K) [color=purple, layers=ratio]
dk = mark_segment(D, K) [color=purple, layers=ratio]
ko = mark_segment(K, O) [color=purple, layers=ratio]
claim AK = DK
claim DK = KO
claim BD = 4·AK
