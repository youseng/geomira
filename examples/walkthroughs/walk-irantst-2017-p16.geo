@version 2
@writeup "## Iran TST 2017 P16\n\nThere are 6 points on the plane such that no three of them are collinear. We know that among every 4 points of them, there exists a point that its power with respect to the circle passing through the other three points is a constant value $k$ (power of a point in the interior of a circle has a negative value). Prove that $k=0$ and all 6 points lie on a circle.\n"
@title "Iran TST 2017 P16 · Count repeated powers before drawing the circle"
@layer through_ABC [visible=false]
@layer one [visible=false]
@layer two [visible=false]
@layer shared [visible=false]
@layer chord [visible=false]
@view start [layers=main,-through_ABC,-one,-two,-shared,-chord] [ask="For each four-point set, mark one point whose power relative to the other three is k. How many marks are assigned?"] [note="There are 6 choose 4 = 15 four-point sets, so exactly 15 marks. Pick just one valid point for each set, even if several choices work. The picture shows one possible arrangement. We will use no geometric assumptions beyond the question."]
@view repeat [layers=main,-through_ABC,one,-two,-shared,-chord] [ask="If six points share fifteen marks, how many different triples must accompany some point A?"] [note="By the pigeonhole principle some A receives at least three marks, since two each gives only twelve. The three marked sets are distinct. Removing A gives three distinct triples from the other five points."]
@view pairs [layers=main,-through_ABC,-one,two,-shared,-chord] [ask="Each triple omits a pair from those five points. Can all three omitted pairs be disjoint? What must two triples share?"] [note="Three disjoint pairs need six points, so two omissions share an element. Their union therefore uses only three points, leaving two that lie in both triples. Relabel the common points B,C and the remaining members D,E. For example, omitting E,F and D,F leaves B,C,D and B,C,E."]
@view axis [layers=main,-through_ABC,-one,-two,shared,-chord] [ask="A has the same power k in (BCD) and (BCE). If these circles were distinct, where would A have to lie?"] [note="The difference of the two powers is affine. For distinct circles meeting at B,C it vanishes exactly on line BC, their radical axis. Thus A would be collinear with B,C, forbidden. Hence the circles must coincide and B,C,D,E are concyclic."]
@view zero [layers=main,through_ABC,-one,-two,shared,-chord] [ask="Use the four-point condition again, now for B,C,D,E alone. Why does this force k = 0 even if we do not know its marked point?"] [note="Any choice among those four is on the circle determined by the other three, so every possible mark has power zero. The common value k must be zero. In any quartet, a point with zero power lies on the circle of the other three. Therefore every quartet is cyclic."]
@view finish [layers=main,through_ABC,-one,-two,-shared,chord] [ask="Fix A,B,C. How do the three quartets containing them complete the argument? What was the role of no three collinear?"] [note="Apply cyclicity to ABCD, ABCE and ABCF. Their circles are all the unique circle through A,B,C. Thus all six points lie on it. Noncollinearity guaranteed uniqueness for each triple and excluded the distinct-circle alternative at the radical axis."]
# Power of a point for each quartet
# Source: https://www.scribd.com/document/776868664/Iran-IMO-Booklet-2000-24

# Test 3, day 2, problem 4.

# 2017 Team Selection Test, p. 16.

# The final two stages reveal a common circle.
A = (-5, 1)
B = (2, 4)
C = (4, -2)
w = circumcircle(A, B, C) [color=blue, layers=through_ABC]
L = circumcenter(A, B, C) [hidden]
D = on(w, 262.3286928678042) [color=purple]
E = on(w, 207.32869286780416) [color=purple]
F = on(w, 115.32869286780416) [color=purple]

bcd = polygon(B, C, D) [color=blue, layers=one]
ab1 = segment(A, B) [color=orange, dash=dashed, layers=one]

p1 = segment(E, F) [color=orange, width=2, layers=two]
p2 = segment(D, F) [color=purple, width=2, layers=two]
bc1 = segment(B, C) [color=blue, width=2, layers=two]

cd = segment(C, D) [color=blue, layers=shared]
bd = segment(B, D) [color=blue, layers=shared]
ce = segment(C, E) [color=teal, layers=shared]
be = segment(B, E) [color=teal, layers=shared]
bc = line(B, C) [color=orange, dash=dashed, layers=shared]

abc = polygon(A, B, C) [color=orange, layers=chord]
