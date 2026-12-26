@version 2
@writeup "## IGO 2019 Elementary P4\n\nQuadrilateral $ABCD$ is given such that $\\angle DAC = \\angle CAB = 60^\\circ$, and $AB = BD - AC$. Lines $AB$ and $CD$ intersect each other at point $E$. Prove that $\\angle ADB = 2\\angle BEC$.\n"
@title "IGO 2019 Elementary P4 · Turn a sum of lengths into a base angle"
@layer point [visible=false]
@layer twin [visible=false]
@layer mark [visible=false]
@layer end [visible=false]
@view start [layers=main,-point,-twin,-mark,-end] [ask="Rewrite AB = BD − AC as a sum. Where should a copy of AC go to make an isosceles triangle with vertex B?"] [note="Extend BA beyond A to F with AF = AC. Then BF = BA+AF = BD. The new point also exploits the fact that the two 60° angles leave a third one on the straight line."]
@view point [layers=main,point,-twin,-mark,-end] [ask="Why does AD bisect ∠FAC? Which congruence brings the new point back to the original figure?"] [note="Since ∠DAB = 120°, ∠FAD = 60° = ∠DAC. With AF = AC and AD shared, triangles FAD and CAD are congruent. Thus ∠ADF = ∠ADC."]
@view equal [layers=main,point,twin,-mark,-end] [ask="Set φ = ∠ADF = ∠ADC. How can you express the base angle at F in triangle FDB?"] [note="In triangle FAD, ∠AFD = 120°−φ. Rays FA and FB agree, so this is ∠DFB too. As BF = BD, the angle ∠FDB at D also equals 120°−φ."]
@view subtract [layers=main,point,twin,mark,-end] [ask="Which angle must be removed from ∠FDB to obtain ∠ADB?"] [note="DA lies inside ∠FDB. Subtract φ and obtain ∠ADB = 120°−2φ. This tells us exactly what we want the angle at E to be."]
@view finish [layers=main,-point,-twin,mark,end] [ask="Read triangle ADE with C on DE. How does its third angle finish the comparison?"] [note="The angle at A is 120° and ∠ADE = φ. Thus ∠BEC = ∠AED = 60°−φ, exactly half the angle found at D. We used the convex order, so check where E must be."]
@view order [layers=main,point,-twin,-mark,end] [ask="In the convex quadrilateral, how do AC < AD and the order of the vertices force E beyond B?"] [note="AC = BD−AB < AD. Both rays make a 60° inclination with line AB, so D is higher than C. Extending DC reaches AB to the right of A. Convexity excludes meeting the segment AB. For a concave reading take AB = 5 and AD = 1. Then AC = √31−5 and AE = AC/(1−AC) < 5. Ray EB reverses and the assertion fails."]
# Two sixty-degree angles and a length difference

A = (0, 0)
B = (5, 0)
D = on(ray(A, rotate(B, A, 120)), 4/5)
C = divide(A, rotate(B, A, 60), (dist(B, D) - dist(A, B))/dist(A, B))
quad = polygon(A, B, C, D)
ac = segment(A, C) [color=blue]
bd = segment(B, D) [color=teal]
E = intersect(line(A, B), line(D, C))
be = segment(B, E) [color=gray]
ce = segment(C, E) [color=gray]
a = angle(D, A, C) [show, digits=0]
b = angle(C, A, B) [show, digits=0]

F = reflect(rotate(C, A, -60), A) [color=orange, layers=point]
af = segment(A, F) [color=orange, layers=point]
df = segment(D, F) [color=orange, layers=point]

bf = mark_segment(B, F) [color=teal, layers=twin]
mark = mark_segment(B, D) [color=teal, layers=twin]

phi = mark_angle(A, D, C) [color=purple, layers=mark]

target = mark_angle(B, E, C, 2) [color=teal, layers=end]

claim BF = BD
claim AF = AC
