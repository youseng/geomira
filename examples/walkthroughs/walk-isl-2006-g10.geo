@version 2
@writeup "## ISL 2006 G10\n\nTo each side $a$ of a convex polygon we assign the maximum area of a triangle contained in the polygon and having $a$ as one of its sides.\n\nShow that the sum of the areas assigned to all sides of the polygon is not less than twice the area of the polygon.\n"
@title "ISL 2006 G10 · Give each side a parallel partner"
@layer side_AB [visible=false]
@layer side_BC [visible=false]
@layer side_CD [visible=false]
@layer side_DE [visible=false]
@layer side_EA [visible=false]
@layer base [visible=true]
@layer shape [visible=false]
@layer faces [visible=false]
@layer levels [visible=false]
@layer slice [visible=false]
@view height [layers=main,-side_AB,-side_BC,-side_CD,-side_DE,-side_EA,base,-shape,-faces,-levels,-slice] [ask="Which vertex gives the largest triangle on AB? How can you describe that area using only a length and a width?"] [note="With AB fixed the height is maximised at a farthest supporting line, here through D. If a side has length b and its perpendicular width is h, the assigned area is bh/2. The maximising vertex may differ from side to side. This diagram follows the displayed order of edge directions."]
@view pair [layers=main,side_AB,-side_BC,-side_CD,-side_DE,-side_EA,base,-shape,-faces,-levels,-slice] [ask="Call the polygon K. For X,Y in K form S from all points (X−Y)/2. Why is S convex and symmetric about the origin O?"] [note="Write K for the polygon. Put S = {(X−Y)/2 with X,Y in K}, using a fixed origin O. It is convex by taking the same convex combinations of both endpoints, and centrally symmetric because X and Y can be exchanged."]
@view width [layers=main,-side_AB,-side_BC,-side_CD,-side_DE,-side_EA,base,shape,-faces,-levels,-slice] [ask="For a fixed direction, which choices of X and Y push (X−Y)/2 farthest? Start with vertical height."] [note="Take X highest and Y lowest. The maximum is half the vertical width of K, reached on the upper edge of S in this picture. This works in any direction. Opposite supports of S are at distances h/2 from O."]
@view sides [layers=main,-side_AB,-side_BC,-side_CD,-side_DE,-side_EA,-base,shape,faces,-levels,-slice] [ask="Along a support of S, what happens as X travels along one side of length b while Y stays at a farthest vertex?"] [note="It contributes length b/2 to that edge of S and likewise to its opposite when the roles are exchanged. If opposite supports of K are both sides, the two intervals add their half-lengths. If both are vertices, no edge occurs. This accounts for all edges of S."]
@view area [layers=main,-side_AB,-side_BC,-side_CD,-side_DE,-side_EA,-base,shape,faces,-levels,-slice] [ask="Fan S from O. How much total area comes from one side of K and its opposite contribution?"] [note="Together the two fan pieces give 2 · (1/2)(b/2)(h/2) = bh/4, half the assigned area. So the whole problem reduces to showing that S has at least as much area as K."]
@view slice [layers=main,-side_AB,-side_BC,-side_CD,-side_DE,-side_EA,base,-shape,-faces,levels,-slice] [ask="Centre K vertically at height zero. If its slice length at t is ℓ(t), what do the slices at t and −t give inside S?"] [note="Subtract the lower interval from the upper and halve. The result lies at height t in S and has length (ℓ(t) + ℓ(−t))/2, where ℓ denotes the horizontal slice length of K. It can occupy only part of the available slice in S."]
@view combine [layers=main,-side_AB,-side_BC,-side_CD,-side_DE,-side_EA,-base,shape,-faces,-levels,slice] [ask="The orange and teal intervals each have length (ℓ(t)+ℓ(−t))/2. Why does area(S) ≥ area(K)? When can equality hold?"] [note="Each pair of slices of S has total length at least that of the corresponding pair in K. Integrate, or sum trapezoid areas between all heights where a slice endpoint changes edge. Thus the assigned sum is 2 area(S) ≥ 2 area(K). For centrally symmetric K, S is a translate of K, giving equality."]
# Triangles based on the sides of a convex polygon

# One triangle per side of this pentagon. Switch sides in Layers.
# The five triangles update with the polygon. For the remaining views keep the pictured order
# of the extremal vertices and sections, or return to the opening before continuing.
A = (-4, 0) [layers=base]
B = (3, 0) [layers=base]
C = (5, 4) [layers=base]
D = (-1, 6) [layers=base]
E = (-5, 3) [layers=base]
q = polygon(A, B, C, D, E) [layers=base]
# Compare heights on the same side of AB by projecting Q onto the altitude from P.
# The parallel through Q cuts this altitude segment exactly when P is at least as high.
command higher(A, B, P, Q)
  l = line(A, B)
  H = foot(P, l)
  result T = otherwise(foot(P, perp(intersect(segment(P, H), parallel(Q, l)), l)), Q)
end
command largest(A, B, P, Q, R)
  T = higher(A, B, P, Q)
  U = higher(A, B, T, R)
  result g = polygon(A, B, U)
end
u_1 = largest(A, B, C, D, E) [color=blue, layers=side_AB]
u_2 = largest(B, C, D, E, A) [color=teal, layers=side_BC]
u_3 = largest(C, D, E, A, B) [color=purple, layers=side_CD]
u_4 = largest(D, E, A, B, C) [color=orange, layers=side_DE]
u_5 = largest(E, A, B, C, D) [color=red, layers=side_EA]
O = midpoint(midpoint(A, B), foot(midpoint(A, B), parallel(D, line(A, B)))) [color=purple, layers=shape]
h = polygon(midpoint(O, translate(E, C, O)), midpoint(O, translate(A, C, O)), midpoint(O, translate(A, D, O)), midpoint(O, translate(B, D, O)), midpoint(O, translate(B, E, O)), midpoint(O, translate(C, E, O)), midpoint(O, translate(C, A, O)), midpoint(O, translate(D, A, O)), midpoint(O, translate(D, B, O)), midpoint(O, translate(E, B, O))) [color=purple, layers=shape]

u = polygon(O, midpoint(O, translate(A, D, O)), midpoint(O, translate(B, D, O))) [color=blue, layers=faces]
v = polygon(O, midpoint(O, translate(D, A, O)), midpoint(O, translate(D, B, O))) [color=blue, layers=faces]

L = intersect(line(D, E), parallel(on(segment(foot(D, A, B), D), 5/6), line(A, B))) [color=blue, layers=levels]
R = intersect(line(C, D), parallel(L, line(A, B))) [color=blue, layers=levels]
U = intersect(line(E, A), parallel(reflect(L, O), line(A, B))) [color=teal, layers=levels]
V = intersect(line(B, C), parallel(U, line(A, B))) [color=teal, layers=levels]
s_1 = segment(L, R) [color=blue, layers=levels]
s_2 = segment(U, V) [color=teal, layers=levels]

X = midpoint(O, translate(L, V, O)) [color=orange, layers=slice]
Y = midpoint(O, translate(R, U, O)) [color=orange, layers=slice]
s_3 = segment(X, Y) [color=orange, layers=slice]
E_1 = segment(reflect(X, O), reflect(Y, O)) [color=teal, layers=slice]

claim on(L, DE)
claim on(R, CD)
claim on(U, EA)
claim on(V, BC)
claim parallel(XY, AB)
