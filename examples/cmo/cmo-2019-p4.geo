@version 2
@writeup "## CMO 2019 P4\n\nThe figure shown is an ellipse whose major and minor axes have different lengths.\n\n(1) Prove that the rhombus of minimum area circumscribed about this ellipse is unique.\n\n(2) Describe the steps for constructing this rhombus with straightedge and compass.\n"
@title "CMO 2019 P4"
# A circumscribed rhombus of minimum area
# Source: https://upload.xuanyan.ws/chinese-mathematical-olympiads.pdf#page=63
# 34th CMO, held in 2018. English translation from Chinese.

# Drag P strictly between the two endpoints. The vertical range gives every noncircular ellipse up to similarity.

# Drag the point on the ellipse to change its shape.
O = midpoint((-5, 0), (5, 0)) [hidden]
P = on(segment((3, 0), (3, 4)), 3/5) [label="", width=3.5, color=blue]
B = homothety(foot(P, O, (0, 1)), O, 5/4) [hidden]
F = intersect(circle(B, 5), line(O, (1, 0)), along(+)) [hidden]
k = ellipse(F, reflect(F, O), (5, 0)) [color=blue, width=2]
