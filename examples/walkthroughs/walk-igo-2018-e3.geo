@version 2
@writeup "## IGO 2018 Elementary P3\n\nIn the given figure, $ABCD$ is a parallelogram. We know that $\\angle D = 60^\\circ$, $AD = 2$ and $AB = \\sqrt3 + 1$. Point $M$ is the midpoint of $AD$. Segment $CK$ is the angle bisector of $C$. Find the angle $CKB$.\n"
@title "IGO 2018 Elementary P3 · Create an isosceles triangle from a radical"
@layer cut [visible=false]
@layer join [visible=false]
@layer equal [visible=false]
@layer answer [visible=false]
@view start [layers=main,-cut,-join,-equal,-answer] [ask="K lies on MB. Which angle at B would let us find the unknown angle without locating K by coordinates?"] [note="The angle at C in the parallelogram is 120°, so ∠KCB = 60°. At B we know ∠ABC = 60°. Subtract ∠ABM to get ∠CBK. Concentrate on triangle ABM."]
@view cut [layers=main,cut,-join,-equal,-answer] [ask="AM = 1 and AB = 1+√3. How might a point X on AB split the data into matching lengths?"] [note="Choose AX = 1, so AM = AX and XB = √3. The included angle MAX is 120°. A single extra segment MX makes two triangles with useful base angles."]
@view first [layers=main,cut,join,-equal,-answer] [ask="Find both the base angles and the base length of triangle MAX. Why is √3 the number to watch?"] [note="Equal legs of length 1 enclosing 120° give base angles 30°. Dropping the altitude to the base gives two halves of length √3/2, hence MX = √3. This equals XB."]
@view second [layers=main,cut,join,equal,-answer] [ask="What is the angle MXB? What are the two remaining angles of MXB?"] [note="The angle at X is supplementary to 30°, so it is 150°. As XM = XB, both base angles are 15°. Thus ∠ABM = 15°."]
@view finish [layers=main,-cut,-join,-equal,answer] [ask="K lies on BM. Combine the angle at B with the known half-angle at C. How much remains at K?"] [note="We have ∠CBK = 60°−15° = 45° and ∠KCB = 60°. The remaining interior angle ∠CKB is 75°. The split of AB was motivated by the unit radius at A."]
# A midpoint and the angle bisector of a parallelogram

D = (-2, -1)
θ = param(-35, 35, 0)
A = rotate(translate(D, (0, 0), (2, 0)), D, θ + 60)
C = rotate(translate(D, (0, 0), (1 + sqrt(3), 0)), D, θ)
B = translate(A, D, C)
q = polygon(A, B, C, D)
M = midpoint(A, D)
s = segment(M, B) [color=blue]
K = intersect(s, bisector(D, C, B))
g = segment(C, K) [color=teal]
t_1 = mark_segment(A, M)
t_2 = mark_segment(M, D)
u = mark_angle(D, C, K) [color=teal]
v = mark_angle(K, C, B) [color=teal]

X = divide(A, B, 1/(1+sqrt(3))) [color=orange, layers=cut]

sMX = segment(M, X) [color=orange, layers=join]

u_1 = mark_segment(M, X, 2) [color=orange, layers=equal]
u_2 = mark_segment(X, B, 2) [color=orange, layers=equal]

result = angle(C, K, B) [show, color=purple, digits=0, layers=answer]

claim MX = XB
claim ∠CKB = 75°
