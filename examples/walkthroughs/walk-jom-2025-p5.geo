@version 2
@writeup "## JOM 2025 P5\n\nLet $ABC$ be a scalene triangle and $I$ be its incenter. Suppose the incircle $\\omega$ touches $BC$ at a point $D$, and $N$ lies on $\\omega$ such that $ND$ is a diameter of $\\omega$. Let $X$ and $Y$ be points on lines $AC$ and $AB$ respectively such that $\\angle BIX = \\angle CIY = 90^\\circ$. Let $V$ be the feet of perpendicular from $I$ onto line $XY$. Prove that the points $I$, $V$, $A$, $N$ are concyclic.\n"
@title "JOM 2025 P5 · Seek a diameter through the incenter"
@layer candidate [visible=false]
@layer contacts [visible=false]
@layer xside [visible=false]
@layer yside [visible=false]
@layer goal [visible=false]
@view start [layers=main,-candidate,-contacts,-xside,-yside,-goal] [ask="Since IV is perpendicular to XY, what point T on XY would put V on a circle of diameter IT? Where should T be for A and N?"] [note="Take a point T on XY distinct from V for now. Then IV is perpendicular to VT. To include A and N in the same diameter circle, we need AT ⟂ AI and NT ⟂ NI. Build T by these last two conditions, then aim to place it on XY."]
@view seek [layers=main,candidate,-contacts,-xside,-yside,-goal] [ask="Take T where the perpendicular to AI at A meets the tangent at N. How could the other incircle contacts locate line XY?"] [note="The lines defining T are not parallel, since AI parallel to IN would imply AB=AC. Name the contacts on AB and AC by U and W. Three equal radii let us express every tangent by the same scalar product."]
@view contacts [layers=main,-candidate,contacts,-xside,-yside,-goal] [ask="With I as origin and unit inradius, let lowercase letters denote position vectors. Why are x·w=1 and x·(u+d)=0?"] [note="Lowercase letters denote position vectors. The tangent at W has equation z·w=1 because it is perpendicular to the unit vector w. Thus x·w=1. Equal tangents from B make IB the perpendicular bisector of UD, so u+d is parallel to IB. Since IX ⟂ IB, x·(u+d)=0."]
@view line [layers=main,-candidate,contacts,xside,yside,-goal] [ask="Adding gives x·(u+w+d)=1. What does the same calculation at Y tell us about the whole line XY?"] [note="The point Y lies on the tangent at U, so y·u=1. Likewise IC is parallel to w+d, giving y·(w+d)=0. The two distinct points X and Y lie on the line z·(u+w+d)=1. Its normal is nonzero since its dot product with x equals 1."]
@view sum [layers=main,candidate,contacts,-xside,-yside,-goal] [ask="As u+w is parallel to AI, how does AT ⟂ AI let us replace t·(u+w) by a sum of two tangent equations?"] [note="We have (t−a)·(u+w)=0 because AI bisects chord UW perpendicularly. Both tangents pass through A, so t·(u+w)=a·u+a·w=2. The radius vector to N is −d. Its tangent gives t·d=−1."]
@view finish [layers=main,candidate,-contacts,-xside,-yside,goal] [ask="Thus t·(u+w+d)=2−1=1. Why does this give all four required points on one circle?"] [note="T belongs to XY. Hence A,N,V are the orthogonal projections of I to the three lines AT, NT and XY through T. All three points lie on the circle of diameter IT. An endpoint projection at T is already on that circle."]
@view transfer [layers=main,-candidate,contacts,xside,yside,-goal] [ask="If the inradius were r, what would replace the constant 1 in each tangent equation and in the equation of XY?"] [note="With I still the origin, every radius vector now has squared length r². Thus z·w=r² on the tangent at W, and z·(u+w+d)=r² on XY. The calculation scales uniformly."]
# A diameter and three perpendiculars through the incenter
# Source: https://artofproblemsolving.com/community/c6h3487823p33838077

A = (-3.5, 5.25)
B = (-4, 0) [label_angle=205, label_dist=8]
C = (4, 0)
abc = polygon(A, B, C)
I = incenter(A, B, C)
ω = incircle(A, B, C) [color=teal, label="ω"]
D = foot(I, B, C)
N = reflect(D, I) [label_angle=55, label_dist=14]
nd = segment(N, D) [color=teal]
X = intersect(line(A, C), perp(I, line(B, I)))
Y = intersect(line(A, B), perp(I, line(C, I)))
ax = segment(A, X) [color=gray]
by = segment(B, Y) [color=gray]
bi = segment(B, I) [color=blue]
ci = segment(C, I) [color=blue]
ix = segment(I, X) [color=blue]
iy = segment(I, Y) [color=blue]
x = mark_right(B, I, X) [color=blue]
y = mark_right(C, I, Y) [color=blue]
xy = segment(X, Y)
V = foot(I, X, Y)
iv = segment(I, V) [color=purple]
v = mark_right(I, V, Y) [color=purple]

T = intersect(perp(A, line(A, I)), tangent(N, ω)) [layers=candidate]
at = segment(A, T) [color=orange, layers=candidate]
nt = segment(N, T) [color=orange, layers=candidate]
ai = segment(A, I) [color=orange, layers=candidate]
r1 = mark_right(I, A, T) [layers=candidate]
r2 = mark_right(I, N, T) [layers=candidate]

U = foot(I, A, B) [layers=contacts]
W = foot(I, A, C) [label_angle=328, label_dist=14, layers=contacts]
iu = segment(I, U) [color=teal, layers=contacts]
iw = segment(I, W) [color=teal, layers=contacts]
uw = segment(U, W) [color=gray, dash=dashed, layers=contacts]

ud = segment(U, D) [color=orange, layers=xside]

wd = segment(W, D) [color=purple, layers=yside]

it = segment(I, T) [color=orange, layers=goal]
u = diameter_circle(I, T) [color=purple, layers=goal]

claim T on xy
claim I, V, A, N cyclic
