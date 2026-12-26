@version 2
@writeup "## USA TSTST 2018 P3\n\nLet $ABC$ be an acute triangle with incenter $I$, circumcenter $O$, and circumcircle $\\Gamma$. Let $M$ be the midpoint of $\\overline{AB}$. Ray $AI$ meets $\\overline{BC}$ at $D$. Denote by $\\omega$ and $\\gamma$ the circumcircles of $\\triangle BIC$ and $\\triangle BAD$, respectively. Line $MO$ meets $\\omega$ at $X$ and $Y$, while line $CO$ meets $\\omega$ at $C$ and $Q$. Assume that $Q$ lies inside $\\triangle ABC$ and $\\angle AQM=\\angle ACB$. Consider the tangents to $\\omega$ at $X$ and $Y$ and the tangents to $\\gamma$ at $A$ and $D$. Given that $\\angle BAC \\neq 60^\\circ$, prove that these four lines are concurrent on $\\Gamma$.\n"
@title "USA TSTST 2018 P3 · Recognise a square behind four tangents"
@layer given [visible=true]
@layer small [visible=true]
@layer tangents [visible=false]
@layer act [visible=false]
@layer base [visible=false]
@layer diameter [visible=false]
@layer square [visible=false]
@layer last [visible=false]
@layer fixed [visible=false]
@view read [layers=main,given,small,-tangents,-act,-base,-diameter,-square,-last,-fixed] [ask="Where is the centre L of ω on Γ? Why does ∠A≠60° guarantee that Q and O are distinct?"] [note="L is the midpoint of arc BC away from A. Indeed ∠LBI=∠BIL=∠A/2+∠B/2, so LB=LI=LC=r. If Q=O then LO=LC would make LOC equilateral, forcing ∠A=∠LOC=60°."]
@view reflect [layers=main,-given,-small,-tangents,-act,base,-diameter,-square,-last,fixed] [ask="Reflect L in MO to K. Why is K on Γ and equally distant from X,Y by exactly r?"] [note="MO is the perpendicular bisector of AB and passes through O, so reflection preserves Γ, swaps A,B and fixes X,Y. Thus KA=LB=r and KX=LX=KY=LY=r. A right angle at X or Y now needs only KL²=2r²."]
@view power [layers=main,given,-small,-tangents,-act,base,-diameter,-square,-last,fixed] [ask="We need KL²=2r². Since O has power OL²−r² in ω, what is CO·CQ?"] [note="Write R=CO=OL. With the axis directed from C through O, the power at O is R(R−CQ)=R²−r² because Q is inside Γ. Thus CO·CQ=r²."]
@view diameter [layers=main,given,-small,-tangents,-act,-base,diameter,-square,-last,-fixed] [ask="We have CO·CQ=r². Why are Q and the midpoint N of AC on the circle with diameter AO?"] [note="M lies on this circle and ∠AOM=∠ACB=∠AQM. Both O and Q lie on the same side of AM and they are distinct. Thus Q is on the circle too. Also ON⊥AC. Power from C now gives r²=CO·CQ=CN·CA=CA²/2."]
@view square [layers=main,-given,-small,-tangents,-act,base,-diameter,square,-last,fixed] [ask="So AC²=2r². Why are KC and AL parallel, and how does this prove KL²=2r²?"] [note="Since KL∥AB, ∠CKL=∠CAL=∠LAB in directed angles, giving KC∥AL. Thus KALC is an inscribed trapezoid with equal diagonals KL=AC. Hence KX²+LX²=KL², and similarly at Y. The square KXLY gives both tangencies to ω."]
@view first [layers=main,-given,small,-tangents,act,base,-diameter,-square,-last,fixed] [ask="The tangents at X,Y meet at K. Use reflection to replace ∠CAL by ∠ABK. Why is KA tangent to γ?"] [note="We have ∠KAD=∠KAL=∠KAC+∠CAL=∠KBC+∠ABK=∠ABC=∠ABD. By the tangent–chord theorem KA is tangent to (BAD)."]
@view mid [layers=main,-given,-small,-tangents,-act,base,-diameter,-square,last,fixed] [ask="Only KD remains. If E is the midpoint of LK, compare its powers in Γ and ω. What chord must contain E?"] [note="In Γ the power is −LK²/4. In ω it is LE²−r²=LK²/4−r², equal since LK²=2r². Thus E lies on BC, the radical axis. The half-turn about E sends C to D since it sends line KC to the parallel AL."]
@view finish [layers=main,-given,small,tangents,act,-base,-diameter,-square,last,fixed] [ask="The half-turn sends LC to KD. Which equality now proves the fourth tangency, and where is the common point?"] [note="KD=LC=r=KA. Since KA² is the power of K in γ and D lies on γ, KD is tangent there too. All four tangents thus meet at K on Γ."]
# Four tangents to two circles through a common vertex
# Source: https://web.evanchen.cc/exams/TSTST-2018.pdf

A = (-5.169306822168612, -0.875)
B = (0, -4)
C = (0, 4)
abc = polygon(A, B, C)
I = incenter(A, B, C) [label_angle=155, label_dist=12]
O = circumcenter(A, B, C) [label_angle=165, label_dist=7]
Γ = circle(O, A) [color=gray, label="Γ"]
M = midpoint(A, B)
D = intersect(ray(A, I), segment(B, C))
ad = segment(A, D) [color=gray]
ω = circumcircle(B, I, C) [color=blue, label="ω"]
γ = circumcircle(B, A, D) [color=teal, layers=small]
name = text(rotate(A, center(γ), 93), "γ") [color=teal, label_angle=230, label_dist=13, layers=small]
X = intersect(line(M, O), ω, along(+))
Y = intersect(line(M, O), ω, other(X)) [label_angle=170, label_dist=8]
Q = intersect(line(C, O), ω, other(C)) [label_angle=345, label_dist=9]
mx = segment(M, X) [color=gray, dash=dashed]
cq = segment(C, Q) [color=gray, dash=dashed]
aq = segment(A, Q) [layers=given]
qm = segment(Q, M) [layers=given]
L = center(ω) [color=blue, layers=fixed]
K = reflect(L, line(M, O)) [color=purple, layers=fixed]
x = tangent(X, ω) [color=blue, layers=tangents]
y = tangent(Y, ω) [color=blue, layers=tangents]
a = tangent(A, γ) [color=teal, layers=act]
d = tangent(D, γ) [color=teal, layers=tangents]

mo = line(M, O) [color=orange, dash=dashed, layers=base]
kl = segment(K, L) [color=orange, layers=base]
al = segment(A, L) [color=teal, layers=base]
ck = segment(C, K) [color=teal, layers=base]
claim on(K, Γ)
claim KA = LC
claim parallel(ck, al)

N = midpoint(A, C) [color=orange, layers=diameter]
ao = circle(midpoint(A, O), A) [color=orange, layers=diameter]
on = segment(O, N) [color=orange, layers=diameter]
claim on(Q, ao)
claim on(N, ao)

sq = polygon(K, X, L, Y) [color=purple, layers=square]
claim KX = XL
claim KL = AC

J = midpoint(L, K) [label="E", color=purple, layers=last]
quad = polygon(K, C, L, D) [color=purple, layers=last]
claim collinear(B, J, C)
claim KD = KA
claim on(K, x)
claim on(K, y)
claim on(K, a)
claim on(K, d)
