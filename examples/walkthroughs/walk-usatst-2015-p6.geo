@version 2
@writeup "## USA TST 2015 P6\n\nLet $ABC$ be a non-equilateral triangle and let $M_a, M_b, M_c$ be the midpoints of the sides $BC, CA, AB$, respectively. Let $S$ be a point lying on the Euler line. Denote by $X, Y, Z$ the second intersections of $M_aS, M_bS, M_cS$ with the nine-point circle. Prove that $AX, BY, CZ$ are concurrent.\n"
@title "USA TST 2015 P6 · Three ratios on the medial triangle"
@layer medial [visible=false]
@layer cut [visible=false]
@layer axis [visible=false]
@layer spokes [visible=false]
@layer point [visible=false]
@view step_1 [layers=main,-medial,-cut,-axis,-spokes,-point] [ask="Work in barycentrics relative to the medial triangle first. If X has weights (R,U,V), what are its weights in ABC?"] [note="Use homogeneous weights, so a common multiplier has no effect. Each midpoint is a half-sum of two vertices. Expanding R Mₐ + U M_b + V M_c gives (U+V, V+R, R+U) in ABC weights. Thus the last two entries alone specify AX. We will test whether the three lines meet at a finite point."]
@view step_2 [layers=main,medial,-cut,-axis,-spokes,-point] [ask="Write a,b,c for BC²,CA²,AB². Why does the nine-point circle have equation aUV + bVR + cRU = 0 in the first weights?"] [note="The sides of the medial triangle have squared lengths a/4,b/4,c/4. Take its circumcentre N as origin. On expanding the squared norm of the weighted average, its squared distance from N equals the common squared radius minus (aUV + bVR + cRU)/(4(R+U+V)²). This gives the equation."]
@view step_3 [layers=main,medial,cut,-axis,-spokes,-point] [ask="Let S = (r,s,t) in the medial triangle. Why can we choose X = (−ast,sD,tD) with D = bt+cs?"] [note="On MₐS the last two weights are proportional to s,t. The suggested triple satisfies this and the circle equation. If D = 0 it gives Mₐ again in the tangent case. We assume the named lines exist, so S ≠ Mₐ. In ABC the last two entries for X are t(D−as), s(D−at)."]
@view step_4 [layers=main,medial,-cut,axis,-spokes,-point] [ask="The centroid G and N lie on the Euler line. How do their weights let us write r = l + ma(b+c−a) and its cyclic partners?"] [note="The centroid is shared by both triangles, with weights (1,1,1). The circumcentre N of the medial triangle has weights proportional to the sines of twice its angles, from signed areas on its sides. By the sine and cosine rules these are a(b+c−a), b(c+a−b), c(a+b−c). A linear combination gives S since G and N differ for a non-equilateral triangle."]
@view step_5 [layers=main,-medial,cut,axis,-spokes,-point] [ask="Put u = l+mbc, v = l+mca, w = l+mab. Factor D−as and D−at. What equation describes AX in ABC weights (i,j,k)?"] [note="Substitute r,s,t. We get bt+(c−a)s = (b+c−a)w and (b−a)t+cs = (b+c−a)v. Thus the last two weights of X are proportional to tw and sv. The common factor cannot vanish when AX is defined, as otherwise X = A. The line equation is sv j = tw k."]
@view step_6 [layers=main,-medial,-cut,-axis,spokes,-point] [ask="Cycle the equations to obtain ru i = sv j = tw k. When is there a finite meeting point?"] [note="The system has only two independent equations at most. In homogeneous coordinates it gives a point of intersection. When ru, sv, tw are all nonzero take (i,j,k) = (stvw, trwu, rsuv). If just one coefficient vanishes take that vertex. A second zero would make one named line undefined. For a finite point the sum i+j+k must be nonzero. Otherwise the three lines are parallel."]
@view step_7 [layers=main,medial,-cut,-axis,spokes,point] [ask="The pictured lines meet. Can the sum vanish in another triangle? Test (a,b,c) = (11,2,6) and m = 1 as l runs from −54 to −52."] [note="These squared lengths form a triangle. Now (r,s,t) = (l−33,l+30,l+42) and (u,v,w) = (l+12,l+66,l+22). The sum stvw + trwu + rsuv changes from 240192 to −119600. No factor vanishes, and all three medial weights are negative so S is interior with distinct second cuts. Continuity gives an example with three parallel lines. Thus the stated concurrence requires the projective convention or a nonparallel proviso. In a right triangle the line from the right vertex is itself undefined because X = A after relabelling."]
# A moving point on the Euler line and the nine-point circle
# Source: https://web.evanchen.cc/exams/IMO-2015-TST.pdf

A = (-1.75, 5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
M_a = midpoint(B, C)
M_b = midpoint(C, A)
M_c = midpoint(A, B)
O = circumcenter(A, B, C) [hidden]
H = orthocenter(A, B, C) [hidden]
e = line(O, H) [color=gray, dash=dashed]
S = on(e, 4/25)
w = circumcircle(M_a, M_b, M_c) [color=blue]
X = intersect(line(M_a, S), w, other(M_a))
Y = intersect(line(M_b, S), w, other(M_b))
Z = intersect(line(M_c, S), w, other(M_c))
a = segment(M_a, X) [color=teal]
b = segment(M_b, Y) [color=teal]
c = segment(M_c, Z) [color=teal]
ax = line(A, X) [color=purple, layers=spokes]
by = line(B, Y) [color=purple, layers=spokes]
cz = line(C, Z) [color=purple, layers=spokes]
P = intersect(ax, by) [color=purple, layers=point]

med_M_aM_b = segment(M_a, M_b) [color=orange, layers=medial]
med_M_bM_c = segment(M_b, M_c) [color=orange, layers=medial]
med_M_cM_a = segment(M_c, M_a) [color=orange, layers=medial]

cut_M_aX = segment(M_a, X) [color=teal, layers=cut]
cut_M_bX = segment(M_b, X) [color=teal, layers=cut]
cut_M_cX = segment(M_c, X) [color=teal, layers=cut]

N = center(w) [color=orange, layers=axis]
G = centroid(A, B, C) [color=teal, layers=axis]
axis_GN = segment(G, N) [color=orange, layers=axis]
