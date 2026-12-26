@version 2
@writeup "## IMO 2019 P6\n\nLet $I$ be the incentre of acute triangle $ABC$ with $AB \\ne AC$. The incircle $\\omega$ of $ABC$ is tangent to sides $BC$, $CA$, and $AB$ at $D$, $E$, and $F$, respectively. The line through $D$ perpendicular to $EF$ meets $\\omega$ again at $R$. Line $AR$ meets $\\omega$ again at $P$. The circumcircles of triangles $PCE$ and $PBF$ meet again at $Q$.\n\nProve that lines $DI$ and $PQ$ meet on the line through $A$ perpendicular to $AI$.\n"
@title "IMO 2019 P6 · Finding the radical axis with one circle parameter"
@layer axes [visible=false]
@layer slopes [visible=false]
@layer reflected [visible=false]
@layer touch [visible=false]
@layer chord [visible=false]
@layer axis [visible=false]
@layer finish [visible=false]
@view slope [layers=main,-axes,-slopes,-reflected,-touch,-chord,-axis,-finish] [ask="PQ is a radical axis. Set I = (0,0), radius 1, A = (a,0). How can a slope t from W = (−1,0) describe a point X(t) on ω?"] [note="Use y = t(x + 1) in x² + y² = 1. Removing W gives X(t) = (1 − t², 2t)/(1 + t²). Choose positive y toward E, so E = X(e), F = X(−e), 0 < e < 1. Put D = X(d). D cannot equal W since AB ≠ AC, or (1,0) since A is inside the half-plane bounded by BC that contains I."]
@view chord [layers=main,axes,slopes,-reflected,-touch,-chord,-axis,-finish] [ask="For X(t) = (1 − t², 2t)/(1 + t²), check the chord equation L(s,t) = (1 − st)x + (s + t)y − 1 − st = 0. What if s = t?"] [note="Substituting X(s) and X(t) gives zero. At s = t we get X(t)·(x,y) = 1 after division by 1 + t², the tangent. Thus A on the tangent at E gives a = (1 + e²)/(1 − e²). Every chord through A with finite parameters has product (a − 1)/(a + 1) = e²."]
@view product [layers=main,axes,-slopes,reflected,-touch,-chord,-axis,-finish] [ask="Let E = X(e), D = X(d). On chords through A, st = (a − 1)/(a + 1) = e². DR ∥ IA gives R = X(1/d). What is p for P?"] [note="DR ∥ IA because both are perpendicular to EF. Changing the sign of the x-coordinate of X(d) gives X(1/d). Since AR passes through P, we have p = e²d. This relation will simplify both circle equations at once."]
@view tangent [layers=main,-axes,-slopes,-reflected,touch,-chord,-axis,-finish] [ask="With p = e²d, set S = E or F with parameter s = e or −e. Where do the tangents at S and D meet?"] [note="The meeting point T is C for s = e and B for s = −e. Solving L(s,s) = L(d,d) = 0 gives T = (1 − sd, s + d)/(1 + sd). The sides meet at finite vertices, so 1 ± ed ≠ 0."]
@view pencil [layers=main,-axes,-slopes,-reflected,touch,chord,-axis,-finish] [ask="T = (1 − sd, s + d)/(1 + sd). Why does the circle PST have equation U = kL(s,p) for U = x² + y² − 1? Find k."] [note="The equation has equal quadratic coefficients and vanishes at P and S. At T we have U(T) = (s − d)²/(1 + sd)² and L(s,p)(T) = (s − p)(s − d)/(1 + sd). Their ratio gives k = (1 − d/s)/(1 − e²d²), since s − p = s(1 − sd). This choice includes T, determining the circle."]
@view subtract [layers=main,-axes,-slopes,-reflected,-touch,chord,axis,-finish] [ask="The two equations are (1 − e²d²)U = (1 − d/s)L(s,p), for s = ±e. Subtract them. What line remains?"] [note="Write L(s,p) = x + py − 1 + s(y − px − p). Equating the two right sides gives e²(y − px − p) = d(x + py − 1). With p = e²d this is e²(1 − d²)y = d((1 + e⁴)x − (1 − e⁴)). Both P and Q satisfy it."]
@view solve [layers=main,axes,-slopes,-reflected,-touch,-chord,axis,-finish] [ask="On PQ, e²(1 − d²)y = d((1 + e⁴)x − (1 − e⁴)). Insert (1 − d²)y = 2dx from DI. What x-coordinate results?"] [note="We obtain d(1 − e²)²x = d(1 − e⁴), so x = (1 + e²)/(1 − e²) = a. Here d ≠ 0. Also 1 − d² ≠ 0, since otherwise IA would be parallel to BC, impossible for the internal bisector. Thus the intersection exists and is unique."]
@view check [layers=main,axes,-slopes,-reflected,-touch,-chord,axis,finish] [ask="The intersection has x = a, so it lies on the line through A perpendicular to AI. Why did subtracting circles simplify the task?"] [note="Both circles use the same quadratic U because each shares a chord with the incircle. Subtraction cancels it. Pairing the two contact parameters e and −e then leaves a linear equation without any coordinates for Q."]
# The incentre and a perpendicular

A = (11/5, 9/2)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=blue, label="ω", label_angle=40, label_dist=11]
D = foot(I, B, C)
E = foot(I, C, A)
F = foot(I, A, B)
ef = segment(E, F) [color=gray]
R = intersect(perp(D, line(E, F)), ω, other(D)) [label_angle=120, label_dist=10]
P = intersect(line(A, R), ω, other(R))
dr = segment(D, R) [color=gray]
ap = segment(A, P) [color=gray]
u = circumcircle(P, C, E) [color=teal]
v = circumcircle(P, B, F) [color=teal]
Q = intersect(u, v, other(P))
i = line(D, I) [color=purple, layers=axis]
p = line(P, Q) [color=purple, layers=axis]
h = perp(A, line(A, I)) [color=purple, layers=finish]

W = intersect(line(A, I), ω, far_from(A)) [layers=axes]
ax = line(I, A) [color=gray, dash=dashed, layers=axes]
ay = perp(I, ax) [color=gray, dash=dashed, layers=axes]

we = segment(W, E) [color=blue, layers=slopes]
wf = segment(W, F) [color=teal, layers=slopes]
wd = segment(W, D) [color=orange, layers=slopes]

w1 = segment(W, D) [color=orange, layers=reflected]
w2 = segment(W, R) [color=orange, layers=reflected]
w3 = segment(W, P) [color=purple, layers=reflected]

ce = segment(C, E) [color=orange, layers=touch]
dc = segment(C, D) [color=orange, layers=touch]
bf = segment(B, F) [color=orange, layers=touch]
bd = segment(B, D) [color=orange, layers=touch]

fp = segment(F, P) [color=blue, layers=chord]
ep = segment(E, P) [color=teal, layers=chord]

L = intersect(i, p) [layers=finish]
al = segment(A, L) [color=orange, layers=finish]
ia = segment(I, A) [color=teal, layers=finish]
sq = mark_right(I, A, L) [layers=finish]
