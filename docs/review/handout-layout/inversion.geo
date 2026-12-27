@version 3
@writeup "## Claim 1. A line becomes a circle\n\nLet $O$ be the center of an inversion of radius $3$. Let $C$ be the foot of the perpendicular from $O$ to a line $\\ell$, with $OC=2$. Choose distinct points $A$ and $B$ on opposite sides of $C$ along $\\ell$. A star denotes an inverse point.\n\nThe images $A^*$ and $B^*$ lie on the circle with diameter $OC^*$. Its radius is $9/4$.\n\n### Why the diameter is fixed\n\nTake any point $X$ on $\\ell$ other than $C$. The inversion equations give\n\n$$\nOX\\cdot OX^*=OC\\cdot OC^*=9.\n$$\n\nThus $OX^*/OC=OC^*/OX$. The two triangles $OX^*C^*$ and $OCX$ share their angle at $O$, so they are similar. In particular, $OX^*$ is perpendicular to $X^*C^*$. The right angle puts $X^*$ on the circle with diameter $OC^*$.\n\n---\n## Claim 2. The distance between the images\n\nThe same inversion gives the length of a chord without finding the center of the image circle.\n\n$$\nA^*B^*=\\frac{9\\,AB}{OA\\cdot OB}.\n$$\n\n### Compare two triangles\n\nThe points $A^*$ and $B^*$ lie on the rays $OA$ and $OB$. It follows that the angle between the two rays is unchanged. The lengths along those rays satisfy\n\n$$\n\\frac{OA^*}{OB}=\\frac{9}{OA\\cdot OB}=\\frac{OB^*}{OA}.\n$$\n\nBy side-angle-side similarity, triangle $OA^*B^*$ is similar to triangle $OBA$. Notice the order of the last two letters. The corresponding sides $A^*B^*$ and $BA$ have the same ratio as $OA^*$ and $OB$. This gives the formula above.\n\n### Check the figure\n\nUse coordinates $O=(0,0)$, $A=(3,2)$ and $B=(-2,2)$. Then $OA=\\sqrt{13}$, $OB=\\sqrt{8}$ and $AB=5$. Substitution gives\n\n$$\nA^*B^*=\\frac{45}{\\sqrt{104}}.\n$$\n\n### Try next\n\n1. Move $A$ along the original line toward $C$. Which point does its image approach?\n2. Move $B$ farther from $C$. Explain why the image approaches $O$ but never reaches it.\n3. Use the two claims to recover the original line from any two distinct nonzero points of the image circle."
@handout {"size":{"width":906,"height":918},"sections":[{"kind":"writing","id":2,"visible":true,"part":0},{"kind":"diagram","id":1,"visible":true,"layers":["image"],"viewport":{"cx":0,"cy":2.25,"zoom":104},"width":85,"ink":true,"labels":true,"marks":true,"boxes":true,"caption":"The inverted line, with diameter OC* and chord A*B*.","prepared":{"cx":0,"cy":2.25,"zoom":104}},{"kind":"break","id":4,"visible":true},{"kind":"writing","id":3,"visible":true,"part":1}],"page":{"title":"Inversion of a line","author":"","showTitle":true,"showAuthor":false,"showDate":false,"paper":"A4","landscape":false,"margin":20,"font":11,"leading":1.4,"numbered":true,"face":"Classic serif"}}
@title "Inversion of a line"
@layer image = image(f, main) [visible=false]
@view inverted [layers=-main,image] [viewport=0,2.25,104]
O = (0, 0) [noimage]
A = (3, 2)
B = (-2, 2)
l = line(A, B) [color=blue]
C = foot(O, l)
w = circle(O, 3) [color=gray, noimage]
f = inversion(w)
K = center(l*) [color=orange, layers=image]
H = reflect(C*, K) [label="O", label_angle=270, layers=image]
s = segment(H, C*) [color=gray, dash=dashed, layers=image]
u = segment(H, A*) [color=teal, layers=image]
v = segment(A*, C*) [color=teal, layers=image]
q = segment(H, B*) [color=teal, layers=image]
r = segment(B*, C*) [color=teal, layers=image]
p = segment(A*, B*) [color=orange, layers=image]
m = mark_right(H, A*, C*) [color=teal, layers=image]
n = mark_right(H, B*, C*) [color=teal, layers=image]
