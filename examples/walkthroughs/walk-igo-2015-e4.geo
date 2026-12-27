@version 2
@writeup "## IGO 2015 Elementary P4\n\nIn rectangle $ABCD$, the points $M,N,P,Q$ lie on $AB,BC,CD,DA$ respectively such that the area of triangles $AQM,BMN,CNP,DPQ$ are equal. Prove that the quadrilateral $MNPQ$ is parallelogram.\n"
# Explore with D, M. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2015 Elementary P4 · Compare the four corner fractions"
@layer first [visible=false]
@layer second [visible=false]
@layer centre [visible=false]
@view start [layers=main,-first,-second,-centre] [ask="The sides of the rectangle need not be equal. How could you describe each cut with a number between 0 and 1?"] [note="Go round the boundary in order and write x=AM/AB, y=BN/BC, z=CP/CD and w=DQ/DA. This choice gives every corner the same area formula after cycling the letters."]
@view areas [layers=main,first,-second,-centre] [ask="At A the legs use fractions x and 1−w. What is twice this area divided by the rectangle area? What about B?"] [note="At A the quotient is x(1−w), and at B it is y(1−x). Both have cancelled the same product AB·BC. Likewise the other two quotients are z(1−y) and w(1−z). Denote their common value by k."]
@view cycle [layers=main,-first,second,-centre] [ask="With k>0, y=k/(1−x) and z=k/(1−y). If x<y, which of y and z is larger?"] [note="All fractions are strictly between 0 and 1 when k>0. If x<y then 1−x>1−y, so y<z. This same comparison works at each successive corner."]
@view close [layers=main,first,second,-centre] [ask="If x<y we get x<y<z<w<x. What rules out x>y, and how do equal fractions locate opposite cuts?"] [note="Starting with x>y reverses the entire impossible chain. Thus x=y and the recurrence gives x=y=z=w. When k=0, any positive fraction forces the preceding fraction to be 1 and hence all four to be 1. Otherwise all are 0. Both boundary choices work too."]
@view turn [layers=main,-first,-second,centre] [ask="All four fractions agree. Which motion of the rectangle sends M to P and N to Q?"] [note="A half-turn about the rectangle centre O sends directed side AB to CD and BC to DA. Equal fractions put M and P opposite about O, and likewise N and Q. The diagonals bisect each other, so MNPQ is a parallelogram."]
@view test [layers=main,first,-second,centre] [ask="If the inner shape is a parallelogram, must all four areas agree? Which part of our reasoning reverses?"] [note="Opposite sides MN and PQ of the inner parallelogram agree as opposite vectors. Comparing their components along AB and BC gives x=z and y=w. The remaining adjacent corner quotients x(1−y) and y(1−x) need not match. For example x=z=1/4 and y=w=1/2 give two distinct areas, each occurring twice."]
# Four triangles of equal area in a rectangle

A = (-4, 3)
B = (4, 3)
D = on(ray(A, rotate(B, A, -90)), 5/8)
C = translate(D, A, B)
rect = polygon(A, B, C, D)
M = on(segment(A, B), 3/8) [label_angle=100, label_dist=13]
k = ratio(A, M, A, B)
N = homothety(C, B, k) [label_angle=10, label_dist=14]
P = homothety(D, C, k) [label_angle=280, label_dist=13]
Q = homothety(A, D, k) [label_angle=190, label_dist=14]
q = polygon(M, N, P, Q) [color=teal]

am = segment(A, M) [color=orange, layers=first]
aq = segment(A, Q) [color=orange, layers=first]
bm = segment(B, M) [color=blue, layers=first]
bn = segment(B, N) [color=blue, layers=first]

cn = segment(C, N) [color=purple, layers=second]
cp = segment(C, P) [color=purple, layers=second]
dp = segment(D, P) [color=teal, layers=second]
dq = segment(D, Q) [color=teal, layers=second]

O = midpoint(A, C) [layers=centre]
mp = segment(M, P) [color=orange, layers=centre]
nq = segment(N, Q) [color=purple, layers=centre]
