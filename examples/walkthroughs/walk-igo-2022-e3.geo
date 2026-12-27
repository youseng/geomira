@version 2
@writeup "## IGO 2022 Elementary P3\n\nLet $ABCDE$ be a convex pentagon such that $AB = BC = CD$ and $\\angle BDE = \\angle EAC = 30 ^{\\circ}$. Find the possible values of $\\angle BEC$.\n"
# Explore with A, D. Keep the indicated order, incidences and nondegenerate cuts. Reset to the opening for the prompts.
@title "IGO 2022 Elementary P3 · Reading a thirty-degree condition backwards"
@layer left [visible=false]
@layer right [visible=false]
@layer chords [visible=false]
@layer candidate [visible=false]
@layer angle [visible=false]
@view start [layers=main,-left,-right,-chords,-candidate,-angle] [ask="AB = BC = CD gives two natural circles of the same radius. Which two vertices are already known to lie on each circle?"] [note="The circle centred at B passes through A and C. The circle centred at C passes through B and D. Each has a centre and two known points. The 30° angle at A suggests adding one further point to the first circle, then testing it against the second condition."]
@view first [layers=main,left,-right,-chords,-candidate,-angle] [ask="On the circle centred at B, which central angle produces an inscribed angle of 30° on a chord from C?"] [note="A central angle of 60° would do it. The corresponding chord has length BC because its two radii form an equilateral triangle with it. Pick the candidate U on the same side of BC as A and D, and check the angle at D too."]
@view second [layers=main,-left,right,-chords,-candidate,-angle] [ask="Try U on the same side of BC as E, with BCU equilateral. Why does the circle centred at C also give a 30° condition?"] [note="It contains B, D and U, and the angle BCU is 60°. Hence the chord BU gives a 30° turn between DB and DU as lines. Working with directed line angles will cover a vertex lying on the shorter rather than the longer arc."]
@view lines [layers=main,left,right,chords,-candidate,-angle] [ask="Can U differ from E? Orient BC to the right and read the angles from AC to AE and DB to DE modulo 180°."] [note="By convexity the two turns are +30° and −30° respectively. On the first circle the turn from AC to AU is half the turn from BC to BU, so +30° modulo 180°. On the second the turn from DB to DU is half the turn from CB to CU, so −30°. Thus both AE and DE contain U. If U equals A or D, the corresponding incidence is automatic."]
@view unique [layers=main,-left,-right,-chords,candidate,-angle] [ask="Both AE and DE contain U. What does convexity force? Which value of ∠BEC does that leave?"] [note="The lines AE and DE are distinct since the three consecutive vertices D,E,A cannot be collinear. Their only intersection is E. Hence U = E and BCE is equilateral. The only possible angle BEC is 60°. For a question about possible values, also check that an example exists."]
@view check [layers=main,-left,-right,-chords,candidate,angle] [ask="Can the value 60° really occur? Try B = (−1,0), C = (1,0) and E = (0,√3). Where could we place A and D?"] [note="Take A = (−1−√3,1) and D = (1+√3,1). Then AB = BC = CD = 2. The consecutive side directions are −30°, 0°, 30°, 165° and 195°, giving the convex pentagon. In particular AC points at −15° and AE at 15°, so ∠EAC = 30°. Reflection gives ∠BDE = 30° too. Thus 60° is attained."]
# Three consecutive equal sides and two angles of thirty degrees

B = (-2, 0)
C = (2, 0)
A = on(circle(B, C), 145)
D = on(circle(C, B), 25)
E = intersect(rotate(ray(A, C), A, 30), rotate(ray(D, B), D, -30))
pentagon = polygon(A, B, C, D, E)
ac = segment(A, C) [color=teal]
bd = segment(B, D) [color=teal]
be = segment(B, E) [color=purple]
ce = segment(C, E) [color=purple]
u = mark_segment(A, B)
v = mark_segment(B, C)
w = mark_segment(C, D)
a = angle(B, D, E) [show, digits=0]
b = angle(E, A, C) [show, digits=0]

left = circle(B, C) [color=blue, dash=dashed, layers=left]

right = circle(C, B) [color=teal, dash=dashed, layers=right]

a1 = segment(A, E) [color=purple, width=2, layers=chords]
d1 = segment(D, E) [color=purple, width=2, layers=chords]

tri = polygon(B, C, E) [color=orange, layers=candidate]
c1 = mark_angle(E, B, C) [color=orange, layers=candidate]
c2 = mark_angle(B, C, E) [color=orange, layers=candidate]

goal = mark_angle(B, E, C) [color=purple, layers=angle]
