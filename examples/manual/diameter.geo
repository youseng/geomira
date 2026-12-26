@version 1
@title "A triangle on a diameter"
A = (-4, 0)
B = (4, 0)
M = midpoint(A, B)
w = circle(M, A) [color=blue]
C = on(w, 64) [color=orange]
abc = polygon(A, B, C)
claim ∠ACB = 90°
