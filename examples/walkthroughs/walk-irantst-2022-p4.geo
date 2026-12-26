@version 2
@writeup "## Iran TST 2022 P4\n\nCyclic quadrilateral $ABCD$ with circumcenter $O$ is given. Point $P$ is the intersection of diagonals $AC$ and $BD$. Let $M$ and $N$ be midpoints of the sides $AD$ and $BC$, respectively. Suppose that $\\omega_1$, $\\omega_2$ and $\\omega_3$ are circumcircles of triangles $ADP$, $BCP$ and $OMN$, respectively. Let $E$ and $F$ be intersection points of $\\omega_1$ and $\\omega_3$, which is not on the arc $APD$ of $\\omega_1$, and the intersection point of $\\omega_2$ and $\\omega_3$, which is not on the arc $BPC$ of $\\omega_2$, respectively. Prove that $OE=OF$.\n"
@title "Iran TST 2022 P4 · Pair the two midpoints by signed inversion"
@layer diam [visible=false]
@layer line [visible=false]
@layer rays [visible=false]
@layer arcs [visible=false]
@layer lengths [visible=false]
@layer result [visible=false]
@view start [layers=main,-diam,-line,-rays,-arcs,-lengths,-result] [ask="Put K = AD ∩ BC. Which diameter gives ω₃ immediately? Why is it useful to compare the powers of P in ω₃ and (ABCD)?"] [note="The perpendiculars at M,N give diameter OK, since M,N are chord midpoints. If AD ∥ BC, then O,M,N are collinear and ω₃ is undefined. Equal powers at P would let us use one signed inversion carrying both circles to themselves."]
@view axes [layers=main,diam,-line,-rays,-arcs,-lengths,-result] [ask="Take K as origin with unit axes i,j on AD,BC. Write A = ai, D = di, B = bj, C = cj. What is O·P for P = xi+yj?"] [note="We have ad = bc = h by power at K. The intercept equations of AC and BD multiplied by h are dx+by = h and ax+cy = h. Meanwhile 2O·i = a+d and 2O·j = b+c. Adding the intercept equations gives O·P = h."]
@view power [layers=main,diam,line,-rays,-arcs,-lengths,-result] [ask="Thus power in ω₃ is (P−O)·P = |P|²−h. What is the power in (ABCD), of radius R?"] [note="It is |P−O|²−R² = |P|²−2h+h since |O|²−R² = h. Denote this common power by q = −PA·PC = −PB·PD. The negative sign tells us to invert with positive power −q and then take a half-turn about P."]
@view exchange [layers=main,-diam,-line,rays,-arcs,-lengths,-result] [ask="This map swaps A with C and B with D. Which lines are the images of ω₁ and ω₂? Where do M,N go?"] [note="The circles through P map to BC and AD respectively. Since ω₃ is preserved by its power at P, N maps to a common point of ω₁ and ω₃, and M to one of ω₂ and ω₃. These images lie on the rays opposite PN and PM."]
@view branch [layers=main,-diam,-line,rays,arcs,-lengths,-result] [ask="Why are these the required intersections E and F, rather than points on the excluded arcs?"] [note="The ray opposite PN lies strictly inside ∠APD, since N is inside segment BC. It crosses segment AD before meeting ω₁ again, so the image E of N is on the arc avoiding P. Likewise F is the image of M. Also M is inside ω₁ while K is outside, giving one intersection on each of the two arcs of ω₃ cut by line AD. The same holds for ω₂."]
@view distance [layers=main,-diam,-line,rays,-arcs,lengths,-result] [ask="Expand OE² with E = P+q(N−P)/PN². Can you replace the result by a ratio from triangle PBC?"] [note="Expanding with 2(P−O)·(N−P) = ON²−OP²−PN² gives OE² = OP²−q+q(ON²−OP²+q)/PN² = R²−q·CN²/PN². In the same way OF² = R²−q·AM²/PM²."]
@view finish [layers=main,-diam,-line,-rays,-arcs,lengths,result] [ask="Which similarity pairs the two medians PN and PM? Why do the squared distances then agree?"] [note="Triangles PBC and PAD are similar with B corresponding to A and C to D. Their included angles at P are vertical and PB/PA = PC/PD by intersecting chords. The midpoints correspond, so CN/PN = AM/PM. The previous two formulas now give OE = OF."]
# Three circles through two midpoints and a diagonal intersection
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# 2022 Team Selection Test, p. 13.

O = (0, 0)
w = circle(O, 4) [color=gray]
A = on(w, 120)
B = on(w, 258)
C = on(w, 326)
D = on(w, 27)
abcd = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
P = intersect(ac, bd)
M = midpoint(A, D)
N = midpoint(B, C)
w_1 = circumcircle(A, D, P) [color=blue, label="ω_1", label_angle=70, label_dist=12]
w_2 = circumcircle(B, C, P) [color=teal, label="ω_2", label_angle=70, label_dist=7]
w_3 = circumcircle(O, M, N) [color=purple, label="ω_3"]
E = intersect(w_1, w_3, opposite_side(P, line(A, D)))
F = intersect(w_2, w_3, opposite_side(P, line(B, C)))
oe = segment(O, E) [color=blue, layers=result]
of = segment(O, F) [color=teal, layers=result]

K = intersect(line(A, D), line(B, C)) [color=orange, layers=diam]
om = segment(O, M) [color=blue, layers=diam]
on1 = segment(O, N) [color=teal, layers=diam]
ka = segment(K, A) [color=orange, dash=dashed, layers=diam]
kb = segment(K, B) [color=orange, dash=dashed, layers=diam]
ok = segment(O, K) [color=orange, layers=diam]

kp = segment(K, P) [color=orange, width=2, layers=line]
op = segment(O, P) [color=orange, width=2, layers=line]

ne = segment(N, E) [color=blue, width=2, layers=rays]
mf = segment(M, F) [color=teal, width=2, layers=rays]

ad = segment(A, D) [color=blue, width=2, layers=arcs]
bc = segment(B, C) [color=teal, width=2, layers=arcs]

apd = polygon(A, P, D) [color=blue, layers=lengths]
bpc = polygon(B, P, C) [color=teal, layers=lengths]
pn = segment(P, N) [color=teal, layers=lengths]
pm = segment(P, M) [color=blue, layers=lengths]
