@version 2
@writeup "## RMM 2018 P1\n\nLet $ABCD$ be a cyclic quadrangle and let $P$ be a point on the side $AB$. The diagonal $AC$ crosses the segment $DP$ at $Q$. The parallel through $P$ to $CD$ crosses the extension of the side $BC$ beyond $B$ at $K$, and the parallel through $Q$ to $BD$ crosses the extension of the side $BC$ beyond $B$ at $L$. Prove that the circumcircles of the triangles $BKP$ and $CLQ$ are tangent.\n"
@title "RMM 2018 P1 · Search for a contact point on the long secant"
@layer pair [visible=true]
@layer ray [visible=false]
@layer left [visible=false]
@layer right [visible=false]
@layer links [visible=false]
@layer goal [visible=false]
@view read [layers=main,pair,-ray,-left,-right,-links,-goal] [ask="V0h parallels connect to the cyclic quadrangle. Which line through P and Q can give us another point on its circumcircle?"] [note="Extend DP through P to meet the original circle again at T. Now TP and TQ are the same line. We can use it both to prove membership in the smaller circles and to compare their tangents. Use directed angles modulo 180°."]
@view first [layers=main,-pair,ray,left,-right,-links,-goal] [ask="Since KP ∥ CD, the angle BKP matches BCD. Where on the original circle can you read this as an angle ending at P?"] [note="On the original circle, ∠BCD=∠BTD. Because P lies on TD, this gives ∠BKP=∠BTP. Hence T belongs to the circle through B,K,P."]
@view second [layers=main,-pair,ray,-left,right,-links,-goal] [ask="Now LQ ∥ BD. What does the same argument with ∠CLQ show?"] [note="We get ∠CLQ=∠CBD=∠CTD=∠CTQ. Thus T also belongs to the circle through C,L,Q. The two smaller circles already have a common point."]
@view chords [layers=main,pair,ray,-left,-right,links,-goal] [ask="At T the two chords TP and TQ share a line. Which inscribed angles would make the tangents at T coincide?"] [note="By the tangent–chord theorem, compare ∠TBP and ∠TCQ. Since B,P,A and C,Q,A are each collinear, these are ∠TBA and ∠TCA. They agree because both stand on TA in the original circle."]
@view finish [layers=main,pair,ray,-left,-right,-links,goal] [ask="V0h tangents make the same angle with TD, hence agree. How can you tell the two circles are distinct?"] [note="A common circle would contain the three distinct collinear points B,C,K. Thus sharing the tangent at T proves tangency. The order of points along the secant did not affect the directed-angle calculation."]
# Parallels through points on a side and diagonal

O = (0, 0) [hidden]
ω = circle(O, 5) [color=gray]
A = on(ω, 52)
B = on(ω, 183)
C = on(ω, 241)
D = on(ω, 283)
q = polygon(A, B, C, D)
P = on(segment(A, B), 27/50)
a = segment(A, C)
b = segment(D, P)
Q = intersect(a, b)
l = ray(C, B) [color=gray]
K = intersect(parallel(P, line(C, D)), l)
L = intersect(parallel(Q, line(B, D)), l)
s_1 = segment(P, K) [color=teal]
s_2 = segment(Q, L) [color=blue]
s_3 = segment(B, D) [color=blue, dash=dashed]
u = circumcircle(B, K, P) [color=teal, layers=pair]
v = circumcircle(C, L, Q) [color=blue, layers=pair]

T = intersect(line(D, P), ω, other(D)) [color=orange, layers=ray]
tp = segment(T, P) [color=orange, layers=ray]

left0 = circumcircle(B, K, P) [color=teal, layers=left]
tb = segment(T, B) [color=teal, layers=left]
claim on(T, u)

right0 = circumcircle(C, L, Q) [color=blue, layers=right]
tc = segment(T, C) [color=blue, layers=right]
claim on(T, v)

bt = segment(B, T) [color=teal, layers=links]
ct = segment(C, T) [color=blue, layers=links]
ta = segment(T, A) [color=orange, layers=links]

g = tangent(T, u) [color=purple, layers=goal]
claim tangent(g, v)
claim tangent(u, v)
