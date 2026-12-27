@version 2
@writeup "## USA TST 2025 P3\n\nLet $A_1A_2\\dotsm A_{2025}$ be a convex 2025-gon, and let $A_i = A_{i+2025}$ for all integers $i$. Distinct points $P$ and $Q$ lie in its interior such that $\\angle A_{i-1}A_iP = \\angle QA_iA_{i+1}$ for all $i$. Define points $P^{j}_i$ and $Q^{j}_i$ for integers $i$ and positive integers $j$ as follows:\n\n- For all $i$, $P^1_i = Q^1_i = A_i$.\n- For all $i$ and $j$, $P^{j+1}_i$ and $Q^{j+1}_i$ are the circumcenters of $PP^j_iP^j_{i+1}$ and $QQ^j_iQ^{j}_{i+1}$, respectively.\n\nLet $\\mathcal{P}$ and $\\mathcal{Q}$ be the polygons $P^{2025}_1P^{2025}_2\\dotsm P^{2025}_{2025}$ and $Q^{2025}_1Q^{2025}_2\\dotsm Q^{2025}_{2025}$, respectively.\n\n(a) Prove that $\\mathcal{P}$ and $\\mathcal{Q}$ are cyclic.\n\n(b) Let $O_P$ and $O_Q$ be the circumcenters of $\\mathcal{P}$ and $\\mathcal{Q}$, respectively. Assuming that $O_P\\neq O_Q$, show that $O_PO_Q$ is parallel to $PQ$.\n"
@title "USA TST 2025 P3"
# Variable 2025-gon
# Vary the ellipse shape and initial directions. Both sequences use all 2025 vertices and 2024 rounds. This explores a family of convex polygons.
# Source: https://web.evanchen.cc/exams/IMO-2025-TST.pdf

# Two local shape controls, retaining all 2,025 vertices and 2,024 rounds.
# Each b_i and c_i section receives a separately computed first-round product.
# Visit every 75th edge first to keep the intermediate products in scale.
command factors(P: point, Q: point, i: number, g: number, f: number, X: point, Y: point)
  O = midpoint(P, Q)
  e = 1/sqrt(1-g*g)
  U = divide(O, Q, e)
  V = divide(O, rotate(Q, O, 90), g*e)
  d = 180/2025
  k = f*cos(d)
  l = f*sin(d)
  t = (i-1)*360/2025
  repeat 27
    E = homothety(translate(divide(O, U, cos(t+k*cos(t))), O, divide(O, V, sin(t+k*cos(t)))), O, 1/cos(d-l*sin(t)))
    u = t+2*d
    A = homothety(translate(divide(O, U, cos(u+k*cos(u))), O, divide(O, V, sin(u+k*cos(u)))), O, 1/cos(d-l*sin(u)))
    X = spiral(X, P, E, P, circumcenter(P, A, E))
    Y = spiral(Y, Q, E, Q, circumcenter(Q, A, E))
    t = t+360/27
  end
  result M = X
  result N = Y
end
command section(P: point, Q: point, i: number, g: number, f: number, T_p: point, T_q: point)
  O = midpoint(P, Q)
  e = 1/sqrt(1-g*g)
  U = divide(O, Q, e)
  V = divide(O, rotate(Q, O, 90), g*e)
  d = 180/2025
  k = f*cos(d)
  l = f*sin(d)
  t = (i-2)*360/2025
  w = t+k*cos(t)
  E = homothety(translate(divide(O, U, cos(w)), O, divide(O, V, sin(w))), O, 1/cos(d-l*sin(t)))
  repeat 28
    t = t+360/2025
    w = t+k*cos(t)
    A = homothety(translate(divide(O, U, cos(w)), O, divide(O, V, sin(w))), O, 1/cos(d-l*sin(t)))
    B = spiral(A, P, circumcenter(P, A, E), P, E)
    C = spiral(A, Q, circumcenter(Q, A, E), Q, E)
    E = A
  end
  result boundary = polygon(A_1, A_2, A_3, A_4, A_5, A_6, A_7, A_8, A_9, A_10, A_11, A_12, A_13, A_14, A_15, A_16, A_17, A_18, A_19, A_20, A_21, A_22, A_23, A_24, A_25, A_26, A_27, A_28, A_27, A_26, A_25, A_24, A_23, A_22, A_21, A_20, A_19, A_18, A_17, A_16, A_15, A_14, A_13, A_12, A_11, A_10, A_9, A_8, A_7, A_6, A_5, A_4, A_3, A_2)
  result edgep = spiral(polygon(B_1, B_2, B_3, B_4, B_5, B_6, B_7, B_8, B_9, B_10, B_11, B_12, B_13, B_14, B_15, B_16, B_17, B_18, B_19, B_20, B_21, B_22, B_23, B_24, B_25, B_26, B_27, B_28, B_27, B_26, B_25, B_24, B_23, B_22, B_21, B_20, B_19, B_18, B_17, B_16, B_15, B_14, B_13, B_12, B_11, B_10, B_9, B_8, B_7, B_6, B_5, B_4, B_3, B_2), P, Q, P, T_p) [color=blue]
  result edgeq = spiral(polygon(C_1, C_2, C_3, C_4, C_5, C_6, C_7, C_8, C_9, C_10, C_11, C_12, C_13, C_14, C_15, C_16, C_17, C_18, C_19, C_20, C_21, C_22, C_23, C_24, C_25, C_26, C_27, C_28, C_27, C_26, C_25, C_24, C_23, C_22, C_21, C_20, C_19, C_18, C_17, C_16, C_15, C_14, C_13, C_12, C_11, C_10, C_9, C_8, C_7, C_6, C_5, C_4, C_3, C_2), Q, P, Q, T_q) [color=teal]
end
P = (-4, 0) [label_angle=30, label_dist=11]
Q = (4, 0) [label_angle=330, label_dist=22]
g = param(0.3334, 0.3338, 0.33362)
f = param(-0.2, 0.2, 0.088)
M_1, N_1 = factors(P, Q, 1, g, f, Q, P) [hidden]
M_2, N_2 = factors(P, Q, 2, g, f, M_1, N_1) [hidden]
M_3, N_3 = factors(P, Q, 3, g, f, M_2, N_2) [hidden]
M_4, N_4 = factors(P, Q, 4, g, f, M_3, N_3) [hidden]
M_5, N_5 = factors(P, Q, 5, g, f, M_4, N_4) [hidden]
M_6, N_6 = factors(P, Q, 6, g, f, M_5, N_5) [hidden]
M_7, N_7 = factors(P, Q, 7, g, f, M_6, N_6) [hidden]
M_8, N_8 = factors(P, Q, 8, g, f, M_7, N_7) [hidden]
M_9, N_9 = factors(P, Q, 9, g, f, M_8, N_8) [hidden]
M_10, N_10 = factors(P, Q, 10, g, f, M_9, N_9) [hidden]
M_11, N_11 = factors(P, Q, 11, g, f, M_10, N_10) [hidden]
M_12, N_12 = factors(P, Q, 12, g, f, M_11, N_11) [hidden]
M_13, N_13 = factors(P, Q, 13, g, f, M_12, N_12) [hidden]
M_14, N_14 = factors(P, Q, 14, g, f, M_13, N_13) [hidden]
M_15, N_15 = factors(P, Q, 15, g, f, M_14, N_14) [hidden]
M_16, N_16 = factors(P, Q, 16, g, f, M_15, N_15) [hidden]
M_17, N_17 = factors(P, Q, 17, g, f, M_16, N_16) [hidden]
M_18, N_18 = factors(P, Q, 18, g, f, M_17, N_17) [hidden]
M_19, N_19 = factors(P, Q, 19, g, f, M_18, N_18) [hidden]
M_20, N_20 = factors(P, Q, 20, g, f, M_19, N_19) [hidden]
M_21, N_21 = factors(P, Q, 21, g, f, M_20, N_20) [hidden]
M_22, N_22 = factors(P, Q, 22, g, f, M_21, N_21) [hidden]
M_23, N_23 = factors(P, Q, 23, g, f, M_22, N_22) [hidden]
M_24, N_24 = factors(P, Q, 24, g, f, M_23, N_23) [hidden]
M_25, N_25 = factors(P, Q, 25, g, f, M_24, N_24) [hidden]
M_26, N_26 = factors(P, Q, 26, g, f, M_25, N_25) [hidden]
M_27, N_27 = factors(P, Q, 27, g, f, M_26, N_26) [hidden]
M_28, N_28 = factors(P, Q, 28, g, f, M_27, N_27) [hidden]
M_29, N_29 = factors(P, Q, 29, g, f, M_28, N_28) [hidden]
M_30, N_30 = factors(P, Q, 30, g, f, M_29, N_29) [hidden]
M_31, N_31 = factors(P, Q, 31, g, f, M_30, N_30) [hidden]
M_32, N_32 = factors(P, Q, 32, g, f, M_31, N_31) [hidden]
M_33, N_33 = factors(P, Q, 33, g, f, M_32, N_32) [hidden]
M_34, N_34 = factors(P, Q, 34, g, f, M_33, N_33) [hidden]
M_35, N_35 = factors(P, Q, 35, g, f, M_34, N_34) [hidden]
M_36, N_36 = factors(P, Q, 36, g, f, M_35, N_35) [hidden]
M_37, N_37 = factors(P, Q, 37, g, f, M_36, N_36) [hidden]
M_38, N_38 = factors(P, Q, 38, g, f, M_37, N_37) [hidden]
M_39, N_39 = factors(P, Q, 39, g, f, M_38, N_38) [hidden]
M_40, N_40 = factors(P, Q, 40, g, f, M_39, N_39) [hidden]
M_41, N_41 = factors(P, Q, 41, g, f, M_40, N_40) [hidden]
M_42, N_42 = factors(P, Q, 42, g, f, M_41, N_41) [hidden]
M_43, N_43 = factors(P, Q, 43, g, f, M_42, N_42) [hidden]
M_44, N_44 = factors(P, Q, 44, g, f, M_43, N_43) [hidden]
M_45, N_45 = factors(P, Q, 45, g, f, M_44, N_44) [hidden]
M_46, N_46 = factors(P, Q, 46, g, f, M_45, N_45) [hidden]
M_47, N_47 = factors(P, Q, 47, g, f, M_46, N_46) [hidden]
M_48, N_48 = factors(P, Q, 48, g, f, M_47, N_47) [hidden]
M_49, N_49 = factors(P, Q, 49, g, f, M_48, N_48) [hidden]
M_50, N_50 = factors(P, Q, 50, g, f, M_49, N_49) [hidden]
M_51, N_51 = factors(P, Q, 51, g, f, M_50, N_50) [hidden]
M_52, N_52 = factors(P, Q, 52, g, f, M_51, N_51) [hidden]
M_53, N_53 = factors(P, Q, 53, g, f, M_52, N_52) [hidden]
M_54, N_54 = factors(P, Q, 54, g, f, M_53, N_53) [hidden]
M_55, N_55 = factors(P, Q, 55, g, f, M_54, N_54) [hidden]
M_56, N_56 = factors(P, Q, 56, g, f, M_55, N_55) [hidden]
M_57, N_57 = factors(P, Q, 57, g, f, M_56, N_56) [hidden]
M_58, N_58 = factors(P, Q, 58, g, f, M_57, N_57) [hidden]
M_59, N_59 = factors(P, Q, 59, g, f, M_58, N_58) [hidden]
M_60, N_60 = factors(P, Q, 60, g, f, M_59, N_59) [hidden]
M_61, N_61 = factors(P, Q, 61, g, f, M_60, N_60) [hidden]
M_62, N_62 = factors(P, Q, 62, g, f, M_61, N_61) [hidden]
M_63, N_63 = factors(P, Q, 63, g, f, M_62, N_62) [hidden]
M_64, N_64 = factors(P, Q, 64, g, f, M_63, N_63) [hidden]
M_65, N_65 = factors(P, Q, 65, g, f, M_64, N_64) [hidden]
M_66, N_66 = factors(P, Q, 66, g, f, M_65, N_65) [hidden]
M_67, N_67 = factors(P, Q, 67, g, f, M_66, N_66) [hidden]
M_68, N_68 = factors(P, Q, 68, g, f, M_67, N_67) [hidden]
M_69, N_69 = factors(P, Q, 69, g, f, M_68, N_68) [hidden]
M_70, N_70 = factors(P, Q, 70, g, f, M_69, N_69) [hidden]
M_71, N_71 = factors(P, Q, 71, g, f, M_70, N_70) [hidden]
M_72, N_72 = factors(P, Q, 72, g, f, M_71, N_71) [hidden]
M_73, N_73 = factors(P, Q, 73, g, f, M_72, N_72) [hidden]
M_74, N_74 = factors(P, Q, 74, g, f, M_73, N_73) [hidden]
M_75, N_75 = factors(P, Q, 75, g, f, M_74, N_74) [hidden]
a_1, b_1, c_1 = section(P, Q, 1, g, f, M_75, N_75)
a_2, b_2, c_2 = section(P, Q, 28, g, f, M_75, N_75)
a_3, b_3, c_3 = section(P, Q, 55, g, f, M_75, N_75)
a_4, b_4, c_4 = section(P, Q, 82, g, f, M_75, N_75)
a_5, b_5, c_5 = section(P, Q, 109, g, f, M_75, N_75)
a_6, b_6, c_6 = section(P, Q, 136, g, f, M_75, N_75)
a_7, b_7, c_7 = section(P, Q, 163, g, f, M_75, N_75)
a_8, b_8, c_8 = section(P, Q, 190, g, f, M_75, N_75)
a_9, b_9, c_9 = section(P, Q, 217, g, f, M_75, N_75)
a_10, b_10, c_10 = section(P, Q, 244, g, f, M_75, N_75)
a_11, b_11, c_11 = section(P, Q, 271, g, f, M_75, N_75)
a_12, b_12, c_12 = section(P, Q, 298, g, f, M_75, N_75)
a_13, b_13, c_13 = section(P, Q, 325, g, f, M_75, N_75)
a_14, b_14, c_14 = section(P, Q, 352, g, f, M_75, N_75)
a_15, b_15, c_15 = section(P, Q, 379, g, f, M_75, N_75)
a_16, b_16, c_16 = section(P, Q, 406, g, f, M_75, N_75)
a_17, b_17, c_17 = section(P, Q, 433, g, f, M_75, N_75)
a_18, b_18, c_18 = section(P, Q, 460, g, f, M_75, N_75)
a_19, b_19, c_19 = section(P, Q, 487, g, f, M_75, N_75)
a_20, b_20, c_20 = section(P, Q, 514, g, f, M_75, N_75)
a_21, b_21, c_21 = section(P, Q, 541, g, f, M_75, N_75)
a_22, b_22, c_22 = section(P, Q, 568, g, f, M_75, N_75)
a_23, b_23, c_23 = section(P, Q, 595, g, f, M_75, N_75)
a_24, b_24, c_24 = section(P, Q, 622, g, f, M_75, N_75)
a_25, b_25, c_25 = section(P, Q, 649, g, f, M_75, N_75)
a_26, b_26, c_26 = section(P, Q, 676, g, f, M_75, N_75)
a_27, b_27, c_27 = section(P, Q, 703, g, f, M_75, N_75)
a_28, b_28, c_28 = section(P, Q, 730, g, f, M_75, N_75)
a_29, b_29, c_29 = section(P, Q, 757, g, f, M_75, N_75)
a_30, b_30, c_30 = section(P, Q, 784, g, f, M_75, N_75)
a_31, b_31, c_31 = section(P, Q, 811, g, f, M_75, N_75)
a_32, b_32, c_32 = section(P, Q, 838, g, f, M_75, N_75)
a_33, b_33, c_33 = section(P, Q, 865, g, f, M_75, N_75)
a_34, b_34, c_34 = section(P, Q, 892, g, f, M_75, N_75)
a_35, b_35, c_35 = section(P, Q, 919, g, f, M_75, N_75)
a_36, b_36, c_36 = section(P, Q, 946, g, f, M_75, N_75)
a_37, b_37, c_37 = section(P, Q, 973, g, f, M_75, N_75)
a_38, b_38, c_38 = section(P, Q, 1000, g, f, M_75, N_75)
a_39, b_39, c_39 = section(P, Q, 1027, g, f, M_75, N_75)
a_40, b_40, c_40 = section(P, Q, 1054, g, f, M_75, N_75)
a_41, b_41, c_41 = section(P, Q, 1081, g, f, M_75, N_75)
a_42, b_42, c_42 = section(P, Q, 1108, g, f, M_75, N_75)
a_43, b_43, c_43 = section(P, Q, 1135, g, f, M_75, N_75)
a_44, b_44, c_44 = section(P, Q, 1162, g, f, M_75, N_75)
a_45, b_45, c_45 = section(P, Q, 1189, g, f, M_75, N_75)
a_46, b_46, c_46 = section(P, Q, 1216, g, f, M_75, N_75)
a_47, b_47, c_47 = section(P, Q, 1243, g, f, M_75, N_75)
a_48, b_48, c_48 = section(P, Q, 1270, g, f, M_75, N_75)
a_49, b_49, c_49 = section(P, Q, 1297, g, f, M_75, N_75)
a_50, b_50, c_50 = section(P, Q, 1324, g, f, M_75, N_75)
a_51, b_51, c_51 = section(P, Q, 1351, g, f, M_75, N_75)
a_52, b_52, c_52 = section(P, Q, 1378, g, f, M_75, N_75)
a_53, b_53, c_53 = section(P, Q, 1405, g, f, M_75, N_75)
a_54, b_54, c_54 = section(P, Q, 1432, g, f, M_75, N_75)
a_55, b_55, c_55 = section(P, Q, 1459, g, f, M_75, N_75)
a_56, b_56, c_56 = section(P, Q, 1486, g, f, M_75, N_75)
a_57, b_57, c_57 = section(P, Q, 1513, g, f, M_75, N_75)
a_58, b_58, c_58 = section(P, Q, 1540, g, f, M_75, N_75)
a_59, b_59, c_59 = section(P, Q, 1567, g, f, M_75, N_75)
a_60, b_60, c_60 = section(P, Q, 1594, g, f, M_75, N_75)
a_61, b_61, c_61 = section(P, Q, 1621, g, f, M_75, N_75)
a_62, b_62, c_62 = section(P, Q, 1648, g, f, M_75, N_75)
a_63, b_63, c_63 = section(P, Q, 1675, g, f, M_75, N_75)
a_64, b_64, c_64 = section(P, Q, 1702, g, f, M_75, N_75)
a_65, b_65, c_65 = section(P, Q, 1729, g, f, M_75, N_75)
a_66, b_66, c_66 = section(P, Q, 1756, g, f, M_75, N_75)
a_67, b_67, c_67 = section(P, Q, 1783, g, f, M_75, N_75)
a_68, b_68, c_68 = section(P, Q, 1810, g, f, M_75, N_75)
a_69, b_69, c_69 = section(P, Q, 1837, g, f, M_75, N_75)
a_70, b_70, c_70 = section(P, Q, 1864, g, f, M_75, N_75)
a_71, b_71, c_71 = section(P, Q, 1891, g, f, M_75, N_75)
a_72, b_72, c_72 = section(P, Q, 1918, g, f, M_75, N_75)
a_73, b_73, c_73 = section(P, Q, 1945, g, f, M_75, N_75)
a_74, b_74, c_74 = section(P, Q, 1972, g, f, M_75, N_75)
a_75, b_75, c_75 = section(P, Q, 1999, g, f, M_75, N_75)

A_507 = section.A_1(P, Q, 507, g, f, M_75, N_75) [label_angle=270, label_dist=14]
A_1520 = section.A_1(P, Q, 1520, g, f, M_75, N_75)
X = spiral(section.B_1(P, Q, 1, g, f, M_75, N_75), P, Q, P, M_75) [hidden]
Y = spiral(section.B_1(P, Q, 507, g, f, M_75, N_75), P, Q, P, M_75) [hidden]
Z = spiral(section.B_1(P, Q, 1520, g, f, M_75, N_75), P, Q, P, M_75) [hidden]
O_P = circumcenter(X, Y, Z)
I = spiral(section.C_1(P, Q, 1013, g, f, M_75, N_75), Q, P, Q, N_75) [hidden]
J = spiral(section.C_1(P, Q, 507, g, f, M_75, N_75), Q, P, Q, N_75) [hidden]
K = spiral(section.C_1(P, Q, 1520, g, f, M_75, N_75), Q, P, Q, N_75) [hidden]
O_Q = circumcenter(I, J, K)
pq = segment(P, Q) [color=purple]
oo = segment(O_P, O_Q) [color=purple]
m = segment(A_1520, P) [color=gray, dash=dashed]
n = segment(A_1520, Q) [color=gray, dash=dashed]
