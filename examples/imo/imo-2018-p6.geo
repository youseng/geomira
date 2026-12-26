@version 2
@writeup "## IMO 2018 P6\n\nA convex quadrilateral $ABCD$ satisfies $AB\\cdot CD = BC\\cdot DA$. Point $X$ lies inside $ABCD$ so that\n\n$$\n\\angle XAB = \\angle XCD \\quad\\text{and}\\quad \\angle XBC = \\angle XDA.\n$$\n\nProve that $\\angle BXA + \\angle DXC = 180^\\circ$.\n"
@title "IMO 2018 P6"
# A quadrilateral and two angle conditions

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

claim ∠BXA + ∠DXC = 180°
