@version 2
@writeup "## RMM 2019 P2\n\nLet $ABCD$ be an isosceles trapezium with $AB$ parallel to $DC$. Let $E$ be the midpoint of $AC$. Denote by $\\Gamma$ and $\\Omega$ the circumcircles of triangles $ABE$ and $CDE$, respectively. The tangent to $\\Gamma$ at $A$ and the tangent to $\\Omega$ at $D$ intersect at $P$. Prove that $PE$ is tangent to $\\Omega$.\n\n(The trapezium $ABCD$ with $AB$ parallel to $DC$ is isosceles if $\\angle BCD = \\angle CDA$.)\n"
@title "RMM 2019 P2 · Recover the missing tangent by rotating a vector"
@layer given [visible=true]
@layer mirror [visible=false]
@layer candidate [visible=false]
@layer transfer [visible=false]
@layer goal [visible=false]
@view read [layers=main,given,-mirror,-candidate,-transfer,-goal] [ask="What if we start with the two tangents to Ω at D and E? Which property of their intersection Q would identify it as P?"] [note="It would suffice to prove AQ tangent to Γ at A. Then Q lies on both of the defining tangents of P. We will see that Q exists and can be obtained from the vector ED by one rotation and scaling."]
@view base [layers=main,-given,mirror,-candidate,-transfer,-goal] [ask="Draw the parallel through E and reflect B in it to R. If α=∠DCE, why is DR=2EC cos α?"] [note="Take AB horizontal to the right and DC above it. The parallel through E is halfway between the bases, so R is on line DC. The isosceles trapezium has a vertical symmetry axis. Thus DR=(AB+DC)/2, twice the horizontal component of EC. In particular 0<α<90°."]
@view tangents [layers=main,-given,-mirror,candidate,-transfer,-goal] [ask="The tangents at D and E meet at Q since α is acute. Why is EQ obtained by rotating ED by α and scaling by EC/DR?"] [note="In directed angles modulo 180°, (ED,EQ)=(CD,CE)=α by the tangent–chord theorem. Since QE=QD, the projection of EQ onto ED has positive length ED/2. Thus the rotation is +α, and EQ/ED=1/(2 cos α)=EC/DR."]
@view transform [layers=main,-given,mirror,candidate,-transfer,-goal] [ask="The transformation sending ED to EQ also sends DR to EC. Where does it send the vector ER=ED+DR?"] [note="Rotation and scaling preserve vector addition. The image is EQ+EC=EQ+AE=AQ, using the given midpoint. This is the reason for choosing the reflected point R."]
@view angles [layers=main,-given,mirror,candidate,transfer,-goal] [ask="Thus the direction of AQ is that of ER plus α. Reflection negates the direction of EB. Which inscribed angle appears?"] [note="Measure directions from AB. Then dir(AQ)=α−dir(EB) and dir(EA)=α modulo 180°. Hence (AQ,AB)=dir(EB)−α=(EA,EB)=∠AEB. This is the converse tangent–chord theorem for Γ at A."]
@view finish [layers=main,given,-mirror,-candidate,-transfer,goal] [ask="AQ is the tangent at A, so Q=P and PE is tangent to Ω. At which two steps did the midpoint of AC matter?"] [note="It positioned the mirror halfway between the bases and gave the vector equality EC=AE. The first supplies the scaling ratio and the second allows the two image vectors to add to AQ."]
# The two circumcircles in an isosceles trapezium

A = (-5, 0)
B = (5, 0)
D = (-1.3, 6.9)
C = reflect(D, perp_bisector(A, B))
q = polygon(A, B, C, D)
E = midpoint(A, C)
s = segment(A, C)
Γ = circumcircle(A, B, E) [color=blue, label="Γ"]
Ω = circumcircle(C, D, E) [color=teal, label="Ω"]
a = tangent(A, Γ) [color=blue, layers=given]
b = tangent(D, Ω) [color=teal]
P = intersect(a, b) [layers=given]
m = line(P, E) [color=purple, layers=goal]

g = parallel(E, line(A, B)) [color=gray, dash=dashed, layers=mirror]
R = reflect(B, g) [color=orange, layers=mirror]
dr = segment(D, R) [color=orange, layers=mirror]
er = segment(E, R) [color=purple, layers=mirror]
eb = segment(E, B) [color=purple, layers=mirror]
br = segment(B, R) [color=gray, layers=mirror]
claim collinear(D, C, R)

t = tangent(E, Ω) [color=purple, layers=candidate]
Q = intersect(t, b) [color=purple, layers=candidate]
ed = segment(E, D) [color=orange, layers=candidate]
qe = segment(Q, E) [color=teal, layers=candidate]
qd = segment(Q, D) [color=teal, layers=candidate]
claim dist(Q, D) = dist(Q, E)

aq = line(A, Q) [color=blue, layers=transfer]
claim tangent(aq, Γ)

claim tangent(m, Ω)
