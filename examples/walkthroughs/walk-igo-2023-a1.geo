@version 2
@writeup "## IGO 2023 Advanced P1\n\nWe are given an acute triangle $ABC$. The angle bisector of $\\angle BAC$ cuts $BC$ at $P$. Points $D$ and $E$ lie on segments $AB$ and $AC$, respectively, so that $BC \\parallel DE$. Points $K$ and $L$ lie on segments $PD$ and $PE$, respectively, so that points $A$, $D$, $E$, $K$, $L$ are concyclic. Prove that points $B$, $C$, $K$, $L$ are also concyclic.\n"
# Explore with D. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2023 Advanced P1 · A trapezoid hidden by inversion"
@layer inverse [visible=false]
@layer sides [visible=false]
@layer large [visible=false]
@layer baseangle [visible=false]
@layer trapezoid [visible=false]
@layer answer [visible=false]
@view start [layers=main,-inverse,-sides,-large,-baseangle,-trapezoid,-answer] [ask="PD·PK = PE·PL because D,E,K,L lie on one circle. Which inversion simplifies the two new points?"] [note="Invert about P with positive power k = PD·PK = PE·PL. This swaps D with K and E with L. The target becomes cyclicity of D,E and the images B′,C′ of B,C. Their bases DE and B′C′ are parallel."]
@view invert [layers=main,inverse,-sides,-large,-baseangle,-trapezoid,-answer] [ask="Put P at the origin with B = (−m,0), C = (n,0), A = (a,h). What midpoint test makes the trapezoid cyclic?"] [note="We have B′ = (−k/m,0) and C′ = (k/n,0). Equal sums of the two pairs of abscissas will place both midpoints on a common perpendicular bisector. Then the circle through B′,C′,D contains E by reflection."]
@view base [layers=main,inverse,sides,-large,-baseangle,-trapezoid,-answer] [ask="Write t = AD/AB = AE/AC. The abscissas of D,E add to 2(1−t)a+t(n−m). How can we express k?"] [note="The circle through A,D,E is obtained by scaling the circumcircle of ABC about A by t. With vectors from A, write that first large circle as |U|² = L(U) for a linear form L. The small circle is |U|² = tL(U)."]
@view power [layers=main,-inverse,sides,large,-baseangle,-trapezoid,-answer] [ask="At P the power for the large circle is −mn. What is the corresponding power for the small circle?"] [note="Substitute the vector AP into both equations. The small power is k = (1−t)AP²−tmn. The sum of the image abscissas is k(m−n)/(mn). Thus equality of the two midpoint abscissas reduces to 2amn = (m−n)AP²."]
@view angle [layers=main,-inverse,-sides,-large,baseangle,-trapezoid,-answer] [ask="Why does the angle bisector give exactly 2amn = (m−n)AP²?"] [note="The angle bisector theorem gives n²AB² = m²AC². Use AB² = AP²+2am+m² and AC² = AP²−2an+n². Cancel the common term m²n² and divide by m+n. This works even when m = n."]
@view finish [layers=main,inverse,-sides,-large,-baseangle,trapezoid,-answer] [ask="D,E,B′,C′ are cyclic. Why does inverting back give a circle rather than a line?"] [note="Their circle already meets BC at B′ and C′, both different from P. It cannot contain the inversion center. Its image is therefore a circle, and the four images are K,L,B,C."]
@view check [layers=main,-inverse,-sides,-large,-baseangle,-trapezoid,answer] [ask="Which two different roles did the hypotheses play?"] [note="Parallelism gave the dilation from A and parallel bases after inversion. The bisector aligned the two midpoints. Without that alignment an arbitrary trapezoid need not be cyclic."]
# A parallel and two secants through a bisector foot

A = (-1, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P = intersect(bisector(B, A, C), segment(B, C))
ap = segment(A, P) [color=gray]
D = on(segment(A, B), 2/5)
E = intersect(parallel(D, line(B, C)), segment(A, C))
de = segment(D, E) [color=teal]
pd = segment(P, D) [color=blue]
pe = segment(P, E) [color=blue]
ω = circumcircle(A, D, E) [color=purple]
K = intersect(pd, ω, other(D))
L = intersect(pe, ω, other(E))

B' = homothety(B, P, dist(P, D)*dist(P, K)/(dist(P, B)*dist(P, B))) [color=orange, layers=inverse]
C' = homothety(C, P, dist(P, D)*dist(P, K)/(dist(P, C)*dist(P, C))) [color=orange, layers=inverse]
base = segment(B', C') [color=orange, width=3, layers=inverse]

ad = segment(A, D) [color=teal, width=2, layers=sides]
ae = segment(A, E) [color=teal, width=2, layers=sides]

big = circumcircle(A, B, C) [color=orange, dash=dashed, layers=large]

a1 = segment(A, B) [color=orange, width=2, layers=baseangle]
a2 = segment(A, C) [color=orange, width=2, layers=baseangle]
pa = segment(A, P) [color=purple, width=2, layers=baseangle]

trap = circumcircle(B', C', D) [color=orange, layers=trapezoid]
axis = perp_bisector(D, E) [color=gray, dash=dashed, layers=trapezoid]

result = circumcircle(B, C, K) [color=purple, layers=answer]
