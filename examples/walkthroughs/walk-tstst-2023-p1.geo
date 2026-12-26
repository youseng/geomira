@version 2
@writeup "## USA TSTST 2023 P1\n\nLet $ABC$ be a triangle with centroid $G$. Points $R$ and $S$ are chosen on rays $GB$ and $GC$, respectively, such that\n\n$$\n\\angle ABS=\\angle ACR=180^\\circ-\\angle BGC.\n$$\n\nProve that $\\angle R A S+\\angle B A C=\\angle B G C$.\n"
@title "USA TSTST 2023 P1 · Recover two angles from the medians"
@layer r [visible=true]
@layer s [visible=true]
@layer one [visible=false]
@layer two [visible=false]
@layer center [visible=false]
@view read [layers=main,r,s,-one,-two,-center] [ask="Which point on AC would put ∠ACR in a triangle containing the supplement of ∠BGC?"] [note="Use M, the midpoint of AC. G is the centroid, so M,G,B lie in order. Since R lies along GB, both G and R are on the same ray from M. Then ∠CGM=180°−∠BGC=∠MCR."]
@view first [layers=main,r,-s,one,-two,-center] [ask="Triangles MGC and MCR are similar. What product along the median equals MA²?"] [note="They have the same angle at M and ∠MGC=∠MCR. Thus MG/MC=MC/MR, so MG·MR=MC²=MA². We can now replace the C-based pair by an A-based pair."]
@view invert [layers=main,r,-s,one,-two,center] [ask="MG·MR=MA² gives another similarity with vertex M. How does that transport ∠RAC to G?"] [note="MR/MA=MA/MG and the included angles agree, so MRA and MAG are similar in that order. Therefore ∠RAC=∠RAM=∠AGM."]
@view mirror [layers=main,-r,s,-one,two,center] [ask="Thus ∠RAC=∠AGM. For N the midpoint of AB, what is the counterpart of ∠BAS at G?"] [note="The same comparison gives NGB similar to NBS, then NG·NS=NB²=NA². From NSA similar to NAG we obtain ∠BAS=∠AGN."]
@view sum [layers=main,r,s,one,two,center] [ask="The sum ∠RAC+∠BAS is ∠MGN=∠BGC. How does subtracting ∠BAC leave ∠RAS even when R is outside ABC?"] [note="G lies between A and BC on the third median, with GA inside ∠MGN. Also ∠BGC>∠BAC since G is inside ABC. Measure from AB towards AC. The bearings of AR and AS are ∠BAC−∠RAC and ∠BAS, since R and B are on the same side of AC, and S and C on the same side of AB. Their difference is positive and less than 180°, so ∠RAS=∠BGC−∠BAC."]
# Equal angles and two rays from the centroid
# Source: https://web.evanchen.cc/exams/TSTST-2023.pdf

A = (-1.5, 6.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
G = centroid(A, B, C)
θ = 180-angle(B, G, C)
R = intersect(ray(G, B), rotate(line(C, A), C, θ))
S = intersect(ray(G, C), rotate(line(B, A), B, -θ))
gr = segment(G, R) [color=gray]
gc = segment(G, C) [color=gray]
ar = segment(A, R) [color=blue, layers=r]
as = segment(A, S) [color=blue, layers=s]
bs = segment(B, S) [color=teal, layers=s]
cr = segment(C, R) [color=teal, layers=r]
m = mark_angle(A, B, S) [color=teal, layers=s]
n = mark_angle(A, C, R) [color=teal, layers=r]

M = midpoint(A, C) [color=orange, layers=one]
mb = segment(M, B) [color=orange, layers=one]
mgc = segment(G, C) [color=orange, layers=one]
claim collinear(M, G, R)
claim MA = MC

N = midpoint(A, B) [color=teal, layers=two]
nc = segment(N, C) [color=teal, layers=two]
ngb = segment(G, B) [color=teal, layers=two]
claim collinear(N, G, S)
claim NA = NB

ag = segment(A, G) [color=purple, layers=center]
