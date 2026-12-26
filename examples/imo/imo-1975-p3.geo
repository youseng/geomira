@version 2
@writeup "## IMO 1975 P3\n\nOn the sides of an arbitrary triangle $ABC$, triangles $ABR,BCP,CAQ$ are constructed externally with $\\angle CBP=\\angle CAQ=45^\\circ$, $\\angle BCP=\\angle ACQ=30^\\circ$, $\\angle ABR=\\angle BAR=15^\\circ$. Prove that $\\angle QRP=90^\\circ$ and $QR=RP$.\n"
@title "IMO 1975 P3"
# Three triangles erected externally on the sides

A = (-4, -1)
B = (4, -1)
C = (0.6, 5)
abc = polygon(A, B, C)
u = sin(30)/sin(105)
v = sin(45)/sin(105)
r = dist(A, B)/(2*cos(15))
R = intersect(circle(A, r), circle(B, r), opposite_side(C, line(A, B)))
P = intersect(circle(B, u*dist(B, C)), circle(C, v*dist(B, C)), opposite_side(A, line(B, C)))
Q = intersect(circle(A, u*dist(A, C)), circle(C, v*dist(A, C)), opposite_side(B, line(C, A)))
p_1 = polygon(A, B, R) [color=teal]
p_2 = polygon(B, C, P) [color=teal]
p_3 = polygon(C, A, Q) [color=teal]
m_1 = mark_angle(C, B, P) [label="45°", label_dist=31]
m_2 = mark_angle(C, A, Q) [label="45°", label_dist=31]
m_3 = mark_angle(B, C, P) [label="30°", label_dist=42]
m_4 = mark_angle(A, C, Q) [label="30°", label_dist=42]
m_5 = mark_angle(A, B, R) [label="15°", label_dist=59]
m_6 = mark_angle(B, A, R) [label="15°", label_dist=59]
rq = segment(R, Q) [color=purple, width=2]
rp = segment(R, P) [color=purple, width=2]

claim ∠QRP = 90°
claim QR = RP
