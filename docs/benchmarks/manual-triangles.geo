@version 2
@writeup "## Which way round?\n\n$DEF$ is a translation of $ABC$. Reflect $DEF$ in the dashed line to get $GHJ$.\n\nOpen **Objects → Claims** to compare all six triangle checks. A translation keeps the orientation. A reflection reverses it.\n\nTry moving $B$. In **Text**, swap the last two letters of $GHJ$ in one claim to change the correspondence."
@title "Similarity and congruence"

A = (-5, 0.6) [color=teal, label_angle=200]
B = (-4, 2.4) [color=teal, label_angle=174]
C = (-1, 1.2) [color=teal, label_angle=350]
D = (0.5, 0.6) [color=blue, label_angle=165]
E = translate(B, A, D) [color=blue, label_angle=174]
F = translate(C, A, D) [color=blue, label_angle=350]
K = (0, 0) [hidden]
L = (4, 0) [hidden]
h = line(K, L) [color=gray, dash=dashed]
G = reflect(D, h) [color=purple, label_angle=195]
H = reflect(E, h) [color=purple, label_angle=195]
J = reflect(F, h) [color=purple, label_angle=350]
t = polygon(A, B, C) [color=teal]
s = polygon(D, E, F) [color=blue]
q = polygon(G, H, J) [color=purple]

claim similar(ABC, DEF)
claim similar_direct(ABC, DEF)
claim similar_opposite(ABC, GHJ)
claim congruent(ABC, DEF)
claim congruent_direct(ABC, DEF)
claim congruent_opposite(ABC, GHJ)
