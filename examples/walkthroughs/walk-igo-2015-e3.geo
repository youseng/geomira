@version 2
@writeup "## IGO 2015 Elementary P3\n\nIn the figure below, we know that $AB = CD$ and $BC = 2AD$. Prove that $\\angle BAD = 30^\\circ$.\n"
@title "IGO 2015 Elementary P3 · Read a sloping side in two directions"
@layer projection [visible=false]
@layer across [visible=false]
@layer target [visible=false]
@view start [layers=main,-projection,-across,-target] [ask="Take AD as one unit. Which side is now fixed, and which two sides can share a variable x?"] [note="BC=2 and AB=CD=x. The picture supplies the right angle at B and ∠BCD=30°. Projecting CD onto BC and its perpendicular will let us express the length of AD in terms of x alone."]
@view foot [layers=main,projection,-across,-target] [ask="Drop DH perpendicular to BC. What lengths does the 30° angle give in triangle CDH?"] [note="DH=x/2 and CH=√3 x/2. Work along the line from B toward C, so the signed displacement from B to H is 2−√3 x/2 even if we have yet to locate H on the segment."]
@view level [layers=main,projection,across,-target] [ask="Take T on AB at the level of D. We know AT=x/2. What equation comes from right triangle ATD?"] [note="The perpendicular components of AD give 1=x²/4+(2−√3 x/2)². The squared displacement works for either sign. Expanding gives x²−2√3 x+3=0."]
@view solve [layers=main,projection,across,-target] [ask="The equation is (x−√3)²=0. What fraction of AD is TD, and what angle at A does that force?"] [note="x=√3 gives BH=TD=2−3/2=1/2 and AT=√3/2. Thus the acute angle TAD has sine 1/2 and is 30°. T lies between A and B, so this is ∠BAD."]
@view check [layers=main,-projection,across,target] [ask="The angle is 30°. What would happen to AD if AB and CD both grew while BC stayed at 2?"] [note="With the two marked angles fixed we have AD²=1+(x−√3)². Changing x away from √3 in either direction makes AD strictly longer. This explains why there was only one possible value of x."]
# A right angle and a 30° angle

B = (-4, 3)
C = (4, 3)
A = homothety(rotate(C, B, -90), B, sqrt(3) / 2)
D = intersect(ray(C, rotate(B, C, 30)), circle(C, dist(A, B)), along(+))
q = polygon(A, B, C, D)
r = mark_right(A, B, C) [color=teal]
a = angle(B, C, D) [show, digits=0, color=teal, label_dist=37]
t = mark_segment(A, B) [color=teal]
u = mark_segment(C, D) [color=teal]

H = foot(D, B, C) [layers=projection]
dh = segment(D, H) [color=orange, layers=projection]
m = mark_right(D, H, C) [layers=projection]

T = foot(D, A, B) [layers=across]
td = segment(T, D) [color=blue, layers=across]
n = mark_right(A, T, D) [layers=across]

goal = mark_angle(B, A, D) [color=purple, layers=target]
