@version 1
@title "A median and a symmedian"
A = (-2, 4)
B = (-4, 0)
C = (5, 0)
abc = polygon(A, B, C)
M = midpoint(B, C) [label_angle=270]
G = centroid(A, B, C) [color=blue]
K = isogonal(G, A, B, C) [color=purple]
m = segment(A, M) [color=blue]
s = symmedian(A, B, C) [color=purple]
D = intersect(s, line(B, C)) [label_angle=230, label_dist=17, color=purple]
b = bisector(B, A, C) [color=gray, dash=dashed]
claim on(K, s)
claim angle BAM = angle DAC
