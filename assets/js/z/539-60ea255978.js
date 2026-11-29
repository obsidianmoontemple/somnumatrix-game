/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(539, function () {
return [
function () {
if (RSH.tex)
return RSH.tex;
var c = document.createElement("canvas");
c.width = 128;
c.height = 256;
var x = c.getContext("2d"), R = wRand(4171);
x.fillStyle = "#FFFFFF";
x.fillRect(0, 0, 128, 256);
for (var i = 0; i < 900; i++) {
var g = 200 + Math.floor(R() * 55);
x.fillStyle = "rgba(" + g + "," + g + "," + g + ",0.35)";
x.fillRect(R() * 128, R() * 256, 1 + R() * 2, 1 + R() * 3);
}
[[18, 24], [60, 66], [196, 202], [232, 238]].forEach(function (b) { x.fillStyle = "rgba(60,50,40,0.55)"; x.fillRect(0, b[0], 64, b[1] - b[0]); x.fillStyle = "rgba(255,255,255,0.4)"; x.fillRect(0, b[0] - 2, 64, 2); });
x.fillStyle = "rgba(30,24,18,0.6)";
x.fillRect(10, 84, 44, 52);
x.fillStyle = "rgba(255,240,200,0.75)";
for (var t = 0; t < 4; t++)
x.fillRect(16, 92 + t * 11, 32 - t * 5, 3);
x.fillStyle = "rgba(255,250,235,0.85)";
x.fillRect(72, 40, 48, 70);
x.fillStyle = "rgba(60,40,30,0.7)";
for (var u = 0; u < 5; u++)
x.fillRect(78, 50 + u * 11, 36 - (u % 2) * 10, 3);
x.fillStyle = "rgba(255,255,255,0.5)";
x.fillRect(64, 20, 64, 3);
x.fillRect(64, 226, 64, 3);
x.fillStyle = "rgba(0,0,0,0.25)";
x.fillRect(0, 0, 128, 5);
x.fillRect(0, 251, 128, 5);
var T = new THREE.CanvasTexture(c);
T.anisotropy = 4;
RSH.tex = T;
return T;
},
function (k) {
return RSH.geo["b" + k] || (RSH.geo["b" + k] = (function () {
var g = new THREE.BoxGeometry(1, 1, 1), uv = g.attributes.uv;
for (var i = 0; i < uv.count; i++) {
var f = Math.floor(i / 4);
if (f === 4)
uv.setX(i, k * 0.5 + uv.getX(i) * 0.5);
else if (f === 2 || f === 3)
uv.setXY(i, 0.3 + k * 0.5, 0.97);
else
uv.setXY(i, k * 0.5 + 0.25, 0.5);
}
uv.needsUpdate = true;
return g;
})());
},
function (k) {
return RSH.geo[k] || (RSH.geo[k] = (function () {
if (k === "box")
return new THREE.BoxGeometry(1, 1, 1);
if (k === "cyl")
return new THREE.CylinderGeometry(0.5, 0.5, 1, 12);
if (k === "jar") {
var p = [];
[[0, 0], [0.42, 0], [0.5, 0.08], [0.5, 0.78], [0.4, 0.88], [0.36, 1]].forEach(function (q) { p.push(new THREE.Vector2(q[0], q[1] - 0.5)); });
return new THREE.LatheGeometry(p, 12);
}
if (k === "bottle") {
var b = [];
[[0, 0], [0.5, 0], [0.5, 0.6], [0.2, 0.75], [0.16, 1]].forEach(function (q) { b.push(new THREE.Vector2(q[0], q[1] - 0.5)); });
return new THREE.LatheGeometry(b, 10);
}
if (k === "sph")
return new THREE.SphereGeometry(0.5, 10, 8);
if (k === "plate")
return new THREE.CylinderGeometry(0.5, 0.42, 1, 16);
return new THREE.BoxGeometry(1, 1, 1);
})());
},
function (k) {
if (RSH.mats[k])
return RSH.mats[k];
var m;
if (k === "book")
m = new THREE.MeshLambertMaterial({ map: rshSpineTex() });
else if (k === "glass")
m = new THREE.MeshPhongMaterial({ transparent: true, opacity: 0.6, shininess: 90, specular: 0x666666 });
else if (k === "glaze")
m = new THREE.MeshPhongMaterial({ shininess: 60, specular: 0x444444 });
else
m = new THREE.MeshLambertMaterial();
m.userData.rsh = 1;
RSH.mats[k] = m;
return m;
},
function (mat) {
if (!mat || Array.isArray(mat))
return RSH.darkWood || (RSH.darkWood = new THREE.MeshLambertMaterial({ color: 0x2A1A10 }));
var d = RSH.dark.get(mat);
if (d)
return d;
d = mat.clone();
if (d.color)
d.color.multiplyScalar(0.5);
if (d.emissive && d.emissiveIntensity)
d.emissiveIntensity *= 0.5;
RSH.dark.set(mat, d);
return d;
},
function (list) {
var pos = [], nor = [], uv = [], idx = [], o = 0;
list.forEach(function (b) {
var g = new THREE.BoxGeometry(b[0], b[1], b[2]);
g.translate(b[3], b[4], b[5]);
var P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv.array, I = g.index.array, i;
for (i = 0; i < P.length; i++) {
pos.push(P[i]);
nor.push(N[i]);
}
for (i = 0; i < U.length; i += 2) {
var f = Math.floor(i / 8);
var sx = f < 2 ? b[2] : b[0], sy = f === 2 || f === 3 ? b[2] : b[1];
uv.push(U[i] * sx, U[i + 1] * sy);
}
for (i = 0; i < I.length; i++)
idx.push(I[i] + o);
o += P.length / 3;
g.dispose();
});
var G = new THREE.BufferGeometry();
G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
G.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
G.setIndex(idx);
G.computeBoundingSphere();
return G;
},
function (s, parent, w, h, d, ctr) {
if (!s.count)
return null;
var G = new THREE.BufferGeometry();
for (var a in s.geo.attributes)
G.setAttribute(a, s.geo.attributes[a]);
G.setIndex(s.geo.index);
G.userData.shared = true;
var im = new THREE.InstancedMesh(G, s.mat, s.count);
im.instanceMatrix.array.set(s.m.slice(0, s.count * 16));
im.instanceMatrix.needsUpdate = true;
im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(s.c), 3);
G.boundingSphere = new THREE.Sphere(ctr || new THREE.Vector3(0, h / 2, 0), Math.hypot(w, h, d) / 2 + 0.2);
im.name = "rsh-things";
parent.add(im);
return im;
},
function (sets, x0, x1, y, c, d, R, lite, back) {
var dz = back ? -1 : 1, x = x0, end = x1 - (R() < 0.35 ? (0.08 + R() * 0.3) * (x1 - x0) : 0), lean = 0;
while (x < end - 0.02) {
var r = R();
if (r < 0.05 && !lite && end - x > 0.3 && c > 0.2) {
var bw = 0.16 + R() * 0.08, n = 2 + Math.floor(R() * 4), yy = y;
for (var k = 0; k < n && yy < y + c - 0.06; k++) {
var t = 0.025 + R() * 0.03, dd = d * (0.55 + R() * 0.25);
rshPut(sets.b[k % 2], x + bw / 2 + (R() - 0.5) * 0.02, yy + t / 2, dz * (d / 2 - dd / 2 - 0.01), bw, t, dd, 0, (back ? Math.PI : 0) + (R() - 0.5) * 0.2, 0, rshTint(RSH_BIND[(R() * RSH_BIND.length) | 0], R));
yy += t;
}
x += bw + 0.02;
lean = 0;
continue;
}
if (r < 0.11 && end - x > 0.25) {
var gw = 0.12 + R() * 0.18;
if (!lite && R() < 0.35) {
var oh = Math.min(c - 0.04, 0.1 + R() * 0.16), orr = 0.035 + R() * 0.03;
rshPut(sets.o, x + gw / 2, y + oh / 2, dz * (d / 2 - 0.12), orr * 2, oh, orr * 2, 0, 0, 0, RSH_ORN[(R() * RSH_ORN.length) | 0]);
}
else if (lean === 0 && x > x0 + 0.05) { }
x += gw;
lean = 1;
continue;
}
var bt = 0.018 + Math.pow(R(), 1.6) * 0.06, bh = Math.min(c - 0.03, c * (0.55 + R() * 0.33)), bd = Math.min(d - 0.04, d * (0.55 + R() * 0.3)), tilt = 0;
if (lean === 1 && R() < 0.6)
tilt = 0.12 + R() * 0.22;
var push = 0.01 + R() * 0.03, sa = Math.sin(tilt), ca = Math.cos(tilt);
if (tilt)
bh = Math.min(bh, (c - 0.03) / ca - bt * sa);
rshPut(sets.b[R() < 0.5 ? 0 : 1], x + bt / 2 * ca + sa * bh / 2, y + bh / 2 * ca + bt / 2 * sa, dz * (d / 2 - bd / 2 - push), bt, bh, bd, 0, back ? Math.PI : 0, tilt * dz, rshTint(RSH_BIND[(R() * RSH_BIND.length) | 0], R));
x += bt * ca + sa * bh + 0.002;
lean = 0;
}
if (end < x1 - 0.1 && !lite)
rshPut(sets.o, end + 0.03, y + 0.07, dz * (d / 2 - 0.1), 0.04, 0.14, 0.12, 0, 0, 0, 0x2A2A2A);
},
function (sets, kind, x0, x1, y, c, d, R, lite, back) {
var dz = back ? -1 : 1, x = x0 + 0.04;
while (x < x1 - 0.06) {
var r = R(), fz = dz * (d / 2 - 0.06 - R() * 0.06);
if (kind === "jars") {
var jr = 0.045 + R() * 0.04, jh = Math.min(c - 0.04, 0.12 + R() * 0.16);
if (x + jr * 2 > x1)
break;
rshPut(R() < 0.45 ? sets.g : sets.j, x + jr, y + jh / 2, fz - jr * 0.3 * dz, jr * 2, jh, jr * 2, 0, R() * 6, 0, [0x8AA890, 0xC8B890, 0x9A6A4A, 0x6A8AA8, 0xD8C8A0, 0x5A7A4A, 0xB89A6A, 0x4A3A2A][(R() * 8) | 0]);
if (R() < 0.7)
rshPut(sets.c, x + jr, y + jh + 0.012, fz - jr * 0.3 * dz, jr * 1.6, 0.025, jr * 1.6, 0, 0, 0, R() < 0.5 ? 0x8A6A3A : 0xE8E0D0);
x += jr * 2 + 0.02 + R() * 0.04;
}
else if (kind === "loaves") {
var lw = 0.24 + R() * 0.12;
if (x + lw > x1)
break;
var cob = R() < 0.35, lh = cob ? 0.12 + R() * 0.03 : 0.09 + R() * 0.03;
rshPut(sets.s, x + lw / 2, y + lh / 2, fz - 0.04 * dz, cob ? 0.2 : lw, lh, cob ? 0.2 : 0.14 + R() * 0.03, 0, (R() - 0.5) * 0.3, 0, [0xC8945A, 0xB8844A, 0xD8B070, 0xA87440, 0xE0C088][(R() * 5) | 0]);
if (cob)
lw = 0.2;
x += lw + 0.02;
}
else if (kind === "china") {
if (r < 0.45) {
var pr = 0.1 + R() * 0.05;
if (x + pr * 2 > x1)
break;
rshPut(sets.p, x + pr, y + pr + 0.005, dz * (-d / 2 + 0.06), pr * 2, 0.02, pr * 2, Math.PI / 2 - 0.25, 0, 0, [0xF4F0E6, 0x3A6A9A, 0xF0E8D8, 0xC8A060][(R() * 4) | 0]);
x += pr * 2 + 0.03;
}
else {
var cr = 0.04 + R() * 0.03, ch = 0.06 + R() * 0.1;
rshPut(sets.j, x + cr, y + ch / 2, fz, cr * 2, ch, cr * 2, 0, 0, 0, [0xF4F0E6, 0x3A6A9A, 0xE8DCC8, 0xB86A4A][(R() * 4) | 0]);
x += cr * 2 + 0.03;
}
}
else if (kind === "scrolls") {
var cw = 0.46;
if (x + cw > x1 + 0.02)
break;
var sr = 0.04 + R() * 0.012, per = Math.max(2, Math.floor((cw - 0.04) / (sr * 2))), yy = y + sr, lvl = 0;
while (per > 0 && yy + sr < y + c - 0.02 && lvl < 4) {
for (var q = 0; q < per; q++) {
if (R() < 0.08)
continue;
var L = d * (0.7 + R() * 0.25);
rshPut(sets.c, x + 0.02 + sr + lvl * sr + q * sr * 2, yy, dz * (d / 2 - L / 2 - 0.01 - R() * 0.04), sr * 2, L, sr * 2, Math.PI / 2, 0, 0, [0xE8DCB8, 0xD8C8A0, 0xC8B488, 0xE0D0A8, 0xB89A6A][(R() * 5) | 0]);
}
yy += sr * 1.73;
per--;
lvl++;
}
x += cw + 0.04;
}
else if (kind === "bottles") {
var br = 0.035 + R() * 0.015, bh2 = Math.min(c - 0.03, 0.22 + R() * 0.1);
rshPut(sets.t, x + br, y + bh2 / 2, fz, br * 2, bh2, br * 2, 0, 0, 0, [0x2A4A2A, 0x4A1A2A, 0x2A2A4A, 0x6A4A1A, 0xD8E0E8, 0x3A2A1A][(R() * 6) | 0]);
x += br * 2 + 0.015;
}
else {
if (kind === "sundries" && r < 0.35) {
x += 0.15 + R() * 0.3;
continue;
}
if (r < 0.5) {
var gw = Math.min(x1 - x - 0.01, 0.1 + R() * 0.2);
if (gw < 0.08)
break;
var gh = Math.min(c - 0.04, 0.08 + R() * 0.22), gd = Math.min(d - 0.06, 0.12 + R() * 0.18);
rshPut(sets.x, x + gw / 2, y + gh / 2, dz * (d / 2 - gd / 2 - 0.03), gw, gh, gd, 0, (R() - 0.5) * 0.15, 0, [0xB8A078, 0x8A6A4A, 0x9A4A3A, 0x4A5A6A, 0xD8CCB0, 0x5A6A4A, 0xB89A4A, 0x6A5A6A, 0xC8B890][(R() * 9) | 0]);
x += gw + 0.02;
}
else if (r < 0.85) {
var tr = 0.04 + R() * 0.035;
if (x + tr * 2 > x1)
break;
var th = Math.min(c - 0.04, 0.08 + R() * 0.12);
rshPut(sets.j, x + tr, y + th / 2, fz, tr * 2, th, tr * 2, 0, 0, 0, [0x8A3A2A, 0x3A4A5A, 0xA88A3A, 0x7A7A78, 0x3A5A3A, 0xB8B0A0][(R() * 6) | 0]);
x += tr * 2 + 0.015;
}
else {
var bw2 = 0.22 + R() * 0.1;
if (x + bw2 > x1)
break;
var bh3 = Math.min(c - 0.04, 0.14 + R() * 0.06);
rshPut(sets.x, x + bw2 / 2, y + bh3 / 2, dz * (d / 2 - 0.16), bw2, bh3, 0.24, 0, 0, 0, 0xA8844A);
x += bw2 + 0.03;
}
}
}
},
function (g, o) {
var w = o.w, h = o.h, d = Math.max(0.24, o.d || 0.36), mat = o.mat || (RSH.wood || (RSH.wood = new THREE.MeshLambertMaterial({ color: 0x5A3A22 }))), lite = o.lite != null ? o.lite : rshLite(), R = wRand((o.seed || 1) * 977 + (RSH.n++) * 13 + 7), kind = o.kind || "books", two = !!o.two;
var t = Math.min(0.045, w * 0.03), plinth = Math.min(0.12, h * 0.06), top = Math.min(0.05, h * 0.04), frame = [], fill = [];
frame.push([t, h, d, -w / 2 + t / 2, h / 2, 0], [t, h, d, w / 2 - t / 2, h / 2, 0], [w, top, d, 0, h - top / 2, 0], [w - 2 * t, plinth, two ? d : d - 0.04, 0, plinth / 2, two ? 0 : -0.02]);
var ys = [], bottom = plinth, topIn = h - top, n = o.rows || Math.max(2, Math.round((topIn - bottom) / 0.4));
if (o.ys && o.ys.length >= 2)
ys = o.ys.filter(function (y) { return y > bottom + 0.12 && y < topIn - 0.12; }).sort(function (a, b) { return a - b; });
else
for (var i = 1; i < n; i++)
ys.push(bottom + i * (topIn - bottom) / n);
ys.forEach(function (y) { frame.push([w - 2 * t, 0.025, d - 0.02, 0, y, two ? 0 : 0.01]); });
if (kind === "scrolls")
for (var xx = -w / 2 + t + 0.5; xx < w / 2 - t - 0.2; xx += 0.5)
frame.push([0.025, h - top - plinth, d - 0.02, xx, plinth + (h - top - plinth) / 2, two ? 0 : 0.01]);
var fg = new THREE.Mesh(rshMerge(frame), mat);
fg.name = "rsh-frame";
g.add(fg);
var back = new THREE.Mesh(rshGeo("box"), rshDark(mat));
back.scale.set(w - 2 * t, h - top - plinth, 0.018);
back.position.set(0, plinth + (h - top - plinth) / 2, two ? 0 : -d / 2 + 0.012);
g.add(back);
back.userData.liveDone = 1;
var levels = [bottom].concat(ys.map(function (y) { return y + 0.0125; })), tops = ys.map(function (y) { return y - 0.0125; }).concat([topIn]);
var max = 0;
levels.forEach(function (y, i) { max += Math.ceil((w - 2 * t) / 0.02) + 4; });
if (two)
max *= 2;
var sets = {}, books = kind === "books";
if (books) {
sets.b = [rshSet(rshBookGeo(0), rshMat("book")), rshSet(rshBookGeo(1), rshMat("book"))];
sets.o = rshSet(rshGeo("jar"), rshMat("glaze"));
}
else {
sets.j = rshSet(rshGeo(kind === "jars" ? "jar" : "cyl"), rshMat("glaze"));
sets.g = rshSet(rshGeo("jar"), rshMat("glass"));
sets.c = rshSet(rshGeo("cyl"), rshMat("plain"));
sets.s = rshSet(rshGeo("sph"), rshMat("plain"));
sets.p = rshSet(rshGeo("plate"), rshMat("glaze"));
sets.t = rshSet(rshGeo("bottle"), rshMat("glass"));
sets.x = rshSet(rshGeo("box"), rshMat("plain"));
}
var hd = two ? d / 2 : d;
levels.forEach(function (y, i) {
var c = tops[i] - y;
if (c < 0.1)
return;
[0, 1].forEach(function (side) {
if (side && !two)
return;
var dd = two ? hd - 0.01 : d - 0.03, off = two ? (side ? -hd / 2 : hd / 2) : 0.0;
var sub = {};
for (var k in sets)
sub[k] = sets[k];
var x0 = -w / 2 + t + 0.01, x1 = w / 2 - t - 0.01;
if (o.sparse && R() < o.sparse)
return;
var mark = {};
for (var k2 in sets) {
var S = Array.isArray(sets[k2]) ? sets[k2] : [sets[k2]];
mark[k2] = S.map(function (s) { return s.count; });
}
if (books)
rshBooksRow(sets, x0, x1, y, c, dd, R, lite, !!side);
else
rshThingsRow(sets, kind, x0, x1, y, c, dd, R, lite, !!side);
if (two)
for (var k3 in sets) {
var S2 = Array.isArray(sets[k3]) ? sets[k3] : [sets[k3]];
S2.forEach(function (s, si) { for (var q = mark[k3][si]; q < s.count; q++) {
s.getMatrixAt(q, RSH_M);
RSH_M.elements[14] += off;
s.setMatrixAt(q, RSH_M);
} });
}
else
for (var k4 in sets) {
var S3 = Array.isArray(sets[k4]) ? sets[k4] : [sets[k4]];
S3.forEach(function (s, si) { for (var q = mark[k4][si]; q < s.count; q++) {
s.getMatrixAt(q, RSH_M);
RSH_M.elements[14] += 0.005;
s.setMatrixAt(q, RSH_M);
} });
}
});
});
for (var k5 in sets) {
(Array.isArray(sets[k5]) ? sets[k5] : [sets[k5]]).forEach(function (s) { rshDone(s, g, w, h, d); });
}
return g;
},
function (g, o) {
var lite = rshLite(), R = wRand((o.seed || 1) * 577 + (RSH.n++) * 31 + 3), kind = o.kind || "books", books = kind === "books", d = o.d || 0.3, w = o.x1 - o.x0, max = 0, sets = {};
o.rows.forEach(function () { max += Math.ceil(w / 0.02) + 4; });
if (books) {
sets.b = [rshSet(rshBookGeo(0), rshMat("book")), rshSet(rshBookGeo(1), rshMat("book"))];
sets.o = rshSet(rshGeo("jar"), rshMat("glaze"));
}
else {
sets.j = rshSet(rshGeo(kind === "jars" ? "jar" : "cyl"), rshMat("glaze"));
sets.g = rshSet(rshGeo("jar"), rshMat("glass"));
sets.c = rshSet(rshGeo("cyl"), rshMat("plain"));
sets.s = rshSet(rshGeo("sph"), rshMat("plain"));
sets.p = rshSet(rshGeo("plate"), rshMat("glaze"));
sets.t = rshSet(rshGeo("bottle"), rshMat("glass"));
sets.x = rshSet(rshGeo("box"), rshMat("plain"));
}
o.rows.forEach(function (r) { if (r[1] < 0.1)
return; if (books)
rshBooksRow(sets, o.x0, o.x1, r[0], r[1], d, R, lite, false);
else
rshThingsRow(sets, kind, o.x0, o.x1, r[0], r[1], d, R, lite, false); });
var hy = 0;
o.rows.forEach(function (r) { hy = Math.max(hy, r[0] + r[1]); });
for (var k in sets) {
(Array.isArray(sets[k]) ? sets[k] : [sets[k]]).forEach(function (s) {
for (var q = 0; q < s.count; q++) {
s.getMatrixAt(q, RSH_M);
RSH_M.elements[14] += o.z || 0;
s.setMatrixAt(q, RSH_M);
}
rshDone(s, g, w, hy, d, new THREE.Vector3((o.x0 + o.x1) / 2, hy / 2, o.z || 0));
});
}
return g;
},
function (g, o) {
if (!g || !g.children || g.userData.rshOpen)
return false;
o = o || {};
var best = null, bv = 0, bb = new THREE.Box3();
g.children.forEach(function (m) {
if (!m.isMesh || m.isInstancedMesh || !m.geometry || Array.isArray(m.material))
return;
rshBoxOf(m, RSH_B);
RSH_B.getSize(RSH_SZ);
if (RSH_SZ.y < 0.7 || RSH_SZ.x < 0.45 || RSH_SZ.z < 0.2 || RSH_SZ.z > 0.95)
return;
var v = RSH_SZ.x * RSH_SZ.y * RSH_SZ.z;
if (v > bv) {
bv = v;
best = m;
bb.copy(RSH_B);
}
});
if (!best)
return false;
var W = bb.max.x - bb.min.x, H = bb.max.y - bb.min.y, D = bb.max.z - bb.min.z, ys = [], out = [best];
g.children.forEach(function (m) {
if (m === best || !m.isMesh)
return;
rshBoxOf(m, RSH_B2);
RSH_B2.getSize(RSH_SZ);
RSH_B2.getCenter(RSH_CT);
if (RSH_CT.x < bb.min.x - 0.06 || RSH_CT.x > bb.max.x + 0.06 || RSH_CT.y < bb.min.y - 0.03 || RSH_CT.y > bb.max.y + 0.03 || RSH_CT.z < bb.min.z - 0.35 || RSH_CT.z > bb.max.z + 0.35)
return;
var mt = m.material;
if (mt && !Array.isArray(mt) && mt.transparent && mt.opacity < 0.6 && RSH_SZ.x > W * 0.6 && RSH_SZ.y > H * 0.4) {
m.position.z = Math.max(m.position.z, bb.max.z + 0.01);
return;
}
if (RSH_SZ.y > 0.06 && RSH_SZ.x >= W * 0.97 && (RSH_CT.y > bb.max.y - 0.2 || RSH_CT.y < bb.min.y + 0.25))
return;
if (RSH_SZ.y <= 0.06 && RSH_SZ.x >= W * 0.8)
ys.push(RSH_CT.y - bb.min.y);
out.push(m);
});
var c = new THREE.Group();
c.name = "rsh-case";
c.position.set((bb.min.x + bb.max.x) / 2, bb.min.y, (bb.min.z + bb.max.z) / 2);
rshCase(c, { w: W, h: H, d: D, mat: best.material, kind: o.kind, ys: o.keepRows === false ? null : ys, seed: o.seed || (g.id || 1), two: o.two, sparse: o.sparse, lite: o.lite });
out.forEach(function (m) { g.remove(m); });
g.add(c);
g.userData.rshOpen = 1;
return true;
},
function (name, kindOf) {
var f = window[name];
if (typeof f !== "function" || f.rshWrapped)
return;
var w = function () { var g = f.apply(this, arguments); try {
var k = kindOf ? kindOf.apply(this, arguments) : { kind: "books" };
if (k)
rshOpen(g && g.isObject3D ? g : null, k);
}
catch (e) {
if (!RSH.e) {
RSH.e = 1;
if (window.console)
console.warn("[real-shelves] " + name, e);
}
} return g; };
w.rshWrapped = 1;
window[name] = w;
},
function (g, n) {
if (!g || !g.children || g.userData.rshDoors)
return;
var best = null, bv = 0, bb = new THREE.Box3();
g.children.forEach(function (m) { if (!m.isMesh || !m.geometry)
return; rshBoxOf(m, RSH_B); RSH_B.getSize(RSH_SZ); var v = RSH_SZ.x * RSH_SZ.y * RSH_SZ.z; if (RSH_SZ.y > 0.5 && v > bv) {
bv = v;
best = m;
bb.copy(RSH_B);
} });
if (!best)
return;
g.userData.rshDoors = 1;
var W = bb.max.x - bb.min.x, H = bb.max.y - bb.min.y, cx = (bb.min.x + bb.max.x) / 2, z = bb.max.z, k = n || Math.max(1, Math.round(W / 0.6)), dw = (W - 0.08) / k, list = [], knobs = [];
var mat = best.material, dk = rshDark(mat);
for (var i = 0; i < k; i++) {
var x = bb.min.x + 0.04 + dw * (i + 0.5), y0 = bb.min.y + 0.1, dh = H - 0.22;
list.push([dw - 0.03, dh, 0.02, x, y0 + dh / 2, z + 0.01]);
list.push([dw - 0.16, 0.03, 0.015, x, y0 + dh - 0.07, z + 0.027], [dw - 0.16, 0.03, 0.015, x, y0 + 0.07, z + 0.027], [0.03, dh - 0.14, 0.015, x - dw / 2 + 0.08, y0 + dh / 2, z + 0.027], [0.03, dh - 0.14, 0.015, x + dw / 2 - 0.08, y0 + dh / 2, z + 0.027]);
knobs.push([x + (i % 2 ? -1 : 1) * (dw / 2 - 0.07), y0 + Math.min(dh * 0.55, 1.0), z + 0.04]);
}
var D = new THREE.Mesh(rshMerge(list), mat);
g.add(D);
var gap = new THREE.Mesh(rshMerge(list.filter(function (b, i) { return i % 5 === 0; }).map(function (b) { return [b[0] + 0.02, b[1] + 0.02, 0.005, b[3], b[4], z + 0.001]; })), dk);
g.add(gap);
var ks = rshSet(rshGeo("sph"), rshMat("glaze"));
knobs.forEach(function (p) { rshPut(ks, p[0], p[1], p[2], 0.045, 0.045, 0.045, 0, 0, 0, 0xC8A050); });
rshDone(ks, g, W, H, 0.6, new THREE.Vector3(cx, (bb.min.y + bb.max.y) / 2, z));
},
function (parts) {
var pos = [], nor = [], uv = [], M3 = new THREE.Matrix3(), v = new THREE.Vector3();
parts.forEach(function (p) {
var g = p[0].index ? p[0].toNonIndexed() : p[0], M = p[1], P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
if (!N) {
g.computeVertexNormals();
N = g.attributes.normal;
}
M3.getNormalMatrix(M);
for (var i = 0; i < P.count; i++) {
v.fromBufferAttribute(P, i).applyMatrix4(M);
pos.push(v.x, v.y, v.z);
v.fromBufferAttribute(N, i).applyMatrix3(M3).normalize();
nor.push(v.x, v.y, v.z);
if (U)
uv.push(U.getX(i), U.getY(i));
else
uv.push(0, 0);
}
if (g !== p[0])
g.dispose();
});
var G = new THREE.BufferGeometry();
G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
G.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
G.computeBoundingSphere();
G.userData.shared = true;
return G;
},
function (pts, depth, bevel, curve) {
var s = new THREE.Shape();
pts.forEach(function (p, i) { if (i === 0)
s.moveTo(p[0], p[1]);
else if (p.length === 4)
s.quadraticCurveTo(p[0], p[1], p[2], p[3]);
else
s.lineTo(p[0], p[1]); });
var g = new THREE.ExtrudeGeometry(s, { depth: depth, bevelEnabled: !!bevel, bevelThickness: bevel || 0, bevelSize: bevel || 0, bevelSegments: bevel ? 2 : 0, curveSegments: curve || 6 });
g.translate(0, 0, -depth / 2);
return g;
},
function (k) {
if (RSA.mat[k])
return RSA.mat[k];
var m;
if (k === "steel")
m = new THREE.MeshPhongMaterial({ color: 0xC4C8CE, shininess: 110, specular: 0xE8ECF0 });
else if (k === "dark")
m = new THREE.MeshPhongMaterial({ color: 0x4A4E56, shininess: 70, specular: 0x9098A0 });
else if (k === "brass")
m = new THREE.MeshPhongMaterial({ color: 0xC8A048, shininess: 90, specular: 0xFFE8A0 });
else if (k === "leather")
m = new THREE.MeshLambertMaterial({ color: 0x3A2416 });
else if (k === "wood")
m = new THREE.MeshLambertMaterial({ color: 0x6A4A2E, map: rsaCanvas("grain", 64, 256, function (x, W, H) { x.fillStyle = "#B8B8B8"; x.fillRect(0, 0, W, H); for (var i = 0; i < 40; i++) {
x.fillStyle = "rgba(60,40,20," + (0.08 + Math.random() * 0.12) + ")";
x.fillRect(Math.random() * W, 0, 1 + Math.random() * 2, H);
} }) });
else if (k === "slit")
m = new THREE.MeshBasicMaterial({ color: 0x050505 });
else if (k === "cloth")
m = new THREE.MeshLambertMaterial({ map: rsaCanvas("weave", 128, 128, function (x, W, H) {
for (var i = 0; i < W; i++) {
var f = 0.86 + 0.1 * Math.sin(i / W * Math.PI * 6) + 0.04 * Math.sin(i / W * Math.PI * 14 + 1), v = Math.round(255 * Math.min(1, f));
x.fillStyle = "rgb(" + v + "," + v + "," + v + ")";
x.fillRect(i, 0, 1, H);
}
for (var j = 0; j < H; j += 2) {
x.fillStyle = "rgba(0,0,0,0.025)";
x.fillRect(0, j, W, 1);
}
for (var q = 0; q < 500; q++) {
x.fillStyle = "rgba(255,255,255,0.05)";
x.fillRect(Math.random() * W, Math.random() * H, 1, 2);
}
}) });
else if (k === "button")
m = new THREE.MeshPhongMaterial({ color: 0xD8C070, shininess: 80 });
else
m = new THREE.MeshLambertMaterial({ color: 0x888888 });
m.userData.rsa = 1;
RSA.mat[k] = m;
return m;
},
function (kind) {
return RSA.geo["w:" + kind] || (RSA.geo["w:" + kind] = (function () {
var S = [], B = [], L = [], W = [];
if (kind === "sword" || kind === "long") {
var bl = kind === "long" ? 1.0 : 0.78, bw = kind === "long" ? 0.026 : 0.024;
S.push([rsaExtrude([[-bw, 0], [-bw * 0.88, bl * 0.8], [-bw * 0.6, bl * 0.94, 0, bl], [bw * 0.6, bl * 0.94, bw * 0.88, bl * 0.8], [bw, 0]], 0.004, 0.0035), rsaAt(0, 0, 0)]);
S.push([new THREE.BoxGeometry(0.008, bl * 0.7, 0.0115), rsaAt(0, bl * 0.38, 0)]);
B.push([new THREE.BoxGeometry(0.2, 0.022, 0.03), rsaAt(0, -0.011, 0)], [new THREE.SphereGeometry(0.018, 8, 6), rsaAt(-0.1, -0.011, 0)], [new THREE.SphereGeometry(0.018, 8, 6), rsaAt(0.1, -0.011, 0)]);
L.push([new THREE.CylinderGeometry(0.014, 0.016, kind === "long" ? 0.24 : 0.15, 8), rsaAt(0, kind === "long" ? -0.142 : -0.097, 0)]);
for (var r = 0; r < (kind === "long" ? 8 : 5); r++)
L.push([new THREE.TorusGeometry(0.0155, 0.003, 4, 10), rsaAt(0, -0.035 - r * 0.028, 0, Math.PI / 2)]);
B.push([new THREE.SphereGeometry(0.026, 10, 8), rsaAt(0, kind === "long" ? -0.28 : -0.19, 0, 0, 0, 0, 1, 0.8, 1)]);
}
else if (kind === "axe") {
W.push([new THREE.CylinderGeometry(0.018, 0.022, 0.9, 8), rsaAt(0, 0.45, 0)]);
S.push([rsaExtrude([[0, 0.78], [0.07, 0.8], [0.16, 0.88, 0.2, 0.84], [0.2, 0.6], [0.16, 0.64, 0.08, 0.68], [0.04, 0.62], [0, 0.66]], 0.012, 0.004), rsaAt(0, 0, 0)]);
S.push([new THREE.BoxGeometry(0.05, 0.12, 0.045), rsaAt(0, 0.72, 0)]);
}
else if (kind === "spear") {
W.push([new THREE.CylinderGeometry(0.016, 0.02, 2.0, 8), rsaAt(0, 1.0, 0)]);
S.push([rsaExtrude([[-0.012, 0], [-0.035, 0.08, -0.03, 0.16], [-0.014, 0.26], [0, 0.3], [0.014, 0.26], [0.03, 0.16, 0.035, 0.08], [0.012, 0]], 0.005, 0.004), rsaAt(0, 2.06, 0)]);
S.push([new THREE.CylinderGeometry(0.012, 0.02, 0.08, 8), rsaAt(0, 2.03, 0)]);
}
else if (kind === "halberd") {
W.push([new THREE.CylinderGeometry(0.017, 0.021, 2.1, 8), rsaAt(0, 1.05, 0)]);
S.push([rsaExtrude([[0, 1.9], [0.06, 1.9], [0.2, 2.02, 0.22, 1.92], [0.2, 1.74], [0.12, 1.78, 0.05, 1.8], [0, 1.78]], 0.01, 0.004), rsaAt(0, 0, 0)]);
S.push([rsaExtrude([[0, 1.82], [-0.12, 1.86], [-0.16, 1.92], [-0.11, 1.85], [0, 1.88]], 0.008, 0.003), rsaAt(0, 0, 0)]);
S.push([new THREE.ConeGeometry(0.022, 0.3, 6), rsaAt(0, 2.25, 0)]);
}
else if (kind === "mace") {
W.push([new THREE.CylinderGeometry(0.016, 0.02, 0.62, 8), rsaAt(0, 0.31, 0)]);
S.push([new THREE.SphereGeometry(0.045, 10, 8), rsaAt(0, 0.66, 0)]);
for (var f = 0; f < 6; f++)
S.push([rsaExtrude([[0, -0.07], [0.06, -0.04], [0.065, 0.04], [0, 0.08]], 0.008, 0.002), rsaAt(0, 0.66, 0, 0, f / 6 * Math.PI)]);
S.push([new THREE.ConeGeometry(0.02, 0.05, 6), rsaAt(0, 0.74, 0)]);
L.push([new THREE.CylinderGeometry(0.021, 0.021, 0.14, 8), rsaAt(0, 0.08, 0)]);
}
var out = {};
if (S.length)
out.steel = rsaMerge(S);
if (B.length)
out.brass = rsaMerge(B);
if (L.length)
out.leather = rsaMerge(L);
if (W.length)
out.wood = rsaMerge(W);
return out;
})());
},
function (i) {
var cols = [["#8A1A1A", "#E8C848"], ["#1A3A7A", "#E8E4D8"], ["#1E5A2A", "#E8C848"], ["#2A2A2A", "#C8A048"], ["#E8E4D8", "#9A1A1A"], ["#5A1A5A", "#E8C848"]], c = cols[i % cols.length];
return rsaCanvas("arms" + i, 128, 128, function (x, W, H) {
x.fillStyle = c[0];
x.fillRect(0, 0, W, H);
x.fillStyle = c[1];
var d = i % 4;
if (d === 0) {
x.fillRect(W * 0.42, 0, W * 0.16, H);
x.fillRect(0, H * 0.38, W, H * 0.16);
}
else if (d === 1) {
x.beginPath();
x.moveTo(0, 0);
x.lineTo(W, H);
x.lineTo(W, H * 0.8);
x.lineTo(W * 0.2, 0);
x.fill();
}
else if (d === 2) {
x.fillRect(0, 0, W / 2, H / 2);
x.fillRect(W / 2, H / 2, W / 2, H / 2);
}
else {
for (var k = 0; k < 3; k++) {
x.beginPath();
x.moveTo(W * 0.2 + k * 0.22 * W, H * 0.3);
x.lineTo(W * 0.3 + k * 0.22 * W, H * 0.5);
x.lineTo(W * 0.1 + k * 0.22 * W, H * 0.5);
x.fill();
}
}
x.strokeStyle = "rgba(0,0,0,0.35)";
x.lineWidth = 6;
x.strokeRect(3, 3, W - 6, H - 6);
});
},
function (parent, M, i, round) {
var g = new THREE.Group();
M.decompose(g.position, g.quaternion, g.scale);
parent.add(g);
var fk = "face" + (i % 6) + (round ? "r" : "h"), face = RSA.mat[fk] || (RSA.mat[fk] = new THREE.MeshLambertMaterial({ map: rsaShieldTex(i % 6), side: round ? THREE.DoubleSide : THREE.FrontSide }));
if (round) {
var dome = rsaGeo("shR", function () { var p = []; for (var k = 0; k <= 8; k++) {
var a = k / 8 * 0.5;
p.push([Math.sin(a) * 0.68, Math.cos(a) * 0.68 - 0.6]);
} var gg = rsaLathe(p.reverse(), 24); gg.rotateX(Math.PI / 2); return gg; });
var f = new THREE.Mesh(dome, face);
g.add(f);
var rim = new THREE.Mesh(rsaGeo("shRim", function () { return new THREE.TorusGeometry(0.33, 0.012, 6, 32); }), rsaMat("dark"));
g.add(rim);
g.add(new THREE.Mesh(rsaGeo("shBoss", function () { var b = new THREE.SphereGeometry(0.07, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2); b.rotateX(Math.PI / 2); b.translate(0, 0, 0.07); return b; }), rsaMat("steel")));
}
else {
var hg = rsaGeo("shH", function () { var e = rsaExtrude([[-0.24, 0.3], [0.24, 0.3], [0.24, 0.02], [0.22, -0.2, 0, -0.36], [-0.22, -0.2, -0.24, 0.02]], 0.02, 0.008, 10); var P = e.attributes.position, uv = e.attributes.uv; for (var q = 0; q < uv.count; q++)
uv.setXY(q, P.getX(q) * 1.6 + 0.5, P.getY(q) * 1.4 + 0.5); return e; });
g.add(new THREE.Mesh(hg, face));
}
return g;
},
function (g, o) {
o = o || {};
var w = o.w || 2, R = wRand(o.seed || 7), wood = o.wood || rsaMat("wood"), list = [];
list.push([new THREE.BoxGeometry(w, 0.1, 0.42), rsaAt(0, 0.05, 0)], [new THREE.BoxGeometry(w, 0.08, 0.1), rsaAt(0, 1.62, -0.12)], [new THREE.BoxGeometry(w, 0.06, 0.16), rsaAt(0, 0.32, 0.04)]);
[-1, 1].forEach(function (s) { list.push([new THREE.BoxGeometry(0.08, 1.9, 0.1), rsaAt(s * (w / 2 - 0.04), 0.95, -0.12)]); });
var fr = new THREE.Mesh(rsaMerge(list), wood);
fr.name = "rsa-rack";
g.add(fr);
var kinds = o.kinds || ["long", "spear", "sword", "axe", "halberd", "sword", "mace", "spear"], n = Math.max(3, Math.floor((w - 0.3) / 0.24));
for (var i = 0; i < n; i++) {
var x = -w / 2 + 0.2 + i * (w - 0.4) / Math.max(1, n - 1), k = kinds[(i + (o.seed || 0)) % kinds.length], lean = (R() - 0.5) * 0.06;
if (k === "sword" || k === "long")
rsaPut(g, k, rsaAt(x, (k === "long" ? 1.1 : 0.88), 0.04, 0.06, (R() - 0.5) * 0.6, Math.PI + lean));
else if (k === "mace" || k === "axe")
rsaPut(g, k, rsaAt(x, 0.36, 0.04, 0.05, R() * 0.6 - 0.3, lean));
else
rsaPut(g, k, rsaAt(x, 0.1, 0.0, 0.04, R() * 6, lean * 0.5));
}
[-1, 1].forEach(function (s, i) { if (w < 1.2 && i)
return; rsaShield(g, rsaAt(s * (w / 2 + 0.02), 1.2, 0.0, 0, s * Math.PI / 2 * 0.9, 0, 0.85), (o.seed || 0) + i * 3, (i + (o.seed || 0)) % 2 === 0); });
return g;
},
function () {
return RSA.geo.armour || (RSA.geo.armour = (function () {
var S = [], D = [];
[-1, 1].forEach(function (s) {
var x = s * 0.105;
S.push([new THREE.BoxGeometry(0.095, 0.05, 0.24), rsaAt(x, 0.03, 0.04)], [new THREE.SphereGeometry(0.05, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), rsaAt(x, 0.05, 0.14, 0, 0, 0, 1, 0.6, 1.1)]);
S.push([rsaLathe([[0.048, 0], [0.06, 0.12], [0.07, 0.26], [0.062, 0.38], [0.058, 0.42]], 14), rsaAt(x, 0.06, 0, 0, 0, 0, 1, 1, 0.95)]);
S.push([new THREE.SphereGeometry(0.068, 12, 8), rsaAt(x, 0.5, 0.015, 0, 0, 0, 1, 0.9, 1)], [new THREE.ConeGeometry(0.06, 0.05, 10), rsaAt(x, 0.5, 0.075, Math.PI / 2)]);
S.push([rsaLathe([[0.064, 0], [0.075, 0.15], [0.088, 0.32], [0.09, 0.36]], 14), rsaAt(x, 0.54, 0)]);
D.push([new THREE.TorusGeometry(0.06, 0.006, 4, 14), rsaAt(x, 0.2, 0, Math.PI / 2)], [new THREE.TorusGeometry(0.083, 0.006, 4, 14), rsaAt(x, 0.7, 0, Math.PI / 2)]);
});
for (var l = 0; l < 3; l++) {
S.push([new THREE.CylinderGeometry(0.2 - l * 0.008, 0.215 - l * 0.008, 0.07, 20, 1, true), rsaAt(0, 0.98 + l * 0.055, 0, 0, 0, 0, 1, 1, 0.78)]);
}
[-1, 1].forEach(function (s) { for (var t = 0; t < 3; t++)
S.push([new THREE.CylinderGeometry(0.115, 0.125, 0.07, 12, 1, true, -0.9, 1.8), rsaAt(s * 0.1, 0.92 - t * 0.06, 0.04)]); });
S.push([rsaLathe([[0.2, 0], [0.205, 0.06], [0.22, 0.18], [0.215, 0.28], [0.19, 0.36], [0.15, 0.4], [0.1, 0.42]], 22), rsaAt(0, 1.12, 0, 0, 0, 0, 1, 1, 0.72)]);
S.push([new THREE.BoxGeometry(0.014, 0.34, 0.02), rsaAt(0, 1.3, 0.152, -0.12)]);
D.push([new THREE.TorusGeometry(0.17, 0.008, 4, 24, Math.PI), rsaAt(0, 1.13, 0.0, Math.PI / 2, 0, Math.PI, 1, 0.76, 1)]);
S.push([rsaLathe([[0.13, 0], [0.11, 0.04], [0.085, 0.09]], 18), rsaAt(0, 1.52, 0)]);
[-1, 1].forEach(function (s) {
S.push([new THREE.SphereGeometry(0.13, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), rsaAt(s * 0.25, 1.47, 0, 0, 0, -s * 0.35, 1.05, 0.85, 1)]);
for (var q = 0; q < 2; q++)
S.push([new THREE.CylinderGeometry(0.105 - q * 0.008, 0.12 - q * 0.008, 0.05, 14, 1, true), rsaAt(s * (0.27 + q * 0.02), 1.39 - q * 0.045, 0, 0, 0, -s * 0.35)]);
S.push([new THREE.CylinderGeometry(0.05, 0.052, 0.24, 12), rsaAt(s * 0.3, 1.22, 0, 0, 0, s * 0.12)]);
S.push([new THREE.SphereGeometry(0.06, 12, 8), rsaAt(s * 0.315, 1.08, 0.0)], [new THREE.ConeGeometry(0.05, 0.05, 10), rsaAt(s * 0.315, 1.08, -0.055, -Math.PI / 2)]);
S.push([new THREE.CylinderGeometry(0.046, 0.04, 0.24, 12), rsaAt(s * 0.31, 0.93, 0.05, -0.35, 0, 0)]);
S.push([new THREE.CylinderGeometry(0.05, 0.04, 0.07, 10), rsaAt(s * 0.3, 0.81, 0.1, -0.35, 0, 0)], [new THREE.BoxGeometry(0.07, 0.11, 0.04), rsaAt(s * 0.3, 0.74, 0.13, -0.3, 0, 0)]);
D.push([new THREE.TorusGeometry(0.048, 0.005, 4, 12), rsaAt(s * 0.31, 1.0, 0.03, Math.PI / 2 - 0.35, 0, 0)]);
});
S.push([new THREE.SphereGeometry(0.125, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), rsaAt(0, 1.72, 0, 0, 0, 0, 1, 1.12, 1.05)]);
S.push([new THREE.SphereGeometry(0.128, 18, 10, -Math.PI * 0.42, Math.PI * 0.84, Math.PI * 0.38, Math.PI * 0.32), rsaAt(0, 1.72, 0.012, 0, 0, 0, 1, 1.1, 1.25)]);
S.push([rsaLathe([[0.12, 0], [0.125, 0.05], [0.11, 0.1]], 18), rsaAt(0, 1.6, 0.005, 0, 0, 0, 1, 1, 1.06)]);
S.push([new THREE.BoxGeometry(0.012, 0.05, 0.24), rsaAt(0, 1.85, -0.01)]);
var slit = [new THREE.BoxGeometry(0.17, 0.012, 0.02), rsaAt(0, 1.725, 0.158, 0.12)];
return { steel: rsaMerge(S), dark: rsaMerge(D), slit: rsaMerge([slit]) };
})());
},
function (g, o) {
o = o || {};
var A = rsaArmourGeo(), wood = rsaMat("wood");
g.add(new THREE.Mesh(rsaGeo("aBase", function () { return rsaMerge([[new THREE.BoxGeometry(0.7, 0.1, 0.55), rsaAt(0, 0.05, 0)], [new THREE.CylinderGeometry(0.025, 0.025, 1.6, 6), rsaAt(0, 0.85, -0.05)]]); }), wood));
var steel = o.mat ? o.mat : o.col != null ? new THREE.MeshPhongMaterial({ color: o.col, shininess: 110, specular: 0xE8ECF0 }) : rsaMat("steel");
var body = new THREE.Group();
body.position.y = 0.1;
g.add(body);
body.add(new THREE.Mesh(A.steel, steel));
body.add(new THREE.Mesh(A.dark, rsaMat("dark")));
body.add(new THREE.Mesh(A.slit, rsaMat("slit")));
if (o.spear)
rsaPut(g, "halberd", rsaAt(0.42, 0.1, 0.06, 0, 0, 0.03));
return g;
},
function (kind) {
return RSA.geo["g:" + kind] || (RSA.geo["g:" + kind] = (function () {
var P;
if (kind === "coat")
P = [[0.07, 0], [0.21, -0.04], [0.25, -0.09], [0.27, -0.66], [0.2, -0.68], [0.19, -0.26], [0.2, -0.6], [0.23, -1.0], [0, -1.02]];
else if (kind === "gown")
P = [[0.06, 0], [0.15, -0.02], [0.19, -0.1], [0.16, -0.16], [0.12, -0.38], [0.17, -0.6, 0.33, -1.28], [0, -1.32]];
else if (kind === "shirt")
P = [[0.06, 0], [0.2, -0.04], [0.25, -0.1], [0.27, -0.42], [0.2, -0.44], [0.19, -0.24], [0.19, -0.7], [0, -0.72]];
else if (kind === "robe")
P = [[0.07, 0], [0.22, -0.04], [0.33, -0.18], [0.36, -0.62], [0.22, -0.6], [0.21, -0.3], [0.27, -1.25], [0, -1.3]];
else
P = [[0.07, 0], [0.21, -0.04], [0.25, -0.09], [0.26, -0.58], [0.2, -0.6], [0.19, -0.26], [0.2, -0.9], [0, -0.92]];
var full = [];
P.forEach(function (p) { full.push(p.length === 4 ? [p[0], p[1], p[2], p[3]] : [p[0], p[1]]); });
var left = [];
for (var i = P.length - 2; i >= 0; i--) {
var q = P[i];
left.push([-q[q.length - 2], q[q.length - 1]]);
}
var pts = full.concat(left);
var e = rsaExtrude(pts, 0.05, 0.035, 8), P = e.attributes.position, uv = e.attributes.uv;
for (var k = 0; k < uv.count; k++)
uv.setXY(k, P.getX(k) * 2 + 0.5, P.getY(k) * 1.5);
return e;
})());
},
function (g, o) {
o = o || {};
var w = o.w || 2, h = o.h || 1.8, R = wRand((o.seed || 3) * 131 + 11), bar = o.metal || rsaMat("dark"), list = [];
if (o.pegs) {
list.push([new THREE.BoxGeometry(w, 0.08, 0.03), rsaAt(0, h, -0.02)]);
}
else {
list.push([new THREE.CylinderGeometry(0.014, 0.014, w, 8), rsaAt(0, h, 0, 0, 0, Math.PI / 2)]);
[-1, 1].forEach(function (s) { list.push([new THREE.CylinderGeometry(0.016, 0.016, h, 8), rsaAt(s * w / 2, h / 2, 0)], [new THREE.CylinderGeometry(0.014, 0.014, 0.5, 8), rsaAt(s * w / 2, 0.03, 0, Math.PI / 2)]); });
}
g.add(new THREE.Mesh(rsaMerge(list), o.pegs ? rsaMat("wood") : bar));
var kinds = o.kinds || ["coat", "gown", "shirt", "coat", "robe"], cols = o.cols || [0x6A1E2A, 0x22304E, 0x2E4A2E, 0x7A5A3A, 0xD8D0C0, 0x3A3A40, 0x8A6A2A, 0x4A2A4A, 0x9A3A2A, 0x5A6A7A], step = o.pegs ? 0.34 : 0.11;
var sets = {}, n = Math.max(1, Math.floor((w - 0.16) / step)), C = new THREE.Color();
for (var i = 0; i < n; i++) {
if (!o.pegs && R() < 0.12)
continue;
var k = kinds[(R() * kinds.length) | 0], x = -w / 2 + 0.1 + i * (w - 0.2) / Math.max(1, n - 1);
(sets[k] = sets[k] || []).push([x, h - 0.07, o.pegs ? 0.07 : 0.0, o.pegs ? 0 : Math.PI / 2 + (R() - 0.5) * 0.25, cols[(R() * cols.length) | 0], 0.94 + R() * 0.12]);
}
var mat = rsaMat("cloth"), hang = [];
for (var k in sets) {
var L = sets[k], im = new THREE.InstancedMesh(rsaGarmentGeo(k), mat, L.length), col = new Float32Array(L.length * 3);
L.forEach(function (p, j) { im.setMatrixAt(j, rsaAt(p[0], p[1], p[2], 0, p[3], (R() - 0.5) * 0.03, p[5], 1, 1)); C.set(p[4]); C.offsetHSL(0, 0, (R() - 0.5) * 0.05); col[j * 3] = C.r; col[j * 3 + 1] = C.g; col[j * 3 + 2] = C.b; hang.push(p); });
im.instanceColor = new THREE.InstancedBufferAttribute(col, 3);
im.instanceMatrix.needsUpdate = true;
var G2 = new THREE.BufferGeometry();
for (var a in im.geometry.attributes)
G2.setAttribute(a, im.geometry.attributes[a]);
G2.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, h / 2, 0), w / 2 + 1.2);
im.geometry = G2;
g.add(im);
}
var H = [];
hang.forEach(function (p) { H.push([new THREE.TorusGeometry(0.2, 0.008, 4, 16, Math.PI * 0.7), rsaAt(p[0], p[1] - 0.13, p[2], 0, p[3], Math.PI * 0.15, 1, 0.55, 1)], [new THREE.TorusGeometry(0.025, 0.004, 4, 10, Math.PI * 1.4), rsaAt(p[0], p[1] + 0.03, p[2], 0, p[3])]); });
if (H.length)
g.add(new THREE.Mesh(rsaMerge(H), rsaMat(o.pegs ? "brass" : "wood")));
return g;
}
];
});
