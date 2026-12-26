@version 2
@writeup "## IGO 2017 Elementary P3\n\nIn the regular pentagon $ABCDE$, the perpendicular at $C$ to $CD$ meets $AB$ at $F$. Prove that $AE+AF=BE$.\n"
@title "IGO 2017 Elementary P3 · Reflect a diagonal in the perpendicular"
@layer diagonal [visible=false]
@layer bisect [visible=false]
@layer image [visible=false]
@layer small [visible=false]
@layer result [visible=false]
@view start [layers=main,-diagonal,-bisect,-image,-small,-result] [ask="All diagonals of a regular pentagon are equal. Which one could replace BE in the target and bring C into play?"] [note="Use AC=BE and BC=AE. Then the target is AC−BC=AF. If we could lay AC along ray CB, its excess over BC would be visible beyond B."]
@view angles [layers=main,diagonal,-bisect,-image,-small,-result] [ask="Triangle ABC has equal sides AB and BC and vertex angle 108°. Why must the perpendicular CF bisect ∠BCA?"] [note="∠BCA=∠BAC=36°. The interior bisector from C makes 18° with CB. As ∠BCD=108°, it makes 90° with CD. Its intersection with AB is therefore F."]
@view mirror [layers=main,diagonal,bisect,image,-small,-result] [ask="Reflect A across CF to G. Which ray contains G, and which two distances to G can you write immediately?"] [note="The reflection sends ray CA to CB. Thus CG=CA and FG=FA. In ABC the 108° angle is opposite AC, so AC>BC and G is beyond B on ray CB. Now BG=AC−BC."]
@view small [layers=main,-diagonal,-bisect,image,small,-result] [ask="Look at triangle BFG. The angle FBG is 72°. How does reflection tell us the angle BGF?"] [note="BG extends CB so ∠FBG=180°−108°=72°. From G, rays GB and GC agree. Reflection gives ∠BGF=∠CGF=∠CAF=36°. Therefore ∠BFG=72°, giving BG=FG."]
@view finish [layers=main,diagonal,-bisect,image,-small,result] [ask="Since BG=FG=AF, what does the straight segment CG measure in two ways?"] [note="CG=CA=BE by reflection and equal diagonals. Also CG=CB+BG=AE+AF. This identifies the two pieces of the requested sum."]
@view transfer [layers=main,diagonal,bisect,-image,-small,-result] [ask="If you knew only that AB=BC and ∠ABC=108°, which part of the argument would still work?"] [note="With F defined by the internal bisector at C, reflection still gives AF=AC−BC. The pentagon supplies the perpendicular construction and lets us rename the diagonal and side."]
# A perpendicular in a regular pentagon

A = (-2, 3)
B = (2, 3)
C = rotate(A, B, 108)
D = rotate(B, C, 108)
E = rotate(C, D, 108)
q = polygon(A, B, C, D, E)
F = intersect(line(A, B), perp(C, line(C, D)))
s_1 = segment(C, F) [color=teal]
s_2 = segment(B, E) [color=purple]
r = mark_right(F, C, D) [color=teal]

ac = segment(A, C) [color=orange, layers=diagonal]

a1 = mark_angle(B, C, F) [color=teal, layers=bisect]
a2 = mark_angle(F, C, A) [color=teal, layers=bisect]

G = reflect(A, line(C, F)) [layers=image]
bg = segment(B, G) [color=orange, layers=image]
fg = segment(F, G) [color=blue, layers=image]

b1 = mark_angle(F, B, G) [color=purple, layers=small]
b2 = mark_angle(B, F, G) [color=purple, layers=small]

af = segment(A, F) [color=blue, width=3, layers=result]
ae = segment(A, E) [color=teal, width=3, layers=result]
cb = segment(C, B) [color=teal, width=3, layers=result]

claim BG = FG
claim AE + AF = BE
