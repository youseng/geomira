@version 2
@writeup "## APMO 2022 P2\n\nLet $ABC$ be a right triangle with $\\angle B=90^{\\circ}$. Point $D$ lies on the line $CB$ such that $B$ is between $D$ and $C$. Let $E$ be the midpoint of $AD$ and let $F$ be the second intersection point of the circumcircle of $\\triangle ACD$ and the circumcircle of $\\triangle BDE$. Prove that as $D$ varies, the line $EF$ passes through a fixed point.\n"
@title "APMO 2022 P2 · A second chord reveals the fixed point"
@layer radii [visible=false]
@layer parallel [visible=false]
@layer turn [visible=false]
@layer chords [visible=false]
@layer answer [visible=false]
@view guess [layers=main,-radii,-parallel,-turn,-chords,-answer] [ask="The midpoint of AD is also the midpoint of a hypotenuse. What extra equal distances does that give?"] [note="Triangle ABD is right at B. Thus EA = EB = ED. In particular triangle EBD is isosceles. Look for a way to put the angles at B and D on the two given circles."]
@view chord [layers=main,radii,-parallel,-turn,-chords,-answer] [ask="To use circle ACD, draw the line through A parallel to BC. Name the other crossing G. Which angle gives (FG, FD)?"] [note="With directed line angles modulo 180°, (FG, FD) = (AG, AD) by chord GD. This is (BD, ED) by the parallel and the midpoint. If F = G then E,F,G are already on one line."]
@view turn [layers=main,radii,parallel,-turn,-chords,-answer] [ask="What is (FE, FD) on circle BDE? How does EB = ED let you compare it to (FG, FD)?"] [note="We get (FE, FD) = (BE, BD) = (BD, ED). Thus E, F and G lie on a line. We have replaced the moving common point of two circles by a pair of parallel chords."]
@view reflect [layers=main,-radii,parallel,turn,-chords,-answer] [ask="Reflect G through E to K. Since E also bisects AD, what does the half-turn say about K?"] [note="It sends line AG to the parallel through D, hence K is on BC. It remains to prove K does not depend on D. Project G onto line BC at H."]
@view fixed [layers=main,-radii,-parallel,turn,chords,-answer] [ask="The parallel chords AG and DC have a common perpendicular bisector. What does that mean on the base line for B,H,D,C?"] [note="In directed coordinates on BC we have b+h = d+c. The half-turn also gives k+h = b+d after projection. Subtracting yields k = 2b−c, so K is the reflection of C about B."]
@view check [layers=main,-radii,-parallel,turn,-chords,answer] [ask="Which step would fail without the right angle at B? Can the second crossing G merge with A?"] [note="The right angle supplied EB = ED and made B the projection of A. If G merges with A then B bisects DC. Hence AD = AC and ∠DCA = ∠CDA = ∠BDE = ∠DBE. Since B and C are on the same side of DA, both circles have the same tangent at D, so there is no distinct F."]
# Two circles through an external point on a leg

B = (0, 0)
C = (5, 0)
A = on(line(B, rotate(C, B, 90)), 4/5)
abc = polygon(A, B, C)
D = on(line(C, B), 11/5)
s_1 = segment(B, D)
s_2 = segment(A, D)
E = midpoint(A, D)
u = circumcircle(A, C, D) [color=blue]
v = circumcircle(B, D, E) [color=teal]
F = intersect(u, v, other(D))
g = line(E, F) [color=purple, layers=answer]
# Slide D on the extension of CB to follow EF.

eb = segment(E, B) [color=orange, layers=radii]
ed = segment(E, D) [color=orange, layers=radii]
ea = segment(E, A) [color=orange, layers=radii]

G = intersect(parallel(A, line(B, C)), u, other(A)) [color=teal, layers=parallel]
ag = segment(A, G) [color=orange, layers=parallel]
gf = segment(G, F) [color=purple, layers=parallel]

K = reflect(G, E) [color=orange, layers=turn]
gfk = segment(G, K) [color=teal, layers=turn]
ck = segment(C, K) [color=gray, layers=turn]

H = foot(G, B, C) [color=teal, layers=chords]
hg = segment(H, G) [color=teal, layers=chords]
l = perp_bisector(D, C) [color=orange, dash=dashed, layers=chords]
acut = segment(A, G) [color=orange, layers=chords]

claim EB = ED
claim collinear(G, E, F)
claim collinear(K, E, F)
claim collinear(K, B, C)
claim KB = BC
