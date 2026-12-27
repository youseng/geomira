@version 2
@writeup "## IGO 2024 Advanced P2\n\nPoint $P$ lies on the side $CD$ of the cyclic quadrilateral $ABCD$ such that $\\angle CBP = 90^{\\circ}$. Let $K$ be the intersection of $AC,BP$ such that $AK = AP = AD$. $H$ is the projection of $B$ onto the line $AC$. Prove that $\\angle APH = 90^{\\circ}$.\n"
@title "IGO 2024 Advanced P2 · Reflecting a diameter across AB"
@layer diameter [visible=false]
@layer chord [visible=false]
@layer mirror [visible=false]
@layer transfer [visible=false]
@layer answer [visible=false]
@view start [layers=main,-diameter,-chord,-mirror,-transfer,-answer] [ask="The equal radii give a circle centered at A. Which added point turns KP into one leg of a right triangle?"] [note="Take J opposite K on this circle. Then JPK is a right angle, so JP is perpendicular to BP. The point J will also turn out to be the mirror of D in AB."]
@view diameter [layers=main,diameter,-chord,-mirror,-transfer,-answer] [ask="Use ray AC as direction 0°. Write δ for the direction of AD and p for that of BP. What is the turn from BP to DC?"] [note="Use line directions modulo 180° and radius directions modulo 360°. Since AC points toward K, the turn from KP to PD equals δ/2 by the inscribed angle theorem on the new circle. Therefore DC has direction p+δ/2."]
@view mirror [layers=main,diameter,chord,-mirror,-transfer,-answer] [ask="Let AB have direction α. Since BC has direction p+90°, what does cyclicity of ABCD imply about δ and α?"] [note="The directed equality ∠BAD = ∠BCD gives δ−α = δ/2−90° modulo 180°. Doubling yields δ = 2α−180° modulo 360°. Reflecting the direction δ across AB gives 180°, the direction AJ. Since AD = AJ, reflection sends D to J."]
@view second [layers=main,diameter,-chord,mirror,-transfer,-answer] [ask="The same reflection fixes B. How does this relate ∠BJA to ∠ACB?"] [note="Reflection reverses the turn, so ∠BJA = ∠ADB in directed angles. Since ABCD is cyclic, ∠ADB = ∠ACB. Measured from AC, this last turn is p+90° modulo 180°."]
@view transfer [layers=main,-diameter,-chord,mirror,transfer,-answer] [ask="Both JPB and JHB are right angles. Why does ∠BPH now equal p+90°?"] [note="The two right angles put J,P,B,H on a circle of diameter JB. By chord BH, ∠BPH = ∠BJH = ∠BJA because J,H,A are collinear. Thus PH has direction 2p+90°."]
@view finish [layers=main,diameter,-chord,-mirror,-transfer,answer] [ask="PH has direction 2p+90°. Why does the first circle make 2p the direction of AP modulo 180°?"] [note="In the isosceles triangle AKP, the radius bisecting the central angle is perpendicular to chord KP. If AP has direction θ, then p = θ/2+90° modulo 180°. Hence 2p equals θ modulo 180°, so AP is perpendicular to PH."]
# Three equal lengths from a vertex of a cyclic quadrilateral
# Use 0° < α < 45°. Both endpoints are degenerate.

A = (-3, 3)
B = (4, 3)
α = param(0, 45, 40)
K = rotate(divide(A, B, sqrt(cos(2 * α))), A, -α)
D = reflect(K, perp(A, line(A, B)))
P = intersect(line(B, K), circle(A, K), other(K))
C = intersect(ray(A, K), ray(D, P))
ω = circumcircle(A, B, C) [color=gray]
q = polygon(A, B, C, D)
ac = segment(A, C) [color=teal]
bp = segment(B, P) [color=blue]
ap = segment(A, P) [color=purple]
H = foot(B, A, C)
bh = segment(B, H) [color=gray]
ph = segment(P, H) [color=purple, layers=answer]
r = mark_right(C, B, P)
s = mark_right(B, H, C)
u = mark_segment(A, K)
v = mark_segment(A, P)
w = mark_segment(A, D)

u1 = circle(A, K) [color=orange, layers=diameter]
J = reflect(K, A) [color=orange, layers=diameter]
jk = segment(J, K) [color=orange, layers=diameter]
jp = segment(J, P) [color=orange, layers=diameter]

dp = segment(D, P) [color=teal, width=2, layers=chord]
kp = segment(K, P) [color=teal, width=2, layers=chord]

jd = segment(J, D) [color=gray, dash=dashed, layers=mirror]
jb = segment(J, B) [color=teal, layers=mirror]
db = segment(D, B) [color=teal, layers=mirror]

v1 = diameter_circle(J, B) [color=teal, layers=transfer]
ph2 = segment(P, H) [color=purple, layers=transfer]
jp2 = segment(J, P) [color=orange, layers=transfer]

right = mark_right(A, P, H) [color=purple, layers=answer]
