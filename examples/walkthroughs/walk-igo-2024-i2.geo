@version 2
@writeup "## IGO 2024 Intermediate P2\n\nPoints $X,Y$ lie on the side $CD$ of a convex pentagon $ABCDE$ with $X$ between $Y$ and $C$. Suppose that the triangles $\\bigtriangleup XCB, \\bigtriangleup ABX, \\bigtriangleup AXY, \\bigtriangleup AYE, \\bigtriangleup YED$ are all similar (in this exact order). Prove that circumcircles of the triangles $\\bigtriangleup ACD, \\bigtriangleup AXY$ are tangent.\n"
@title "IGO 2024 Intermediate P2 · From five small similarities to one common tangent"
@layer ends [visible=false]
@layer outer [visible=false]
@layer rays [visible=false]
@layer large [visible=false]
@layer small [visible=false]
@view read [layers=main,-ends,-outer,-rays,-large,-small] [ask="Call the angles in each listed triangle α, β, γ in the given order. Which two angles together make ∠ABC? What about ∠AED?"] [note="The angle at B is split into ∠ABX=β and ∠XBC=γ. The angle at E is split into ∠AEY=γ and ∠YED=β. Thus the large triangles ABC and AED have matching included angles. We need their side ratios."]
@view ratio [layers=main,ends,-outer,-rays,-large,-small] [ask="From ABX∼YED we get AB/BX=YE/ED. What second ratio involving AE and BC comes from AYE∼XCB?"] [note="Use the first and third vertices, then the second and third. This gives AE/YE=XB/CB. On cross-multiplying we have AB·ED=BX·YE=AE·BC."]
@view larger [layers=main,ends,outer,-rays,-large,-small] [ask="Thus AB/AE=BC/ED and ∠ABC=∠AED. Which angles at A now agree? Which equal angles contain them?"] [note="The side-angle-side test gives ABC∼AED. In particular ∠BAC=∠EAD. The original triangles also give ∠BAX=∠YAE=α. Subtract the matching parts inside these two angles."]
@view fan [layers=main,-ends,outer,rays,-large,-small] [ask="Now ∠CAX=∠YAD. What happens to the pair of lines AC,AD under reflection in the internal bisector of ∠CAD?"] [note="This reflection swaps AC and AD. By the equal angles it also swaps AX and AY, so ∠CAD and ∠XAY have the same bisector. The two pairs of rays therefore have the same sum of direction angles."]
@view tangent [layers=main,-ends,-outer,rays,large,-small] [ask="For a circle through A,C,D, how can you obtain its tangent direction at A from the lines AC, AD and CD?"] [note="Write d for line direction modulo 180°. By the tangent–chord theorem, d(AD)−d(t)=d(CD)−d(AC), so d(t)=d(AC)+d(AD)−d(CD). This also describes the reflection of the base direction in the angle bisector."]
@view check [layers=main,-ends,-outer,-rays,large,small] [ask="The tangent direction is d(AC)+d(AD)−d(CD) modulo 180°. Why does replacing C,D with X,Y leave it unchanged?"] [note="We proved d(AC)+d(AD)=d(AX)+d(AY), and XY is on CD. Thus the tangents coincide at A. The circles are distinct, since their pairs of intersections with CD are C,D and X,Y. Hence they are tangent."]
# Five similar triangles in a convex pentagon

B = (-2.5, 3)
C = (-4, 0)
X = (0, 0)
A = reflect(spiral(X, C, B, B, X), line(B, X))
Y = spiral(X, A, B, A, X)
E = spiral(Y, A, X, A, Y)
D = reflect(spiral(E, A, Y, Y, E), line(Y, E))
pentagon = polygon(A, B, C, D, E)
bx = segment(B, X) [color=gray]
ax = segment(A, X) [color=gray]
ay = segment(A, Y) [color=gray]
ey = segment(E, Y) [color=gray]
u = circumcircle(A, C, D) [color=blue, layers=large]
v = circumcircle(A, X, Y) [color=teal, layers=small]

abx = polygon(A, B, X) [color=blue, layers=ends]
yed = polygon(Y, E, D) [color=blue, layers=ends]
aye = polygon(A, Y, E) [color=teal, layers=ends]
xcb = polygon(X, C, B) [color=teal, layers=ends]
claim similar(ABX, YED)
claim similar(AYE, XCB)

abc = polygon(A, B, C) [color=orange, layers=outer]
aed = polygon(A, E, D) [color=orange, layers=outer]
claim similar(ABC, AED)

ac = segment(A, C) [color=orange, layers=rays]
ad = segment(A, D) [color=orange, layers=rays]
fan = bisector(C, A, D) [color=purple, dash=dashed, layers=rays]
claim angle(C, A, X) = angle(Y, A, D)

t = tangent(A, u) [color=purple, layers=large]

claim tangent(u, v)
claim tangent(t, v)
