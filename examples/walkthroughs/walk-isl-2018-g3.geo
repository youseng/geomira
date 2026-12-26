@version 2
@writeup "## ISL 2018 G3\n\nA circle $\\omega$ of radius $1$ is given. A collection $T$ of triangles is called good, if the following conditions hold:\n\n(i) each triangle from $T$ is inscribed in $\\omega$;\n\n(ii) no two triangles from $T$ have a common interior point.\n\nDetermine all positive real numbers $t$ such that, for each positive integer $n$, there exists a good collection of $n$ triangles, each of perimeter greater than $t$.\n"
@title "ISL 2018 G3 · When thin triangles beat a perimeter bound"
@layer initial [visible=true]
@layer split [visible=false]
@layer cut [visible=false]
@layer first [visible=false]
@layer edge [visible=false]
@layer next [visible=false]
@layer last [visible=false]
@layer sample [visible=false]
@view read [layers=main,initial,-split,-cut,-first,-edge,-next,-last,-sample] [ask="The unit circle has diameter 2. What strict lower bound does that give for the perimeter of one triangle with a diameter side?"] [note="Take diameter BC and any A on the open semicircle. BA + AC > BC, so the perimeter is strictly greater than 4. Ask whether the extra amount must survive uniformly when the number of triangles grows."]
@view split [layers=main,initial,split,cut,-first,-edge,-next,-last,-sample] [ask="Insert D on arc AC. BDC still has the diameter. As D tends to C, what happens to the perimeter of BAD?"] [note="It tends to BA + AC + CB, strictly above 4. Continuity gives a choice of D close enough to C. BAD and BDC have disjoint interiors because A and C are on opposite sides of BD. The original chord AC can now be discarded."]
@view repeat [layers=main,-initial,split,-cut,first,edge,next,-last,-sample] [ask="Now split only the last triangle. Why can this construction continue for any finite number of steps?"] [note="The current last triangle has BC as a side and its other vertex on the semicircle. Replace it by a new pair, choosing the new point on the remaining arc towards C. The fan order keeps the earlier interiors disjoint. Each step adds one triangle."]
@view bound [layers=main,-initial,split,-cut,first,edge,-next,last,-sample] [ask="Every perimeter can exceed 4, yet can they all exceed 4 + 2ε for one fixed ε > 0? Look for a cost in area."] [note="When the semiperimeter is s > 2 + ε, no side a exceeds 2. Thus s − a > ε and likewise for the other two sides. Ask which area formula contains exactly those three factors."]
@view area [layers=main,-initial,-split,-cut,-first,-edge,-next,-last,sample] [ask="Heron gives area² = s(s − a)(s − b)(s − c) > 2ε³. How many such triangles can fit in the disk?"] [note="The total area cannot exceed π because only boundaries may overlap. Therefore n < π/√(2ε³), a finite upper bound for each fixed positive ε. There is no single positive gap above 4 that works for every n."]
@view finish [layers=main,-initial,split,-cut,first,edge,-next,last,-sample] [ask="The answer is 0 < t ≤ 4. Why is the endpoint included even though the question demands a strict inequality?"] [note="For each finite fan, every triangle is nondegenerate and the inequalities remain strict. The minimum excess can shrink as n grows. Swapping “for every n” with “there is one fixed excess” would change the problem."]
O = (0, 0) [hidden]
ω = circle(O, 1) [color=gray]
B = on(ω, 180)
C = reflect(B, O)
A = on(ω, 95)
base = segment(B, C) [color=blue]

ba = segment(B, A) [color=blue, layers=initial]
ac = segment(A, C) [color=blue, layers=initial]

D = on(ω, 41) [layers=split]

bd = segment(B, D) [color=purple, layers=cut]
ad = segment(A, D) [color=purple, layers=cut]
dc = segment(D, C) [color=purple, layers=cut]

left = polygon(B, A, D) [color=blue, layers=first]

E = on(ω, 20) [layers=edge]

right = polygon(B, D, C) [color=teal, layers=next]
ne = segment(B, E) [color=orange, layers=next]
ed = segment(D, E) [color=orange, layers=next]
ec = segment(E, C) [color=orange, layers=next]

mid = polygon(B, D, E) [color=purple, layers=last]
end = polygon(B, E, C) [color=teal, layers=last]

tri = polygon(B, A, C) [color=orange, layers=sample]
height = segment(A, foot(A, B, C)) [color=purple, layers=sample]
