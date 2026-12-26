@version 1
@title "Reflection across BC"
@layer ring [visible=false]
@layer lower [visible=false]
@layer upper [visible=false]
@layer finish [visible=false]
@view conjecture [layers=main,-ring,-lower,-upper,-finish] [ask="Where does H′ lie as A moves?"] [note="PRIVATE_conjecture"]
@view reveal [layers=main,ring,-lower,-upper,-finish]
@view askReflection [layers=main,ring,-lower,-upper,-finish] [ask="Why? Which angles does the reflection make equal?"] [note="PRIVATE_askReflection"]
@view reflection [layers=main,ring,lower,upper,-finish]
@view askSum [layers=main,ring,lower,upper,-finish] [ask="How is ∠BHC related to ∠BAC?"] [note="PRIVATE_askSum"]
@view sum [layers=main,ring,lower,upper,finish]
A = (-37/10, 69/5) [color=blue]
B = (-10, 0)
C = (10, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
R = reflect(H, line(B, C)) [label="H′", color=orange]
D = foot(A, B, C) [hidden]
E = foot(B, C, A) [hidden]
F = foot(C, A, B) [hidden]
ah = segment(A, H) [dash=dashed, color=gray]
be = segment(B, E) [dash=dashed, color=gray]
cf = segment(C, F) [dash=dashed, color=gray]
hr = segment(H, R) [dash=dashed, color=orange]
square = mark_right(H, D, C)
u = mark_segment(H, D) [color=orange]
v = mark_segment(D, R) [color=orange]
w = circumcircle(A, B, C) [color=blue, layers=ring]
br = segment(B, R) [color=orange, layers=lower]
cr = segment(C, R) [color=orange, layers=lower]
ar = mark_angle(B, R, C) [color=orange, layers=lower]
bh = segment(B, H) [color=orange, layers=upper]
ch = segment(C, H) [color=orange, layers=upper]
atH = mark_angle(B, H, C) [color=orange, layers=upper]
atA = mark_angle(B, A, C) [color=blue, layers=finish]
sqE = mark_right(B, E, C) [layers=finish]
sqF = mark_right(C, F, B) [layers=finish]
