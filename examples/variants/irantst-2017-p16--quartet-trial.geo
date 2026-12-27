@version 2
@writeup "## Iran TST 2017 P16\n\nThere are 6 points on the plane such that no three of them are collinear. We know that among every 4 points of them, there exists a point that its power with respect to the circle passing through the other three points is a constant value $k$ (power of a point in the interior of a circle has a negative value). Prove that $k=0$ and all 6 points lie on a circle.\n"
@title "Iran TST 2017 P16"
# Six independent points
# Keep every triple noncollinear and check which candidate k from ABCD has zero total error over all quartets.
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

@layer through_ABC [visible=false]
A = (-4, 3)
B = (3, 4)
C = (5, 0)
w = circumcircle(A, B, C) [color=blue, layers=through_ABC]
D = (0, -5) [color=purple]
E = (-4, -3) [color=purple]
F = (0, 5) [color=purple]
# List the four possible signed powers for each quartet, preserving their signs.
command quartet(P: point, Q: point, R: point, S: point)
  result a = power(P, circumcircle(Q, R, S))
  result b = power(Q, circumcircle(P, R, S))
  result c = power(R, circumcircle(P, Q, S))
  result d = power(S, circumcircle(P, Q, R))
end
command lesser(x: number, y: number)
  result m = (x+y-sqrt((x-y)*(x-y)))/2
end
command nearest(k: number, a: number, b: number, c: number, d: number)
  x = sqrt((k-a)*(k-a))
  y = sqrt((k-b)*(k-b))
  z = sqrt((k-c)*(k-c))
  t = sqrt((k-d)*(k-d))
  result gap = lesser(lesser(x, y), lesser(z, t))
end

k_A, k_B, k_C, k_D = quartet(A, B, C, D)
p_ABCE_A, p_ABCE_B, p_ABCE_C, p_ABCE_E = quartet(A, B, C, E)
p_ABCF_A, p_ABCF_B, p_ABCF_C, p_ABCF_F = quartet(A, B, C, F)
p_ABDE_A, p_ABDE_B, p_ABDE_D, p_ABDE_E = quartet(A, B, D, E)
p_ABDF_A, p_ABDF_B, p_ABDF_D, p_ABDF_F = quartet(A, B, D, F)
p_ABEF_A, p_ABEF_B, p_ABEF_E, p_ABEF_F = quartet(A, B, E, F)
p_ACDE_A, p_ACDE_C, p_ACDE_D, p_ACDE_E = quartet(A, C, D, E)
p_ACDF_A, p_ACDF_C, p_ACDF_D, p_ACDF_F = quartet(A, C, D, F)
p_ACEF_A, p_ACEF_C, p_ACEF_E, p_ACEF_F = quartet(A, C, E, F)
p_ADEF_A, p_ADEF_D, p_ADEF_E, p_ADEF_F = quartet(A, D, E, F)
p_BCDE_B, p_BCDE_C, p_BCDE_D, p_BCDE_E = quartet(B, C, D, E)
p_BCDF_B, p_BCDF_C, p_BCDF_D, p_BCDF_F = quartet(B, C, D, F)
p_BCEF_B, p_BCEF_C, p_BCEF_E, p_BCEF_F = quartet(B, C, E, F)
p_BDEF_B, p_BDEF_D, p_BDEF_E, p_BDEF_F = quartet(B, D, E, F)
p_CDEF_C, p_CDEF_D, p_CDEF_E, p_CDEF_F = quartet(C, D, E, F)

# A candidate from ABCD works in all fifteen quartets iff its summed minimum distance is zero.
s_A1 = nearest(k_A, p_ABCE_A, p_ABCE_B, p_ABCE_C, p_ABCE_E) + nearest(k_A, p_ABCF_A, p_ABCF_B, p_ABCF_C, p_ABCF_F) + nearest(k_A, p_ABDE_A, p_ABDE_B, p_ABDE_D, p_ABDE_E) + nearest(k_A, p_ABDF_A, p_ABDF_B, p_ABDF_D, p_ABDF_F) + nearest(k_A, p_ABEF_A, p_ABEF_B, p_ABEF_E, p_ABEF_F) + nearest(k_A, p_ACDE_A, p_ACDE_C, p_ACDE_D, p_ACDE_E) + nearest(k_A, p_ACDF_A, p_ACDF_C, p_ACDF_D, p_ACDF_F)
s_A2 = nearest(k_A, p_ACEF_A, p_ACEF_C, p_ACEF_E, p_ACEF_F) + nearest(k_A, p_ADEF_A, p_ADEF_D, p_ADEF_E, p_ADEF_F) + nearest(k_A, p_BCDE_B, p_BCDE_C, p_BCDE_D, p_BCDE_E) + nearest(k_A, p_BCDF_B, p_BCDF_C, p_BCDF_D, p_BCDF_F) + nearest(k_A, p_BCEF_B, p_BCEF_C, p_BCEF_E, p_BCEF_F) + nearest(k_A, p_BDEF_B, p_BDEF_D, p_BDEF_E, p_BDEF_F) + nearest(k_A, p_CDEF_C, p_CDEF_D, p_CDEF_E, p_CDEF_F)
g_A = s_A1 + s_A2
s_B1 = nearest(k_B, p_ABCE_A, p_ABCE_B, p_ABCE_C, p_ABCE_E) + nearest(k_B, p_ABCF_A, p_ABCF_B, p_ABCF_C, p_ABCF_F) + nearest(k_B, p_ABDE_A, p_ABDE_B, p_ABDE_D, p_ABDE_E) + nearest(k_B, p_ABDF_A, p_ABDF_B, p_ABDF_D, p_ABDF_F) + nearest(k_B, p_ABEF_A, p_ABEF_B, p_ABEF_E, p_ABEF_F) + nearest(k_B, p_ACDE_A, p_ACDE_C, p_ACDE_D, p_ACDE_E) + nearest(k_B, p_ACDF_A, p_ACDF_C, p_ACDF_D, p_ACDF_F)
s_B2 = nearest(k_B, p_ACEF_A, p_ACEF_C, p_ACEF_E, p_ACEF_F) + nearest(k_B, p_ADEF_A, p_ADEF_D, p_ADEF_E, p_ADEF_F) + nearest(k_B, p_BCDE_B, p_BCDE_C, p_BCDE_D, p_BCDE_E) + nearest(k_B, p_BCDF_B, p_BCDF_C, p_BCDF_D, p_BCDF_F) + nearest(k_B, p_BCEF_B, p_BCEF_C, p_BCEF_E, p_BCEF_F) + nearest(k_B, p_BDEF_B, p_BDEF_D, p_BDEF_E, p_BDEF_F) + nearest(k_B, p_CDEF_C, p_CDEF_D, p_CDEF_E, p_CDEF_F)
g_B = s_B1 + s_B2
s_C1 = nearest(k_C, p_ABCE_A, p_ABCE_B, p_ABCE_C, p_ABCE_E) + nearest(k_C, p_ABCF_A, p_ABCF_B, p_ABCF_C, p_ABCF_F) + nearest(k_C, p_ABDE_A, p_ABDE_B, p_ABDE_D, p_ABDE_E) + nearest(k_C, p_ABDF_A, p_ABDF_B, p_ABDF_D, p_ABDF_F) + nearest(k_C, p_ABEF_A, p_ABEF_B, p_ABEF_E, p_ABEF_F) + nearest(k_C, p_ACDE_A, p_ACDE_C, p_ACDE_D, p_ACDE_E) + nearest(k_C, p_ACDF_A, p_ACDF_C, p_ACDF_D, p_ACDF_F)
s_C2 = nearest(k_C, p_ACEF_A, p_ACEF_C, p_ACEF_E, p_ACEF_F) + nearest(k_C, p_ADEF_A, p_ADEF_D, p_ADEF_E, p_ADEF_F) + nearest(k_C, p_BCDE_B, p_BCDE_C, p_BCDE_D, p_BCDE_E) + nearest(k_C, p_BCDF_B, p_BCDF_C, p_BCDF_D, p_BCDF_F) + nearest(k_C, p_BCEF_B, p_BCEF_C, p_BCEF_E, p_BCEF_F) + nearest(k_C, p_BDEF_B, p_BDEF_D, p_BDEF_E, p_BDEF_F) + nearest(k_C, p_CDEF_C, p_CDEF_D, p_CDEF_E, p_CDEF_F)
g_C = s_C1 + s_C2
s_D1 = nearest(k_D, p_ABCE_A, p_ABCE_B, p_ABCE_C, p_ABCE_E) + nearest(k_D, p_ABCF_A, p_ABCF_B, p_ABCF_C, p_ABCF_F) + nearest(k_D, p_ABDE_A, p_ABDE_B, p_ABDE_D, p_ABDE_E) + nearest(k_D, p_ABDF_A, p_ABDF_B, p_ABDF_D, p_ABDF_F) + nearest(k_D, p_ABEF_A, p_ABEF_B, p_ABEF_E, p_ABEF_F) + nearest(k_D, p_ACDE_A, p_ACDE_C, p_ACDE_D, p_ACDE_E) + nearest(k_D, p_ACDF_A, p_ACDF_C, p_ACDF_D, p_ACDF_F)
s_D2 = nearest(k_D, p_ACEF_A, p_ACEF_C, p_ACEF_E, p_ACEF_F) + nearest(k_D, p_ADEF_A, p_ADEF_D, p_ADEF_E, p_ADEF_F) + nearest(k_D, p_BCDE_B, p_BCDE_C, p_BCDE_D, p_BCDE_E) + nearest(k_D, p_BCDF_B, p_BCDF_C, p_BCDF_D, p_BCDF_F) + nearest(k_D, p_BCEF_B, p_BCEF_C, p_BCEF_E, p_BCEF_F) + nearest(k_D, p_BDEF_B, p_BDEF_D, p_BDEF_E, p_BDEF_F) + nearest(k_D, p_CDEF_C, p_CDEF_D, p_CDEF_E, p_CDEF_F)
g_D = s_D1 + s_D2
gap = lesser(lesser(g_A, g_B), lesser(g_C, g_D))
