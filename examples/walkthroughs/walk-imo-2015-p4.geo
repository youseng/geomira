@version 2
@writeup "## IMO 2015 P4\n\nTriangle $ABC$ has circumcircle $\\Omega$ and circumcentre $O$. A circle $\\Gamma$ with centre $A$ intersects the segment $BC$ at points $D$ and $E$, such that $B$, $D$, $E$ and $C$ are all different and lie on line $BC$ in this order. Let $F$ and $G$ be the points of intersection of $\\Gamma$ and $\\Omega$, such that $A$, $F$, $B$, $C$ and $G$ lie on $\\Omega$ in this order. Let $K$ be the second point of intersection of the circumcircle of triangle $BDF$ and the segment $AB$. Let $L$ be the second point of intersection of the circumcircle of triangle $CGE$ and the segment $CA$. Suppose that the lines $FK$ and $GL$ are different and intersect at the point $X$.\n\nProve that $X$ lies on the line $AO$.\n"
@title "IMO 2015 P4 · Tracing a reflection through four circles"
@layer sym [visible=false]
@layer fan [visible=false]
@layer across [visible=false]
@layer last [visible=false]
@view axis [layers=main,-sym,-fan,-across,-last] [ask="The two large circles meet at F and G. Which reflection exchanges F and G? What should it do to FK and GL?"] [note="The line of centres AO is the perpendicular bisector of FG. Reflection in it swaps F with G and AF with AG. If it also sends FK to GL then their unique common point X must be fixed."]
@view split [layers=main,sym,-fan,-across,-last] [ask="The mirror AO swaps F and G. To get ∠KFA = ∠AGL modulo 180°, which chords could split the angle at F into useful pieces?"] [note="Insert FD and FG. Then ∠KFA = ∠KFD + ∠DFG + ∠GFA. Each angle now sits on a different circle with another convenient vertex available."]
@view outer [layers=main,-sym,fan,-across,-last] [ask="In ∠KFD + ∠DFG + ∠GFA, move the first and last angles to B. Which sides of ABC come into play?"] [note="On circle BDFK the first is ∠KBD = ∠ABC. On Ω the last is ∠GBA. Their sum is ∠GBC. This eliminates K using only the fact that K lies on AB."]
@view middle [layers=main,-sym,fan,across,-last] [ask="Now ∠KFA = ∠GBC + ∠DFG. Use Ω and Γ to move these angles to A and E. What do you get?"] [note="Chord GC on Ω gives ∠GBC = ∠GAC. Chord DG on Γ gives ∠DFG = ∠DEG = ∠CEG, since D, E, C are collinear."]
@view close [layers=main,-sym,-fan,-across,last] [ask="∠KFA = ∠GAC + ∠CEG. On circle CEGL where can ∠CEG move to complete ∠AGL?"] [note="Chord CG gives ∠CEG = ∠CLG. Since AC and CL are the same line, ∠GAC + ∠CLG = ∠AGL as directed line angles. Hence the mirror image of FK is GL."]
@view fixed [layers=main,sym,-fan,-across,last] [ask="The two lines are mirror images, so X lies on AO. Why did the statement insist that FK and GL meet and are distinct?"] [note="The fixed-point argument uses a unique intersection. Coincident mirror lines would permit many common points and parallel lines would give no finite X."]
# An intersection on the line of centres

A = (-0.6, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Ω = circumcircle(A, B, C) [color=blue, label="Ω", label_angle=255, label_dist=8]
O = circumcenter(A, B, C) [label_angle=225, label_dist=9]
Γ = circle(A, 5.4) [color=teal, label="Γ"]
D = intersect(Γ, segment(B, C), along(-))
E = intersect(Γ, segment(B, C), other(D))
F = intersect(Γ, Ω, on_arc(A, B, not C))
G = intersect(Γ, Ω, other(F))
s = circumcircle(B, D, F) [color=gray]
t = circumcircle(C, G, E) [color=gray]
K = intersect(s, segment(A, B), other(B)) [label_angle=20, label_dist=18]
L = intersect(t, segment(C, A), other(C)) [label_angle=110]
f = line(F, K) [color=purple]
g = line(G, L) [color=purple]
X = intersect(f, g) [label_angle=58, label_dist=9]
ao = line(A, O) [color=gray, dash=dashed, layers=sym]

af = segment(A, F) [color=blue, layers=sym]
ag = segment(A, G) [color=teal, layers=sym]
of = segment(O, F) [color=gray, layers=sym]
og = segment(O, G) [color=gray, layers=sym]

df = segment(D, F) [color=orange, layers=fan]
fg = segment(F, G) [color=teal, layers=fan]
fa = segment(F, A) [color=blue, layers=fan]

gb = segment(G, B) [color=orange, layers=across]
eg = segment(E, G) [color=teal, layers=across]

ge = segment(G, E) [color=orange, layers=last]
ga = segment(G, A) [color=teal, layers=last]
lg = segment(L, G) [color=blue, layers=last]
