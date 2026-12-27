@version 2
@writeup "## IGO 2022 Intermediate P5\n\nLet $ABCD$ be a quadrilateral inscribed in a circle $\\omega$ with center $O$. Let $P$ be the intersection of two diagonals $AC$ and $BD$. Let $Q$ be a point lying on the segment $OP$. Let $E$ and $F$ be the orthogonal projections of $Q$ on the lines $AD$ and $BC$, respectively. The points $M$ and $N$ lie on the circumcircle of triangle $QEF$ such that $QM \\parallel AC$ and $QN \\parallel BD$. Prove that the two lines $ME$ and $NF$ meet on the perpendicular bisector of segment $CD$.\n"
@title "IGO 2022 Intermediate P5 · Following the apex of a moving triangle"
@layer chord [visible=false]
@layer radii [visible=false]
@layer apexFig [visible=false]
@layer feet [visible=false]
@layer axis [visible=false]
@layer diagonals [visible=false]
@layer finish [visible=false]
@view start [layers=main,-chord,-radii,-apexFig,-feet,-axis,-diagonals,-finish] [ask="Use the complex unit circle with O = 0 and lower-case coordinates. Which angles at Q equal the turns EF to EM and FE to FN?"] [note="Set aside the case of a diameter AB until the last step. Use line angles modulo 180°. The turn from EF to EM equals that from QF to QM by chord FM. Similarly the turn from FE to FN equals that from QE to QN. The directions at Q come from the given perpendiculars and parallels."]
@view angles [layers=main,chord,radii,-apexFig,-feet,-axis,-diagonals,-finish] [ask="On the unit circle chord XY has direction (arg x + arg y)/2 + 90°. What are the turns QF to QM and QE to QN?"] [note="Write α,β for the arguments of a,b. Factoring y−x as a real multiple of i times the exponential of the mean argument gives the chord formula. Since QF ⟂ BC and QM ∥ AC, the first turn is (α−β)/2 + 90°. Similarly QE ⟂ AD and QN ∥ BD give (β−α)/2 + 90°. These are the arguments of a/(a−b) and b/(b−a) modulo 180°."]
@view apex [layers=main,chord,radii,apexFig,-feet,-axis,-diagonals,-finish] [ask="The direct similarity taking A to E and B to F sends O to T. Why is t = e + a(f−e)/(a−b)? How can we check that T lies on ME and NF?"] [note="The similarity gives (t−e)/(f−e) = (0−a)/(b−a) = a/(a−b). Subtraction gives (t−f)/(e−f) = b/(b−a). The two turns put T on the required lines. Since OA = OB, we also have TE = TF. Expanding gives t = (af−be)/(a−b)."]
@view feet [layers=main,-chord,-radii,apexFig,feet,-axis,-diagonals,-finish] [ask="Reflection across AD sends q to a+d−ad·q̄. Why? Use the midpoint to find 2e and do the same for 2f."] [note="This map is a reflection because it is a reversing isometry fixing A and D. Hence 2e = q+a+d−ad·q̄, and 2f = q+b+c−bc·q̄. Insert these into t = (af−be)/(a−b) to get 2(a−b)t = (a−b)q + ac−bd + ab(d−c)q̄."]
@view axis [layers=main,-chord,-radii,apexFig,-feet,axis,-diagonals,-finish] [ask="We get 2(a−b)t = (a−b)q + ac−bd + ab(d−c)q̄. Why is the axis of CD given by z = cd·z̄? Test t against that equation."] [note="The map fixes O and exchanges c,d, so its mirror is the required axis. Conjugate the formula for t using ā = 1/a and likewise for b,c,d. This gives 2(a−b)cd·t̄ = cd(a−b)q̄ + ac−bd + (d−c)q. Subtracting leaves 2(a−b)(t−cd·t̄) = (a−b+c−d)q − [cd(a−b)+ab(c−d)]q̄."]
@view diagonals [layers=main,-chord,-radii,apexFig,-feet,axis,diagonals,-finish] [ask="We need (a−b+c−d)q = [cd(a−b)+ab(c−d)]q̄. How does P on both AC and BD help to rewrite the two coefficients?"] [note="We have p+ac·p̄ = a+c and p+bd·p̄ = b+d. Subtract to obtain a−b+c−d = (ac−bd)p̄. Multiply the second by ac and subtract bd times the first to obtain cd(a−b)+ab(c−d) = (ac−bd)p. Thus our test reduces to (ac−bd)(q·p̄−p·q̄)."]
@view finish [layers=main,-chord,-radii,apexFig,-feet,axis,diagonals,finish] [ask="Why does (ac−bd)(q·p̄−p·q̄) vanish? Would we need Q to be between O and P? What if AB is a diameter?"] [note="Since q is a real multiple of p, q·p̄ = p·q̄. Thus t = cd·t̄, so T is on the perpendicular bisector. The calculation works along the entire line OP whenever the named circles and lines are defined. If AB is a diameter, right angles at C and D give QF ∥ AC and QE ∥ BD, so M = F and N = E. The similarity maps the midpoint O of AB to the midpoint T of EF. This gives a common point even though ME and NF coincide. If CD is a diameter, M = E and N = F, so those two lines are undefined."]
# Two projections and chords parallel to the diagonals

O = (0, 0)
ω = circle(O, 4) [color=blue, label="ω"]
A = on(ω, 155)
B = on(ω, 210)
C = on(ω, 275)
D = on(ω, 65)
quad = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)
op = segment(O, P)
Q = on(op, 12/25)
E = foot(Q, line(A, D))
F = foot(Q, line(B, C))
qe = segment(Q, E) [color=gray]
qf = segment(Q, F) [color=gray]
e = mark_right(Q, E, D)
f = mark_right(Q, F, C)
u = circumcircle(Q, E, F) [color=teal]
M = intersect(u, parallel(Q, ac), other(Q))
N = intersect(u, parallel(Q, bd), other(Q))
qm = segment(Q, M) [color=teal]
qn = segment(Q, N) [color=teal]
me = line(M, E) [color=purple, layers=apexFig]
nf = line(N, F) [color=purple, layers=apexFig]
T = spiral(O, A, B, E, F) [layers=apexFig]
l = perp_bisector(C, D) [color=gray, dash=dashed, layers=finish]

ef = segment(E, F) [color=orange, width=2, layers=chord]
em = segment(E, M) [color=purple, width=2, layers=chord]
fn = segment(F, N) [color=purple, width=2, layers=chord]

oa = segment(O, A) [color=blue, width=2, layers=radii]
ob = segment(O, B) [color=blue, width=2, layers=radii]

te = segment(T, E) [color=purple, width=2, layers=apexFig]
tf = segment(T, F) [color=purple, width=2, layers=apexFig]

qa = segment(Q, E) [color=orange, width=2, layers=feet]
qb = segment(Q, F) [color=orange, width=2, layers=feet]
ad = segment(A, D) [color=blue, width=2, layers=feet]
bc = segment(B, C) [color=blue, width=2, layers=feet]

oc = segment(O, C) [color=teal, width=2, layers=axis]
od = segment(O, D) [color=teal, width=2, layers=axis]
ot = segment(O, T) [color=purple, width=2, layers=axis]

ac2 = segment(A, C) [color=blue, width=2, layers=diagonals]
bd2 = segment(B, D) [color=teal, width=2, layers=diagonals]
op2 = segment(O, P) [color=orange, width=3, layers=diagonals]

claim on(T, me)
claim on(T, nf)
claim on(T, l)
