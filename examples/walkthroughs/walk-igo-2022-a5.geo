@version 2
@writeup "## IGO 2022 Advanced P5\n\nLet $ABC$ be an acute triangle inscribed in a circle $\\omega$ with center $O$. Points $E$, $F$ lie on its sides $AC$, $AB$, respectively, such that $O$ lies on $EF$ and $BCEF$ is cyclic. Let $R$, $S$ be the intersections of $EF$ with the shorter arcs $AB$, $AC$ of $\\omega$, respectively. Suppose $K$, $L$ are the reflection of $R$ about $C$ and the reflection of $S$ about $B$, respectively. Suppose that points $P$ and $Q$ lie on the lines $BS$ and $RC$, respectively, such that $PK$ and $QL$ are perpendicular to $BC$. Prove that the circle with center $P$ and radius $PK$ is tangent to the circumcircle of $RCE$ if and only if the circle with center $Q$ and radius $QL$ is tangent to the circumcircle of $BFS$.\n"
@title "IGO 2022 Advanced P5 · One angle governs both tangencies"
@layer axis [visible=false]
@layer focus [visible=false]
@layer guide [visible=false]
@layer pair [visible=false]
@layer second [visible=false]
@view start [layers=main,-axis,-focus,-guide,-pair,-second] [ask="Can you prove AO ⟂ EF? Compare ∠AEF, ∠ABC and ∠OAC."] [note="Because BCEF is cyclic and EA extends EC, ∠AEF = ∠FBC = ∠ABC. Isosceles triangle AOC gives ∠OAC = 90°−∠ABC. O lies between E and F because it is inside ABC. Thus ∠AOE = 90°, so A is the midpoint of the arc RS opposite B,C."]
@view axes [layers=main,axis,-focus,-guide,-pair,-second] [ask="Take R = (0,0), S = (1,0), A = (½,½). Put β = ∠SRC, α = ∠BAC, c = tan β, d = tan α. What are C and E?"] [note="The diameter circle satisfies x²+y² = x. On the ray y = −cx we get C = (1,−c)/(1+c²). The line AC has equation (1+c)x+(1−c)y = 1, so E = (1/(1+c),0). Both c and d are positive and finite, since RS is a diameter and ABC is acute."]
@view small [layers=main,axis,focus,-guide,-pair,-second] [ask="Write (RCE) as x²+y² = ux+vy. What do E and C tell you about the center J and radius ρ?"] [note="Substituting E gives u = 1/(1+c), and C gives u−cv = 1. Hence v = −u, J = (1,−1)/(2+2c) and ρ² = 1/[2(1+c)²]. Now find P using just the directions of BS and BC."]
@view lines [layers=main,axis,focus,guide,-pair,-second] [ask="Ray RB makes angle α+β below RS. Find direction vectors for SB and BC using the angles α, β."] [note="Since ∠BRC = ∠BAC and BR ⟂ BS, take v = (c+d,1−cd) along BS. It is proportional to (sin(α+β),cos(α+β)). The radius angles of B,C about O are −2(α+β),−2β. Their average gives a normal direction for BC, so use w = (2c+d(1−c²),1−c²−2cd), proportional to (sin(α+2β),cos(α+2β)), along BC."]
@view center [layers=main,-axis,focus,guide,-pair,-second] [ask="Write P = S+tv and K = 2C. How do v·w and (K−S)·w give t and then PK²?"] [note="Perpendicularity gives t(v·w) = (K−S)·w. Expanding yields v·w = (1+c²)(1+d²) and (K−S)·w = d(1+c²), hence t = d/(1+d²). Since |K−S|² = 1, (K−S)·v = d−c and |v|² = (1+c²)(1+d²), expanding |tv−(K−S)|² gives r² = PK² = (1+cd)²/(1+d²)."]
@view test [layers=main,-axis,focus,-guide,pair,-second] [ask="The tangency test is (PJ²−r²−ρ²)² = 4r²ρ². Can you factor the difference as a polynomial in d?"] [note="Put m = (1+c)(1+d²). Since |J|² = ρ², substitution gives m(PJ²−r²−ρ²) = (3c+2)d²+(1−c)d−1. Squaring this and subtracting 2(1+cd)²(1+d²) gives (d−1)[(7c²+12c+4)d³+(c²+10c+8)d²+(2c+3)d+1]. This is m² times the difference in the test. The bracket is positive."]
@view swap [layers=main,-axis,focus,-guide,pair,second] [ask="The first pair is tangent exactly when d = 1, or α = 45°. What does interchanging B and C do to the test?"] [note="The distance test counts internal and external contact. At d = 1 the centers differ since P lies to the right of S whereas J lies between the verticals through R and S. Swapping B with C interchanges R,S and E,F and sends K,P to L,Q. The value of β changes but α does not. Thus the second pair also touches exactly when α = 45°, giving both implications."]
# Two pairs of circles at opposite ends of a diameter

O = (0, 0) [label_angle=195, label_dist=5]
ω = circle(O, 4) [color=gray, label="ω", label_angle=45, label_dist=9]
A = on(ω, 35) [label_angle=5, label_dist=12]
B = on(ω, 165)
C = on(ω, 255) [label_angle=240]
abc = polygon(A, B, C)
m = perp(O, line(A, O)) [hidden]
E = intersect(m, segment(A, C)) [label_angle=10, label_dist=13]
F = intersect(m, segment(A, B)) [label_angle=50, label_dist=9]
R = intersect(m, ω, on_arc(A, B, not C))
S = intersect(m, ω, on_arc(A, C, not B))
rs = segment(R, S)
K = reflect(R, C)
L = reflect(S, B)
bs = line(B, S) [color=gray]
rc = line(R, C) [color=gray]
P = intersect(bs, perp(K, line(B, C)))
Q = intersect(rc, perp(L, line(B, C)))
pk = segment(P, K) [color=blue]
ql = segment(Q, L) [color=teal]
u = circle(P, K) [color=blue, layers=pair]
v = circumcircle(R, C, E) [color=blue, dash=dashed, layers=focus]
w = circle(Q, L) [color=teal, layers=second]
z = circumcircle(B, F, S) [color=teal, dash=dashed, layers=second]
# Slide B or C to vary the two pairs of circles.

ao = segment(A, O) [color=orange, layers=axis]
rb = segment(R, B) [color=orange, dash=dashed, layers=axis]
beta = mark_angle(C, R, S) [color=orange, layers=axis]
alpha = mark_angle(B, A, C) [color=purple, layers=axis]

J = circumcenter(R, C, E) [color=orange, layers=focus]
je = segment(J, E) [color=orange, layers=focus]
jr = segment(J, R) [color=orange, layers=focus]

sk = segment(S, K) [color=orange, dash=dashed, layers=guide]
bc = line(B, C) [color=gray, dash=dashed, layers=guide]
sp = segment(S, P) [color=orange, layers=guide]

pj = segment(P, J) [color=purple, layers=pair]
