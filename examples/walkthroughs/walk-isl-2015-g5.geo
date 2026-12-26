@version 2
@writeup "## ISL 2015 G5\n\nLet $ABC$ be a triangle with $CA\\ne CB$. Let $D$, $F$, and $G$ be the midpoints of the sides $AB$, $AC$, and $BC$, respectively. A circle $\\Gamma$ passing through $C$ and tangent to $AB$ at $D$ meets the segments $AF$ and $BG$ at $H$ and $I$, respectively. The points $H'$ and $I'$ are symmetric to $H$ and $I$ about $F$ and $G$, respectively. The line $H'I'$ meets $CD$ and $FG$ at $Q$ and $M$, respectively. The line $CM$ meets $\\Gamma$ again at $P$.\n\nProve that $CQ=QP$.\n"
@title "ISL 2015 G5 · Finding the two tangents behind a midpoint line"
@layer radii [visible=false]
@layer base [visible=false]
@layer tangent [visible=false]
@layer median [visible=false]
@layer heights [visible=false]
@layer named [visible=false]
@layer centre [visible=false]
@view goal [layers=main,-radii,-base,-tangent,-median,-heights,-named,-centre] [ask="Let O be the centre of Γ. Since C and P lie on Γ, what perpendicular would be enough to show CQ = QP?"] [note="We need Q on the perpendicular bisector of CP. Since C, M, P lie on one line, it will suffice to get a perpendicular from Q to CM through O. Look for an orthocentre using CD and a tangent at C."]
@view power [layers=main,radii,-base,-tangent,-median,-heights,-named,centre] [ask="We need OQ ⟂ CM. Take AD = BD = 1. What do tangency and reflection give for CH′ · CA and CI′ · CB?"] [note="By power at A and B, AH · AC = BI · BC = 1. Reflection gives CH′ = AH and CI′ = BI. Thus both products are 1. In particular AH′/H′C = CA² − 1, and BI′/I′C = CB² − 1."]
@view base [layers=main,-radii,base,-tangent,-median,-heights,-named,centre] [ask="Both products are 1. Take D = (0,0), B = (1,0), C = (x,y), s = CD². For Y = H′I′ ∩ AB, what is AY/YB by Menelaus?"] [note="Since A = (−1,0), AH′/H′C = s + 2x and BI′/I′C = s − 2x. They are positive and unequal since CA ≠ CB, so H′I′ meets AB outside the segment. Menelaus gives AY/YB = (s + 2x)/(s − 2x), hence Y = (s/(2x),0)."]
@view tangents [layers=main,-radii,base,tangent,-median,-heights,-named,centre] [ask="Y = (s/(2x),0) gives YC² = YD². Let T bisect CD. What is the line through O, T and Y, and why is CY a tangent?"] [note="O and Y are equidistant from C and D, so OTY is the perpendicular bisector of CD. Reflection across it sends the tangent YD to YC. Thus CY ⟂ OC. It remains to find a second altitude using CY."]
@view median [layers=main,-radii,base,tangent,median,-heights,named,centre] [ask="CY ⟂ OC. Put V = MT ∩ CY and N = CM ∩ TY. Since MT ∥ DY, why does Ceva in CTY give TQ/QC = TN/NY?"] [note="T bisects CD, so V bisects CY. Since H′ and I′ lie on CF and CG with at least one off FG, Q lies strictly between C and T. Thus YQ and TV meet inside CTY at M, giving N inside TY. Ceva now gives (TQ/QC)(CV/VY)(YN/NT) = 1."]
@view parallel [layers=main,-radii,base,tangent,-median,heights,named,centre] [ask="TQ/QC = TN/NY gives QN ∥ CY. What role does Q now play in triangle OCN?"] [note="Since T and Y have abscissas of the same sign, N differs from O. Now QN is perpendicular to OC by tangency, and CQ lies on CD, perpendicular to ON. Thus Q is the orthocentre, and the third altitude gives OQ ⟂ CN."]
@view check [layers=main,radii,-base,-tangent,-median,heights,named,centre] [ask="Since CN is the line CP, Q lies on its perpendicular bisector and CQ = QP. Where did we use CA ≠ CB?"] [note="It guaranteed x ≠ 0, making Y finite. From there the midpoint and altitude argument uses a pair of tangents and the parallel through the midpoint of CD."]
# Contact at the midpoint of a side

A = (-4, 0)
B = (4, 0)
C = (2.6, 6.65)
abc = polygon(A, B, C)
D = midpoint(A, B)
F = midpoint(A, C)
G = midpoint(B, C)
Γ = circle(intersect(perp_bisector(C, D), perp(D, line(A, B))), C) [color=blue, label="Γ"]
H = intersect(line(A, C), Γ, other(C))
I = intersect(line(B, C), Γ, other(C))
H' = reflect(H, F)
I' = reflect(I, G) [label_angle=210, label_dist=7]
u = line(H', I') [color=teal]
Q = intersect(u, line(C, D)) [label_angle=15, label_dist=17]
M = intersect(u, line(F, G))
P = intersect(line(C, M), Γ, other(C))
m = line(F, G) [color=gray]
s_1 = segment(C, D) [color=purple]
s_2 = segment(Q, P) [color=purple]
s_3 = segment(C, P) [color=purple]

O = center(Γ) [layers=centre]
T = midpoint(C, D) [layers=centre]
N = intersect(line(C, M), line(O, T)) [layers=named]

oc = segment(O, C) [color=orange, layers=radii]
op = segment(O, P) [color=orange, layers=radii]

Y = intersect(u, line(A, B)) [layers=base]
yd = segment(Y, D) [color=orange, layers=base]

yc = segment(Y, C) [color=orange, layers=tangent]
oy = segment(O, Y) [color=purple, layers=tangent]
rt = mark_right(O, T, D) [layers=tangent]

V = intersect(m, line(C, Y)) [layers=median]
cn = segment(C, N) [color=teal, layers=median]
tv = segment(T, V) [color=teal, layers=median]

ot = segment(O, N) [color=purple, layers=heights]
ocn = segment(C, N) [color=teal, layers=heights]
qn = segment(Q, N) [color=orange, layers=heights]
co = segment(C, O) [color=orange, layers=heights]
oq = line(O, Q) [color=purple, layers=heights]
