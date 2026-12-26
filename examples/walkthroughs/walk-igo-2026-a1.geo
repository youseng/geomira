@version 2
@writeup "## IGO 2026 Advanced P1\n\nLet $ABC$ be a triangle. Point $K$ lies on $AC$ such that $BK = BC$ ($K \\ne C$). Let $A'$ be the reflection of $A$ about $B$. Prove that the distance from $A'$ to the line through $C$ perpendicular to $AC$ is equal to $AK$.\n"
@title "IGO 2026 Advanced P1 · Two midpoints on the same line"
@layer drop [visible=false]
@layer project [visible=false]
@layer pairs [visible=false]
@layer distance [visible=false]
@view start [layers=main,-drop,-project,-pairs,-distance] [ask="BK = BC. Which line through B splits the segment KC into equal pieces?"] [note="The perpendicular bisector of KC passes through B. Since K and C lie on AC, drop the perpendicular from B to AC. Its foot M is the midpoint of KC."]
@view foot [layers=main,drop,-project,-pairs,-distance] [ask="M is the midpoint of KC. If X is the projection of A′ onto AC, what does the reflection in B say about AX?"] [note="B is the midpoint of AA′. The perpendicular BM runs parallel to A′X, so in triangle AA′X the midpoint theorem makes M the midpoint of AX too. This remains true if X = A, by projecting the midpoint directly."]
@view double [layers=main,drop,project,-pairs,-distance] [ask="AX and KC have the same midpoint M. How does a half-turn about M move the pair A,K?"] [note="It sends A to X and K to C. A half-turn preserves distance, so AK = XC. This reasoning does not depend on the order of the four points on the line."]
@view turn [layers=main,drop,project,pairs,-distance] [ask="AK = XC. Let J be the foot from A′ to the given blue line. How can we see XC as a distance from A′?"] [note="A′J is parallel to AC and CJ is parallel to XA′. The opposite sides XC and A′J of rectangle X C J A′ have equal length. If X = C, both are zero."]
@view finish [layers=main,-drop,project,pairs,distance] [ask="The distance A′J equals XC = AK. Which step would still work if K and C were on opposite sides of A?"] [note="All of them. Equal distances from B give a common midpoint on the entire line AC. The half-turn compares ordinary lengths, so it needs no subtraction of directed segments."]
# Reflection in B and a perpendicular through C

A = (-4, 0)
B = (1.3, 4.6)
C = (4, 0)
abc = polygon(A, B, C)
K = intersect(line(A, C), circle(B, C), other(C))
k = segment(B, K) [color=teal]
A' = homothety(A, B, -1)
a = segment(B, A') [color=gray]
l = perp(C, line(A, C)) [color=blue]
J = foot(A', l) [layers=distance]
h = segment(A', J) [color=purple, layers=distance]
r = mark_right(A', J, C) [layers=distance]

M = foot(B, A, C) [color=orange, layers=drop]
bm = segment(B, M) [color=orange, layers=drop]
mb = mark_right(B, M, C) [color=orange, layers=drop]

X = foot(A', A, C) [color=teal, layers=project]
ax = segment(A', X) [color=teal, layers=project]
mX = segment(C, X) [color=gray, layers=project]

ak = segment(A, K) [color=purple, width=3, layers=pairs]
xc = segment(X, C) [color=purple, width=3, layers=pairs]

cj = segment(C, J) [color=blue, layers=distance]
