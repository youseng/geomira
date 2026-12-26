@version 2
@writeup "## ISL 2013 G1\n\nLet $ABC$ be an acute-angled triangle with orthocenter $H$, and let $W$ be a point on side $BC$. Denote by $M$ and $N$ the feet of the altitudes from $B$ and $C$, respectively. Denote by $\\omega_1$ the circumcircle of $BWN$, and let $X$ be the point on $\\omega_1$ which is diametrically opposite to $W$. Analogously, denote by $\\omega_2$ the circumcircle of $CWM$, and let $Y$ be the point on $\\omega_2$ which is diametrically opposite to $W$.\n\nProve that $X$, $Y$ and $H$ are collinear.\n"
@title "ISL 2013 G1 · Projecting the orthocenter onto AW"
@layer diameter [visible=false]
@layer perp [visible=false]
@layer next [visible=false]
@layer drop [visible=false]
@layer answer [visible=false]
@view start [layers=main,-diameter,-perp,-next,-drop,-answer] [ask="Both circles pass through W. If they share another point Z, what do the two diameters tell you about X and Y?"] [note="At a point Z common to both circles and different from W, the line perpendicular to WZ through Z contains both X and Y by Thales. This also covers Z equal to either endpoint X or Y. We want that perpendicular to pass through H."]
@view power [layers=main,diameter,-perp,-next,-drop,-answer] [ask="The feet N and M lie on the circle of diameter BC. How does that help us locate Z using powers from A?"] [note="Since ∠BNC = ∠BMC = 90°, we get AB·AN = AC·AM. These are exactly the powers of A with respect to the two given circles. A common point on AW would have to satisfy AW·AZ = AB·AN."]
@view altitude [layers=main,-diameter,perp,next,-drop,-answer] [ask="Drop AL to BC. Why is AB·AN = AH·AL too?"] [note="The circle of diameter BH passes through both N and L, by the right angles at those feet. Taking power at A along AB and AH gives the desired equality. We now want a point Z on AW with AW·AZ = AH·AL."]
@view projection [layers=main,-diameter,perp,-next,drop,-answer] [ask="Project H onto AW at Z. Compare the projections AZ of AH and AL of AW. Which identity follows?"] [note="With θ the angle between AH and AW, AZ = AH cos θ and AL = AW cos θ, so AW·AZ = AH·AL. Both projections lie on the positive rays. Since AH < AL ≤ AW in the acute triangle, 0 < AZ < AW, even when W = L."]
@view both [layers=main,-diameter,-perp,-next,drop,-answer] [ask="AW·AZ equals both AB·AN and AC·AM. Which two circles now contain Z?"] [note="By the converse power theorem Z lies on both (BWN) and (CWM)."]
@view finish [layers=main,-diameter,-perp,-next,drop,answer] [ask="The line through Z perpendicular to AW contains X and Y. What puts H on it? Check the case W = L separately."] [note="Z was the projection of H, so this perpendicular contains H. If W = L the projection is H itself. The same conclusion follows without having to draw a line through coincident points H and Z. Thus X,Y,H are collinear."]
# Two diameters through a point on a side

A = (-1.7, 5.8)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C) [label_angle=290, label_dist=11]
base = segment(B, C) [color=gray]
W = on(base, 3/5)
M = foot(B, C, A)
N = foot(C, A, B)
s_1 = segment(B, M) [color=gray]
s_2 = segment(C, N) [color=gray]
ω_1 = circumcircle(B, W, N) [color=blue]
ω_2 = circumcircle(C, W, M) [color=teal]
X = reflect(W, center(ω_1)) [label_angle=110, label_dist=6]
Y = reflect(W, center(ω_2))
s_3 = segment(W, X) [color=blue]
s_4 = segment(W, Y) [color=teal]

wide = circle(midpoint(B, C), B) [color=orange, dash=dashed, layers=diameter]

L = foot(A, B, C) [layers=perp]
al = segment(A, L) [color=orange, layers=perp]

small = circle(midpoint(B, H), B) [color=orange, dash=dashed, layers=next]

aw = segment(A, W) [color=purple, layers=drop]
Z = foot(H, A, W) [color=purple, label_angle=0, label_dist=9, layers=drop]
hz = segment(H, Z) [color=purple, layers=drop]

finish = perp(Z, line(A, W)) [color=purple, width=2, layers=answer]
