@version 2
@writeup "## IGO 2020 Advanced P3\n\nAssume three circles mutually outside each other with the property that every line separating two of them have intersection with the interior of the third one. Prove that the sum of pairwise distances between their centers is at most $2\\sqrt{2}$ times the sum of their radii. (A line separates two circles, whenever the circles do not have intersection with the line and are on different sides of it.) Note. Weaker results with $2\\sqrt{2}$ replaced by some other $c$ may be awarded points depending on the value of $c>2\\sqrt{2}$.\n"
@title "IGO 2020 Advanced P3 · Watch the gap between two projected discs"
@layer sector [visible=false]
@layer limits [visible=false]
@layer cones [visible=false]
@layer height [visible=false]
@layer sum [visible=false]
@view read [layers=main,-sector,-limits,-cones,-height,-sum,-radii] [ask="Use the displayed line to separate A and B. If we slide it parallel to itself, which interval must the third disc cover?"] [note="Call the radii at A,B,C respectively a,b,c and put AB = d. Work with closed discs and project their centres onto a unit normal pointing from A towards B. Every level in the open gap between the first two projected discs must lie in the third projection."]
@view tilt [layers=main,sector,-limits,-cones,-height,-sum,-radii] [ask="Take AB horizontal with A on the left. For a normal tilted by θ, when is the projected gap nonempty?"] [note="The centres project d cos θ apart. A strict separator is possible when d cos θ > a+b. Set s = (a+b)/d and t = √(1−s²). At limiting tilts ±φ with cos φ = s the gap closes at the level a measured from A. The circles are mutually outside, so d > a+b."]
@view limit [layers=main,sector,limits,-cones,-height,-sum,-radii] [ask="The gap closes at level a for both limiting normals (s,±t). For C = (x,y) from A, what bounds |y|?"] [note="Approach each limiting normal through genuine gaps. Their levels tend to a, so both |sx+ty−a| and |sx−ty−a| are at most c. Subtraction and the triangle inequality give t|y| ≤ c. No strict separator at a tangent is required."]
@view cones [layers=main,-sector,-limits,cones,-height,-sum,-radii] [ask="Why must the normal AC lie outside the open range of allowed tilts? What about the normal BC measured from BA?"] [note="If the normal from A toward C were allowed, then the third projection would begin at AC−c > a. A small gap next to a would be missed. Interchanging A and B gives the second exclusion."]
@view height [layers=main,-sector,-limits,cones,height,-sum,-radii] [ask="With disjoint discs, the two exclusions give |y| ≥ t·max(AC,BC). How can the two height bounds control d?"] [note="The more distant of A,B has the larger horizontal distance from C. Its ray to C points towards the other centre horizontally and makes an angle at least φ with that direction. Thus c ≥ t|y| ≥ t²·max(a+c,b+c). The inequalities here use strictly disjoint closed discs, as in the hypothesis."]
@view pair [layers=main,-sector,-limits,-cones,height,sum,-radii] [ask="We have c ≥ (1−s²)((a+b)/2+c). Substitute s = (a+b)/d. Which product bounds d²?"] [note="Rearrange to obtain d² ≤ (a+b)(a+b+2c). Cycling the roles gives the same bound for the other two sides. This factorization is useful because each side now has a bound by the geometric mean of two linear expressions."]
@view finish [layers=main,-sector,-limits,-cones,-height,sum,-radii] [ask="Sum the three square-root bounds by Cauchy. How often does each radius occur in the two factor sums?"] [note="The first factors sum to 2(a+b+c), the second to 4(a+b+c). The perimeter is therefore at most √8(a+b+c). Equality in both estimates would require a=b=c and all three centre distances equal to 2√2 a."]
# Three disjoint circles and a separating line

# Show radii to move U, V and W. Keep the disks strictly separated. With these disks, all three segment checks must hold to meet the condition on every separating line.
@layer radii [visible=false]
A = (-2.2, 0)
B = (2.1, 0)
C = (-0.14651162790697736, 3.5486878568956652)
U = on(ray(A, translate(A, (0, 0), (-1, 0))), 2) [color=orange, layers=radii]
V = on(ray(B, translate(B, (0, 0), (1, 0))), 2.1) [color=orange, layers=radii]
W = on(ray(C, translate(C, (0, 0), (0, 1))), 1.9) [color=orange, layers=radii]
u = circle(A, U) [color=blue]
v = circle(B, V) [color=teal]
w = circle(C, W) [color=purple]
abc = polygon(A, B, C) [color=gray, dash=dashed]
D = divide(A, B, (dist(A, B) + radius(u) - radius(v)) / (2 * dist(A, B))) [hidden]
E = rotate(B, D, 90) [hidden]
l = line(D, E)

# Distances between the contacts on opposite-side and same-side common tangents.
command tangentLengths(a: circle, b: circle)
  d = dist(center(a), center(b))
  p = radius(a) + radius(b)
  q = radius(a) - radius(b)
  result t = sqrt((d - p) * (d + p))
  result e = sqrt((d - q) * (d + q))
end
t_1, e_1 = tangentLengths(v, w)
t_2, e_2 = tangentLengths(w, u)
t_3, e_3 = tangentLengths(u, v)

# For strictly separated disks the three tests below characterize the premise
# for all separating lines. Each length sum tests membership of a segment.
X = divide(B, C, (t_2 + t_3) / e_1) [hidden]
Y = divide(C, A, (t_3 + t_1) / e_2) [hidden]
Z = divide(A, B, (t_1 + t_2) / e_3) [hidden]
claim BX + XC = BC
claim CY + YA = CA
claim AZ + ZB = AB

ab = segment(A, B) [color=orange, layers=sector]
r = tangent(u, v, along(+), orient(+)) [color=orange, layers=sector]
j = tangent(u, v, along(+), orient(-)) [color=purple, layers=sector]

F = foot(A, r) [layers=limits]
G = foot(A, j) [layers=limits]
af = segment(A, F) [color=orange, layers=limits]
ag = segment(A, G) [color=purple, layers=limits]
cf = segment(C, foot(C, r)) [color=orange, dash=dashed, layers=limits]
cg = segment(C, foot(C, j)) [color=purple, dash=dashed, layers=limits]

ac = segment(A, C) [color=blue, layers=cones]
bc = segment(B, C) [color=teal, layers=cones]
left = mark_angle(B, A, C) [color=blue, layers=cones]
right = mark_angle(C, B, A) [color=teal, layers=cones]

H = foot(C, A, B) [color=orange, layers=height]
ch = segment(C, H) [color=orange, layers=height]
rh = mark_right(C, H, B) [color=orange, layers=height]

ca = segment(C, A) [color=purple, layers=sum]
cb = segment(C, B) [color=purple, layers=sum]
ba = segment(B, A) [color=purple, layers=sum]
