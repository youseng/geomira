@version 2
@writeup "## IGO 2019 Advanced P2\n\nIs it true that in any convex $n$-gon with $n > 3$, there exists a vertex and a diagonal passing through this vertex such that the angles of this diagonal with both sides adjacent to this vertex are acute?\n"
@title "IGO 2019 Advanced P2"
# A diagonal and the two sides at its endpoint
# This example uses seven sides. Keep the polygon convex. Show one fan at a time in Layers. Compare left_AC and right_AC in Objects with 90°.

@layer diagonals [visible=false]
@layer fromB [visible=false]
@layer fromC [visible=false]
@layer fromD [visible=false]
@layer fromE [visible=false]
@layer fromF [visible=false]
@layer fromG [visible=false]
A = (-5, -1)
B = (-2.2, -3.5)
C = (2.5, -3)
D = (5, 0.9)
E = (3.7, 3)
F = (0.2, 4.3)
G = (-3.4, 3.4)
p = polygon(A, B, C, D, E, F, G)
assume convex(A, B, C, D, E, F, G)

command splitAngles(P: point, V: point, Q: point, D: point)
  result left = angle(P, V, D)
  result right = angle(Q, V, D)
end

d_1 = segment(A, C) [color=teal, layers=diagonals,fromC]
left_AC, right_AC = splitAngles(G, A, B, C)
d_2 = segment(A, D) [color=blue, layers=diagonals,fromD]
left_AD, right_AD = splitAngles(G, A, B, D)
d_3 = segment(A, E) [color=teal, layers=diagonals,fromE]
left_AE, right_AE = splitAngles(G, A, B, E)
d_4 = segment(A, F) [color=blue, layers=diagonals,fromF]
left_AF, right_AF = splitAngles(G, A, B, F)

d_BD = segment(B, D) [color=teal, layers=fromB,fromD]
left_BD, right_BD = splitAngles(A, B, C, D)
d_BE = segment(B, E) [color=blue, layers=fromB,fromE]
left_BE, right_BE = splitAngles(A, B, C, E)
d_BF = segment(B, F) [color=teal, layers=fromB,fromF]
left_BF, right_BF = splitAngles(A, B, C, F)
d_BG = segment(B, G) [color=blue, layers=fromB,fromG]
left_BG, right_BG = splitAngles(A, B, C, G)

left_CA, right_CA = splitAngles(B, C, D, A)
d_CE = segment(C, E) [color=teal, layers=fromC,fromE]
left_CE, right_CE = splitAngles(B, C, D, E)
d_CF = segment(C, F) [color=blue, layers=fromC,fromF]
left_CF, right_CF = splitAngles(B, C, D, F)
d_CG = segment(C, G) [color=teal, layers=fromC,fromG]
left_CG, right_CG = splitAngles(B, C, D, G)

left_DA, right_DA = splitAngles(C, D, E, A)
left_DB, right_DB = splitAngles(C, D, E, B)
d_DF = segment(D, F) [color=teal, layers=fromD,fromF]
left_DF, right_DF = splitAngles(C, D, E, F)
d_DG = segment(D, G) [color=blue, layers=fromD,fromG]
left_DG, right_DG = splitAngles(C, D, E, G)

left_EA, right_EA = splitAngles(D, E, F, A)
left_EB, right_EB = splitAngles(D, E, F, B)
left_EC, right_EC = splitAngles(D, E, F, C)
d_EG = segment(E, G) [color=teal, layers=fromE,fromG]
left_EG, right_EG = splitAngles(D, E, F, G)

left_FA, right_FA = splitAngles(E, F, G, A)
left_FB, right_FB = splitAngles(E, F, G, B)
left_FC, right_FC = splitAngles(E, F, G, C)
left_FD, right_FD = splitAngles(E, F, G, D)

left_GB, right_GB = splitAngles(F, G, A, B)
left_GC, right_GC = splitAngles(F, G, A, C)
left_GD, right_GD = splitAngles(F, G, A, D)
left_GE, right_GE = splitAngles(F, G, A, E)
