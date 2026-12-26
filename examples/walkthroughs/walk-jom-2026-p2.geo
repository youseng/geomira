@version 2
@writeup "## JOM 2026 P2\n\nSuppose acute $\\triangle ABC$ has circumcircle $\\Gamma$. Points $B'$ and $C'$ lie on minor arc $\\widehat{BC}$ of $\\Gamma$ such that $BB'\\parallel AC$ and $CC'\\parallel AB$. Let $E$ and $F$ be the feet of altitudes from $B$ to $AC$ and $C$ to $AB$. Suppose line $EF$ intersects $AC'$ at $X$ and $AB'$ at $Y$.\n\nProve that the line passing through the two intersections of the circumcircles of $\\triangle AEX$ and $\\triangle AFY$ also passes through the midpoint of $BC$.\n"
@title "JOM 2026 P2 · Compare two secant products on EF"
@layer median [visible=false]
@layer half [visible=false]
@layer links [visible=false]
@layer goal [visible=false]
@view start [layers=main,-median,-half,-links,-goal] [ask="Let M be the midpoint of BC and T the second circle intersection. Which line is the set of points of equal power?"] [note="The common chord AT is the radical axis of the two smaller circles. Instead of computing powers at M, seek another point of equal power on AM. Line EF contains two useful secants, one for each circle."]
@view secants [layers=main,median,-half,-links,-goal] [ask="Set R=AM∩EF. What equality of products along EF would place R on the radical axis?"] [note="We want RE·RX=RF·RY with directed lengths on EF. In the acute triangle, E and F are interior side points, so EF separates A from BC and R exists between A and M. Cross-pair the factors to look for RX/RF=RY/RE."]
@view parallel [layers=main,-median,half,-links,-goal] [ask="Let H bisect BB′. If G bisects AC, why is HG perpendicular to AC? What does that say about the vector BH?"] [note="The chords BB′ and AC are parallel, so both midpoints lie on the perpendicular through the centre of Γ. Project BH onto AC. Its endpoints project to E and G. Thus BH=EG as vectors. The vectors point the same way because the original chords are parallel."]
@view vector [layers=main,-median,half,links,-goal] [ask="As vectors AB′=AB+2EG. Why does that equal 2EM, and what is the corresponding relation for AC′?"] [note="Since 2AG=AC, we have AB′=AB+AC−2AE=2AM−2AE=2EM. Swapping B and C gives AC′=2FM. Hence AY ∥ ME and AX ∥ MF."]
@view scale [layers=main,median,-half,links,-goal] [ask="Which dilation centred at R sends M to A? Where must it send E and F?"] [note="The ratio is the signed RA/RM. The image of E lies on RE and on the parallel through A to ME, so it is Y. In the same way F goes to X. Therefore RY/RE=RX/RF, including the common negative sign."]
@view finish [layers=main,median,-half,-links,goal] [ask="The equal ratios give RE·RX=RF·RY. Which two distinct points now determine the common chord line?"] [note="Both A and R have equal power to the two circles. They are distinct since A lies off EF. The radical axis is therefore AR, the same line as AM. It contains T as required."]
@view check [layers=main,-median,half,links,-goal] [ask="Which part of the argument depended on the parallel chords being chords of one circle?"] [note="The projection of H onto AC had to be its midpoint G. Equal direction alone would not force this. The common perpendicular bisector turns the half-chord BH into EG, giving AB′=2EM."]
# Parallel chords and a line through two altitude feet
# Source: https://nghia71.github.io/contests/jom-2026#p2
# Day 1, January 8, 2026.

A = (-0.33, 5.84) [label_angle=115, label_dist=18]
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
Γ = circumcircle(A, B, C) [color=gray, label="Γ"]
B' = intersect(parallel(B, line(A, C)), Γ, on_arc(B, C, not A), other(B))
C' = intersect(parallel(C, line(A, B)), Γ, on_arc(B, C, not A), other(C))
bb = segment(B, B') [color=blue]
cc = segment(C, C') [color=teal]
E = foot(B, A, C)
F = foot(C, A, B)
be = segment(B, E) [color=gray, dash=dashed]
cf = segment(C, F) [color=gray, dash=dashed]
e = mark_right(B, E, C) [color=gray]
f = mark_right(C, F, B) [color=gray]
ef = segment(E, F)
ab = segment(A, B') [color=blue]
ac = segment(A, C') [color=teal]
X = intersect(line(E, F), ac) [label_angle=308, label_dist=13]
Y = intersect(line(E, F), ab) [label_angle=226, label_dist=13]
u = circumcircle(A, E, X) [color=teal]
v = circumcircle(A, F, Y) [color=blue]
T = intersect(u, v, other(A)) [label_angle=122, label_dist=13, layers=goal]
M = midpoint(B, C)
at = line(A, T) [color=purple, layers=goal]

R = intersect(line(A, M), line(E, F)) [label_angle=282, label_dist=14, layers=median]
am = segment(A, M) [color=orange, layers=median]

H = midpoint(B, B') [layers=half]
G = midpoint(A, C) [layers=half]
hg = segment(H, G) [color=orange, layers=half]
be1 = segment(B, E) [color=purple, layers=half]
eg = segment(E, G) [color=orange, width=3, layers=half]

em = segment(E, M) [color=blue, width=2, layers=links]
fm = segment(F, M) [color=teal, width=2, layers=links]

claim A, T, M collinear
