@version 2
@writeup "## IMO 2003 P3\n\nA convex hexagon has the property that for any pair of opposite sides the distance between their midpoints is $\\sqrt{3}/2$ times the sum of their lengths. Show that all the hexagon’s angles are equal.\n"
@title "IMO 2003 P3"
# Distances between midpoints of opposite sides of a hexagon
# Vary all six vertices in convex order. Check the three midpoint conditions before comparing the angles.

# This trial has six independent vertices. Only strictly convex, ordered
# trials with all three midpoint residuals zero qualify.
A = (-2.5, -3) [label_angle=240]
B = (2.5, -3) [label_angle=300]
C = (3.9285714285714284, -0.525641703473033)
D = (1.4285714285714284, 3.80448531544916)
E = (-1.4285714285714284, 3.80448531544916)
F = (-3.9285714285714284, -0.525641703473033)
hexagon = polygon(A, B, C, D, E, F)
M_1 = midpoint(A, B)
M_2 = midpoint(B, C)
M_3 = midpoint(C, D)
M_4 = midpoint(D, E)
M_5 = midpoint(E, F)
M_6 = midpoint(F, A)
s_1 = segment(M_1, M_4) [color=blue]
s_2 = segment(M_2, M_5) [color=teal]
s_3 = segment(M_3, M_6) [color=purple]

h_1 = dist(M_1,M_4) - sqrt(3)*(dist(A,B)+dist(D,E))/2
claim A = divide(A, B, h_1/dist(A,B)) [name=midpoints_1]
h_2 = dist(M_2,M_5) - sqrt(3)*(dist(B,C)+dist(E,F))/2
claim A = divide(A, B, h_2/dist(A,B)) [name=midpoints_2]
h_3 = dist(M_3,M_6) - sqrt(3)*(dist(C,D)+dist(F,A))/2
claim A = divide(A, B, h_3/dist(A,B)) [name=midpoints_3]
# Compare the five angle differences numerically for these decimal trial vertices.
claim A = divide(A, B, (angle(F,A,B)-angle(A,B,C))/180) [name=angles_AB]
claim A = divide(A, B, (angle(A,B,C)-angle(B,C,D))/180) [name=angles_BC]
claim A = divide(A, B, (angle(B,C,D)-angle(C,D,E))/180) [name=angles_CD]
claim A = divide(A, B, (angle(C,D,E)-angle(D,E,F))/180) [name=angles_DE]
claim A = divide(A, B, (angle(D,E,F)-angle(E,F,A))/180) [name=angles_EF]
