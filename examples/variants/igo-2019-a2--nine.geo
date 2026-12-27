@version 2
@writeup "## IGO 2019 Advanced P2\n\nIs it true that in any convex $n$-gon with $n > 3$, there exists a vertex and a diagonal passing through this vertex such that the angles of this diagonal with both sides adjacent to this vertex are acute?\n"
@title "IGO 2019 Advanced P2"
# Nine vertices
# Keep the polygon convex. Show one fan at a time in Layers. Compare left_AC and right_AC in Objects with 90°.

@layer diagonals [visible=true]
@layer fromB [visible=false]
@layer fromC [visible=false]
@layer fromD [visible=false]
@layer fromE [visible=false]
@layer fromF [visible=false]
@layer fromG [visible=false]
@layer fromH [visible=false]
@layer fromI [visible=false]
A = (-3.87, -2.41)
B = (-1.15, -3.70)
C = (2.45, -3.31)
D = (4.59, -1.51)
E = (4.72, 1.26)
F = (2.75, 3.17)
G = (-0.81, 3.75)
H = (-3.64, 2.61)
I = (-5.00, 0.04)
p = polygon(A, B, C, D, E, F, G, H, I)
assume convex(A, B, C, D, E, F, G, H, I)

command splitAngles(P: point, V: point, Q: point, D: point)
  result left = angle(P, V, D)
  result right = angle(Q, V, D)
end

d_1 = segment(A, C) [color=teal, layers=diagonals,fromC]
left_AC, right_AC = splitAngles(I, A, B, C)
d_2 = segment(A, D) [color=blue, layers=diagonals,fromD]
left_AD, right_AD = splitAngles(I, A, B, D)
d_3 = segment(A, E) [color=teal, layers=diagonals,fromE]
left_AE, right_AE = splitAngles(I, A, B, E)
d_4 = segment(A, F) [color=blue, layers=diagonals,fromF]
left_AF, right_AF = splitAngles(I, A, B, F)
d_5 = segment(A, G) [color=teal, layers=diagonals,fromG]
left_AG, right_AG = splitAngles(I, A, B, G)
d_6 = segment(A, H) [color=blue, layers=diagonals,fromH]
left_AH, right_AH = splitAngles(I, A, B, H)

d_BD = segment(B, D) [color=teal, layers=fromB,fromD]
left_BD, right_BD = splitAngles(A, B, C, D)
d_BE = segment(B, E) [color=blue, layers=fromB,fromE]
left_BE, right_BE = splitAngles(A, B, C, E)
d_BF = segment(B, F) [color=teal, layers=fromB,fromF]
left_BF, right_BF = splitAngles(A, B, C, F)
d_BG = segment(B, G) [color=blue, layers=fromB,fromG]
left_BG, right_BG = splitAngles(A, B, C, G)
d_BH = segment(B, H) [color=teal, layers=fromB,fromH]
left_BH, right_BH = splitAngles(A, B, C, H)
d_BI = segment(B, I) [color=blue, layers=fromB,fromI]
left_BI, right_BI = splitAngles(A, B, C, I)

left_CA, right_CA = splitAngles(B, C, D, A)
d_CE = segment(C, E) [color=teal, layers=fromC,fromE]
left_CE, right_CE = splitAngles(B, C, D, E)
d_CF = segment(C, F) [color=blue, layers=fromC,fromF]
left_CF, right_CF = splitAngles(B, C, D, F)
d_CG = segment(C, G) [color=teal, layers=fromC,fromG]
left_CG, right_CG = splitAngles(B, C, D, G)
d_CH = segment(C, H) [color=blue, layers=fromC,fromH]
left_CH, right_CH = splitAngles(B, C, D, H)
d_CI = segment(C, I) [color=teal, layers=fromC,fromI]
left_CI, right_CI = splitAngles(B, C, D, I)

left_DA, right_DA = splitAngles(C, D, E, A)
left_DB, right_DB = splitAngles(C, D, E, B)
d_DF = segment(D, F) [color=teal, layers=fromD,fromF]
left_DF, right_DF = splitAngles(C, D, E, F)
d_DG = segment(D, G) [color=blue, layers=fromD,fromG]
left_DG, right_DG = splitAngles(C, D, E, G)
d_DH = segment(D, H) [color=teal, layers=fromD,fromH]
left_DH, right_DH = splitAngles(C, D, E, H)
d_DI = segment(D, I) [color=blue, layers=fromD,fromI]
left_DI, right_DI = splitAngles(C, D, E, I)

left_EA, right_EA = splitAngles(D, E, F, A)
left_EB, right_EB = splitAngles(D, E, F, B)
left_EC, right_EC = splitAngles(D, E, F, C)
d_EG = segment(E, G) [color=teal, layers=fromE,fromG]
left_EG, right_EG = splitAngles(D, E, F, G)
d_EH = segment(E, H) [color=blue, layers=fromE,fromH]
left_EH, right_EH = splitAngles(D, E, F, H)
d_EI = segment(E, I) [color=teal, layers=fromE,fromI]
left_EI, right_EI = splitAngles(D, E, F, I)

left_FA, right_FA = splitAngles(E, F, G, A)
left_FB, right_FB = splitAngles(E, F, G, B)
left_FC, right_FC = splitAngles(E, F, G, C)
left_FD, right_FD = splitAngles(E, F, G, D)
d_FH = segment(F, H) [color=teal, layers=fromF,fromH]
left_FH, right_FH = splitAngles(E, F, G, H)
d_FI = segment(F, I) [color=blue, layers=fromF,fromI]
left_FI, right_FI = splitAngles(E, F, G, I)

left_GA, right_GA = splitAngles(F, G, H, A)
left_GB, right_GB = splitAngles(F, G, H, B)
left_GC, right_GC = splitAngles(F, G, H, C)
left_GD, right_GD = splitAngles(F, G, H, D)
left_GE, right_GE = splitAngles(F, G, H, E)
d_GI = segment(G, I) [color=teal, layers=fromG,fromI]
left_GI, right_GI = splitAngles(F, G, H, I)

left_HA, right_HA = splitAngles(G, H, I, A)
left_HB, right_HB = splitAngles(G, H, I, B)
left_HC, right_HC = splitAngles(G, H, I, C)
left_HD, right_HD = splitAngles(G, H, I, D)
left_HE, right_HE = splitAngles(G, H, I, E)
left_HF, right_HF = splitAngles(G, H, I, F)

left_IB, right_IB = splitAngles(H, I, A, B)
left_IC, right_IC = splitAngles(H, I, A, C)
left_ID, right_ID = splitAngles(H, I, A, D)
left_IE, right_IE = splitAngles(H, I, A, E)
left_IF, right_IF = splitAngles(H, I, A, F)
left_IG, right_IG = splitAngles(H, I, A, G)
