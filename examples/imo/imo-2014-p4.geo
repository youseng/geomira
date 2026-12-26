@version 2
@writeup "## IMO 2014 P4\n\nPoints $P$ and $Q$ lie on side $BC$ of acute-angled triangle $ABC$ so that $\\angle PAB = \\angle BCA$ and $\\angle CAQ = \\angle ABC$. Points $M$ and $N$ lie on lines $AP$ and $AQ$, respectively, such that $P$ is the midpoint of $AM$, and $Q$ is the midpoint of $AN$. Prove that lines $BM$ and $CN$ intersect on the circumcircle of triangle $ABC$.\n"
@title "IMO 2014 P4"
# Two extended cevians and two midpoints

A = (-1, 4.5)
B = (-4, 0)
C = (4, 0)
abc = polygon(A, B, C)
P on segment BC such that angle PAB = angle ACB, closest to B
Q on segment BC such that angle QAC = angle CBA, closest to C
M = reflect(A, P)
N = reflect(A, Q)
s_1 = segment(A, M) [color=gray]
s_2 = segment(A, N) [color=gray]
x = line(B, M) [color=teal]
y = line(C, N) [color=teal]
w = circumcircle(A, B, C) [color=blue]

claim on(intersect(BM, CN), w)
