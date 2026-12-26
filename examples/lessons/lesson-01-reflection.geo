@version 1
@title "Reflection of the orthocentre"
@layer ring [visible=false]
@layer lower [visible=false]
@layer upper [visible=false]
@layer finish [visible=false]
@view conjecture [layers=main,-ring,-lower,-upper,-finish] [ask="Where does H′ lie as A moves?"] [note="Drag A a little to the right. H is the orthocentre and H′ is its reflection across BC. Wait for a prediction before showing the circle."]
@view reveal [layers=main,ring,-lower,-upper,-finish] [note="Drag A up and down. The circumcircle changes with A, but H′ stays on it. Ask which four points lie on the circle."]
@view askReflection [layers=main,ring,-lower,-upper,-finish] [ask="Why? Which angles does the reflection make equal?"] [note="Drag A back towards its starting place. Ask which points the reflection fixes. B and C stay put."]
@view reflection [layers=main,ring,lower,upper,-finish] [note="Drag A sideways. The orange angles change together. Reflection across BC takes ∠BHC to ∠BH′C, so they are equal."]
@view askSum [layers=main,ring,lower,upper,-finish] [ask="How is ∠BHC related to ∠BAC?"] [note="Drag A a little higher. As ∠BAC shrinks, ∠BHC grows. Ask what the two sloping altitudes tell us."]
@view sum [layers=main,ring,lower,upper,finish] [note="Drag A to vary the acute triangle. The two right angles give ∠BHC + ∠BAC = 180°. If B or C becomes obtuse, the marked angles change roles and ∠BHC equals ∠BAC instead."]
A = (-37/10, 69/5) [color=blue]
B = (-10, 0)
C = (10, 0)
abc = polygon(A, B, C)
H = orthocenter(A, B, C)
R = reflect(H, line(B, C)) [color=orange, label="H′"]
D = foot(A, B, C) [hidden]
E = foot(B, C, A) [hidden]
F = foot(C, A, B) [hidden]
ah = segment(A, H) [color=gray, dash=dashed]
be = segment(B, E) [color=gray, dash=dashed]
cf = segment(C, F) [color=gray, dash=dashed]
hr = segment(H, R) [color=orange, dash=dashed]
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
