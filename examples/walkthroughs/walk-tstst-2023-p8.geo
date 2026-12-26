@version 2
@writeup "## USA TSTST 2023 P8\n\nLet $ABC$ be an equilateral triangle with side length 1. Points $A_1$ and $A_2$ are chosen on side $BC$, points $B_1$ and $B_2$ are chosen on side $CA$, and points $C_1$ and $C_2$ are chosen on side $AB$ such that $BA_1<BA_2, CB_1<CB_2$, and $AC_1<AC_2$. Suppose that the three line segments $B_1C_2, C_1A_2$, and $A_1B_2$ are concurrent, and the perimeters of triangles $AB_2C_1, BC_2A_1$, and $CA_2B_1$ are all equal. Find all possible values of this common perimeter.\n"
@title "USA TSTST 2023 P8 · Balance three corner perimeters with one weighted sum"
@layer corners [visible=true]
@layer joins [visible=true]
@layer joinA [visible=true]
@layer fan [visible=false]
@layer onlyA [visible=false]
@view read [layers=main,corners,joins,joinA,-fan,-onlyA] [ask="Let K be the common point. Can we choose three positive numbers u,v,w that express all three lines through K?"] [note="Use barycentric coordinates at K. The numbers u,v,w are the areas of KBC,KCA,KAB divided by the area of ABC. All are positive because the three concurrent segments cross the interior."]
@view first [layers=main,-corners,-joins,joinA,fan,-onlyA] [ask="If u,v,w are the barycentric coordinates of K, which equation for u holds at both endpoints B₁ and C₂?"] [note="At C₂ the coordinates are (BC₂,AC₂,0) and at B₁ they are (CB₁,0,AB₁) since the sides have length one. Thus u=(BC₂/AC₂)v+(CB₁/AB₁)w holds throughout the segment by linearity."]
@view sum [layers=main,-corners,joins,joinA,fan,-onlyA] [ask="Add the cyclic versions of u=(BC₂/AC₂)v+(CB₁/AB₁)w. For x=AB₂ and y=AC₁ what coefficient multiplies u on the right?"] [note="The coefficient is f(x,y)=x/(1−x)+y/(1−y). The other coefficients are the analogous functions at B and C. We get u+v+w=u f_A+v f_B+w f_C, a weighted average tying all three corners together."]
@view sign [layers=main,-corners,-joins,-joinA,-fan,onlyA] [ask="The weighted mean of f=x/(1−x)+y/(1−y) is 1. How can we compare f with the corner perimeter p=x+y+d?"] [note="At 60° the cosine rule gives d²=x²−xy+y². The numerator of f−1 with denominator (1−x)(1−y) is 2x+2y−3xy−1=d²−(1−x−y)²=(p−1)(d+1−x−y)."]
@view force [layers=main,corners,-joins,-joinA,fan,-onlyA] [ask="We have (1−x)(1−y)(f−1)=(p−1)(d+1−x−y). Why does the last factor force one value of p?"] [note="Because d²−(x+y)²/4=3(x−y)²/4, d≥(x+y)/2, and x,y<1, so d+1−x−y>0. If p differed from one, every f would lie strictly on the same side of one, contradicting their weighted mean."]
@view test [layers=main,corners,joins,joinA,-fan,-onlyA] [ask="Only p=1 can work. Can you give a symmetric construction even though the displayed example has unequal corner shapes?"] [note="Choose both adjacent lengths at each corner equal to 1/3, in the required order. Each corner triangle is equilateral with perimeter one. The joining segments pass through the centroid because all three equations hold at u=v=w=1/3."]
# Three concurrent segments in a unit equilateral triangle
# Source: https://web.evanchen.cc/exams/TSTST-2023.pdf

B = (0, 0)
C = on(circle(B, 1), 0)
A = rotate(C, B, 60)
abc = polygon(A, B, C)
x = param(0.18, 0.82, 0.74)
y = param(0.18, 0.82, 0.34)
z = param(0.18, 0.82, 0.54)
B_2 = divide(A, C, x/(1+x))
C_1 = divide(A, B, (1-x)/(2-x))
C_2 = divide(B, A, y/(1+y))
A_1 = divide(B, C, (1-y)/(2-y))
A_2 = divide(C, B, z/(1+z))
B_1 = divide(C, A, (1-z)/(2-z))
u = polygon(A, B_2, C_1) [color=teal, layers=corners]
v = polygon(B, C_2, A_1) [color=teal, layers=corners]
w = polygon(C, A_2, B_1) [color=teal, layers=corners]
a = segment(B_1, C_2) [color=blue, layers=joinA]
b = segment(C_1, A_2) [color=blue, layers=joins]
c = segment(A_1, B_2) [color=blue, layers=joins]
K = intersect(a, b) [color=orange]

ka = segment(K, A) [color=orange, layers=fan]
kb = segment(K, B) [color=orange, layers=fan]
kc = segment(K, C) [color=orange, layers=fan]
claim on(K, c)

corner = polygon(A, B_2, C_1) [color=orange, layers=onlyA]
