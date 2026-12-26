@version 2
@writeup "## USAMO 2016 P3\n\nLet $\\triangle ABC$ be an acute triangle, and let $I_B$, $I_C$, and $O$ denote its $B$-excenter, $C$-excenter, and circumcenter, respectively. Points $E$ and $Y$ are selected on $\\overline{AC}$ such that $\\angle ABY = \\angle CBY$ and $\\overline{BE}\\perp\\overline{AC}$. Similarly, points $F$ and $Z$ are selected on $\\overline{AB}$ such that $\\angle ACZ = \\angle BCZ$ and $\\overline{CF}\\perp\\overline{AB}$.\n\nLines $\\overleftrightarrow{I_BF}$ and $\\overleftrightarrow{I_CE}$ meet at $P$. Prove that $\\overline{PO}$ and $\\overline{YZ}$ are perpendicular.\n"
@title "USAMO 2016 P3 · Coordinates along the two angle bisectors"
@layer axes [visible=false]
@layer radii [visible=false]
@layer feet [visible=false]
@layer triangle1 [visible=false]
@layer result [visible=false]
@view start [layers=main,-axes,-radii,-feet,-triangle1,-result] [ask="Put A at the origin, with AI along the positive vertical axis. Let s,t be sine and cosine of half ∠A. How do we place B,C?"] [note="Use a,b,c for BC,CA,AB and T = a+b+c. Then B = c(−s,t), C = b(s,t). The circle centered at O through A satisfies |X|² = 2O·X. Substitution of B,C gives O = ((b−c)/(4s),(b+c)/(4t))."]
@view target [layers=main,axes,-radii,-feet,-triangle1,-result] [ask="What direction does YZ have? Apply the angle bisector theorem before finding P."] [note="AY = bc/(a+c) and AZ = bc/(a+b). Thus Y−Z is bc/[(a+c)(a+b)] times v = (s(2a+b+c),t(b−c)). We need P·v = O·v, and the expression for O gives O·v = (b−c)T/2. This single scalar will be easier to match than both coordinates."]
@view excenters [layers=main,axes,radii,-feet,-triangle1,-result] [ask="Set I_B = (p,0), I_C = (−q,0). What are p and q from the signed side-length weights of the excenters?"] [note="For I_B use (aA−bB+cC)/(a−b+c) from signed area ratios, since the absolute distances to the three lines agree. Thus p = 2bcs/(a−b+c) = (a+b−c)/(2s), using a²−(b−c)² = 4bcs². Similarly q = (a−b+c)/(2s). Hence pq = bc, p+q = a/s and p−q = (b−c)/s."]
@view feet [layers=main,-axes,-radii,feet,-triangle1,-result] [ask="Write h = cos∠A. Project onto AB and AC to find F and E. If P = (x,ht r), which two equations determine it?"] [note="The feet are F = bh(−s,t) and E = ch(s,t). Since P lies on I_BF and I_CE, linear interpolation by height gives x = p−(p/b+hs)r and x = −q+(q/c+hs)r. Acuteness gives h > 0."]
@view solve [layers=main,axes,-radii,feet,-triangle1,-result] [ask="Put g = s(p/b+q/c+2hs). Show r = a/g and simplify x using pq = bc."] [note="Equating the two expressions gives r = s(p+q)/g = a/g. Eliminating r instead gives x = s[pq(1/c−1/b)+hs(p−q)]/g = 2st²(b−c)/g. To compare P·v with O·v, it remains to arrange g using the same denominator T."]
@view simplify [layers=main,-axes,-radii,feet,triangle1,-result] [ask="Use (b+c)²−a² = 4bct² and h = 1−2s² to simplify g."] [note="Expand g = [a(b+c)−(b−c)²]/(2bc)+2hs². Replace (b−c)² by a²−4bcs². This gives a(b+c−a)/(2bc)+2s²(1+h) = 2t²(a/T+2s²)."]
@view finish [layers=main,axes,-radii,-feet,-triangle1,result] [ask="Now P = (2st²(b−c),aht)/g. Dot with v = (s(a+T),t(b−c)). What cancels?"] [note="We get P·v = (b−c)t²[2s²(a+T)+ah]/g. Since 2s²+h = 1 the bracket equals a+2s²T. Cancelling against g gives (b−c)T/2, exactly O·v. Thus (P−O)·v = 0 and PO ⟂ YZ."]
# Two excenters, altitude feet and angle bisectors
# Source: https://artofproblemsolving.com/community/c5h1230491p6213572

A = (-2, 4.25)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I_B = excenter(B, C, A)
I_C = excenter(C, A, B)
O = circumcenter(A, B, C)
E = foot(B, A, C) [label_angle=290, label_dist=17]
Y = intersect(bisector(A, B, C), segment(A, C))
F = foot(C, A, B)
Z = intersect(bisector(A, C, B), segment(A, B))
be = segment(B, E) [color=gray, dash=dashed]
cf = segment(C, F) [color=gray, dash=dashed]
by = segment(B, Y) [color=gray]
cz = segment(C, Z) [color=gray]
l = segment(I_B, F) [color=teal]
m = line(I_C, E) [color=teal]
P = intersect(l, m)
po = segment(P, O) [color=purple, layers=result]
yz = segment(Y, Z) [color=purple]
a = mark_right(B, E, C)
b = mark_right(C, F, A)

vert = bisector(B, A, C) [color=orange, dash=dashed, layers=axes]
horiz = line(I_B, I_C) [color=orange, dash=dashed, layers=axes]

oc = segment(O, C) [color=orange, layers=radii]
ob = segment(O, B) [color=orange, layers=radii]

af = segment(A, F) [color=blue, width=2, layers=feet]
ae = segment(A, E) [color=teal, width=2, layers=feet]
pc = line(P, I_C) [color=purple, layers=feet]
pb = line(P, I_B) [color=purple, layers=feet]

h1 = segment(P, foot(P, line(I_B, I_C))) [color=orange, layers=triangle1]

po1 = line(P, O) [color=purple, layers=result]
yz1 = line(Y, Z) [color=purple, layers=result]
