@version 2
@writeup "## IMO 2025 P1\n\nCall a line **sunny** if it is neither parallel to a coordinate axis nor parallel to $x+y=0$.\n\nFix an integer $n\\ge 3$. Find all integers $k\\ge 0$ for which one can choose $n$ different lines in the plane subject to both requirements.\n\n- Every lattice point $(a,b)$ with $a,b>0$ and $a+b\\le n+1$ lies on at least one chosen line.\n- Precisely $k$ of the chosen lines are sunny.\n"
@title "IMO 2025 P1"

# n = 5. The axes and x + y = 0 show the three excluded directions.
@layer lattice [locked]
n = 5
O = (0, 0) [layers=lattice]
X = (1, 0) [label="1", layers=lattice]
Y = (0, 1) [label="1", layers=lattice]
Z = (1, -1) [hidden, layers=lattice]
x = line(O, X) [color=gray, label="x", layers=lattice]
y = line(O, Y) [color=gray, label="y", layers=lattice]
d = line(O, Z) [color=gray, dash=dashed, layers=lattice]
P_11 = (1, 1) [color=blue, label="", layers=lattice]
P_12 = (1, 2) [color=blue, label="", layers=lattice]
P_13 = (1, 3) [color=blue, label="", layers=lattice]
P_14 = (1, 4) [color=blue, label="", layers=lattice]
P_15 = (1, 5) [color=blue, label="", layers=lattice]
P_21 = (2, 1) [color=blue, label="", layers=lattice]
P_22 = (2, 2) [color=blue, label="", layers=lattice]
P_23 = (2, 3) [color=blue, label="", layers=lattice]
P_24 = (2, 4) [color=blue, label="", layers=lattice]
P_31 = (3, 1) [color=blue, label="", layers=lattice]
P_32 = (3, 2) [color=blue, label="", layers=lattice]
P_33 = (3, 3) [color=blue, label="", layers=lattice]
P_41 = (4, 1) [color=blue, label="", layers=lattice]
P_42 = (4, 2) [color=blue, label="", layers=lattice]
P_51 = (5, 1) [color=blue, label="", layers=lattice]
