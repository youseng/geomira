@version 2
@writeup "## IMO 2015 P1\n\nConsider a finite set $S$ of points in the plane.\n\nCall $S$ **balanced** if each pair of distinct members $A,B$ admits some $C\\in S$ with $AC=BC$.\n\nCall $S$ **centre-free** if for every triple of distinct members $A,B,C$, there is no $P\\in S$ satisfying $PA=PB=PC$.\n\n**(a)** Show that every integer $n\\ge 3$ occurs as the size of a balanced set.\n\n**(b)** For which integers $n\\ge 3$ can a set of size $n$ be both balanced and centre-free?\n"
@title "IMO 2015 P1"

# A sample set for testing the two definitions on A, B and C.
A = (-4, 0)
B = (4, 0)
C = on(perp_bisector(A, B), 3/4)
P = circumcenter(A, B, C)
ca = segment(C, A) [color=blue]
cb = segment(C, B) [color=blue]
pa = segment(P, A) [color=teal, dash=dashed]
pb = segment(P, B) [color=teal, dash=dashed]
pc = segment(P, C) [color=teal, dash=dashed]
