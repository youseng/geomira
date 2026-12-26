@version 2
@writeup "## IMO 2014 P4\n\nPoints $P$ and $Q$ lie on side $BC$ of acute-angled triangle $ABC$ so that $\\angle PAB = \\angle BCA$ and $\\angle CAQ = \\angle ABC$. Points $M$ and $N$ lie on lines $AP$ and $AQ$, respectively, such that $P$ is the midpoint of $AM$, and $Q$ is the midpoint of $AN$. Prove that lines $BM$ and $CN$ intersect on the circumcircle of triangle $ABC$.\n"
@title "IMO 2014 P4 · Use the equal halves in a second similarity"
@layer first [visible=false]
@layer second [visible=false]
@layer cross [visible=false]
@layer goal [visible=false]
@view read [layers=main,-first,-second,-cross,-goal] [ask="Before looking at M and N, which two small triangles above BC contain copies of the base angles?"] [note="Call ∠ABC = β and ∠ACB = γ. In ABP the angles at A,B are γ,β. In CAQ the angles at C,A are γ,β. Matching the vertices in this order is crucial."]
@view match [layers=main,first,-second,-cross,-goal] [ask="From ABP ∼ CAQ, write a ratio using BP and AP. Can you move the same ratio to the other side of BC?"] [note="Take M and N on the rays other than A, as in the diagram, so P and Q are the respective midpoints. BP/AP = AQ/QC. Replace AP by PM and AQ by QN using the midpoint conditions. We get BP/PM = NQ/QC. Identify the included angle on each side of this relation."]
@view repeat [layers=main,-first,second,-cross,-goal] [ask="Why do ∠BPM and ∠NQC both equal β + γ? Which two triangles now match by SAS?"] [note="Both are exterior angles of the first pair. Therefore BPM ∼ NQC. In particular ∠BMP = ∠NCQ. One of these is at a vertex of ABC and the other is on a line in the conclusion."]
@view cross [layers=main,-first,second,cross,-goal] [ask="Call the intersection S. Which two angles give BSC ∼ BPM? Be careful about which side of BC contains S."] [note="The two triangles share the angle at B, and ∠BCS = ∠NCQ = ∠BMP. For the order, BP = AB²/BC and CQ = AC²/BC by similarity to ABC. Acuteness gives BP + CQ > BC, so P lies farther right than Q with B at the left. Reflecting A in P and Q reverses the endpoint order across BM and CN. Thus their segments cross below BC."]
@view finish [layers=main,-first,-second,cross,goal] [ask="∠BSC = ∠BPM = β + γ. Why is a supplementary angle the right test here?"] [note="S and A lie on opposite sides of BC, so their ordinary angles subtending BC must sum to 180°. They do since ∠BAC = 180° − β − γ. Ask which step needed both midpoint equalities rather than just the angle data."]
# Two extended cevians and two midpoints

A = (-1, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P on segment BC such that angle PAB = angle ACB, closest to B
Q on segment BC such that angle QAC = angle CBA, closest to C
M = reflect(A, P)
N = reflect(A, Q)
s_1 = segment(A, M) [color=gray]
s_2 = segment(A, N) [color=gray]
x = line(B, M) [color=teal]
y = line(C, N) [color=teal]
w = circumcircle(A, B, C) [color=blue, layers=goal]

upper = polygon(A, B, P) [color=orange, layers=first]
upper2 = polygon(C, A, Q) [color=purple, layers=first]
ap = mark_segment(A, P) [color=orange, layers=first]
aq = mark_segment(A, Q, 2) [color=purple, layers=first]

below = polygon(B, P, M) [color=orange, layers=second]
below2 = polygon(N, Q, C) [color=purple, layers=second]
pm = mark_segment(P, M) [color=orange, layers=second]
qn = mark_segment(Q, N, 2) [color=purple, layers=second]

S = intersect(x, y) [color=red, layers=cross]
bsc = polygon(B, S, C) [color=teal, layers=cross]

asa = mark_angle(B, A, C) [color=orange, layers=goal]
ass = mark_angle(B, S, C) [color=purple, layers=goal]

claim on(S, w)
