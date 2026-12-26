@version 2
@writeup "## IGO 2026 Elementary P2\n\nLet $A, B, C$, and $D$ be four distinct points on a circle, in this order. Suppose that the measure of the arc $BC$ not containing $A$ is twice the measure of the arc $AD$ not containing $B$. Prove that $AD > BD - AC$.\n"
@title "IGO 2026 Elementary P2"
# A pair of arcs in a two-to-one ratio

O = (0, 0) [hidden]
k = circle(O, 5) [color=blue]
A = on(k, 45)
B = on(k, 183)
D = on(k, 345)
C = rotate(B, O, 2 * angle(A, O, D))
q = polygon(A, B, C, D)
a = segment(A, C) [color=teal]
b = segment(B, D) [color=purple]
