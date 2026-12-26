@version 2
@writeup "## USA TSTST 2018 P9\n\nShow that there is an absolute constant $c<1$ with the following property: whenever $\\mathcal{P}$ is a polygon with area 1 in the plane, one can translate it by a distance of $\\frac{1}{100}$ in some direction to obtain a polygon $\\mathcal{Q}$, for which the intersection of the interiors of $\\mathcal{P}$ and $\\mathcal{Q}$ has total area at most $c$.\n"
@title "USA TSTST 2018 P9 · Average long translations and split them into short ones"
@layer shape [visible=false]
@layer original [visible=true]
@layer short [visible=true]
@layer trial [visible=false]
@layer disk [visible=false]
@layer pair [visible=false]
@view read [layers=main,-shape,original,short,-trial,-disk,-pair] [viewport=0.59,0.48,210] [frame=370,420] [ask="Write F(v) for the overlap area with a translate by v. If every short move loses very little area, what about two moves?"] [note="Define loss L(v)=1−F(v), the area of P outside P+v. Boundaries have area zero. A point lost after two moves either disappears on the first or belongs to P+u but not P+u+v."]
@view loss [layers=main,-shape,original,-short,trial,-disk,-pair] [viewport=0.8,0.75,162] [frame=370,420] [ask="The lost area obeys L(u+v)≤L(u)+L(v). How can we force some large loss among shifts of length at most one?"] [note="The second difference set is a translate of P outside P+v, proving the bound. Now average F(w) over the unit disk of shifts. The orange copy illustrates one such shift, with no claim about its size of overlap."]
@view average [layers=main,-shape,original,-short,-trial,disk,-pair] [viewport=0.35,0.25,116] [frame=370,420] [ask="Fix x in P and choose w uniformly in the unit disk. For which w does x belong to P+w?"] [note="Exactly when w lies in x−P, a reflected translate of P with area one. The diagram uses A as origin for the disk of shifts. Intersecting with the disk gives probability at most 1/π for each fixed x."]
@view bound [layers=main,-shape,original,-short,trial,disk,-pair] [viewport=0.35,0.25,116] [frame=370,420] [ask="For each x the probability of covering it is at most 1/π. What does integrating over x say about one shift w?"] [note="Averaging the membership indicators over shifts and then integrating over P gives mean overlap at most 1/π, since P has area one. Fubini permits the interchange. Some |w|≤1 therefore has L(w)≥1−1/π."]
@view split [layers=main,-shape,-original,-short,-trial,-disk,pair] [viewport=0,0,210] [frame=370,420] [ask="Split such a w into 50 equal parts. How can each part be the sum of two vectors of length 1/100? The sketch is enlarged 50 times."] [note="Each part has length at most 2/100. It is the base vector of an isosceles triangle with legs 1/100, including the straight case. The enlarged diagram shows one pair with legs 1/2 and total vector w, using a representative w."]
@view sum [layers=main,-shape,original,-short,trial,disk,pair] [viewport=0.35,0.25,116] [frame=370,420] [ask="Now w is the sum of 100 allowed steps. What lower bound on one short-step loss follows from subadditivity?"] [note="The sum of their 100 losses is at least L(w)≥1−1/π, so some allowed vector v has L(v)≥(1−1/π)/100."]
@view check [layers=main,-shape,original,short,-trial,-disk,-pair] [viewport=0.59,0.48,210] [frame=370,420] [ask="Thus c=1−(1−1/π)/100 works. Which features of the polygon were actually used?"] [note="We only used measurable area one and invariance under translation and reflection. The argument tolerates arbitrarily long or thin polygons and gives the same absolute constant for every one."]
# Translating a unit-area polygon
# Source: https://web.evanchen.cc/exams/TSTST-2018.pdf

G = (0, 0) [layers=shape]
H = (1, 0) [layers=shape]
I = (1.37, 0.49) [layers=shape]
J = (1.13, 0.9) [layers=shape]
K = (0.53, 1.04) [layers=shape]
L = (-0.09, 0.74) [layers=shape]
k = 1/sqrt(area(G, H, I, J, K, L))
A = homothety(G, G, k) [hidden]
B = homothety(H, G, k) [hidden]
C = homothety(I, G, k) [hidden]
D = homothety(J, G, k) [hidden]
E = homothety(K, G, k) [hidden]
F = homothety(L, G, k) [hidden]
p = polygon(A, B, C, D, E, F) [color=blue, width=2, layers=original]
θ = param(0, 360, 53)
A' = rotate(divide(A, B, 1/(100*dist(A,B))), A, θ) [hidden]
B' = translate(B, A, A') [hidden]
C' = translate(C, A, A') [hidden]
D' = translate(D, A, A') [hidden]
E' = translate(E, A, A') [hidden]
F' = translate(F, A, A') [hidden]
q = polygon(A', B', C', D', E', F') [color=purple, width=2, layers=short]
name_1 = text(midpoint(A, B), "P") [color=blue, label_angle=270, label_dist=18, layers=original]
name_2 = text(midpoint(D', E'), "Q") [color=purple, label_angle=80, label_dist=18, layers=short]

R = rotate(divide(A, B, 1/(sqrt(2)*dist(A, B))), A, θ) [hidden]

p2 = polygon(R, translate(B, A, R), translate(C, A, R), translate(D, A, R), translate(E, A, R), translate(F, A, R)) [color=orange, layers=trial]
ar = segment(A, R) [color=orange, layers=trial]

origin = divide(A, B, 0) [color=teal, label="A", layers=disk]
disk = circle(A, 1) [color=teal, layers=disk]
unit = text(rotate(divide(A, B, 1/dist(A, B)), A, 210), "1") [color=teal, label_angle=210, label_dist=12, layers=disk]

S = rotate(divide(A, B, 1/(2*dist(A, B))), A, θ+45) [color=purple, label="", layers=pair]
uv = segment(A, S) [color=purple, layers=pair]
vw = segment(S, R) [color=purple, layers=pair]
sum = segment(A, R) [color=orange, layers=pair]
txt = text(midpoint(A, S), "50u") [color=purple, label_angle=180, label_dist=16, layers=pair]
txt2 = text(midpoint(S, R), "50v") [color=purple, label_angle=90, label_dist=16, layers=pair]
vec = text(midpoint(A, R), "w") [color=orange, label_angle=315, label_dist=16, layers=pair]
claim AS = SR
