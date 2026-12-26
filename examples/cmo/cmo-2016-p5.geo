@version 2
@writeup "## CMO 2016 P5\n\nFor any given convex quadrilateral $ABCD$ in the plane, prove that there exists a square $A'B'C'D'$ (whose vertices may be labelled clockwise or counterclockwise) such that $A'\\ne A$, $B'\\ne B$, $C'\\ne C$, $D'\\ne D$, and the lines $AA',BB',CC',DD'$ are concurrent.\n"
@title "CMO 2016 P5"
# A convex quadrilateral and a square with corresponding vertices
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=58
# 31st CMO, held in 2015. English translation from Chinese.

A = (-4, -2)
B = (2.5, -3)
C = (5, 1)
D = (-1.4, 3.2)
p = polygon(A, B, C, D) [color=blue, width=2]
