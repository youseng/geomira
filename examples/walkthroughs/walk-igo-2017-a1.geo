@version 2
@writeup "## IGO 2017 Advanced P1\n\nIn triangle $ABC$, the incircle, with center $I$, touches the side $BC$ at point $D$. Line $DI$ meets $AC$ at $X$. The tangent line from $X$ to the incircle (different from $AC$) intersects $AB$ at $Y$. If $YI$ and $BC$ intersect at point $Z$, prove that $AB=BZ$.\n"
@title "IGO 2017 Advanced P1 · Locate the missing end of a reflected side"
@layer candidate [visible=false]
@layer vertical [visible=false]
@layer contacts [visible=false]
@layer answer [visible=false]
@layer point [visible=true]
@view read [layers=main,-candidate,-vertical,-contacts,-answer,point] [ask="The angle bisector BI already exchanges the rays BA and BC. Where would the reflection of A have to lie?"] [note="Call the reflection U. Then U is on ray BC and BU=BA. Since I is fixed it remains to show that IU is the same line as IY. This avoids assuming the order of Y on AB or of Z on BC."]
@view candidate [layers=main,candidate,-vertical,-contacts,-answer,-point] [ask="Let U be that reflection. With BC horizontal to the right, what is the direction of IU if ∠A=α, ∠B=β?"] [note="Draw A above BC. The ray IA makes angle β+α/2 with the positive horizontal. Reflection in BI, whose direction is β/2, gives IU direction −α/2. We need precisely this line through I."]
@view other [layers=main,-candidate,vertical,-contacts,-answer,-point] [ask="The mirror DI fixes the circle and X. What does it do to AC? Write γ=∠C. What direction does XY have?"] [note="The two tangents from X are exchanged, so XY is the mirror of AC. Direct AC from A to C at angle −γ, with the incircle to its right. Reflect and reverse the direction to keep the circle on the right. The new tangent has direction γ."]
@view normals [layers=main,-candidate,vertical,contacts,-answer,-point] [ask="Orient both tangents at Y with I on their right. AB then has direction β, and XY has direction γ. Which radii bisect the turn?"] [note="Let F and T be their contact points. The outward radii IF and IT have directions β+90° and γ+90°. The line IY bisects their directions since Y is the intersection of their tangents. This chooses the correct bisector even when Y lies on a side extension."]
@view agree [layers=main,candidate,-vertical,contacts,-answer,-point] [ask="The direction of IY is 90°+(β+γ)/2. What is this modulo 180°, and how does it identify Z?"] [note="Since β+γ=180°−α, the direction is −α/2 modulo 180°. This agrees with IU, hence U=Z. In the symmetric case where the second tangent coincides with AB the stated unique intersection Y would be undefined."]
@view finish [layers=main,-candidate,-vertical,-contacts,answer,point] [ask="So Z is the mirror of A in BI. Besides AB = BZ, which other pair of distances must be equal?"] [note="Every point on BI is fixed under the reflection. Taking I gives IA=IZ, a useful independent check. Taking B gives the desired AB=BZ."]
# A second tangent from the line through a contact radius

A = (-3.5, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
u = incircle(A, B, C) [color=blue]
D = foot(I, B, C)
X = intersect(line(D, I), line(A, C))
T = tangent_point(X, u, far_from(foot(I, A, C))) [layers=contacts]
Y = intersect(line(X, T), line(A, B))
Z = intersect(line(Y, I), line(B, C)) [layers=point]
s_1 = segment(D, X) [color=gray]
s_2 = segment(X, Y) [color=teal]
s_3 = segment(Y, Z) [color=purple, layers=point]

bi = line(B, I) [color=orange, layers=candidate]
U = reflect(A, bi) [color=purple, layers=candidate]
iu = segment(I, U) [color=purple, layers=candidate]
ia = segment(I, A) [color=purple, layers=candidate]

mirror = line(D, I) [color=orange, layers=vertical]
lx = line(X, Y) [color=teal, layers=vertical]
ac = line(A, C) [color=teal, layers=vertical]

F = foot(I, A, B) [layers=contacts]
yi = line(Y, I) [color=purple, layers=contacts]
ifoot = segment(I, F) [color=orange, layers=contacts]
it = segment(I, T) [color=orange, layers=contacts]
fy = segment(F, Y) [color=teal, layers=contacts]
ty = segment(T, Y) [color=teal, layers=contacts]

bis = segment(B, I) [color=orange, layers=answer]
ab = segment(A, B) [color=purple, layers=answer]
bz = segment(B, Z) [color=purple, layers=answer]
ma = mark_segment(A, B) [color=purple, layers=answer]
mz = mark_segment(B, Z) [color=purple, layers=answer]
claim IA = IZ
claim AB = BZ
