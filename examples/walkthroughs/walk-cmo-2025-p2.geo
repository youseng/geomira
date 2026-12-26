@version 2
@writeup "## CMO 2025 P2\n\nLet $ABC$ be a triangle with incenter $I$. Denote the midpoints of $AI$, $AC$ and $CI$ by $L$, $M$ and $N$ respectively. Point $D$ lies on segment $AM$ such that $BC= BD$. Let the incircle of triangle $ABD$ be tangent to $AD$ and $BD$ at $E$ and $F$ respectively. Denote the circumcenter of triangle $AIC$ by $J$, and the circumcircle of triangle $JMD$ by $\\omega$. Lines $MN$ and $JL$ meet $\\omega$ again at $P$ and $Q$ respectively. Prove that $PQ$, $LN$ and $EF$ are concurrent.\n"
@title "CMO 2025 P2 · Find the point before proving concurrence"
@layer midpoints [visible=true]
@layer only [visible=true]
@layer touch [visible=false]
@layer reflected [visible=false]
@layer wedge [visible=false]
@layer qspot [visible=false]
@layer disk [visible=false]
@layer reflectedD [visible=false]
@layer joins [visible=false]
@layer finish [visible=false]
@view target [layers=main,midpoints,only,-touch,-reflected,-wedge,-qspot,-disk,-reflectedD,-joins,-finish] [ask="LN is the line of midpoints of segments from I to AC. Which extra midpoint might lie on both of the other lines?"] [note="Mark the midpoint X of ID. Then X lies on LN by the midpoint theorem. Start with the line EF, which depends only on the two triangles with common side AB. Save the circle JMD for the second part."]
@view contact [layers=main,midpoints,only,touch,-reflected,-wedge,-qspot,-disk,-reflectedD,-joins,-finish] [ask="Let H be the foot of I on AC. Use equal tangent lengths in ABC and ABD. How far apart are E and H?"] [note="With lengths measured from A, 2AH = AB+AC−BC and 2AE = AB+AD−BD. Thus 2EH = CD because BC = BD. This is a signal to reflect C in H and ask for a second midpoint."]
@view mirror [layers=main,midpoints,only,touch,reflected,-wedge,-qspot,-disk,-reflectedD,-joins,-finish] [ask="Reflect C in H to get Y. Which segment now has E as its midpoint? How does this simplify the line EF?"] [note="On the oriented line from A to C, Y has coordinate 2AH−AC = 2AE−AD. Thus E is the midpoint of YD. Since X is the midpoint of ID, EX is parallel to YI. It remains to compare EF with YI."]
@view parallel [layers=main,midpoints,only,-touch,reflected,wedge,-qspot,-disk,-reflectedD,-joins,-finish] [ask="Why are ∠IYD and ∠DEF both half of ∠ACB? Use two isosceles triangles for the second angle."] [note="Because IH is the perpendicular bisector of CY, ∠IYD = ∠ICY = ∠ACB/2. In BCD the base angles are equal, so ∠EDF = 180°−∠ACB. Now DE = DF gives ∠DEF = ∠ACB/2. Both rays point into the same half-plane, so E,F,X are collinear."]
@view circle [layers=main,midpoints,-only,-touch,-reflected,-wedge,qspot,disk,-reflectedD,-joins,-finish] [ask="Switch to the circle JMD. Which lines through J are perpendicular to AI and AC? What does this say about JD?"] [note="J is the circumcentre of AIC, so JL ⟂ AI and JM ⟂ AC. Since D lies on AC, ∠JMD is right. Hence JD is a diameter of ω, and DQ is perpendicular to JQ."]
@view swap [layers=main,midpoints,only,-touch,-reflected,-wedge,qspot,-disk,reflectedD,-joins,-finish] [ask="Reflect D across JL to get W. Where do A and Q go under this reflection? Which side of ABC is parallel to IW?"] [note="The mirror swaps A and I and fixes Q, the perpendicular foot of D. Thus Q is the midpoint of DW. Reflection in JL takes line AD to IW. Since JL is perpendicular to the angle bisector AI, the reflected line is parallel to AB."]
@view join [layers=main,midpoints,only,-touch,-reflected,-wedge,qspot,-disk,reflectedD,joins,-finish] [ask="X and Q are now midpoints in IDW. What direction must PQ have if we want it to contain X?"] [note="We obtain QX parallel to IW, hence to AB. Try to recover this direction using just the four points M,P,Q,J and the fact that MN is parallel to AI."]
@view close [layers=main,midpoints,only,-touch,-reflected,-wedge,qspot,disk,-reflectedD,-joins,finish] [ask="Compare the directed angles (PM,PQ) and (JM,JQ) modulo 180°. How does the original bisector return?"] [note="Those turns agree by cyclicity. Since JM ⟂ AC and JQ ⟂ AI, the second equals (AC,AI). But PM is parallel to AI, so (AI,PQ) = (AC,AI) = (AI,AB). Thus PQ and QX coincide. All three lines contain the midpoint of ID."]
# Three midpoints and a circle through a circumcenter
# Source: https://sms.math.nus.edu.sg/Simo/CMO/CMO-2024_files/Problems.pdf#page=1
# 40th CMO, held in November 2024.

A = (0, 5)
B = (8.5, -2.1875)
C = (0, -5)
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=0]
L = midpoint(A, I)
M = midpoint(A, C)
N = midpoint(C, I)
ai = segment(A, I) [color=gray, dash=dashed, layers=midpoints]
ci = segment(C, I) [color=gray, dash=dashed, layers=midpoints]
D = reflect(C, foot(B, A, C)) [label_angle=36, label_dist=14]
bd = segment(B, D)
U = incenter(A, B, D) [hidden]
E = foot(U, A, D) [color=teal]
F = foot(U, B, D) [color=teal]
u = circle(U, E) [color=teal]
J = circumcenter(A, I, C) [layers=qspot]
ω = circumcircle(J, M, D) [color=blue, label="ω", label_angle=195, label_dist=18, layers=disk]
P = intersect(ω, line(M, N), other(M)) [color=blue, label_angle=92, layers=disk]
Q = intersect(ω, line(J, L), other(J)) [color=blue, label_angle=210, label_dist=24, layers=qspot]
pn = segment(P, N) [color=gray, layers=disk]
jl = segment(J, L) [color=gray, layers=qspot]
X = midpoint(I, D) [color=purple, layers=only]
px = segment(P, X) [color=purple, width=2, layers=finish]
ln = segment(L, N) [color=purple, width=2]
ex = segment(E, X) [color=purple, width=2, layers=finish]

id = segment(I, D) [color=orange, layers=only]

H = foot(I, A, C) [color=orange, layers=touch]
ih = segment(I, H) [color=orange, layers=touch]
ic = incircle(A, B, C) [color=orange, dash=dashed, layers=touch]

Y = reflect(C, H) [color=teal, layers=reflected]
iy = segment(I, Y) [color=teal, layers=reflected]
ef = segment(E, F) [color=teal, width=2, layers=reflected]

yc = segment(Y, C) [color=orange, layers=wedge]
ic2 = segment(I, C) [color=orange, layers=wedge]
df = segment(D, F) [color=orange, layers=wedge]
dc = segment(D, C) [color=blue, layers=wedge]

jm = segment(J, M) [color=teal, layers=disk]
jd = segment(J, D) [color=teal, layers=disk]
dq = segment(D, Q) [color=blue, layers=disk]

W = reflect(D, line(J, L)) [color=orange, label_angle=110, layers=reflectedD]
dw = segment(D, W) [color=orange, layers=reflectedD]
iw = segment(I, W) [color=blue, layers=reflectedD]

qx = segment(Q, X) [color=purple, width=2, layers=joins]
ab = segment(A, B) [color=blue, layers=joins]

pq = segment(P, Q) [color=purple, width=2, layers=finish]
mp = segment(M, P) [color=blue, layers=finish]

claim parallel(PQ, AB)
claim collinear(Y, E, D)
claim ED = EY
claim DW = 2DQ
claim collinear(E, F, X)
claim collinear(P, Q, X)
claim collinear(L, N, X)
