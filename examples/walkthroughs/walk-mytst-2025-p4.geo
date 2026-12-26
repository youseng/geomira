@version 2
@writeup "## Malaysian IMO TST 2025 P4\n\nLet $ABC$ be a triangle, with incenter $I$ and $A$-excenter $J$. The lines $BI,CI,BJ$ and $CJ$ intersect the circumcircle of $ABC$ at $P,Q,R$ and $S$ respectively. Let $IM,JN$ be diameters in the circumcircles of triangles $IPQ$ and $JRS$ respectively.\n\nProve that $\\angle BAM+\\angle CAN=180^\\circ$.\n"
@title "Malaysian IMO TST 2025 P4 · Where does the same antipode land twice?"
@layer inside [visible=true]
@layer outside [visible=false]
@layer mirrors [visible=false]
@layer right [visible=false]
@layer axes [visible=false]
@layer antipode [visible=false]
@layer one [visible=false]
@layer two [visible=false]
@layer middle [visible=false]
@layer first [visible=false]
@layer last [visible=false]
@layer goal [visible=false]
@view start [layers=main,inside,-outside,-mirrors,-right,-axes,-antipode,-one,-two,-middle,-first,-last,-goal] [ask="P and Q are arc midpoints. Why might the chord PQ act as a mirror sending A to I?"] [note="The internal bisectors from B and C cut the opposite arcs in half. We need PA = PI and QA = QI. Test the first by comparing the two angles at the base AI, using that B, I, P are in that order."]
@view mirror [layers=main,inside,-outside,mirrors,-right,-axes,-antipode,-one,-two,-middle,-first,-last,-goal] [ask="At P’s triangle API, which two angles both equal half the sum of angles A and B?"] [note="The exterior angle PIA of AIB is (A+B)/2. Also ∠PAI = ∠PAC + ∠CAI = (B+A)/2 since arc PC is half the arc AC away from B. Hence PA = PI. The same argument gives QA = QI. Thus PQ is the perpendicular bisector of AI."]
@view outside [layers=main,inside,outside,-mirrors,right,-axes,-antipode,-one,-two,-middle,-first,-last,-goal] [ask="Why do R and S sit opposite P and Q? What happens to the two equal base angles after a quarter-turn?"] [note="BI and BJ are perpendicular, so PR is a diameter of the circumcircle. Likewise QS. The lines AR and JR are respectively perpendicular to AP and IP. The latter two have directions symmetric about AI, hence so do AR and JR. With A, I and J on one line this gives RA = RJ. Equivalently the perpendicular from R to AJ bisects AJ."]
@view second [layers=main,inside,outside,-mirrors,right,axes,-antipode,-one,-two,-middle,-first,-last,-goal] [ask="Can you find the second mirror without computing any more angles?"] [note="Repeat with Q and S to get SA = SJ. Thus RS is the perpendicular bisector of AJ, parallel to PQ. The two mirrors are exchanged by a half-turn about the circumcentre O."]
@view diameter [layers=main,inside,outside,-mirrors,-right,axes,antipode,one,-two,-middle,first,-last,-goal] [ask="Let K be the antipode of A. Where does the reflection across PQ send the entire circle ABC, and then K?"] [note="The image passes through I, P and Q, so it is μ. Antipodes stay antipodal under reflection. Thus the image of K is M. This is why a diameter occurs in the question."]
@view images [layers=main,inside,outside,-mirrors,-right,axes,antipode,-one,two,-middle,first,last,-goal] [ask="Reflect K across RS as well. Which line contains both images?"] [note="The second circle is ν = (JRS), so K reflects to N. The images M and N and the point K all lie on the perpendicular to the two mirrors through K, hence MN is parallel to AJ. We still need to locate the midpoint of MN."]
@view middle [layers=main,inside,outside,-mirrors,-right,axes,antipode,-one,-two,middle,first,last,-goal] [ask="The two mirrors have a midline through O. Why does reflecting K in that midline give the midpoint of MN?"] [note="Along their common normal each reflection sends coordinate t to 2c − t for mirror coordinate c. Averaging the images replaces c by the mean of the mirror coordinates. Since O bisects AK, this midpoint of MN has the same projection onto AJ as A. Thus MN is bisected by the perpendicular to AJ through A."]
@view angles [layers=main,-inside,outside,-mirrors,-right,-axes,-antipode,-one,-two,middle,first,last,goal] [ask="Reflect ray AM in the angle bisector AJ. Do you obtain AN or its opposite?"] [note="Reflection in the perpendicular through A sends M to N. Reflection in AJ therefore takes ray AM to the opposite ray of AN, and takes AB to AC. Ordinary ∠BAM and ∠CAN add to 180°. The opposite ray explains why the conclusion is a sum."]
# Diameters through the incenter and an excenter
# Source: https://artofproblemsolving.com/community/c4305847
# Day 2, March 4, 2025. Proposed by Ivan Chan Kai Chin.

A = (2.15, 9.3)
B = (-4, 0)
C = (4, 0) [label_angle=255, label_dist=9]
abc = polygon(A, B, C)
ω = circle(A, B, C) [color=gray]
I = incenter(A, B, C) [color=blue, layers=inside]
J = excenter(A, B, C) [color=teal, layers=outside]
P = intersect(ω, line(B, I), other(B)) [color=blue, layers=inside]
Q = intersect(ω, line(C, I), other(C)) [color=blue, layers=inside]
R = intersect(ω, line(B, J), other(B)) [color=teal, layers=outside]
S = intersect(ω, line(C, J), other(C)) [color=teal, layers=outside]
bp = segment(B, P) [color=blue, layers=inside]
cq = segment(C, Q) [color=blue, layers=inside]
rj = segment(R, J) [color=teal, layers=outside]
sj = segment(S, J) [color=teal, layers=outside]
μ = circle(I, P, Q) [color=blue, layers=one]
ν = circle(J, R, S) [color=teal, layers=two]
M = reflect(I, center(μ)) [color=blue, layers=first]
N = reflect(J, center(ν)) [color=teal, label_angle=165, label_dist=17, layers=last]
im = segment(I, M) [color=blue, dash=dashed, layers=one]
jn = segment(J, N) [color=teal, dash=dashed, layers=two]
am = segment(A, M) [color=purple, width=2, layers=goal]
an = segment(A, N) [color=purple, width=2, layers=goal]

sAI = segment(A, I) [color=orange, layers=mirrors]
sAP = segment(A, P) [color=orange, layers=mirrors]
sAQ = segment(A, Q) [color=orange, layers=mirrors]
pq1 = segment(P, Q) [color=purple, layers=mirrors]

sPR = segment(P, R) [color=orange, layers=right]
sQS = segment(Q, S) [color=orange, layers=right]
sAR = segment(A, R) [color=orange, layers=right]

pq = line(P, Q) [color=blue, dash=dashed, layers=axes]
rs = line(R, S) [color=teal, dash=dashed, layers=axes]

O = center(ω) [layers=antipode]
K = reflect(A, O) [color=orange, layers=antipode]
ak = segment(A, K) [color=orange, layers=antipode]

sKM = segment(K, M) [color=orange, layers=one]

sKN = segment(K, N) [color=orange, layers=two]

L = midpoint(M, N) [layers=middle]
mn = line(M, N) [color=gray, layers=middle]
la = segment(L, A) [color=teal, dash=dashed, layers=middle]
aj = segment(A, J) [color=orange, layers=middle]

claim ∠BAM + ∠CAN = 180°
claim PA = PI
claim RA = RJ
claim collinear(M, K, N)
claim AM = AN
