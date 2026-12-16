# Numerical constructions and a point on a trace, compiled in the export job.
@version 1
@title "Simson envelope and midpoint locus"
A = (1, 4)
B = (-2, 0)
C = (5, 0)
abc = polygon(A, B, C)
w = circumcircle(A, B, C)
P = on(w, 3, 1)
D = foot(P, B, C)
E = foot(P, C, A)
F = foot(P, A, B)
s = line(D, E) [color=red]
M = midpoint(A, P)
envelope = trace(s, P) [color="#2563C4", width=2.5]
path_M = trace(M, P) [color="#C24A23", dash=dashed, width=2]
fit_M = trace_fit(path_M) [hidden]
Q = on(path_M, 1/4)
O = circumcenter(A, B, C)
fixed = trace(circumcenter(A, B, P), P) [color="#008377", width=3]
