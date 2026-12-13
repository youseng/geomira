@version 2
@writeup "## IMO 2016 P3\n\nA convex polygon $P=A_1A_2\\ldots A_k$ has area $S$. Its vertices are points with integer coordinates on a single circle.\n\nSuppose $n$ is a positive odd integer and the square of every side length of $P$ is an integer multiple of $n$.\n\nShow that $2S$ is an integer divisible by $n$.\n"
@title "IMO 2016 P3"

# One lattice polygon with k = 6 and n = 5.
@layer lattice [locked]
n = 5
A_1 = (5, 0) [layers=lattice]
A_2 = (3, 4) [layers=lattice]
A_3 = (0, 5) [layers=lattice]
A_4 = (-4, 3) [layers=lattice]
A_5 = (-3, -4) [layers=lattice]
A_6 = (4, -3) [layers=lattice]
P = polygon(A_1, A_2, A_3, A_4, A_5, A_6)
g = circumcircle(A_1, A_2, A_3) [color=blue]
