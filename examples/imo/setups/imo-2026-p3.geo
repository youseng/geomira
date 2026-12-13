@version 2
@writeup "## IMO 2026 P3\n\nFix a positive integer $n$. Liu Bang and Xiang Yu will share a stick of length $1$.\n\nLiu first marks up to $n$ points on the stick. Xiang then marks up to $n$ more. No two marks coincide. The stick is cut at every mark.\n\nStarting with Liu, the players alternate taking one remaining piece of their choice until none remain. Each wants to maximise the sum of the lengths he receives.\n\nFor each $n$, find the greatest $c$ such that Liu can ensure a total length of at least $c$ however Xiang plays.\n"
@title "IMO 2026 P3"

# A unit stick with n = 3. Blue marks are Liu's and teal marks are Xiang's.
n = 3
A = (0, 0)
B = translate(A, (0, 0), (1, 0))
s = segment(A, B) [width=2]
L_1 = on(s, 1/8) [color=blue]
L_2 = on(s, 2/5) [color=blue]
L_3 = on(s, 4/5) [color=blue]
X_1 = on(s, 1/4) [color=teal]
X_2 = on(s, 11/20) [color=teal]
X_3 = on(s, 13/20) [color=teal]
