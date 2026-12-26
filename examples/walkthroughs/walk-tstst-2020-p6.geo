@version 2
@writeup "## USA TSTST 2020 P6\n\nLet $A, B, C, D$ be four points such that no three are collinear and $D$ is not the orthocenter of triangle $ABC$. Let $P, Q, R$ be the orthocenters of $\\triangle BCD, \\triangle CAD$, $\\triangle ABD$, respectively. Suppose that lines $AP, BQ, CR$ are pairwise distinct and are concurrent. Show that the four points $A, B, C, D$ lie on a circle.\n"
@title "USA TSTST 2020 P6 · Turn three concurrent lines into a half-turn"
@layer joins [visible=true]
@layer first [visible=false]
@layer others [visible=false]
@layer project [visible=false]
@layer circle [visible=false]
@view read [layers=main,joins,-first,-others,-project,-circle] [ask="Let T be the common point and take it as the origin. What does the line CD tell us about AQ and BP?"] [note="The orthocentres give (Q−A)·(D−C)=(P−B)·(D−C)=0. In particular Q−A and P−B are linearly dependent. We use this vector statement so even an altitude of zero length causes no issue."]
@view parallel [layers=main,joins,first,-others,-project,-circle] [ask="Since Q−A and P−B are dependent, could T be A? Remember that AP,BQ,CR are distinct."] [note="If T=A, then P−B cannot be parallel to BQ since P lies on AP away from A. As Q−A lies along BQ this forces Q=A. Similarly R=A. The two orthocentre conditions would give AC⊥AD and AB⊥AD, contradicting noncollinearity. Likewise T differs from B,C."]
@view vectors [layers=main,joins,first,others,-project,-circle] [ask="Write P=xA, Q=yB, R=zC with T as origin. In the basis A,B what determinant expresses the dependence just found?"] [note="A and B are independent because the lines are distinct. The columns (−1,y) and (x,−1) represent Q−A and P−B. Their determinant gives xy=1. The same reasoning using DA and DB gives yz=zx=1."]
@view turn [layers=main,joins,-first,-others,-project,-circle] [ask="Thus xy=yz=zx=1. Which common sign is possible? How are A,B,C related to P,Q,R?"] [note="All three scalars agree and are ±1. The positive choice would give P=A,Q=B,R=C and make D the orthocentre of ABC. Thus all are −1. The concurrency point T is the common midpoint."]
@view centre [layers=main,joins,-first,-others,project,-circle] [ask="Put O=(A+B+C+D)/2 in our coordinates. If M is the midpoint of BC, why is OM perpendicular to BC?"] [note="We have O−M=(A+D)/2=(D−P)/2, perpendicular to BC by the orthocentre condition on P. Thus OB=OC, also if O=M. Similarly O lies on the perpendicular bisectors of CA and AB."]
@view finish [layers=main,-joins,-first,-others,project,circle] [ask="We have OA=OB=OC. Which other altitude through P shows OD=OC and completes the cyclicity proof?"] [note="The vector from the midpoint of CD to O is (A+B)/2=(B−P)/2, perpendicular to CD. Hence OD=OC and O is a common circumcentre."]
# Three concurrent lines through orthocenters
# Source: https://web.evanchen.cc/exams/TSTST-2020.pdf

A = (-2.6, 4.2) [label_angle=128, label_dist=19]
B = (-4, 0) [label_angle=185, label_dist=20]
C = (4, 0)
D = (3.2, 3.6)
q = polygon(A, B, C, D)
ac = segment(A, C) [color=gray]
bd = segment(B, D) [color=gray]
H = orthocenter(A, B, C) [hidden]
P = orthocenter(B, C, D)
Q = orthocenter(C, A, D)
R = orthocenter(A, B, D)
ap = segment(A, P) [color=teal, layers=joins]
bq = segment(B, Q) [color=teal, layers=joins]
cr = segment(C, R) [color=teal, layers=joins]
T = intersect(line(A, P), line(B, Q)) [color=orange]

aq = segment(A, Q) [color=orange, layers=first]
bp = segment(B, P) [color=orange, layers=first]
claim parallel(aq, bp)

br = segment(B, R) [color=blue, layers=others]
cq = segment(C, Q) [color=blue, layers=others]
cp = segment(C, P) [color=purple, layers=others]
ar = segment(A, R) [color=purple, layers=others]
claim parallel(br, cq)
claim parallel(cp, ar)
claim AT = TP
claim BT = TQ
claim CT = TR

M = midpoint(B, C) [color=purple, layers=project]
O = translate(M, T, midpoint(A, D)) [color=orange, layers=project]
om = segment(O, M) [color=orange, layers=project]
dp = segment(D, P) [color=orange, layers=project]
claim parallel(om, dp)

u = circle(O, A) [color=purple, layers=circle]
cdm = segment(O, midpoint(C, D)) [color=orange, layers=circle]
pb = segment(P, B) [color=orange, layers=circle]
claim on(B, u)
claim on(C, u)
claim on(D, u)
