@version 2
@writeup "## IGO 2017 Intermediate P2\n\nTwo circles $\\omega_1,\\omega_2$ intersect at $A,B$. An arbitrary line through $B$ meets $\\omega_1,\\omega_2$ at $C,D$ respectively. The points $E,F$ are chosen on $\\omega_1,\\omega_2$ respectively so that $CE=CB,\\ BD=DF$. Suppose that $BF$ meets $\\omega_1$ at $P$, and $BE$ meets $\\omega_2$ at $Q$. Prove that $A,P,Q$ are collinear.\n"
@title "IGO 2017 Intermediate P2 · Compare two turns across a common line"
@layer common [visible=false]
@layer tangents [visible=false]
@layer first [visible=false]
@layer second [visible=false]
@layer target [visible=false]
@view start [layers=main,-common,-tangents,-first,-second,-target] [ask="To test collinearity, compare the directed angles PAB and QAB. Which two chords could move those angles to B?"] [note="Use directed line angles modulo 180°. Chord PB on the first circle and chord QB on the second both end at B, so their tangent–chord angles can be compared at that one point. If P or Q equals A, collinearity already holds."]
@view tangents [layers=main,common,tangents,-first,-second,-target] [ask="Write g and h for the tangents at B to the first and second circles. What does the tangent–chord theorem give?"] [note="We have ∠PAB=∠(BP,g) and ∠QAB=∠(BQ,h). Here ∠(u,v) denotes the directed turn from line u to line v. Set ℓ=BCD. Try splitting both turns at ℓ to exploit the two equal-chord conditions."]
@view first [layers=main,-common,tangents,first,-second,-target] [ask="Let ℓ be line CD. Why is ∠(BE,ℓ)=∠(ℓ,g)? Use the equal legs of triangle BCE, then use chord BC."] [note="Since CE=CB, the directed base angles satisfy ∠EBC=∠CEB. The tangent–chord theorem turns ∠CEB into ∠(BC,g). Hence ∠(BE,ℓ)=∠(ℓ,g). The order of the letters at E keeps the signs consistent."]
@view other [layers=main,-common,tangents,-first,second,-target] [ask="Now use DF=DB. Which turn from BF to ℓ can we rewrite with tangent h?"] [note="The same argument gives ∠(BF,ℓ)=∠FBD=∠DFB=∠(ℓ,h). In the first identity replace BE by BQ, and here replace BF by BP, since each pair lies on a common line."]
@view compare [layers=main,common,tangents,first,second,-target] [ask="Split the turns from BP to g and from BQ to h at ℓ. Why do their two terms occur in reverse order?"] [note="∠(BP,g)=∠(ℓ,h)+∠(ℓ,g), while ∠(BQ,h)=∠(ℓ,g)+∠(ℓ,h). The sums agree. Thus ∠PAB=∠QAB modulo 180°, which puts P,A,Q on one line."]
@view order [layers=main,common,-tangents,-first,-second,target] [ask="If B lies outside the segment CD, do we have to change any of these angle equations?"] [note="No. The two directions on a line differ by 180°, so all the directed line equalities survive. This is why the argument works without prescribing the order of C,B,D or of the second intersections."]
# Equal chords on two intersecting circles

O_1 = (-2, 0) [hidden]
O_2 = (2, 0) [hidden]
A = (0.3, 2.3) [label_angle=289, label_dist=14]
ω_1 = circle(O_1, A) [color=blue, label="ω_1", label_angle=119, label_dist=36]
ω_2 = circle(O_2, A) [color=teal, label="ω_2"]
B = intersect(ω_1, ω_2, other(A))
C = on(ω_1, 207)
D = intersect(line(C, B), ω_2, other(B))
s_1 = segment(C, D)
E = intersect(ω_1, circle(C, B), other(B))
F = intersect(ω_2, circle(D, B), other(B))
s_2 = segment(C, E)
s_3 = segment(D, F)
t_1 = mark_segment(C, E)
t_2 = mark_segment(C, B)
t_3 = mark_segment(B, D, 2)
t_4 = mark_segment(D, F, 2)
P = intersect(line(B, F), ω_1, other(B)) [label_angle=296, label_dist=15]
Q = intersect(line(B, E), ω_2, other(B)) [label_angle=355, label_dist=14]
s_4 = segment(P, F) [color=gray]
s_5 = segment(B, E) [color=gray]

ab = segment(A, B) [color=orange, layers=common]

g = tangent(B, ω_1) [color=blue, label="g", label_angle=35, label_dist=25, layers=tangents]
h = tangent(B, ω_2) [color=teal, label="h", label_angle=151, label_dist=24, layers=tangents]

ce = segment(C, E) [color=blue, width=3, layers=first]
cb = segment(C, B) [color=blue, width=3, layers=first]
be = segment(B, E) [color=orange, width=2, layers=first]

df = segment(D, F) [color=teal, width=3, layers=second]
db = segment(D, B) [color=teal, width=3, layers=second]
bf = segment(B, F) [color=orange, width=2, layers=second]

pq = line(P, Q) [color=purple, width=2, layers=target]

claim collinear(A, P, Q)
