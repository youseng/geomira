@version 2
@title "The Nagel line"
@writeup "## Four points on the Nagel line\n\nLet $I$, $G$, $N$ and $S$ be the incenter, centroid, Nagel point and Spieker center of a scalene triangle $ABC$.\n\n**Problem.** Show that $I,G,S,N$ lie on one line, in that order, with $GN=2IG$ and $IS=SN$.\n\n### Compare the weights\n\nWrite $a=BC$, $b=CA$, $c=AB$ and $s=(a+b+c)/2$. Regard each point as its position vector. The incenter has weights $a:b:c$, and the Nagel point has weights $(s-a):(s-b):(s-c)$. Hence\n\n$$\nN=\\frac{(s-a)A+(s-b)B+(s-c)C}{s}=3G-2I.\n$$\n\nThus $G$ is one third of the way from $I$ to $N$.\n\n### Pass to the medial triangle\n\nThe homothety about $G$ with ratio $-\\tfrac12$ takes $ABC$ to its medial triangle. It takes $I$ to the incenter $S$ of that triangle. Therefore\n\n$$\nS=G-\\tfrac12(I-G)=\\frac{3G-I}{2}=\\frac{I+N}{2}.\n$$\n\nSo $S$ is the midpoint of $IN$."
A = (-2, 4)
B = (-4, 0)
C = (5, 0)
abc = polygon(A, B, C)
I = kimberling(A, B, C, 1) [color=blue, label_angle=90]
G = kimberling(A, B, C, 2) [label_angle=270]
N = kimberling(A, B, C, 8) [color=purple, label_angle=290]
S = kimberling(A, B, C, 10) [color=teal, label_angle=70]
g = line(I, N) [color=blue]
claim collinear(I, G, N)
claim IS = SN
