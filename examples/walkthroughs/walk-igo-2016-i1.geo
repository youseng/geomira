@version 2
@writeup "## IGO 2016 Intermediate P1\n\nIn trapezoid $ABCD$ with $AB \\parallel CD$, $\\omega_1$ and $\\omega_2$ are two circles with diameters $AD$ and $BC$, respectively. Let $X$ and $Y$ be two arbitrary points on $\\omega_1$ and $\\omega_2$, respectively. Show that the length of segment $XY$ is not more than half of the perimeter of $ABCD$.\n"
# Explore with C. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2016 Intermediate P1 · Travel through the two centres"
@layer centres [visible=false]
@layer path [visible=false]
@layer diagonal [visible=false]
@layer extremes [visible=false]
@view start [layers=main,-centres,-path,-diagonal,-extremes] [ask="Point X may move around one circle and Y around the other. Which two fixed points could make the moving lengths constant?"] [note="Use the centres M and N. The broken route X→M→N→Y has two pieces of fixed length given by radii and one piece depending only on the trapezoid."]
@view route [layers=main,centres,path,-diagonal,-extremes] [ask="The triangle inequality gives XY≤XM+MN+NY. What is left to bound after replacing both radii?"] [note="XM=AD/2 and NY=BC/2. We need MN≤(AB+CD)/2. The parallel bases suggest splitting MN into the midsegments of two triangles."]
@view divide [layers=main,centres,-path,diagonal,-extremes] [ask="Take T at the midpoint of AC. Which sides are parallel to MT and TN? How long are these two pieces?"] [note="In ADC, MT ∥ DC and MT=DC/2. In ABC, TN ∥ AB and TN=AB/2. Both displacements point along the same direction since the bases AB and DC are codirected. Hence M,T,N occur in order."]
@view sum [layers=main,centres,path,diagonal,-extremes] [ask="Thus MN=(AB+CD)/2. What perimeter appears when you add both radii?"] [note="We get XY≤AD/2+(AB+CD)/2+BC/2, exactly half the perimeter of ABCD. For equality the original broken route has to straighten without any reversal."]
@view sharp [layers=main,centres,-path,-diagonal,extremes] [ask="Which points on the two circles make the four stops occur on a single line in the right order?"] [note="Take X′ on ray NM beyond M and Y′ on ray MN beyond N. Then X′,M,N,Y′ are collinear in this order and X′Y′ equals the whole bound. This shows it cannot be improved."]
# A segment joining points on two diameter circles

A = (-3, 4)
B = (2, 4)
D = (-4, 0)
C = on(parallel(D, line(A, B)), 17/10)
q = polygon(A, B, C, D)
ω_1 = diameter_circle(A, D) [color=blue, label="ω_1"]
ω_2 = diameter_circle(B, C) [color=teal, label="ω_2"]
X = on(ω_1, 141)
Y = on(ω_2, 40)
s = segment(X, Y) [color=purple]
M = midpoint(A, D) [layers=centres]
N = midpoint(B, C) [layers=centres]

xm = segment(X, M) [color=orange, layers=path]
mn = segment(M, N) [color=orange, layers=path]
ny = segment(N, Y) [color=orange, layers=path]

ac = segment(A, C) [color=gray, dash=dashed, layers=diagonal]
T = midpoint(A, C) [layers=diagonal]
mt = segment(M, T) [color=blue, width=3, layers=diagonal]
tn = segment(T, N) [color=teal, width=3, layers=diagonal]

X' = homothety(N, M, -dist(M, A) / dist(M, N)) [layers=extremes]
Y' = homothety(M, N, -dist(N, B) / dist(M, N)) [layers=extremes]
pole = segment(X', Y') [color=orange, width=3, layers=extremes]
