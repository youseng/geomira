@version 2
@writeup "## ISL 2007 G1\n\nIn triangle $ABC$, the angle bisector at vertex $C$ intersects the circumcircle and the perpendicular bisectors of sides $BC$ and $CA$ at points $R$, $P$, and $Q$, respectively. The midpoints of $BC$ and $CA$ are $S$ and $T$, respectively.\n\nProve that triangles $RQT$ and $RPS$ have the same area.\n"
@title "ISL 2007 G1 · Splitting the angle bisector with Ptolemy"
@layer heights [visible=false]
@layer feet [visible=false]
@layer chords [visible=false]
@layer half [visible=false]
@view heights [layers=main,-heights,-feet,-chords,-half] [ask="Use RP and RQ as bases. Put θ = ∠BCR = ∠RCA. What are the heights from S and T to line CR?"] [note="The distances are CS sin θ and CT sin θ, or (CB sin θ)/2 and (CA sin θ)/2. The areas will match if RP · CB = RQ · CA."]
@view feet [layers=main,heights,-feet,-chords,-half] [ask="We need RP · CB = RQ · CA. How do right triangles CSP and CTQ express CP and CQ?"] [note="The adjacent sides are CS = CB/2 and CT = CA/2. Hence 2CP cos θ = CB and 2CQ cos θ = CA. It will suffice to have RP = CQ and RQ = CP."]
@view length [layers=main,-heights,feet,-chords,-half] [ask="We have 2CP cos θ = CB and 2CQ cos θ = CA. If CR = CP + CQ, which length would 2CR cos θ equal?"] [note="It must equal CA + CB. We want one identity involving all three chords through C, which suggests Ptolemy on the cyclic quadrilateral ACBR."]
@view ptolemy [layers=main,-heights,-feet,chords,-half] [ask="Ptolemy gives AB · CR = AC · BR + CB · AR. The bisected angle at C gives AR = BR. What is AB/AR?"] [note="Since ∠ARB = 180° − 2θ and AR = BR, the base angles of triangle ARB are θ. Dropping its altitude from R gives AB = 2AR cos θ."]
@view sum [layers=main,-heights,-feet,chords,half] [ask="AB = 2AR cos θ, so Ptolemy gives 2CR cos θ = CA + CB. What does that say about P and Q on the ray CR?"] [note="The right-triangle formulas give CR = CP + CQ. Both points are on the positive ray, so each lies between C and R. Subtracting gives RP = CQ and RQ = CP."]
@view areas [layers=main,heights,feet,-chords,-half] [ask="Now RP = CQ and RQ = CP. How do these equalities balance the two base-times-height products?"] [note="RP · CB = CQ · CB = CA · CB/(2 cos θ) = CP · CA = RQ · CA. Multiplying by sin θ/4 gives exactly the two areas."]
@view check [layers=main,-heights,feet,-chords,-half] [ask="The areas agree. If CA = CB, which two points coincide, and which step still explains the equality?"] [note="Then P = Q is the midpoint of CR. The two bases agree and so do the heights. Ptolemy did not require the two intermediate points to be distinct."]
# A bisector crossing two perpendicular bisectors

A = (3.2, 5.2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C) [color=gray]
l = bisector(B, C, A) [color=gray, dash=dashed]
R = intersect(l, w, other(C))
P = intersect(l, perp_bisector(B, C))
Q = intersect(l, perp_bisector(C, A))
S = midpoint(B, C)
T = midpoint(C, A)
u = polygon(R, Q, T) [color=teal]
v = polygon(R, P, S) [color=blue]

h1 = segment(S, foot(S, C, R)) [color=orange, layers=heights]
h2 = segment(T, foot(T, C, R)) [color=orange, layers=heights]

sp = segment(S, P) [color=blue, layers=feet]
tq = segment(T, Q) [color=teal, layers=feet]
r1 = mark_right(C, S, P) [layers=feet]
r2 = mark_right(C, T, Q) [layers=feet]

ar = segment(A, R) [color=orange, layers=chords]
br = segment(B, R) [color=orange, layers=chords]
ma = mark_segment(A, R) [layers=chords]
mb = mark_segment(B, R) [layers=chords]
rc = segment(R, C) [color=teal, layers=chords]

U = midpoint(A, B) [layers=half]
ru = segment(R, U) [color=purple, layers=half]
sq = mark_right(R, U, B) [layers=half]
