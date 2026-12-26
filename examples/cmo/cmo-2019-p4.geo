@version 2
@writeup "## CMO 2019 P4\n\nThe figure shown is an ellipse whose major and minor axes have different lengths.\n\n(1) Prove that the rhombus of minimum area circumscribed about this ellipse is unique.\n\n(2) Describe the steps for constructing this rhombus with straightedge and compass.\n"
@title "CMO 2019 P4"
# A circumscribed rhombus of minimum area
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=63
# 34th CMO, held in 2018. English translation from Chinese.

# Drag the point on the ellipse to change its shape.
O = (0, 0) [hidden]
P = on(segment((3, 1.5), (3, 3.5)), 9/20) [label="", width=3.5, color=blue]
A = homothety(foot(P, O, (1, 0)), O, 5/3) [hidden]
B = homothety(foot(P, O, (0, 1)), O, 5/4) [hidden]
C = reflect(A, O) [hidden]
D = reflect(B, O) [hidden]
k = conic(A, B, C, D, P) [color=blue, width=2]
