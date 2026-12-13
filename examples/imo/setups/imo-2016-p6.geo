@version 2
@writeup "## IMO 2016 P6\n\nIn a family of $n\\ge 2$ segments in the plane, each pair crosses and no point lies on three segments.\n\nFor each segment, Geoff picks one endpoint and puts a frog there facing the other end. He claps $n-1$ times. At each clap, all frogs jump simultaneously to the next crossing along their own segments, always moving forward.\n\nCan Geoff choose the starting endpoints so that no two frogs are ever at the same crossing at the same time?\n\n**(a)** Show that he can always do so for odd $n$.\n\n**(b)** Show that he can never do so for even $n$.\n"
@title "IMO 2016 P6"

# Five segments before the starting endpoints are chosen.
A_1 = (-4, -4) [label_angle=180]
A_2 = (-4, 0) [label_angle=180]
A_3 = (-4, 3) [label_angle=180]
A_4 = (-4, 4) [label_angle=180]
A_5 = (-4, 5) [label_angle=180]
B_1 = (4, 5) [label_angle=0]
B_2 = (4, 4) [label_angle=0]
B_3 = (4, 2) [label_angle=0]
B_4 = (4, 0) [label_angle=0]
B_5 = (4, -5) [label_angle=0]
a = segment(A_1, B_1) [color=blue]
b = segment(A_2, B_2) [color=teal]
c = segment(A_3, B_3) [color=purple]
d = segment(A_4, B_4) [color=orange]
e = segment(A_5, B_5)
