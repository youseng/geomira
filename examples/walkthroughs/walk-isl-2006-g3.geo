@version 2
@writeup "## ISL 2006 G3\n\nLet $ABCDE$ be a convex pentagon such that $\\angle BAC=\\angle CAD=\\angle DAE$ and $\\angle ABC=\\angle ACD=\\angle ADE$. The diagonals $BD$ and $CE$ meet at $P$.\n\nProve that the line $AP$ bisects the side $CD$.\n"
@title "ISL 2006 G3 · Rotate three little triangles"
@layer sides [visible=false]
@layer cuts [visible=false]
@layer strip [visible=false]
@layer median [visible=false]
@view sequence [layers=main,-sides,-cuts,-strip,-median] [ask="The two strings of equal angles involve three triangles. Name them in corresponding vertex order."] [note="Triangles ABC, ACD, ADE are directly similar by AA. Each has its first vertex at A. What stays the same when passing from one triangle to the next?"]
@view map [layers=main,sides,-cuts,-strip,-median] [ask="A single turn and scale about A takes B to C, C to D and D to E. Where does line BD go?"] [note="The turn is ∠BAC and the scale factor is AC/AB = AD/AC = AE/AD. Line BD maps to CE. We want the median of ACD, so mark the points where these two lines cut sides AC and AD."]
@view cross [layers=main,-sides,cuts,-strip,-median] [ask="Write Q = BD ∩ AC and R = CE ∩ AD. Where is the image of Q? What two side ratios does this identify?"] [note="BD goes to CE and AC goes to AD, so Q goes to R. Also C goes to D. Hence AQ/QC = AR/RD. This also means QR is parallel to CD."]
@view cevian [layers=main,-sides,cuts,strip,-median] [ask="With ACD in focus, which two cevians already pass through P? What would their intersection tell you about AP?"] [note="The lines DQ and CR meet at P. Extend AP to M on CD. Ceva gives (AQ/QC)(CM/MD)(DR/RA) = 1."]
@view cancel [layers=main,-sides,cuts,strip,median] [ask="The outer factors cancel, giving CM = MD. If the two divisions on AC and AD were unequal, how would M move?"] [note="The general identity is CM/MD = (AR/RD)/(AQ/QC). Increasing AR/RD while keeping Q fixed moves M towards D. This explains why the matching ratios select the midpoint."]
# Three equal angles at a pentagon vertex

A = (0, 0)
B = (5, 0)
C = (5, 3)
D = spiral(C, A, B, A, C)
E = spiral(D, A, B, A, C)
q = polygon(A, B, C, D, E)
s_1 = segment(A, C) [color=gray]
s_2 = segment(A, D) [color=gray]
P = intersect(line(B, D), line(C, E)) [label_angle=225]
s_3 = segment(B, D) [color=teal]
s_4 = segment(C, E) [color=teal]
m = line(A, P) [color=purple, layers=median]

ab = segment(A, B) [color=orange, layers=sides]
ac = segment(A, C) [color=orange, layers=sides]
ad = segment(A, D) [color=orange, layers=sides]
ae = segment(A, E) [color=orange, layers=sides]

Q = intersect(line(B, D), line(A, C)) [color=purple, layers=cuts]
R = intersect(line(C, E), line(A, D)) [color=purple, layers=cuts]

qr = segment(Q, R) [color=orange, layers=strip]

M = intersect(m, line(C, D)) [color=purple, layers=median]

claim parallel(QR, CD)
claim CM = MD
