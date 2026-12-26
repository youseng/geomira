@version 2
@writeup "## IGO 2025 Elementary P5\n\nIn triangle $ABC$ with $\\angle{CAB} = 15^\\circ$ and $\\angle{CBA} = 30^\\circ$, points $X$ and $Y$ lie inside the angle $\\angle{BCA}$ such that $\\angle{BCX}=\\angle{ACY}=45^\\circ$ and $BC=CY$, $AC=CX$. Let the line $XY$ meet $AB$ at point $Z$. Prove that $AZ=BC$.\n"
@title "IGO 2025 Elementary P5 · Resolve two quarter-turns into components"
@layer turns [visible=false]
@layer height [visible=false]
@layer join [visible=false]
@layer compare [visible=false]
@view read [layers=main,-turns,-height,-join,-compare] [ask="What is ∠BCA? Which two quarter-turns about C give X and Y from A and B?"] [note="We have ∠BCA=135°. The interior rays then give ∠ACX=∠BCY=90°. With AB horizontal from left to right and C above it, rotate A counterclockwise by 90° and B clockwise by 90°. The lengths in the statement identify the images as X and Y."]
@view height [layers=main,turns,height,-join,-compare] [ask="Put A=(0,0), B=(1,0) and C=(x,h). How do x and 1−x depend on h and the angles at A and B?"] [note="Drop the altitude to AB. We get x=h cot 15° and 1−x=h cot 30°. From tan(45°−30°)=2−√3, these cotangents are 2+√3 and √3. Subtracting gives the useful identity 2x−1=2h."]
@view turn [layers=main,turns,-height,-join,-compare] [ask="We have 2x−1=2h. Turn (−x,−h) left and (1−x,−h) right by 90°, then add C. What are X and Y?"] [note="A left quarter-turn takes (u,v) to (−v,u), and a right turn gives (v,−u). Hence X=(x+h,h−x) and Y=(x−h,h+x−1). Compare the sums of the two coordinates."]
@view sum [layers=main,-turns,-height,join,-compare] [ask="At X the coordinate sum is 2h. At Y it is 2x−1. How does 2x−1=2h determine the line XY and its intersection with AB?"] [note="Both points lie on the line with coordinate sum 2h. They differ in first coordinate by 2h>0. On AB the second coordinate is zero, so Z=(2h,0)."]
@view check [layers=main,-turns,height,join,compare] [ask="Thus AZ=2h. Where does the 30° angle at B produce a segment of the same length?"] [note="In the right triangle cut off by the altitude from C, h=BC sin 30°=BC/2. Thus AZ=2h=BC. The normalization AB=1 only sets the unit and does not affect this equality."]
# Two rays inside an obtuse angle

A = (-5, 0)
B = (5, 0)
C = intersect(rotate(ray(A, B), A, 15), rotate(ray(B, A), B, -30))
abc = polygon(A, B, C)
X = rotate(divide(C, B, dist(A, C) / dist(B, C)), C, -45)
Y = rotate(divide(C, A, dist(B, C) / dist(A, C)), C, 45)
cx = segment(C, X) [color=teal]
cy = segment(C, Y) [color=blue]
Z = intersect(line(X, Y), line(A, B)) [layers=join]
zx = segment(Z, X) [color=purple, layers=join]
u = mark_angle(B, C, X) [color=teal]
v = mark_angle(A, C, Y) [color=blue]

ax = segment(A, X) [color=teal, layers=turns]
by = segment(B, Y) [color=blue, layers=turns]
r = mark_right(A, C, X) [layers=turns]
s = mark_right(B, C, Y) [layers=turns]
claim AC = CX
claim BC = CY

H = foot(C, A, B) [color=orange, layers=height]
ch = segment(C, H) [color=orange, layers=height]
claim perpendicular(CH, AB)

xy = line(X, Y) [color=purple, layers=join]

az = segment(A, Z) [color=orange, width=2, layers=compare]
bc = segment(B, C) [color=orange, width=2, layers=compare]
claim AZ = BC
