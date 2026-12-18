@version 2
@writeup "## ISL 2014 G1\n\nThe points $P$ and $Q$ are chosen on the side $BC$ of an acute-angled triangle $ABC$ so that $\\angle PAB=\\angle ACB$ and $\\angle QAC=\\angle CBA$. The points $M$ and $N$ are taken on the rays $AP$ and $AQ$, respectively, so that $AP=PM$ and $AQ=QN$.\n\nProve that the lines $BM$ and $CN$ intersect on the circumcircle of the triangle $ABC$.\n"
@title "ISL 2014 G1"
# Two extended cevians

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
