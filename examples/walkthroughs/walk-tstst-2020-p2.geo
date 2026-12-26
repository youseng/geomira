@version 2
@writeup "## USA TSTST 2020 P2\n\nLet $ABC$ be a scalene triangle with incenter $I$. The incircle of $ABC$ touches $\\overline{BC}$, $\\overline{CA}, \\overline{AB}$ at points $D, E, F$, respectively. Let $P$ be the foot of the altitude from $D$ to $\\overline{EF}$, and let $M$ be the midpoint of $\\overline{BC}$. The rays $AP$ and $IP$ intersect the circumcircle of triangle $ABC$ again at points $G$ and $Q$, respectively. Show that the incenter of triangle $GQM$ coincides with $D$.\n"
@title "USA TSTST 2020 P2 · Use inversion to locate two angle bisectors"
@layer given [visible=true]
@layer goal [visible=false]
@layer nine [visible=false]
@layer diameter [visible=false]
@layer triangles [visible=false]
@layer rays [visible=false]
@layer pairs [visible=false]
@layer cut [visible=false]
@view read [layers=main,given,-goal,-nine,-diameter,-triangles,-rays,-pairs,-cut] [ask="The incircle touches AB,AC at F,E. Under inversion in that circle, where do A,B,C go?"] [note="The tangency right angles show that A goes to the midpoint of EF, by the altitude theorem in AIE. Similarly B and C go to the other contact midpoints. So (ABC) inverts to the nine-point circle of DEF."]
@view image [layers=main,given,-goal,nine,-diameter,-triangles,-rays,-pairs,-cut] [ask="P is an altitude foot in DEF, so its inverse is Q. Which circle is the image of line EF?"] [note="It passes through I,E,F and A since the midpoint of EF inverts to A. Thus A,F,I,E,Q lie on the circle with diameter AI. Also DEF is acute, its angles being 90° minus half the original angles. Hence P is strictly between E and F."]
@view similar [layers=main,-given,-goal,-nine,diameter,triangles,-rays,-pairs,-cut] [ask="The circle on AI contains Q,E,F. Compare triangles QBF and QCE. How does their similarity locate the bisector from Q?"] [note="Modulo 180°, ∠QBF=∠QBA=∠QCA=∠QCE. Also ∠QFB=∠QFA=∠QEA=∠QEC. Thus QB/QC=QF/QE=BF/CE=BD/DC=t, giving QD as the internal bisector in QBC."]
@view second [layers=main,-given,-goal,-nine,diameter,triangles,rays,-pairs,-cut] [ask="We have QB/QC=QF/QE=t. Why does QI bisect ∠FQE, and what does that say about PF/PE?"] [note="I is an arc midpoint for EF since IE=IF, and QI passes through the interior point P of segment EF. Thus PF/PE=QF/QE=t. Also AF=AE, so comparing areas of AFP,AEP gives PF/PE=sin∠BAG/sin∠GAC=GB/GC."]
@view arcs [layers=main,-given,-goal,-nine,-diameter,-triangles,-rays,pairs,-cut] [ask="Both ratios QB/QC and GB/GC equal t. Why must G,Q be on opposite arcs of BC? Put N=GQ∩BC."] [note="The ratio t≠1 defines an Apollonius circle. Each arc has a point of ratio t by continuity, so the two intersections are on opposite arcs. G≠Q because otherwise AP=IP as lines and DP∥AI would put D on AI, impossible for scalene ABC. Hence N lies between B and C."]
@view ratios [layers=main,-given,-goal,-nine,-diameter,-triangles,-rays,pairs,cut] [ask="At Q the cevian ratio is BN/NC=(QB/QC) sin∠BQG/sin∠GQC. How does that place D relative to M,N?"] [note="The sine ratio is GB/GC by the circumcircle. Thus BN/NC=t². The ratios at M,D,N are 1,t,t² in strict monotone order, so D lies inside MN and hence inside triangle GQM."]
@view bisect [layers=main,-given,goal,-nine,-diameter,-triangles,-rays,-pairs,cut] [ask="For QM,QG the sine ratios are 1/t and t. Why does QD bisect their angle, and how does G give the same conclusion?"] [note="Rays with reciprocal sine ratios in an angle are reflections across its bisector, since sin x/sin(θ−x) is strictly increasing for 0<x<θ<180°. Thus QD bisects ∠MQG. Interchanging Q,G gives GD bisecting ∠MGQ, so their interior intersection D is the incentre."]
# An altitude to a contact chord and two points on the circumcircle
# Source: https://web.evanchen.cc/exams/TSTST-2020.pdf

A = (-2.25, 5.75)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
w = circle(I, D) [color=teal, layers=given]
P = foot(D, E, F)
ef = segment(E, F)
dp = segment(D, P)
k = mark_right(D, P, E) [layers=given]
M = midpoint(B, C)
u = circumcircle(A, B, C) [color=gray]
G = intersect(ray(A, P), u, other(A))
Q = intersect(ray(I, P), u, near(P))
ag = segment(A, G) [color=gray]
iq = segment(I, Q) [color=gray]
gqm = polygon(G, Q, M) [color=blue, layers=goal]

n = circumcircle(midpoint(E, F), midpoint(F, D), midpoint(D, E)) [color=orange, layers=nine]
def = polygon(D, E, F) [color=teal, layers=nine]
claim on(P, n)

ai = segment(A, I) [color=purple, layers=diameter]
v = circle(midpoint(A, I), A) [color=purple, layers=diameter]
claim on(Q, v)
claim on(E, v)
claim on(F, v)

qbf = polygon(Q, B, F) [color=blue, layers=triangles]
qce = polygon(Q, C, E) [color=teal, layers=triangles]

qd = segment(Q, D) [color=orange, layers=rays]
pf = segment(P, F) [color=orange, layers=rays]
pe = segment(P, E) [color=orange, layers=rays]

gbc = polygon(G, B, C) [color=blue, layers=pairs]
qbc = polygon(Q, B, C) [color=teal, layers=pairs]
gq = segment(G, Q) [color=purple, layers=pairs]

N = intersect(line(G, Q), line(B, C)) [color=purple, layers=cut]
qdm = segment(Q, D) [color=orange, layers=cut]
gdm = segment(G, D) [color=orange, layers=cut]
mn = segment(M, N) [color=purple, layers=cut]
claim D = incenter(G, Q, M)
