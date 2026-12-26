@version 2
@writeup "## IMO 1973 P4\n\nA soldier needs to check on the presence of mines in a region having the shape of an equilateral triangle. The radius of action of his detector is equal to half the altitude of the triangle. The soldier leaves from one vertex of the triangle. What path should he follow in order to travel the least possible distance and still accomplish his mission?\n"
@title "IMO 1973 P4"
# A detector starting at a vertex of an equilateral triangle

A = (-4, -2) [label="Start", label_angle=160, label_dist=20, color=teal, width=4]
B = (4, -2) [label=""]
C = rotate(B, A, 60) [label=""]
region = polygon(A, B, C) [color=blue, width=2]
H = foot(A, B, C) [hidden]
R = midpoint(A, H) [label="", width=2, color=teal]
k = circle(A, R) [color=teal]
s = segment(A, R) [color=teal]
h = segment(R, H) [color=gray, dash=dashed]
m = mark_right(A, H, B) [color=gray]
t_1 = mark_segment(A, R)
t_2 = mark_segment(R, H)
