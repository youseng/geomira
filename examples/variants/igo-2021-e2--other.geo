@version 2
@writeup "## IGO 2021 Elementary P2\n\nPoints $K, L, M, N$ lie on the sides $AB, BC, CD, DA$ of a square $ABCD$, respectively, such that the area of $KLMN$ is equal to one half of the area of $ABCD$. Prove that some diagonal of $KLMN$ is parallel to some side of $ABCD$.\n"
@title "IGO 2021 Elementary P2"
# Second diagonal choice
# Slide K, L and M on their sides. Compare both diagonals with the sides of the square.

A = (-4, -4)
B = (4, -4)
D = rotate(B, A, 90)
C = translate(B, A, D)
sq = polygon(A, B, C, D)
K = on(segment(A, B), 3/10)
L = on(segment(B, C), 3/8)
M = on(segment(C, D), 2/5)
N = translate(L, B, A)
quad = polygon(K, L, M, N) [color=blue]
km = segment(K, M) [color=teal, dash=dashed]
ln = segment(L, N) [color=teal, dash=dashed]
