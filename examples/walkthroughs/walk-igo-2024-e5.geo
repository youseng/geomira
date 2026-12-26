@version 2
@writeup "## IGO 2024 Elementary P5\n\nPoints $Y,Z$ lie on the smaller arc $BC$ of the circumcircle of an acute triangle $\\bigtriangleup ABC$ ($Y$ lies on the smaller arc $BZ$). Let $X$ be a point such that the triangles $\\bigtriangleup ABC,\\bigtriangleup XYZ$ are similar (in this exact order) with $A,X$ lying on the same side of $YZ$. Lines $XY,XZ$ intersect sides $AB,AC$ at points $E,F$ respectively. Let $K$ be the intersection of lines $BY,CZ$. Prove that one of the intersections of the circumcircles of triangles $\\bigtriangleup AEF,\\bigtriangleup KBC$ lie on the line $KX$.\n"
@title "IGO 2024 Elementary P5 · Use one spiral similarity twice"
@layer centre [visible=false]
@layer source [visible=false]
@layer pairs [visible=false]
@layer second [visible=false]
@layer secant [visible=false]
@layer link [visible=false]
@layer pointM [visible=false]
@view read [layers=main,-centre,-source,-pairs,-second,-secant,-link,-pointM] [ask="What direct similarity sends B,C to Y,Z? Why must it send A to X, and why does it have a unique centre M?"] [note="The arc order and the same-side condition give matching orientations. The specified similarity thus sends A to X. Since the minor arc YZ is shorter than the minor arc BC, the scale YZ/BC is less than 1. In complex coordinates z↦wz+d fixes M=d/(1−w) uniquely. Work on supporting lines for E and F as drawn."]
@view turn [layers=main,centre,-source,-pairs,-second,-secant,-link,pointM] [ask="The similarity about M sends AB to XY and AC to XZ. Which angle at M is equal to ∠AEX and ∠AFX modulo 180°?"] [note="The angle from MA to MX is the turn of every line under the similarity. Hence ∠AMX=∠AEX=∠AFX modulo 180°, putting M,X on (AEF). Parallel corresponding lines would not define E,F. Also A≠X, since otherwise the similarity would send the original circumcircle to itself despite changing the radius."]
@view first [layers=main,centre,source,-pairs,-second,-secant,-link,pointM] [ask="Now M and X lie on (AEF). Why are the triangles MAX, MBY and MCZ directly similar to one another?"] [note="Each is made from two rays separated by the same turn and with the same ratio of lengths from M. Thus ∠MAX=∠MBY=∠MCZ. When a point already equals E or F its membership in the first circle is automatic."]
@view next [layers=main,-centre,-source,pairs,-second,-secant,-link,pointM] [ask="Since ∠MBY=∠MCZ and the lines BY,CZ meet at K, which circle must contain M?"] [note="We have ∠MBK=∠MCK modulo 180°, so M lies on (KBC). M cannot equal K, since MB and MY form the nonzero turn modulo 180°. This gives one common point of the two circles. It need not be the point on KX. We still have to use the equality with ∠MAX."]
@view pick [layers=main,-centre,-source,-pairs,second,secant,-link,pointM] [ask="M lies on (KBC). Let Q be where KX meets it again. How does chord MK let us compare ∠MQX with ∠MBK?"] [note="As QX and QK are the same line, ∠MQX=∠MQK=∠MBK modulo 180°. If Q coincides with K, the tangent–chord theorem gives the same comparison with the tangent KX. If Q is M or X, it already belongs to (AEF)."]
@view finish [layers=main,-centre,source,-pairs,second,secant,link,pointM] [ask="Combine ∠MQX=∠MBK and ∠MBY=∠MAX. Why must Q lie on (AEF) too?"] [note="Since B,Y,K are collinear, ∠MQX=∠MAX modulo 180°. Therefore Q lies on (MAX), which is (AEF). The definition of Q puts it on both (KBC) and KX, completing the argument."]
@view check [layers=main,-centre,source,-pairs,second,secant,-link,pointM] [ask="Why would stopping after finding the spiral centre M on both circles leave the proof incomplete?"] [note="The required point must also be on KX. M was found from the triangle correspondence and need not be on this line. Carrying the angle subtended by MK over to the chord MX is what identifies the required intersection Q."]
# Similar triangles and two secants of a circumcircle

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray]
A = on(ω, 124)
B = on(ω, 221)
C = on(ω, 27)
abc = polygon(A, B, C)
Y = on(ω, 244)
Z = on(ω, 291)
X = spiral(A, B, C, Y, Z)
xyz = polygon(X, Y, Z) [color=blue]
# The intersections with the lines of the sides lie on their extensions.
E = intersect(line(X, Y), line(A, B))
F = intersect(line(X, Z), line(A, C))
be = segment(B, E) [color=gray, dash=dashed]
af = segment(A, F) [color=gray, dash=dashed]
ey = segment(E, Y) [color=blue]
fx = segment(F, X) [color=blue]
K = intersect(line(B, Y), line(C, Z))
bk = segment(B, K) [color=gray]
ck = segment(C, K) [color=gray]
u = circumcircle(A, E, F) [color=teal, layers=source]
v = circumcircle(K, B, C) [color=purple, layers=second]
kx = line(K, X) [color=blue, dash=dashed, layers=secant]

J = translate(C, Z, Y) [hidden]
M = spiral(Y, B, J, B, C) [color=orange, layers=pointM]

ma = segment(M, A) [color=orange, layers=centre]
mx = segment(M, X) [color=orange, layers=centre]

claim on(M, u)
claim on(X, u)

mb = segment(M, B) [color=orange, layers=pairs]
mc = segment(M, C) [color=orange, layers=pairs]
my = segment(M, Y) [color=teal, layers=pairs]
mz = segment(M, Z) [color=teal, layers=pairs]
claim similar(MBY, MCZ)

mk = segment(M, K) [color=orange, layers=second]
claim on(M, v)

Q = intersect(kx, v, other(K)) [color=purple, layers=secant]
mq = segment(M, Q) [color=purple, layers=secant]

ma2 = segment(M, A) [color=orange, layers=link]
mx2 = segment(M, X) [color=orange, layers=link]
claim on(Q, u)
