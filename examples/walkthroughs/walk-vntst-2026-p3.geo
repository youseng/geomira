@version 2
@writeup "## Vietnam TST 2026 P3\n\nLet $ABC$ be an acute non-isosceles triangle with altitudes $AD, BE, CF$. From vertex $A$, drop perpendiculars to the lines $EF, FD, DE$, denoted as $X, Y, Z$ respectively. Let the line $BZ$ intersect the circumcircle of triangle $BDY$ again at $P$, and let the line $CY$ intersect the circumcircle of triangle $CDZ$ again at $Q$. Prove that point $X$ has the same power with respect to the two circles $(YFP)$ and $(ZEQ)$.\n"
@title "Vietnam TST 2026 P3 · Compare two powers by their common tangent circle"
@layer given [visible=true]
@layer one [visible=false]
@layer two [visible=false]
@layer alpha [visible=false]
@layer central [visible=false]
@layer ratio [visible=false]
@layer final [visible=false]
@view read [layers=main,given,-one,-two,-alpha,-central,-ratio,-final] [ask="Why is A equally distant from the three sides of DEF? Look for two circles that give matching angles at F."] [note="The right angles give B,C,E,F cyclic and A,C,D,F cyclic. Hence ∠AFE=∠ACB=∠BFD, making AB an angle bisector of the two lines at F. Thus AX=AY. Likewise at E we get AX=AZ."]
@view touch [layers=main,-given,-one,-two,alpha,central,-ratio,-final] [ask="Let α have centre A and radius r=AX=AY=AZ. Why are YZ,ZX,XY parallel to BC,BE,CF respectively?"] [note="The projections are tangency points, so DY=DZ, EX=EZ, FX=FY. Thus AD,AE,AF are the perpendicular bisectors of YZ,ZX,XY. The three original altitudes now give the parallels."]
@view secant [layers=main,given,-one,-two,alpha,-central,-ratio,-final] [ask="Take the other point where BZ meets α. Can the tangent at Y and YZ∥BC identify it with P?"] [note="Call this point P′. Modulo 180°, ∠YP′B=∠YP′Z=∠DYZ=∠YDB. Thus P′ lies on (BDY), so P′=P. Indeed B is outside α since AB>AF>AX, and P′≠Y since B lies off YZ. Similarly Q lies on α."]
@view power [layers=main,-given,one,-two,alpha,-central,-ratio,-final] [ask="Now α and (YFP) share Y,P. Their power difference is affine and vanishes on YP. How can its value at F give the power at X?"] [note="The difference is proportional to signed distance from YP, since quadratic terms cancel. At F the difference is −FX². At X it is the desired power π. Taking absolute values gives |π|=FX² [XYP]/[FYP], using triangle areas."]
@view area [layers=main,-given,one,-two,alpha,-central,ratio,-final] [ask="In |π|=FX² [XYP]/[FYP], use the sine rule on α and the tangent FY. What ratio of lengths remains?"] [note="The area ratio is XY sin∠XYP/(FY sin∠FYP)=XY·XP/(FY·YP), since the two sines are XP/(2r) and YP/(2r). Thus |π|=FX·XY·XP/YP. By the same sine rule, XP/YP equals the ratio of distances from B to XZ and YZ, since B,Z,P are collinear."]
@view distance [layers=main,-given,-one,-two,-alpha,central,ratio,-final] [ask="We need the distances from B to XZ and YZ. Why are they EX²/AE and DY²/AD?"] [note="B projects to E on AE. The line XZ is perpendicular to AE, meeting it at distance r²/AE from A by the right triangle AEX. The first distance is AE−r²/AE=EX²/AE. The same argument with D gives DY²/AD. Also XY=2r·FX/AF by area in AFX."]
@view swap [layers=main,-given,one,two,-alpha,central,-ratio,-final] [ask="So |π|=2r·FX²·EX²·AD/(AF·AE·DY²). What happens on swapping B,C? Could either power be zero?"] [note="The expression is unchanged since DY=DZ. It is strictly positive. The derivation remains valid for acute isosceles triangles as well. In particular P≠X because B has positive distance from XZ."]
@view sign [layers=main,-given,one,two,-alpha,-central,-ratio,final] [ask="Both powers have equal nonzero magnitude. Keep angle A fixed and vary B and C to equality. Why must the signs match?"] [note="Vary the angles continuously, keeping a fixed scale. The triangles stay acute and the two powers vary continuously as the constructed points stay defined. At B=C in angle, reflection interchanges the two circles and fixes X. Neither power can change sign, so they agree in the original triangle too."]
# Three projections onto the sides of the orthic triangle
# Source: https://nttuan.org/2026/03/26/vietnamtst2026/

B = (-4, 0)
C = (4, 0)
A = (-0.25, 9.5)
abc = polygon(A, B, C)

D = foot(A, line(B, C))
E = foot(B, line(C, A))
F = foot(C, line(A, B)) [label_angle=200, label_dist=12]
ad = segment(A, D) [color=gray]
be = segment(B, E) [color=gray]
cf = segment(C, F) [color=gray]
X = foot(A, line(E, F))
Y = foot(A, line(F, D))
Z = foot(A, line(D, E))
ef = segment(E, F)
dy = segment(D, Y)
dz = segment(D, Z)
ax = segment(A, X) [color=gray, dash=dashed]
ay = segment(A, Y) [color=gray, dash=dashed]
az = segment(A, Z) [color=gray, dash=dashed]
u = circumcircle(B, D, Y) [color=blue, dash=dashed, layers=given]
v = circumcircle(C, D, Z) [color=teal, dash=dashed, layers=given]
bz = segment(B, Z) [color=blue]
cy = segment(C, Y) [color=teal]
P = intersect(line(B, Z), u, other(B))
Q = intersect(line(C, Y), v, other(C))
r = circumcircle(Y, F, P) [color=blue, layers=one]
s = circumcircle(Z, E, Q) [color=teal, layers=two]

a = circle(A, X) [color=orange, layers=alpha]

xyz = polygon(X, Y, Z) [color=orange, layers=central]
claim AX = AY
claim AX = AZ
claim on(P, a)
claim on(Q, a)

xp = segment(X, P) [color=purple, layers=ratio]
yp = segment(Y, P) [color=blue, layers=ratio]
xz = segment(X, Z) [color=orange, layers=ratio]
yz = segment(Y, Z) [color=orange, layers=ratio]
claim FX = FY
claim DY = DZ

rad = radical_axis(r, s) [color=purple, layers=final]
claim on(X, rad)
