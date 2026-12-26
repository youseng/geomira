@version 2
@writeup "## ISL 2013 G4\n\nLet $ABC$ be a triangle with $\\angle B>\\angle C$. Let $P$ and $Q$ be two different points on line $AC$ such that $\\angle PBA=\\angle QBA=\\angle ACB$ and $A$ is located between $P$ and $C$. Suppose that there exists an interior point $D$ of segment $BQ$ for which $PD=PB$. Let the ray $AD$ intersect the circle $ABC$ at $R\\ne A$.\n\nProve that $QB=QR$.\n"
@title "ISL 2013 G4 · Trading a tangent for two equal angles"
@layer radius [visible=false]
@layer first [visible=false]
@layer ring [visible=false]
@layer base [visible=false]
@layer answer [visible=false]
@view start [layers=main,-radius,-first,-ring,-base,-answer] [ask="Write γ = ∠ACB. Which given angle identifies PB as a tangent? First locate Q on AC."] [note="The two rays PB and QB viewed from B lie on opposite sides of BA. As P is beyond A and ∠ABC > γ, BQ lies inside ∠ABC, so Q lies between A and C. By the converse tangent–chord theorem ∠PBA = ∠ACB gives tangency at B."]
@view power [layers=main,radius,-first,-ring,-base,-answer] [ask="PB² = PA·PC and PD = PB. What two triangles sharing the angle at P are now similar?"] [note="Since PA/PD = PD/PC and A lies between P and C, triangles PAD and PDC are similar by side–angle–side. Thus ∠ADP = ∠DCP. The right side is also ∠DCQ."]
@view other [layers=main,-radius,first,-ring,-base,-answer] [ask="∠ADP = ∠DCQ. How could a new circle move the latter angle to R? Compare ∠AQB and ∠ARC."] [note="From ∠ABQ = γ we have ∠AQB = 180° − γ − ∠BAC = ∠ABC. Since D is inside ABC, R lies on the arc BC away from A. Thus ∠ARC also equals ∠ABC and ∠ARB = γ."]
@view cyclic [layers=main,-radius,first,ring,-base,answer] [ask="∠AQB = ∠ARC. Why are Q,C,R,D cyclic, and how does this let us read ∠ADP at R?"] [note="We have ∠DQC = 180° − ∠AQB and ∠DRC = ∠ARC. This makes the quadrilateral cyclic. Its chord DQ gives ∠DCQ = ∠DRQ, since C and R are on the same side of BQ. Therefore ∠ADP = ∠DRQ."]
@view isosceles [layers=main,radius,-first,-ring,base,-answer] [ask="Set x = ∠ADP = ∠DRQ. What are ∠PDB and ∠ADB? Now use the exterior angle of triangle BDR."] [note="The two angles at B give ∠PBD = 2γ. Since PB = PD, we have ∠PDB = 2γ too. The ray DP lies between DA and DB because A is on PQ and D is inside BQ. Thus ∠ADB = x + 2γ. The exterior angle theorem subtracts ∠DRB = γ, leaving ∠DBR = x + γ."]
@view finish [layers=main,-radius,-first,-ring,base,answer] [ask="∠QBR = x + γ. How does the line RD split ∠QRB, and where did we use D inside BQ?"] [note="As D lies between B and Q, RD splits ∠QRB into ∠QRD = x and ∠DRB = γ. The base angles at R and B are equal, hence QR = QB. The interior condition also located D inside ABC, ensuring the arc choice and the angle addition used earlier."]
# A circle through an interior segment point

A = (-1, 3.6)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = intersect(line(A, C), rotate(line(B, A), B, angle(A, C, B)))
Q = intersect(line(A, C), rotate(line(B, A), B, -angle(A, C, B)))
D = intersect(line(B, Q), circle(P, B), other(B)) [label_angle=70, label_dist=9]
w = circumcircle(A, B, C) [color=blue]
R = intersect(ray(A, D), w, other(A))
s_1 = segment(P, C) [color=gray]
s_2 = segment(P, B) [color=gray]
s_3 = segment(P, D) [color=gray]
s_4 = segment(B, Q) [color=gray]
s_5 = segment(A, R) [color=teal]
s_6 = segment(Q, R) [color=teal, layers=answer]

pb = circle(P, B) [color=orange, dash=dashed, layers=radius]

dc = segment(D, C) [color=orange, layers=first]
cr = segment(C, R) [color=orange, layers=first]

aux = circle(Q, C, R) [color=purple, dash=dashed, layers=ring]

br = segment(B, R) [color=purple, layers=base]
