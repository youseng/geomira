@version 2
@writeup "## IGO 2026 Intermediate P3\n\nLet $ABCD$ be a parallelogram. Points $A'$ (distinct from $A$) and $C'$ (distinct from $C$) lie on the lines $AB$ and $CB$, respectively, such that\n\n$$DA = DA', \\qquad DC = DC'.$$\n\nThe lines $A'C$ and $AC'$ meet the line $BD$ at $E$ and $F$, respectively. Prove that the circumcircles of triangles $A'EF$ and $C'EF$ have equal radii.\n"
@title "IGO 2026 Intermediate P3 · Look above and below the common chord"
@layer axis [visible=false]
@layer first [visible=false]
@layer equal [visible=false]
@layer one [visible=false]
@layer two [visible=false]
@layer match [visible=false]
@view read [layers=main,-axis,-first,-equal,-one,-two,-match] [ask="Both circles pass through E,F. Where do their centres lie? Which relation between the centres would give equal radii?"] [note="They lie on the perpendicular bisector of EF. If they are reflections in BD, the reflection fixes E,F and sends one circle to the other. Use BD as the horizontal axis, so we need opposite signed heights."]
@view frame [layers=main,axis,-first,-equal,-one,-two,-match] [ask="Use B=(0,0), D=(1,0), A=(p,q). What are C and the coordinates of the points on BA and BC?"] [note="C=(1−p,−q). Write A′=aA and C′=bC, with signed multipliers. Put E=(t,0) and F=(s,0). The given circumcircles require a,b nonzero, t≠s and q≠0."]
@view divide [layers=main,axis,first,-equal,-one,-two,-match] [ask="How does the line from aA to C cross BD? Express t in terms of a. What is the corresponding formula for s?"] [note="The point (aA+aC)/(1+a) lies on A′C and equals aD/(1+a). Hence t=a/(1+a), and s=b/(1+b) by the same argument. The denominators cannot vanish because the intersections are finite."]
@view length [layers=main,axis,-first,equal,-one,-two,-match] [ask="We have t=a/(1+a). Expand DA′²=DA² and cancel a−1. What does a(p²+q²) become?"] [note="Subtract the squared distances to (1,0). This gives (a−1)((a+1)(p²+q²)−2p)=0. Since A′ differs from A, a(p²+q²)=2pt. Similarly b((1−p)²+q²)=2(1−p)s."]
@view circle [layers=main,axis,-first,-equal,one,-two,-match] [ask="A circle through E,F has equation (x−t)(x−s)+y²−2hy=0. What is h? Can you substitute A′ using a(p²+q²)=2pt?"] [note="Completing squares gives centre ((t+s)/2,h). Substituting (ap,aq) and dividing by a yields 2qh=2pt−p(t+s)+ts/a. As t/a=1−t, the result is 2qh=p(t−s)+s(1−t)."]
@view other [layers=main,axis,-first,-equal,-one,two,-match] [ask="For the first centre 2qh=p(t−s)+s(1−t). Replace p,q,t,s by 1−p,−q,s,t. What happens to the right side?"] [note="For the second centre at height k, substitution of C′ gives −2qk=(1−p)(s−t)+t(1−s). Expanding shows this is p(t−s)+s(1−t), exactly the earlier expression. Thus k=−h."]
@view check [layers=main,axis,-first,-equal,one,two,match] [ask="The centres have opposite heights. Why does this finish the proof even if E or F lies outside segment BD?"] [note="Their common horizontal coordinate is (t+s)/2. Reflection in BD interchanges the centres and fixes E and F. Thus the radii agree. Only signed multipliers and coordinates were used, so the order on the lines never mattered."]
# Two circles meeting on a parallelogram diagonal

A = (0, 0)
B = (6, 0)
D = (2.1, 3.9)
C = translate(D, A, B)
q = polygon(A, B, C, D)
A' = intersect(circle(D, A), line(A, B), other(A))
C' = intersect(circle(D, C), line(C, B), other(C))
s = segment(B, C')
E = intersect(line(A', C), line(B, D))
F = intersect(line(A, C'), line(B, D))
d = segment(D, F) [color=gray]
e = segment(A', C) [color=purple]
f = segment(A, F) [color=purple]
u = circumcircle(A', E, F) [color=blue, layers=one]
v = circumcircle(C', E, F) [color=teal, layers=two]
U = circumcenter(A', E, F) [color=blue, layers=one]
V = circumcenter(C', E, F) [color=teal, layers=two]

db = line(B, D) [color=orange, layers=axis]

ba = line(B, A) [color=gray, layers=first]
bc = line(B, C) [color=gray, layers=first]
acp = line(A, C') [color=teal, layers=first]
apc = line(A', C) [color=blue, layers=first]

da = segment(D, A) [color=blue, layers=equal]
dap = segment(D, A') [color=blue, layers=equal]
dc = segment(D, C) [color=teal, layers=equal]
dcp = segment(D, C') [color=teal, layers=equal]
claim DA = DA'
claim DC = DC'

ue = segment(U, E) [color=blue, layers=one]

ve = segment(V, E) [color=teal, layers=two]

uv = segment(U, V) [color=purple, layers=match]
claim UE = VE
claim perpendicular(UV, BD)
