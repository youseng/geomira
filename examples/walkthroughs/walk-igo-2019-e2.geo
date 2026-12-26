@version 2
@writeup "## IGO 2019 Elementary P2\n\nAs shown in the figure, there are two rectangles $ABCD$ and $PQRD$ with the same area, and with parallel corresponding edges. Let points $N$, $M$ and $T$ be the midpoints of segments $QR$, $PC$ and $AB$, respectively. Prove that points $N,M$ and $T$ lie on the same line.\n"
@title "IGO 2019 Elementary P2 · Compare two right triangles inside the rectangles"
@layer feet [visible=false]
@layer halves [visible=false]
@layer areas [visible=false]
@layer answer [visible=false]
@view start [layers=main,-feet,-halves,-areas,-answer] [ask="T and N sit halfway up two sides. What construction moves these halfway heights onto the line PC?"] [note="Drop a perpendicular from each of T and N onto PC. It is parallel to the corresponding horizontal sides, so it meets DC or DP at a midpoint."]
@view feet [layers=main,feet,-halves,-areas,-answer] [ask="Call the feet U on DC and V on DP. What are TU and VN in terms of the rectangle widths?"] [note="TU = AD and VN = DR because corresponding edges are parallel. U and V are the midpoints of DC and DP. The only other point we need on the centre line is M, midway along CP."]
@view halves [layers=main,feet,halves,-areas,-answer] [ask="What are UM and MV? If M changes sides of D, do the same formulas still hold?"] [note="Read distances along CDP from C towards P. U,M,V occur in that order, with UM = DP/2 and MV = DC/2. For instance, translating C to D moves the midpoint of PC to that of PD by half of CD."]
@view areas [layers=main,feet,halves,areas,-answer] [ask="Equal areas give AD·DC = DR·DP. How can you turn that product into equal slopes?"] [note="Divide by 2·AD·DR. We get DP/(2AD) = DC/(2DR), precisely UM/TU = MV/VN. So the two right triangles have equal rise per unit of horizontal run."]
@view finish [layers=main,-feet,-halves,-areas,answer] [ask="Do those equal slopes put T and N on the same ray from M or on opposite rays?"] [note="U and V lie on opposite sides of M, and the rectangles extend to opposite sides of PC. Thus T,M,N are in that order on a straight line. The argument also works if the heights agree and M = D."]
# Equal-area rectangles sharing one corner

D = (0, 0) [label_angle=225]
A = (-5, 0)
C = on(ray(D, rotate(A, D, 90)), 1/2)
B = translate(A, D, C)
P = on(ray(D, reflect(C, D)), 3/2)
R = divide(D, A, -dist(D, C)/dist(D, P))
Q = translate(P, D, R)
first = polygon(A, B, C, D) [color=blue]
second = polygon(P, Q, R, D) [color=teal]
N = midpoint(Q, R)
M = midpoint(P, C)
T = midpoint(A, B)
s = segment(T, N) [color=purple, dash=dashed, layers=answer]

U = midpoint(D, C) [color=orange, layers=feet]
V = midpoint(D, P) [color=orange, layers=feet]
tu = segment(T, U) [color=orange, layers=feet]
vn = segment(V, N) [color=orange, layers=feet]

sUM = segment(U, M) [color=purple, layers=halves]
sMV = segment(M, V) [color=purple, layers=halves]

sTM = segment(T, M) [color=teal, layers=areas]
sMN = segment(M, N) [color=teal, layers=areas]

claim collinear(N, M, T)
