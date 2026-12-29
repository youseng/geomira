// GEOMIRA export: Asymptote (aops). One unit is 41.786165bp (55.714887 px on screen).
// For AoPS: uses olympiad.asy (foot, circumcenter, incenter); checked by hand, not compiled in CI.
import olympiad;
unitsize(41.786165);
defaultpen(fontsize(11pt) + roundcap + roundjoin);
labelmargin = 0;
pen gm_paper = rgb("FBFBF8");
// The region the screen draws (the view and a margin): lines are cut to it.
pair gm_lo = (-5.409645292680986, -5.117632119799227), gm_hi = (8.518409456484985, 5.938658763559328);
pen gmc0 = rgb("1B1F24");
pen gmc1 = rgb("326A8F");

// ---- helpers ----
// A circle: center c, radius r.
struct gmcircle { pair c; real r; }
gmcircle gm_mkcircle(pair c, real r) { gmcircle k = new gmcircle; k.c = c; k.r = r; return k; }
pair gm_circumcenter(pair a, pair b, pair c) {
  pair u = b - a, v = c - a;
  real k = 2 * cross(u, v);
  return a + ((v.y * dot(u, u) - u.y * dot(v, v)) / k, (u.x * dot(v, v) - v.x * dot(u, u)) / k);
}
gmcircle gm_circumcircle(pair a, pair b, pair c) {
  pair o = gm_circumcenter(a, b, c);
  return gm_mkcircle(o, abs(a - o));
}
// Cap the drawing band at the same fraction of the smaller radius.
real gm_band = 8.062257748298549e-7;
real gm_relative = 1e-7;
// circle meets circle: {orient(-), orient(+)}; a gap within the band: the double point,
// twice, unless the circles nearly coincide (the internal gap and |r1 - r2| both within it)
pair[] gm_cc(gmcircle a, gmcircle b) {
  pair d = b.c - a.c;
  real s = dot(d, d), dr = abs(a.r - b.r);
  real x = (s + a.r^2 - b.r^2) / (2 * s);
  real limit = min(gm_band, gm_relative * min(a.r, b.r));
  bool inner = abs(sqrt(s) - dr) < limit, outer = abs(a.r + b.r - sqrt(s)) < limit;
  bool touch = !(inner && dr < limit) && (inner || outer);
  if (touch && inner) {
    real offset = a.r > b.r ? a.r + b.r : -a.r - b.r;
    x = (sqrt(s) + offset) / (2 * sqrt(s));
  }
  real h = touch ? 0 : sqrt(max(0, a.r^2 - x^2 * s));
  pair n = (-d.y, d.x) / sqrt(s);
  return new pair[] {a.c + x * d - h * n, a.c + x * d + h * n};
}
// other(P): the reflection of P in the line of centers
pair gm_cc_other(gmcircle a, gmcircle b, pair p) { return reflect(a.c, b.c) * p; }
// A point as the canvas draws it: a dot of radius r, outlined in the paper color, opacity a.
void gm_dot(pair z, real r, pen p, real a) {
  filldraw(circle(z, r), p + opacity(a), gm_paper + opacity(a) + linewidth(0.75));
}

// ---- the figure ----
pair A = (1, 4);
pair B = (-2, 0);
pair C = (5, 0);
path abc = A--B--C--cycle;
pair D = (0.33333333333333304, 0); // numeric
pair E = (3.4, 1.6); // numeric
pair F = (-1.25, 1); // numeric
gmcircle a = gm_circumcircle(A, E, F);
gmcircle b = gm_circumcircle(B, F, D);
gmcircle c = gm_circumcircle(C, D, E);
pair M = gm_cc_other(a, b, F);

// ---- drawing, back to front as on the screen ----
// abc
draw(abc, gmc0 + linewidth(1.125));
// a
draw(circle(a.c, a.r), gmc0 + linewidth(1.125));
// b
draw(circle(b.c, b.r), gmc0 + linewidth(1.125));
// c
draw(circle(c.c, c.r), gmc0 + linewidth(1.125));
// A
gm_dot(A, 0.0628198, gmc0, 1);
// B
gm_dot(B, 0.0628198, gmc0, 1);
// C
gm_dot(C, 0.0628198, gmc0, 1);
// D
gm_dot(D, 0.0628198, gmc0, 1);
// E
gm_dot(E, 0.0628198, gmc0, 1);
// F
gm_dot(F, 0.0628198, gmc0, 1);
// M
gm_dot(M, 0.0628198, gmc0, 1);
// claim on
gm_dot((0.224777, -0.594052), 0.0717941, gmc1, 1);
// claim on
draw(arc((2.666667, -0.733333), 2.4458582, 0, 360), gmc1 + linewidth(1.275) + linetype(new real[] {7.05, 5.55}, false));
// claim concyclic
draw(arc((2.666667, -0.733333), 2.4458582, 0, 360), gmc1 + linewidth(1.275) + linetype(new real[] {7.05, 5.55}, false));
label("$A$", (0.885776, 4.114224), (-1, 1), gmc0); // label of A
label("$B$", (-2.114224, 0.114224), (-1, 1), gmc0); // label of B
label("$C$", (5.114224, 0.114224), (1, 1), gmc0); // label of C
label("$D$", (0.21911, 0.114224), (-1, 1), gmc0); // label of D
label("$E$", (3.514224, 1.714224), (1, 1), gmc0); // label of E
label("$F$", (-1.364224, 1.114224), (-1, 1), gmc0); // label of F
label("$M$", (0.110554, -0.479828), (-1, 1), gmc0); // label of M
draw(box((-4.189146, -3.897132), (7.29791, 4.718159)), invisible); // the picture is the view: all of it, nothing outside
clip(box((-4.189146, -3.897132), (7.29791, 4.718159)));
