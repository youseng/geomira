// GEOMIRA export: Asymptote (standalone). One unit is 25.657718bp (34.210291 px on screen).
// Compile with: asy -f pdf <file>.asy
texpreamble("\usepackage{amssymb}");
unitsize(25.657718);
defaultpen(fontsize(11pt) + roundcap + roundjoin);
labelmargin = 0;
pen gm_paper = rgb("FBFBF8");
// The region the screen draws (the view and a margin): lines are cut to it.
pair gm_lo = (-9.841616510762364, -10.813799051457162), gm_hi = (12.841616510762364, 7.19247870789752);
pen gmc0 = rgb("1B1F24");
pen gmc1 = rgb("326A8F");

// ---- helpers ----
// A line p + t*d, t in [lo, hi] where haslo / hashi (a segment: [0, 1]; a ray: [0, oo)).
struct gmline { pair p; pair d; bool haslo; real lo; bool hashi; real hi; }
gmline gm_mkline(pair p, pair d, bool haslo, real lo, bool hashi, real hi) {
  gmline l = new gmline;
  l.p = p; l.d = d; l.haslo = haslo; l.lo = lo; l.hashi = hashi; l.hi = hi;
  return l;
}
gmline gm_line(pair a, pair b) { return gm_mkline(a, b - a, false, 0, false, 0); }
// A circle: center c, radius r.
struct gmcircle { pair c; real r; }
gmcircle gm_mkcircle(pair c, real r) { gmcircle k = new gmcircle; k.c = c; k.r = r; return k; }
pair gm_foot(pair p, gmline l) { return l.p + dot(p - l.p, l.d) / dot(l.d, l.d) * l.d; }
pair gm_circumcenter(pair a, pair b, pair c) {
  pair u = b - a, v = c - a;
  real k = 2 * cross(u, v);
  return a + ((v.y * dot(u, u) - u.y * dot(v, v)) / k, (u.x * dot(v, v) - v.x * dot(u, u)) / k);
}
pair gm_incenter(pair a, pair b, pair c) {
  real la = abs(b - c), lb = abs(c - a), lc = abs(a - b);
  return (la * a + lb * b + lc * c) / (la + lb + lc);
}
gmcircle gm_circumcircle(pair a, pair b, pair c) {
  pair o = gm_circumcenter(a, b, c);
  return gm_mkcircle(o, abs(a - o));
}
// Cap the drawing band at the same fraction of the smaller radius.
real gm_band = 8.062257748298549e-7;
real gm_relative = 1e-7;
// line meets circle: {along(-), along(+)}; a gap r - |f - c| within the band: the foot, twice
pair[] gm_lc(gmline l, gmcircle k) {
  pair f = gm_foot(k.c, l);
  real e = abs(f - k.c);
  real limit = min(gm_band, gm_relative * k.r);
  real h = abs(k.r - e) < limit ? 0 : sqrt(max(0, k.r^2 - e^2));
  return new pair[] {f - h * unit(l.d), f + h * unit(l.d)};
}
// other(P): the second intersection, 2F - P (Vieta)
pair gm_lc_other(gmline l, gmcircle k, pair p) { return 2 * gm_foot(k.c, l) - p; }
// A point as the canvas draws it: a dot of radius r, outlined in the paper color, opacity a.
void gm_dot(pair z, real r, pen p, real a) {
  filldraw(circle(z, r), p + opacity(a), gm_paper + opacity(a) + linewidth(0.75));
}

// ---- the figure ----
pair A = (1, 4);
pair B = (-2, 0);
pair C = (5, 0);
path abc = A--B--C--cycle;
pair I = gm_incenter(A, B, C);
pair I_a = (1.8284271247461903, -7.65685424949238); // numeric
gmcircle omega = gm_circumcircle(A, B, C);
pair M = gm_lc_other(gm_line(A, I), omega, A);

// ---- drawing, back to front as on the screen ----
// abc
draw(abc, gmc0 + linewidth(1.125));
// ω
draw(circle(omega.c, omega.r), gmc0 + linewidth(1.125));
// A
gm_dot(A, 0.1023084, gmc0, 1);
// B
gm_dot(B, 0.1023084, gmc0, 1);
// C
gm_dot(C, 0.1023084, gmc0, 1);
// I
gm_dot(I, 0.1023084, gmc0, 1);
// I_a
gm_dot(I_a, 0.1023084, gmc0, 1);
// M
gm_dot(M, 0.1023084, gmc0, 1);
// claim length
draw((1.5, -3.035534)--(-2, 0), gmc1 + linewidth(1.275) + linetype(new real[] {7.05, 5.55}, false));
// claim length
draw((-0.345761, -1.62818)--(-0.154239, -1.407354), gmc1 + linewidth(1.275));
// claim length
draw((1.5, -3.035534)--(5, 0), gmc1 + linewidth(1.275) + linetype(new real[] {7.05, 5.55}, false));
// claim length
draw((3.154239, -1.407354)--(3.345761, -1.62818), gmc1 + linewidth(1.275));
// claim length
draw((1.5, -3.035534)--(-2, 0), gmc1 + linewidth(1.275) + linetype(new real[] {7.05, 5.55}, false));
// claim length
draw((-0.301596, -1.666485)--(-0.110074, -1.445658), gmc1 + linewidth(1.275));
draw((-0.389926, -1.589876)--(-0.198404, -1.369049), gmc1 + linewidth(1.275));
// claim length
draw((1.5, -3.035534)--(1.171573, 1.585786), gmc1 + linewidth(1.275) + linetype(new real[] {7.05, 5.55}, false));
// claim length
draw((1.194144, -0.793549)--(1.485718, -0.772828), gmc1 + linewidth(1.275));
draw((1.185855, -0.67692)--(1.477429, -0.656198), gmc1 + linewidth(1.275));
// claim length
draw((1.5, -3.035534)--(1.171573, 1.585786), gmc1 + linewidth(1.275) + linetype(new real[] {7.05, 5.55}, false));
// claim length
draw((1.198288, -0.851864)--(1.489862, -0.831143), gmc1 + linewidth(1.275));
draw((1.189999, -0.735235)--(1.481574, -0.714513), gmc1 + linewidth(1.275));
draw((1.181711, -0.618605)--(1.473285, -0.597883), gmc1 + linewidth(1.275));
// claim length
draw((1.5, -3.035534)--(1.828427, -7.656854), gmc1 + linewidth(1.275) + linetype(new real[] {7.05, 5.55}, false));
// claim length
draw((1.801712, -5.219204)--(1.510138, -5.239925), gmc1 + linewidth(1.275));
draw((1.810001, -5.335833)--(1.518426, -5.356555), gmc1 + linewidth(1.275));
draw((1.818289, -5.452463)--(1.526715, -5.473185), gmc1 + linewidth(1.275));
// claim collinear
draw((0.773118, 7.192479)--(2.052784, -10.813799), gmc1 + linewidth(1.275) + linetype(new real[] {7.05, 5.55}, false));
label("$A$", (0.813975, 4.186025), (-1, 1), gmc0); // label of A
label("$B$", (-2.186025, -0.186025), (-1, -1), gmc0); // label of B
label("$C$", (5.186025, -0.186025), (1, -1), gmc0); // label of C
label("$I$", (1.357598, 1.771811), (1, 1), gmc0); // label of I
label("$I_{a}$", (2.014452, -7.470829), (1, 1), gmc0); // label of I_a
label("$M$", (1.686025, -2.849509), (1, 1), gmc0); // label of M
draw(box((-7.853911, -8.826093), (10.853911, 5.204773)), invisible); // the picture is the view: all of it, nothing outside
clip(box((-7.853911, -8.826093), (10.853911, 5.204773)));
