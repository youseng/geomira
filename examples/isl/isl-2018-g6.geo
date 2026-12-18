@version 2
@writeup "## ISL 2018 G6\n\nA convex quadrilateral $ABCD$ satisfies $AB\\cdot CD=BC\\cdot DA$. A point $X$ is chosen inside the quadrilateral so that $\\angle XAB=\\angle XCD$ and $\\angle XBC=\\angle XDA$.\n\nProve that $\\angle AXB+\\angle CXD=180^\\circ$.\n"
@title "ISL 2018 G6"
# Two pairs of equal angles in a quadrilateral

A = (-2, 4)
B = (-4, 0)
C = (2, -1)
g = circle(A, 11/2) [hidden]
D on circle g such that CD/DA = BC/AB, orient(-)
q = polygon(A, B, C, D)
# X is a numerical position. After dragging, the angle equalities can change.
# Move X such that angle XAB = angle XCD and angle XBC = angle XDA
X = (-0.5288908536066983, 1.2891571067340304)
ax = segment(A, X) [color=blue]
bx = segment(B, X) [color=teal]
cx = segment(C, X) [color=blue]
dx = segment(D, X) [color=teal]

claim ∠AXB + ∠CXD = 180°
