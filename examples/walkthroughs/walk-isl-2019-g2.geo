@version 2
@writeup "## ISL 2019 G2\n\nLet $ABC$ be an acute-angled triangle and let $D$, $E$, and $F$ be the feet of altitudes from $A$, $B$, and $C$ to sides $BC$, $CA$, and $AB$, respectively. Denote by $\\omega_B$ and $\\omega_C$ the incircles of triangles $BDF$ and $CDE$, and let these circles be tangent to segments $DF$ and $DE$ at $M$ and $N$, respectively. Let line $MN$ meet circles $\\omega_B$ and $\\omega_C$ again at $P\\ne M$ and $Q\\ne N$, respectively.\n\nProve that $MP=NQ$.\n"
@title "ISL 2019 G2 · Matching two chords through their half-lengths"
@layer diameters [visible=false]
@layer centres [visible=false]
@layer half [visible=false]
@layer shape [visible=false]
@layer chords [visible=false]
@view feet [layers=main,-diameters,-centres,-half,-shape,-chords] [ask="The circles may have different radii. At D, which two angles can the right angles at E and F make equal?"] [note="A, F, D, C lie on the circle of diameter AC. Thus ∠BDF = 180° − ∠FDC = ∠FAC. Likewise A, B, D, E lie on the circle of diameter AB, so ∠CDE = ∠BAE. Both are ∠BAC."]
@view halve [layers=main,diameters,-centres,-half,-shape,-chords] [ask="∠BDF = ∠CDE = ∠BAC. Let I and J be the incentres. Which right triangles use half of this common angle?"] [note="DI and DJ bisect those angles. The radii IM and JN are perpendicular to the tangents DM and DN. Hence DMI and DNJ are similar with common acute angle ∠BAC/2 at D."]
@view scale [layers=main,-diameters,centres,-half,-shape,-chords] [ask="DMI and DNJ are similar, so IM/JN = DM/DN. Where do the perpendiculars from I and J to MN meet the chords?"] [note="Drop perpendiculars from I and J to line MN. Write H and K for the feet. A perpendicular from the centre bisects a chord, so MH = MP/2 and NK = NQ/2."]
@view project [layers=main,-diameters,centres,half,-shape,-chords] [ask="MH = MP/2 and NK = NQ/2. Put φ = ∠DMN and ψ = ∠MND. How much of IM projects onto MN?"] [note="Projecting perpendicular to DM onto MN introduces the sine of the angle between DM and MN. Hence MH = IM sin φ, also when φ is obtuse or a right angle. Similarly NK = JN sin ψ. Using projections avoids having to guess which way P and Q lie."]
@view sines [layers=main,-diameters,-centres,-half,shape,-chords] [ask="MH/NK = (DM/DN)(sin φ/sin ψ). Which triangle makes the two factors reciprocals?"] [note="In DMN, the angle φ at M faces DN and ψ at N faces DM. The sine rule gives sin φ/sin ψ = DN/DM, so MH/NK = 1."]
@view check [layers=main,-diameters,-centres,-half,-shape,chords] [ask="The half-chords match, hence MP = NQ. If the feet came in a different order along MN, what would change?"] [note="No ordering entered the calculation. Perpendicular projection gives unsigned lengths and supplementary angles have equal sines. The same method applies to any two circles touching rays DM, DN with radii in the ratio DM/DN."]
# Incircles between altitude feet

A = (1.1, 4.55)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
D = foot(A, B, C)
E = foot(B, C, A)
F = foot(C, A, B)
s_1 = segment(A, D) [color=gray, dash=dashed]
s_2 = segment(B, E) [color=gray, dash=dashed]
s_3 = segment(C, F) [color=gray, dash=dashed]
s_4 = segment(D, F) [color=gray]
s_5 = segment(D, E) [color=gray]
ω_B = incircle(B, D, F) [color=blue]
ω_C = incircle(C, D, E) [color=teal]
M = foot(center(ω_B), line(D, F))
N = foot(center(ω_C), line(D, E)) [label_angle=30, label_dist=9]
m = line(M, N) [color=purple]
P = intersect(m, ω_B, other(M))
Q = intersect(m, ω_C, other(N)) [label_angle=60, label_dist=7]

ac = circumcircle(A, F, C) [color=orange, layers=diameters]
ab = circumcircle(A, E, B) [color=purple, layers=diameters]

I = center(ω_B) [layers=centres]
J = center(ω_C) [layers=centres]
di = segment(D, I) [color=teal, layers=centres]
dj = segment(D, J) [color=teal, layers=centres]
im = segment(I, M) [color=orange, layers=centres]
jn = segment(J, N) [color=orange, layers=centres]

H = foot(I, m) [layers=half]
K = foot(J, m) [layers=half]
ih = segment(I, H) [color=purple, layers=half]
jk = segment(J, K) [color=purple, layers=half]

dmn = polygon(D, M, N) [color=orange, layers=shape]

mp = segment(M, P) [color=orange, layers=chords]
nq = segment(N, Q) [color=orange, layers=chords]
mm = mark_segment(M, P) [color=orange, layers=chords]
nn = mark_segment(N, Q) [color=orange, layers=chords]
