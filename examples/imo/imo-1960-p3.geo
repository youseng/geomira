@version 2
@writeup "## IMO 1960 P3\n\nIn a given right triangle $ABC$, the hypotenuse $BC$, of length $a$, is divided into $n$ equal parts ($n$ an odd integer). Let $\\alpha$ be the acute angle subtending, from $A$, that segment which contains the midpoint of the hypotenuse. Let $h$ be the length of the altitude to the hypotenuse of the triangle. Prove:\n\n$$\\tan\\alpha=\\frac{4nh}{(n^2-1)a}.$$\n"
@title "IMO 1960 P3"
# An odd subdivision of a hypotenuse
# The opening shows five equal parts. In Text choose any odd integer n ≥ 3.
# The marks show the first, middle and last parts. For n = 3, D = U and E = V.

n = 5
k = (n - 1)/2
B = (-5, 0)
C = (5, 0)
A = on(circle(midpoint(B, C), B), 119)
ab = segment(A, B)
ac = segment(A, C)
a = segment(B, C) [label="a", label_angle=270, label_dist=13]
D = divide(B, C, 1/n) [label=""]
U = divide(B, C, k/n) [label="", color=purple]
V = divide(B, C, (k+1)/n) [label="", color=purple]
E = divide(B, C, (n-1)/n) [label=""]
s = segment(U, V) [color=purple, width=2.5]
au = segment(A, U) [color=purple]
av = segment(A, V) [color=purple]
H = foot(A, B, C) [label="", color=teal]
h = segment(A, H) [label="h", label_angle=180, color=teal]
m_1 = mark_right(B, A, C)
m_2 = mark_right(A, H, B) [color=teal]
m_3 = mark_angle(U, A, V) [label="α", label_dist=45, color=purple]
t_1 = mark_segment(B, D)
t_3 = mark_segment(U, V)
t_5 = mark_segment(E, C)

claim dist(B, homothety(C, B, tan(angle(U, A, V)))) = dist(A, homothety(H, A, 4*n/(n*n-1)))
