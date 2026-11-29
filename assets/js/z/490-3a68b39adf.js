/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(490, function () {
return [
function (x, z, up) {
var g = vfwBalloon(), y = vfwY(x, z);
g.position.set(x, y + (up || 0), z);
g.rotation.set(0, 0, 0);
g.visible = true;
if (!VFW.anchor) {
VFW.anchor = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 4), vrnC(0x6A5A3A));
VFW.anchor.userData.keep = 1;
VRN.G.add(VFW.anchor);
}
var A = VFW.anchor;
if (up > 1) {
A.visible = true;
A.scale.y = up;
A.position.set(x, y + up / 2, z);
}
else
A.visible = false;
},
function (L) {
var g = vfwBalloon();
VFW.hover = { x: L.x, y: L.y, z: L.z };
g.visible = true;
if (VFW.anchor)
VFW.anchor.visible = false;
VRN.ride = { k: "balloon", keep: 1, vfw: 1, off: function () { var H = VFW.hover; VFW.hover = null; if (!H)
return; vfwMoor(H.x + 3, H.z + 3, 6); vrnMove(H.x, H.z, null, "🎈 The Victoria lets you down to the ground.", vfwY(H.x, H.z)); } };
},
function (S) {
var fns = { ok: function () { worldCard(null); } };
worldCard("<div style='font-size:12px;opacity:.7'>Jules Verne · Five Weeks in a Balloon</div><h3 style='margin:4px 0'>🎈 The end of the book</h3><p>" + QF("Doctor Ferguson, at a public meeting of the Royal Geographical Society, gave a recital of his journey through the air, and obtained for himself and his companions the golden medal set apart to reward the most remarkable exploring expedition of the year 1862.") + "</p><p>All 44 chapters flown: from the Royal Geographical Society to Zanzibar, over the great lake and the sources of the Nile, across the desert, Lake Chad and the Niger, to the falls of Gouina and the French post of Medina: three thousand five hundred miles in five weeks, and the three of them home together.</p>" + worldBtn("ok", "Close the book", ""), fns);
},
function (G, x, z, r, door, o) {
o = o || {};
var y = vfwY(x, z) - 0.1, h = o.h || 2.3, gap = 0.95 / r, col = o.wall || VFW_MUD[(Math.abs(x * 7 + z * 3) | 0) % 4], th = vrnSurf("grass", o.thatch || 0xC8A860, 1.5, { ds: true }), td = Math.PI / 2 - door;
var cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.02, h, VRN.lite ? 10 : 16, 1, true, td + gap, Math.PI * 2 - gap * 2), vrnSurf("plaster", col, 2, { ds: true }));
cyl.position.set(x, y + h / 2, z);
G.add(cyl);
var rh = r * 1.25 + 0.6, roof = new THREE.Mesh(new THREE.ConeGeometry(r * 1.35, rh, VRN.lite ? 10 : 16, 1, true), th);
roof.position.set(x, y + h + rh / 2 - 0.15, z);
G.add(roof);
if (o.tip !== false)
wCyl(0.04, 0.06, 0.9, vrnC(0x5A4028), x, y + h + rh, z, G, 4);
var n = VRN.lite ? 10 : 14;
for (var i = 0; i < n; i++) {
var a = (i + 0.5) / n * Math.PI * 2;
if (Math.abs(Math.atan2(Math.sin(a - door), Math.cos(a - door))) < gap + 0.2)
continue;
vrnSolid({ x: x + Math.cos(a) * r, z: z + Math.sin(a) * r, hw: r * Math.PI / n + 0.05, hd: 0.12, rot: a + Math.PI / 2, h: h + 1, b: y });
}
if (!VRN.lite && r > 1.8) {
wCyl(r * 0.6, r * 0.6, 0.03, vrnSurf("grass", 0xB89A60, 1), x, y + 0.12, z, G, 12);
wSph(0.28, vrnSurf("earth", 0x8A5A3A, 1), x - Math.cos(door) * r * 0.5, y + 0.32, z - Math.sin(door) * r * 0.5, G, 8);
}
return { x: x, z: z, y: y };
},
function (G, x, z, w, d, h, side, o) {
o = o || {};
var y = vfwY(x, z) - 0.15, wall = vfwMat(o.col || VFW_MUD[(Math.abs(x * 3 + z * 7) | 0) % 4], "plaster", 3), hw = w / 2, hd = d / 2, gp = [[side === "n" || side === "s" ? w / 2 : d / 2, 1.4, 2.3]];
vrnIWall(G, x - hw, z - hd, x + hw, z - hd, h, wall, side === "n" ? gp : null, y);
vrnIWall(G, x - hw, z + hd, x + hw, z + hd, h, wall, side === "s" ? gp : null, y);
vrnIWall(G, x - hw, z - hd, x - hw, z + hd, h, wall, side === "w" ? gp : null, y);
vrnIWall(G, x + hw, z - hd, x + hw, z + hd, h, wall, side === "e" ? gp : null, y);
vrnBoxM(w + 0.4, 0.35, d + 0.4, wall, x, y + h + 0.17, z, G);
if (o.toron !== false) {
var bw = vrnSurf("wood", 0x6A4A2A, 1);
for (var i = 0; i < Math.max(2, Math.round(w / 1.6)); i++) {
var bx = x - hw + 0.6 + i * (w - 1.2) / Math.max(1, Math.round(w / 1.6) - 1);
wCyl(0.05, 0.05, 0.7, bw, bx, y + h - 0.4, z + hd + 0.2, G, 4).rotation.x = Math.PI / 2;
wCyl(0.05, 0.05, 0.7, bw, bx, y + h - 0.4, z - hd - 0.2, G, 4).rotation.x = Math.PI / 2;
}
}
if (o.crenel) {
for (var c = 0; c < Math.round(w / 1.2); c++)
wBox(0.5, 0.6, 0.5, wall, x - hw + 0.4 + c * 1.2, y + h + 0.6, z + hd, G);
for (var c2 = 0; c2 < Math.round(w / 1.2); c2++)
wBox(0.5, 0.6, 0.5, wall, x - hw + 0.4 + c2 * 1.2, y + h + 0.6, z - hd, G);
}
if (!VRN.lite) {
var R = wRand((x * 11 + z * 5) | 0);
vrnBoxM(Math.min(2, w - 1.2), 0.4, 0.9, vrnSurf("wood", 0x7A5A3A, 1), x, y + 0.2, z - hd + 0.8, G);
for (var j = 0; j < 3; j++)
wSph(0.3, vrnSurf("earth", 0x9A6A44, 1), x - hw + 0.6 + R() * (w - 1.2), y + 0.3, z + hd - 0.6, G, 8);
wBox(Math.min(2.4, w - 1), 0.03, Math.min(1.6, d - 1), vrnC(0xB8623A), x, y + 0.17, z, G);
}
vrnInFloor(G, x, z, w - 0.3, d - 0.3, y + 0.05, vrnSurf("earth", 0x9A7A52, 2));
return { x: x, z: z, y: y };
},
function (G, x, z, r, h, mat, gates, n) {
n = n || (VRN.lite ? 28 : 44);
var y0 = vfwY(x, z);
for (var i = 0; i < n; i++) {
var a = (i + 0.5) / n * Math.PI * 2, ok = true;
(gates || []).forEach(function (g) { if (Math.abs(Math.atan2(Math.sin(a - g), Math.cos(a - g))) < 0.14)
ok = false; });
if (!ok)
continue;
var px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r, y = vfwY(px, pz), seg = vrnBoxM(r * Math.PI * 2 / n + 0.15, h, 0.7, mat, px, y + h / 2 - 0.4, pz, G);
seg.rotation.y = -a + Math.PI / 2;
vrnSolid({ x: px, z: pz, hw: r * Math.PI / n + 0.1, hd: 0.4, rot: a + Math.PI / 2, h: h + 1, b: y - 1 });
}
},
function (G, seed, x, z, role, o) {
o = o || {};
var R = wRand(seed * 131 + 7), f = role === "afrw" || o.sex === "f", look = { sex: f ? "f" : "m", skin: o.skin || (role === "arab" || role === "tuareg" ? [0x8A5A3A, 0x9A6A48, 0x7A5034][seed % 3] : VFW_SKIN[seed % VFW_SKIN.length]), hair: 0x141414, _vb: role };
var F = { name: o.name || "", look: look, persona: o.say ? ("You are " + o.name + ", " + o.say + ", in Jules Verne's Five Weeks in a Balloon (the book only, never any film). Speak warmly and simply, of your own life and place.") : "", greet: o.greet || "Peace be with you." };
return vrnPerson(G, F, x, z, R() * 6.28, { y: vfwY(x, z), wander: o.still ? 0 : (o.r || 10), talk: !!o.say });
},
function (G, cx, cz, r, n, roles, seed, named) {
for (var i = 0; i < n; i++) {
var R = wRand(seed + i * 17), a = R() * Math.PI * 2, d = R() * r, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
if (vrnSolidAt(x, z, vfwY(x, z) + 0.3) || vrnWaterAt(x, z) != null)
continue;
var role = roles[i % roles.length], nm = named && named[i];
vfwFolk(G, seed + i, x, z, role, nm ? { name: nm[0], say: nm[1], greet: nm[2] } : {});
}
},
function (G, kind, x, z, s, ry, o) {
var b;
try {
b = build({ id: "vfw_" + kind + "_" + (VFW_BN++), archetype: kind, attrs: Object.assign({ s: s || 1 }, o || {}), x: 0, z: 0, rot: 0, solid: false, detail: 3, nights: [] });
}
catch (e) {
b = null;
}
if (!b)
return null;
b.position.set(x, vfwY(x, z), z);
b.rotation.y = ry || 0;
G.add(b);
(VFW.beasts || (VFW.beasts = [])).push({ g: b, x0: x, z0: z, ph: VFW_BN, r: (o && o.roam) || 0 });
return b;
},
function (G, x, z, y) {
var g = new THREE.Group(), m = vrnC(0x6A5A5A), p = vrnC(0x8A6A6A);
g.position.set(x, y, z);
G.add(g);
var b = wSph(1, m, 0, 0.9, 0, g, 14);
b.scale.set(1.05, 0.85, 1.8);
var hd = wSph(0.6, m, 0, 1.1, 1.9, g, 12);
hd.scale.set(1, 0.8, 1.1);
wSph(0.45, p, 0, 0.85, 2.45, g, 10).scale.set(1.2, 0.7, 0.8);
[[-0.3, 1.55, 1.8], [0.3, 1.55, 1.8]].forEach(function (e) { wSph(0.12, m, e[0], e[1], e[2], g, 6); });
[[-0.55, -1], [0.55, -1], [-0.55, 1], [0.55, 1]].forEach(function (k) { wCyl(0.26, 0.26, 0.7, m, k[0], 0.3, k[1], g, 8); });
return g;
},
function (G, x, z, big) {
var y = vfwY(x, z);
for (var i = 0; i < 8; i++) {
var a = i / 8 * Math.PI * 2;
wSph(0.18, vrnSurf("stone", 0x5A5450, 1), x + Math.cos(a) * 0.7, y + 0.08, z + Math.sin(a) * 0.7, G, 6);
}
for (var k = 0; k < 4; k++) {
var l = wCyl(0.06, 0.07, 1.1, vrnSurf("wood", 0x3A2618, 1), x, y + 0.18, z, G, 5);
l.rotation.z = Math.PI / 2;
l.rotation.y = k * 0.8;
}
var gl = wBox(0.5, 0.25, 0.5, vrnC(0xFF8A3A, { e: 0xFF7A2A, ei: 0.9 }), x, y + 0.2, z, G);
gl.userData.keep = 1;
VRN.smokers.push({ x: x, y: y + 0.8, z: z, r: big ? 1.6 : 0.6, dark: 0 });
},
function (G, key, lines, w, h, x, y, z, ry, bg, fg) {
var t = wTex(512, Math.round(512 * h / w), function (c, W, H) {
c.fillStyle = bg || "#6A645C";
c.fillRect(0, 0, W, H);
for (var i = 0; i < 1200; i++) {
c.fillStyle = "rgba(0,0,0," + (Math.random() * 0.12) + ")";
c.fillRect(Math.random() * W, Math.random() * H, 3, 3);
}
c.fillStyle = fg || "#2A2620";
c.textAlign = "center";
c.textBaseline = "middle";
var fs = Math.round(H / (lines.length + 1) * 0.7);
c.font = "bold " + fs + "px serif";
lines.forEach(function (L, i) { c.fillText(L, W / 2, H * (i + 1) / (lines.length + 1)); });
});
var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: t }));
m.position.set(x, y, z);
m.rotation.y = ry || 0;
m.userData.keep = 1;
G.add(m);
return m;
},
function (G, cx, cz, w, d, seed) {
var y = vfwY(cx, cz), R = wRand(seed), g = vmtCrownCards(seed, 0.3, 1.4, 0.3, 0), m = vmdOwn(vrnLeafMat(0xB8A050));
var n = VRN.lite ? 40 : 110;
var I = new THREE.InstancedMesh(g, m, n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
for (var i = 0; i < n; i++) {
var x = cx - w / 2 + R() * w, z = cz - d / 2 + Math.floor(R() * 8) * d / 8;
p.set(x, vfwY(x, z) + 0.6, z);
s.set(1, 1 + R() * 0.5, 1);
q.setFromEuler(new THREE.Euler(0, R() * 6, 0));
M.compose(p, q, s);
I.setMatrixAt(i, M);
}
I.userData.keep = 1;
G.add(I);
return I;
},
function () {
if (!VRN.built || !VRN.G)
return;
var L = worldLocal();
if (L.x < VRN_AFR.x0 - 300 || L.x > VRN_AFR.x1 + 300)
return;
VFW.pb = VFW.pb || {};
if (VFW.pbG !== VRN.G) {
VFW.pbG = VRN.G;
VFW.pb = {};
VFW.beasts = [];
VFW.lions = [];
VFW.lastCh = null;
}
for (var k in VFW_PB) {
if (VFW.pb[k])
continue;
var P = VFW_P[k];
if (Math.hypot(L.x - P.x, L.z - P.z) > 1500)
continue;
VFW.pb[k] = 1;
var G = new THREE.Group();
G.name = "vfw-" + k;
VRN.G.add(G);
var live = new THREE.Group();
live.userData.keep = 1;
G.add(live);
try {
VFW_PB[k](G, P, live);
}
catch (e) {
if (window.console)
console.warn("[vfw] place " + k, e);
}
try {
if (typeof gwBake === "function")
gwBake(G);
}
catch (e) { }
VRN.districts.push({ g: G, x: P.x, z: P.z, r: 200 });
G.userData.dist = 1;
}
},
function (G, P, F) {
var R = wRand(1862), white = vfwMat(0xF0EAD8, "plaster", 3), wood = vrnSurf("wood", 0x5A3A22, 1);
for (var i = 0; i < 16; i++) {
var x = P.x - 60 + (i % 4) * 30 + R() * 6, z = P.z - 50 + Math.floor(i / 4) * 26 + R() * 5;
if (vrnWaterAt(x, z) != null || vfwY(x, z) < 1)
continue;
var h = vfwHouse(G, x, z, 9 + R() * 4, 7 + R() * 3, 4 + R() * 3, ["n", "s", "e", "w"][i % 4], { col: [0xF0EAD8, 0xE8DCC4, 0xF4F0E4][i % 3], toron: false, crenel: true });
wBox(1.6, 2.6, 0.12, wood, x + (i % 2 ? 2 : -2), h.y + 1.3, z + 4.3, G);
}
var C = { x: P.x + 40, z: P.z - 10 }, cy = vfwY(C.x, C.z);
vfwHouse(G, C.x, C.z, 16, 12, 7, "s", { col: 0xF4F0E8, toron: false, crenel: true });
wCyl(0.06, 0.06, 9, vrnC(0x8A7A5A), C.x, cy + 11, C.z, G, 6);
var flag = vfwPlate(F, "ujack", [""], 2.4, 1.4, C.x + 1.3, cy + 14.4, C.z, 0, "#1E2A6A");
VRN.fx.push({ k: "flag", m: flag, ph: 0 });
vrnSpot(C.x, C.z + 7.5, 3, "The English consul's house", "knock", function () { setStatus("🇬🇧 The consul's house: white walls, a flat roof with a parapet, a carved door, and the flag of England over it. The consul has been told to help the doctor with everything he needs."); }, cy);
for (var s = 0; s < 10; s++) {
var sx = P.x - 40 + s * 9, sz = P.z + 40, sy = vfwY(sx, sz);
if (vrnWaterAt(sx, sz) != null)
continue;
vrnBoxM(3, 0.9, 2, wood, sx, sy + 0.45, sz, G);
[-1.4, 1.4].forEach(function (o) { wCyl(0.05, 0.05, 2.4, wood, sx + o, sy + 1.2, sz - 0.9, G, 4); wCyl(0.05, 0.05, 2.4, wood, sx + o, sy + 1.2, sz + 0.9, G, 4); });
var aw = wBox(3.4, 0.06, 2.4, vrnC([0xC83A2A, 0xE8C048, 0x2A6A4A, 0xF0EAD8][s % 4], { ds: true }), sx, sy + 2.4, sz, G);
aw.rotation.x = 0.12;
for (var b = 0; b < 4; b++)
wSph(0.26, vrnSurf("earth", [0x8A5A2A, 0xC8A050, 0x6A3A22][b % 3], 1), sx - 1 + b * 0.65, sy + 1.1, sz, G, 8);
}
vfwTrees(G, P.x, P.z, 60, 160, VRN.lite ? 14 : 30, ["palm", "palm", "jungle"], 18, function (x, z) { return vfwY(x, z) < 1.5; });
vfwCrowd(F, P.x, P.z + 20, 60, VRN.lite ? 10 : 18, ["swahili", "arab", "afrw", "swahili", "afr"], 62, [["Saïd, a clove merchant", "a clove merchant of Zanzibar who sells to the ships, and thinks the doctor's balloon must be some new kind of sail", "The cloves of Zanzibar are the best in the world, sir!"], null, ["Mwanaisha", "a woman of Zanzibar who sells baskets in the market by the water and has heard the English mean to go up into the sky", "Baskets, finest baskets!"]]);
for (var d = 0; d < 3; d++) {
var dx = P.x - 30 + d * 40, dz = P.z + 110, dw = vrnWaterAt(dx, dz);
if (dw == null)
continue;
var dh = new THREE.Group();
dh.position.set(dx, dw - 0.2, dz);
dh.rotation.y = 0.4 * d;
F.add(dh);
var hull = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), vrnSurf("wood", 0x6A4A2A, 1, { ds: true }));
hull.scale.set(1.6, 1.2, 6);
dh.add(hull);
wCyl(0.08, 0.1, 8, wood, 0, 4, 0.6, dh, 6);
var sl = wBox(0.04, 5, 4, vrnC(0xE8E0CC, { ds: true }), 0, 5, 0, dh);
sl.rotation.x = 0.3;
VRN.fx.push({ k: "bob", m: dh });
}
},
function (G, P, F) {
var y = vfwY(P.x, P.z), wood = vrnSurf("wood", 0x6A4A2A, 1), iron = vrnMetal(0x4A4A4E);
vfwMoor(P.x, P.z, 1.2);
for (var i = 0; i < 6; i++) {
var a = i / 6 * Math.PI * 2, cx = P.x + Math.cos(a) * 9, cz = P.z + Math.sin(a) * 9, cy = vfwY(cx, cz);
wCyl(0.6, 0.6, 1.3, wood, cx, cy + 0.65, cz, G, 10);
var pipe = wCyl(0.06, 0.06, 8, iron, P.x + Math.cos(a) * 5, cy + 0.9, P.z + Math.sin(a) * 5, G, 5);
pipe.rotation.z = Math.PI / 2;
pipe.rotation.y = -a;
vrnSolid({ x: cx, z: cz, r: 0.7 });
}
vrnBoxM(2, 1.2, 1.4, iron, P.x + 14, y + 0.6, P.z + 4, G);
vrnSolid({ x: P.x + 14, z: P.z + 4, hw: 1, hd: 0.7 });
for (var t = 0; t < 3; t++) {
var tx = P.x - 16 + t * 6, tz = P.z + 14, ty = vfwY(tx, tz), tent = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.6, 4, 1, true), vrnC(0xE8E0CC, { ds: true }));
tent.position.set(tx, ty + 1.3, tz);
tent.rotation.y = Math.PI / 4;
G.add(tent);
}
vfwTrees(G, P.x, P.z, 32, 110, VRN.lite ? 10 : 24, ["palm", "jungle", "palm", "baobab"], 44);
vfwFire(F, P.x - 40, P.z - 36, 1);
for (var s = 0; s < 5; s++)
vfwFolk(F, 300 + s, P.x + 8 + s * 2, P.z - 6 + (s % 2) * 3, "sailor", { look: {} });
vfwCrowd(F, P.x - 42, P.z - 36, 10, VRN.lite ? 5 : 9, ["chief", "afr", "afr", "warrior"], 330, [["A rain-maker", "a rain-maker of the coast, angry that the strangers' great bag will spoil the rains", "The sky belongs to the rain, not to the white men's bag!"]]);
},
function (G, F, P, n, r, seed, named, o) {
o = o || {};
var R = wRand(seed);
for (var i = 0; i < n; i++) {
var a = i / n * Math.PI * 2 + R() * 0.3, d = r * (0.45 + R() * 0.55), x = P.x + (o.cx || 0) + Math.cos(a) * d, z = P.z + (o.cz || 0) + Math.sin(a) * d;
if (vrnWaterAt(x, z) != null)
continue;
vfwHut(G, x, z, 2.2 + R() * 1.2, Math.atan2(-(z - P.z), -(x - P.x)), { thatch: o.thatch });
}
if (o.wall)
vfwWall(G, P.x + (o.cx || 0), P.z + (o.cz || 0), r + 8, 2.6, vrnSurf("wood", 0x6A5038, 1), [0, Math.PI], VRN.lite ? 26 : 40);
vfwFire(F, P.x + (o.cx || 0), P.z + (o.cz || 0));
vfwField(G, P.x + (o.cx || 0) + r + 30, P.z + (o.cz || 0), 30, 24, seed + 3);
vfwCrowd(F, P.x + (o.cx || 0), P.z + (o.cz || 0), r * 0.8, o.folk || (VRN.lite ? 6 : 12), ["afr", "afrw", "afr", "afrw", "chief"], seed + 40, named);
},
function (G, P, F) {
vfwVillage(G, F, P, 8, 22, 140, [["Mzee Hamisi", "an old man of the Uzaramo who remembers the Frenchman Maizan, killed by a chief of Deje-la-Mhora", "A stranger came alone, long ago. It went badly for him."]], { cx: 60 });
var n = vfwTree(G, "baobab", P.x, P.z, 1.4);
vrnSpot(P.x, P.z + 5, 4, "The nopal", "look up into it", function () { setStatus("🌵 A great nopal, its branches spread wide over the plain: the Victoria rode to anchor here for the night, made fast to it."); }, vfwY(P.x, P.z));
},
function (G, P, F) {
var R = wRand(6000);
for (var i = 0; i < (VRN.lite ? 14 : 30); i++) {
var a = R() * 6.28, d = 10 + R() * 90, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d, r = new THREE.Mesh(new THREE.DodecahedronGeometry(1 + R() * 3, 0), vrnSurf("stone", 0x7A6A5A, 3));
r.position.set(x, vfwY(x, z), z);
r.rotation.set(R(), R() * 6, R());
G.add(r);
vrnSolid({ x: x, z: z, r: 1.2 });
}
vfwTrees(G, P.x, P.z, 20, 150, VRN.lite ? 8 : 16, ["acacia", "pine"], 6001);
},
function (G, P, F) {
var R = wRand(1858), wood = vrnSurf("wood", 0x6A4A2A, 1);
for (var i = 0; i < 14; i++) {
var a = i / 14 * Math.PI * 2, d = 60 + R() * 30, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d;
vfwHouse(G, x, z, 14 + R() * 6, 6, 3.2, Math.abs(Math.cos(a)) > 0.7 ? (Math.cos(a) > 0 ? "w" : "e") : (Math.sin(a) > 0 ? "n" : "s"));
}
var T = { x: P.x, z: P.z - 40 };
vfwHouse(G, T.x, T.z, 26, 12, 4.4, "s", { col: 0xB8845A, crenel: true });
vfwWall(G, T.x, T.z + 2, 22, 2.4, vfwMat(0xA8724A, "plaster", 3), [Math.PI / 2], VRN.lite ? 22 : 34);
vrnSpot(T.x, T.z + 7.2, 3, "The royal tembe", "look in", function () { setStatus("🏛️ The sultan's tembe: long mud walls round a court, a deep verandah of beams, and inside, mats, ivory, and his household."); }, vfwY(T.x, T.z));
for (var s = 0; s < 18; s++) {
var sx = P.x - 30 + (s % 6) * 12, sz = P.z + 6 + Math.floor(s / 6) * 12, sy = vfwY(sx, sz);
vrnBoxM(2.4, 0.7, 1.6, wood, sx, sy + 0.35, sz, G);
var aw = wBox(2.8, 0.05, 2, vrnSurf("grass", 0xC8A860, 1, { ds: true }), sx, sy + 2, sz, G);
[-1.2, 1.2].forEach(function (o) { wCyl(0.05, 0.05, 2, wood, sx + o, sy + 1, sz, G, 4); });
for (var b = 0; b < 3; b++)
wSph(0.22, vrnSurf("earth", [0xE8E0D0, 0xC8A050, 0x8A3A22, 0x2A6A8A][(s + b) % 4], 1), sx - 0.7 + b * 0.7, sy + 0.9, sz, G, 8);
}
vfwTrees(G, P.x, P.z, 110, 200, VRN.lite ? 10 : 22, ["baobab", "acacia", "palm"], 1859);
vfwFire(F, P.x + 30, P.z - 10);
vfwCrowd(F, P.x, P.z + 18, 45, VRN.lite ? 14 : 28, ["arab", "afr", "afrw", "arab", "afr", "afrw", "swahili"], 1860, [["Snay bin Amir", "an Arab merchant settled at Kazeh, who helped Burton and Speke on their way to the lakes, rich in ivory and cloth", "Welcome to Kazeh. Every caravan to the lakes passes my door."], null, ["A myanga", "a sorcerer of Kazeh, who will tell the people what the strangers from the sky are", "The sons of the Moon have come! Or so I say, for now."], null, ["Mwana Kheri", "a market woman of Kazeh who sells beer and beans and laughs at the sorcerers", "Buy, stranger, buy, and never mind the sorcerer!"]]);
},
function (G, P, F) {
vfwVillage(G, F, P, 22, 46, 9000, [["A herdsman of the Karagwah", "a herdsman of King Rumanika's country, the Karagwah, proud of his long-horned cattle", "The king's cattle are the finest under the sky."]], { thatch: 0xB8A050, wall: 1, folk: VRN.lite ? 8 : 16 });
var R = wRand(9001);
for (var i = 0; i < (VRN.lite ? 6 : 14); i++) {
var x = P.x + R() * 60 - 30 + 80, z = P.z + R() * 60 - 30, f = wSph(0.12 + R() * 0.1, vrnC([0xE8D048, 0xD84A6A, 0xF0F0E8][i % 3]), x, 0, z, G, 6);
f.position.y = vfwY(x, z) + 0.1;
}
vfwBeast(F, "cow", P.x + 80, P.z + 10, 1, 0.3, { roam: 18 });
vfwBeast(F, "cow", P.x + 86, P.z - 6, 1, 1.9, { roam: 18 });
vfwBeast(F, "cow", P.x + 74, P.z + 20, 0.9, 3.1, { roam: 18 });
},
function (G, P, F) {
vfwTrees(G, P.x, P.z, 10, 55, VRN.lite ? 8 : 18, ["palm", "jungle"], 9200, function (x, z) { return vrnWaterAt(x, z) != null || vfwY(x, z) < VRN_AF.lake.y + 0.6; });
var R = wRand(9201);
for (var i = 0; i < (VRN.lite ? 10 : 24); i++) {
var a = R() * 6.28, d = 40 + R() * 28, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d, r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6 + R() * 1.4, 0), vrnSurf("stone", 0x5A5650, 2));
r.position.set(x, VRN_AF.lake.y - 0.2, z);
r.rotation.set(R(), R() * 6, R());
G.add(r);
}
},
function (G, P, F) {
var R = wRand(1861), st = vrnSurf("stone", 0x7A6E62, 3);
for (var i = 0; i < (VRN.lite ? 10 : 22); i++) {
var a = R() * 6.28, d = 6 + R() * 40, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d, s = 1 + R() * 3.5, r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), st);
r.position.set(x, vfwY(x, z) + s * 0.2, z);
r.rotation.set(R(), R() * 6, R());
G.add(r);
vrnSolid({ x: x, z: z, r: s * 0.8, h: s * 1.4, b: vfwY(x, z) - 1 });
}
var y = vfwY(P.x + 2, P.z - 4), big = vrnBoxM(4, 3, 2.2, st, P.x + 2, y + 1.3, P.z - 4, G);
big.rotation.y = 0.2;
vrnSolid({ x: P.x + 2, z: P.z - 4, hw: 2, hd: 1.1, rot: 0.2, h: 3 });
vfwPlate(F, "debono", ["ANDREA DEBONO"], 2.8, 0.7, P.x + 2.2, y + 1.6, P.z - 2.85, 0.2, "#7A6E62", "#3A342C");
vrnSpot(P.x + 2, P.z - 1.6, 3, "A rock with letters cut in it", "read the letters", function () { setStatus("🪨 Two words cut deep in the rock, weathered but clear: <b>ANDREA DEBONO</b>. The Maltese traveller came this far up the Nile from the north. Here the explorers from the north and from the south meet."); }, y);
vfwTrees(G, P.x, P.z, 50, 140, VRN.lite ? 6 : 14, ["palm", "jungle"], 1862);
},
function (G, P, F) { var R = wRand(1863); for (var i = 0; i < (VRN.lite ? 12 : 26); i++) {
var a = R() * 6.28, d = R() * 80, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d, s = 2 + R() * 5, r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), vrnSurf("stone", 0x6A625A, 4));
r.position.set(x, vfwY(x, z), z);
r.rotation.set(R(), R() * 6, R());
G.add(r);
vrnSolid({ x: x, z: z, r: s * 0.7 });
} },
function (G, P, F) {
vfwVillage(G, F, P, 16, 34, 2300, [["A woman of the village", "a woman of the village where the stranger in black was held, who is sorry for him and brought him water when she could", "He was kind to our children. He did no harm."]], { wall: 1, folk: VRN.lite ? 8 : 14 });
vfwTree(G, "jungle", P.x + 70, P.z + 10, 2.2);
vfwTree(G, "baobab", P.x - 70, P.z - 20, 1.5);
wCyl(0.18, 0.2, 3, vrnSurf("wood", 0x4A3020, 1), P.x, vfwY(P.x, P.z) + 1.5, P.z - 10, G, 8);
},
function (G, P, F) {
var y = vfwY(P.x, P.z) - 4, c = new THREE.Mesh(new THREE.ConeGeometry(160, 150, VRN.lite ? 20 : 36, 4, true), vrnSurf("stone", 0x3E3632, 12));
c.position.set(P.x, y + 75, P.z);
G.add(c);
var top = new THREE.Mesh(new THREE.CylinderGeometry(22, 30, 10, 24, 1, true), vrnC(0x8A3A1E, { e: 0xC84A1E, ei: 0.5 }));
top.position.set(P.x, y + 146, P.z);
G.add(top);
VRN.smokers.push({ x: P.x, y: y + 150, z: P.z, r: 14, dark: 1, big: 1 });
vrnSolid({ x: P.x, z: P.z, r: 150, h: 160, b: y });
},
function (G, P, F) {
var R = wRand(2400), q = vrnSurf("marble", 0xE8E0D0, 3), au = vrnMetal(0xD8B040);
for (var i = 0; i < (VRN.lite ? 16 : 34); i++) {
var a = R() * 6.28, d = 6 + R() * 70, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d, s = 1 + R() * 3, r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), q);
r.position.set(x, vfwY(x, z) + s * 0.2, z);
r.rotation.set(R(), R() * 6, R());
G.add(r);
vrnSolid({ x: x, z: z, r: s * 0.8, h: s * 1.4, b: vfwY(x, z) - 1 });
for (var k = 0; k < 3; k++) {
var gx = x + R() * s - s / 2, gz = z + R() * s - s / 2;
wSph(0.08 + R() * 0.1, au, gx, vfwY(gx, gz) + s * 0.6 + R() * 0.4, gz, G, 5);
}
}
var gy = vfwY(P.x - 8, P.z + 6);
for (var j = 0; j < 10; j++)
wSph(0.3, vrnSurf("stone", 0x8A8478, 1), P.x - 9.2 + j * 0.25, gy + 0.2, P.z + 6 + (j % 2) * 0.4, G, 6);
wBox(0.12, 1.6, 0.12, vrnSurf("wood", 0x5A3A22, 1), P.x - 8, gy + 0.8, P.z + 5, G);
wBox(0.9, 0.12, 0.12, vrnSurf("wood", 0x5A3A22, 1), P.x - 8, gy + 1.25, P.z + 5, G);
vrnSpot(P.x - 8, P.z + 7, 2.6, "The missionary's grave", "stand by it", function () { setStatus("✝️ A heap of stones and a cross of two sticks, on a mountain of gold. The young priest who gave all he had lies in the richest ground in Africa."); }, gy);
},
function (G, P, F) { var R = wRand(2500), bone = vrnC(0xE8E0D0); for (var i = 0; i < (VRN.lite ? 6 : 14); i++) {
var x = P.x + R() * 60 - 30, z = P.z + R() * 60 - 30, y = vfwY(x, z);
for (var k = 0; k < 5; k++) {
var b = wCyl(0.05, 0.04, 0.6 + R(), bone, x + R() * 2, y + 0.05, z + R() * 2, G, 5);
b.rotation.z = Math.PI / 2;
b.rotation.y = R() * 6;
}
if (i % 3 === 0) {
var sk = wSph(0.25, bone, x, y + 0.15, z, G, 8);
sk.scale.set(1, 0.7, 1.4);
}
} },
function (G, P, F) {
var y = vfwY(P.x, P.z);
for (var i = 0; i < 14; i++) {
var a = i / 14 * Math.PI * 2;
vrnBoxM(0.8, 0.7, 0.5, vrnSurf("stone", 0xA89070, 2), P.x + Math.cos(a) * 1.6, y + 0.3, P.z + Math.sin(a) * 1.6, G).rotation.y = -a;
}
wCyl(1.3, 1.3, 0.1, vrnC(0x2A2218), P.x, y + 0.1, P.z, G, 14);
vrnSolid({ x: P.x, z: P.z, r: 1.9, h: 1 });
vrnSpot(P.x, P.z + 2.6, 2.4, "The well", "look into it", function () { setStatus("🕳️ A ring of stones in the sand, and the well dry to the bottom: nothing but sand, and the bones of beasts that came here to drink and found none."); }, y);
for (var p = 0; p < 3; p++) {
var px = P.x + 20 + p * 6, pz = P.z - 10 + p * 4;
vfwTree(G, "palm", px, pz, 0.5);
}
},
function (G, P, F) {
var y = vfwY(P.x, P.z), pool = new THREE.Mesh(new THREE.CircleGeometry(9, 24), vrnWaterMat(0x3A7A7A, 0.9));
pool.rotation.x = -Math.PI / 2;
pool.position.set(P.x, y + 0.08, P.z);
pool.userData.keep = 1;
F.add(pool);
vrnSolid({ x: P.x, z: P.z, r: 8, h: 1 });
var gr = new THREE.Mesh(new THREE.CircleGeometry(40, 32), vrnSurf("grass", 0x6A8A3A, 4));
gr.rotation.x = -Math.PI / 2;
gr.position.set(P.x, y + 0.04, P.z);
G.add(gr);
vfwTrees(G, P.x, P.z, 12, 38, VRN.lite ? 12 : 24, ["palm", "palm", "palm", "jungle"], 2600);
VFW.lions = [vfwBeast(F, "lion", P.x + 16, P.z + 8, 1, -2.4, { roam: 5 }), vfwBeast(F, "lion", P.x + 20, P.z + 12, 0.85, -2.2, { roam: 5 })];
vrnSpot(P.x, P.z + 10, 3, "The spring", "drink", function () { setStatus("💧 Fresh water, cold under the palms. After the desert, it is the best thing in the world."); }, y);
},
function (G, P, F) {
var R = wRand(1864), wall = vfwMat(0xA87A52, "plaster", 3);
vfwWall(G, P.x, P.z, 110, 5, wall, [0, Math.PI / 2, Math.PI, -Math.PI / 2], VRN.lite ? 36 : 60);
for (var i = 0; i < 26; i++) {
var a = R() * Math.PI * 2, d = 24 + R() * 75, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d;
if (i % 3 === 2)
vfwHut(G, x, z, 2.6, a + Math.PI);
else
vfwHouse(G, x, z, 8 + R() * 5, 6 + R() * 2, 3.4, ["n", "s", "e", "w"][i % 4]);
}
var H = { x: P.x, z: P.z };
vfwHouse(G, H.x, H.z, 20, 14, 6, "s", { crenel: true, col: 0xB88A5A });
vrnSpot(H.x, H.z + 8, 3, "The governor's house", "look in", function () { setStatus("🏛️ The governor of Kernak's house: high mud walls, a court with a parapet. His court is out on the square, all staring up at the sky."); }, vfwY(H.x, H.z));
vfwCrowd(F, P.x, P.z + 30, 50, VRN.lite ? 12 : 24, ["afr", "afrw", "chief", "warrior", "afr"], 1865, [["The governor of Kernak", "the governor of Kernak, capital of Loggoum, a big man in a red robe who is very angry at the thing in the sky", "Bring that thing down! Bring it down, I say!"]]);
for (var p = 0; p < (VRN.lite ? 6 : 12); p++)
vfwBeast(F, "gull", P.x + R() * 40 - 20, P.z + R() * 40 - 20, 0.4, R() * 6, { col: 0x8A8A9A, roam: 10 });
},
function (G, P, F) {
var R = wRand(1866), reed = VFW.reedM || (VFW.reedM = new THREE.MeshLambertMaterial({ color: 0x9AA85A, emissive: 0x1A2210, side: THREE.DoubleSide, vertexColors: true })), rg = vmdTuftGeo(VRN.lite ? 5 : 8, 2.2, 0.04, 77), n = VRN.lite ? 80 : 220, I = new THREE.InstancedMesh(rg, reed, n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), c = 0;
for (var i = 0; i < n * 3 && c < n; i++) {
var a = R() * 6.28, d = R() * 60, x = P.x + Math.cos(a) * d, z = P.z + Math.sin(a) * d, y = vfwY(x, z);
if (Math.abs(y - VRN_AF.chad.y) > 2.5)
continue;
p.set(x, Math.max(y, VRN_AF.chad.y - 0.4), z);
s.set(1, 0.8 + R() * 0.6, 1);
q.setFromEuler(new THREE.Euler(0, R() * 6, 0));
M.compose(p, q, s);
I.setMatrixAt(c++, M);
}
I.count = c;
I.userData.keep = 1;
F.add(I);
for (var k = 0; k < 3; k++)
vfwCanoe(F, P.x - 10 - k * 4, P.z + k * 3, VRN_AF.chad.y - 0.1, 0.8);
VFW.hippo = vfwHippo(F, P.x - 40, P.z - 10, VRN_AF.chad.y - 0.9);
},
function (G, P, F) {
var R = wRand(1867), iy = VRN_AF.chad.y;
for (var i = 0; i < 7; i++) {
var a = i / 7 * 6.28, x = P.x + Math.cos(a) * 22, z = P.z + Math.sin(a) * 22;
if (vfwY(x, z) < iy + 0.5)
continue;
vfwHut(G, x, z, 2.2, a + Math.PI, { thatch: 0xA89050 });
}
vfwTrees(G, P.x, P.z, 6, 40, VRN.lite ? 4 : 10, ["palm"], 1868, function (x, z) { return vfwY(x, z) < iy + 0.6; });
vfwFire(F, P.x, P.z);
vfwCrowd(F, P.x, P.z, 16, VRN.lite ? 6 : 12, ["afr", "afrw", "warrior", "afr"], 1869, [["A Biddiomah fisherman", "one of the Biddiomahs, the people of the islands of Lake Chad, who live by fishing and by taking what passes on the water", "The lake is ours. Everything on it is ours."]]);
for (var k = 0; k < 4; k++)
vfwCanoe(F, P.x + 40 + k * 3, P.z + k * 5, iy - 0.1, 1.2);
},
function (G, P, F) {
var R = wRand(1870), bone = vrnC(0xE8E0D0), cloth = vrnC(0x8A6A4A);
for (var i = 0; i < (VRN.lite ? 8 : 16); i++) {
var x = P.x + R() * 50 - 25, z = P.z + R() * 30 - 15, y = vfwY(x, z);
if (i % 2) {
var h = wSph(0.8, vrnSurf("sand", 0xC8A870, 2), x, y, z, G, 10);
h.scale.set(1, 0.6, 1.6);
}
else {
var b = wBox(1.2, 0.6, 0.8, cloth, x, y + 0.15, z, G);
b.rotation.y = R() * 3;
}
if (i % 4 === 0) {
var sk = wSph(0.3, bone, x + 1, y + 0.1, z, G, 8);
sk.scale.set(1, 0.8, 1.6);
}
}
},
function (G, P, F) { vfwVillage(G, F, P, 10, 26, 3100, [["A Songhai fisherman", "a fisherman of the Niger by Goa, who poles his canoe up and down the great river", "The river goes all the way to the sea, they say. I have never seen the end of it."]]); for (var k = 0; k < 5; k++) {
var x = P.x + 40 + k * 6, z = P.z + k * 4;
vfwCanoe(F, x, z, vfwY(x, z) + 0.2, 0.3);
} },
function (G, P, F) {
var R = wRand(1872), wall = vfwMat(0xB08A5A, "plaster", 3);
vfwWall(G, P.x, P.z, 150, 4, wall, [0, Math.PI / 2, Math.PI, -Math.PI / 2, 0.8, 2.6, 4.2], VRN.lite ? 40 : 64);
for (var i = 0; i < (VRN.lite ? 22 : 40); i++) {
var gx = (i % 8) - 3.5, gz = Math.floor(i / 8) - 2, x = P.x + gx * 30 + R() * 8, z = P.z + gz * 30 + R() * 8;
if (Math.hypot(x - P.x, z - P.z) > 135)
continue;
vfwHouse(G, x, z, 9 + R() * 6, 8 + R() * 4, 3.6 + R() * 2.4, ["n", "s", "e", "w"][i % 4], { col: [0xB08A5A, 0xA87E50, 0xC09868][i % 3] });
}
var ty = vfwY(P.x + 60, P.z - 60);
var tw = new THREE.Mesh(new THREE.CylinderGeometry(3, 5, 16, 8), wall);
tw.position.set(P.x + 60, ty + 8, P.z - 60);
G.add(tw);
vrnSolid({ x: P.x + 60, z: P.z - 60, r: 5, h: 16 });
for (var b = 0; b < 16; b++) {
var a = b / 8 * Math.PI, bh = ty + 3 + Math.floor(b / 8) * 6;
wCyl(0.06, 0.06, 1.2, vrnSurf("wood", 0x5A3A22, 1), P.x + 60 + Math.cos(a) * 4.4, bh, P.z - 60 + Math.sin(a) * 4.4, G, 4).rotation.set(Math.PI / 2, 0, -a);
}
vrnSpot(P.x + 10, P.z + 6, 3, "The sheik's counting-house", "look in", function () { setStatus("🏠 Timbuktu's ruler lives above his warehouse: bales of cloth, salt from the desert in great slabs, gold dust weighed on little scales. A city of trade, not of palaces."); }, vfwY(P.x + 10, P.z + 6));
vfwCrowd(F, P.x, P.z, 90, VRN.lite ? 14 : 30, ["arab", "tuareg", "afr", "afrw", "marabout", "afr"], 1873, [["A marabout of Timbuktu", "a scholar of Timbuktu, keeper of old books in Arabic, who knows that Barth came here only nine years ago", "Our city had a hundred schools once. Some of them are still open."], null, ["A salt trader", "a trader who has brought slabs of salt across the desert from Taoudeni by camel", "Three weeks of sand for this salt. It is worth its weight in gold here."]]);
for (var c = 0; c < 6; c++)
vfwBeast(F, "camel", P.x - 100 + c * 6, P.z + 60 + c * 2, 1, 1.2, { roam: 6 });
},
function (G, P, F) {
var R = wRand(1877), char = vrnC(0x2A2220);
for (var i = 0; i < 10; i++) {
var x = P.x + R() * 80 - 40, z = P.z + R() * 60 - 30, y = vfwY(x, z), w = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 1.2, 12, 1, true), vrnSurf("plaster", 0x5A4A3A, 2, { ds: true }));
w.position.set(x, y + 0.5, z);
G.add(w);
for (var k = 0; k < 4; k++) {
var b = wCyl(0.06, 0.08, 2, char, x + R() * 2 - 1, y + 0.2, z + R() * 2 - 1, G, 4);
b.rotation.z = 1.2 + R();
}
}
VRN.smokers.push({ x: P.x, y: vfwY(P.x, P.z) + 2, z: P.z, r: 2, dark: 1 });
vfwTrees(G, P.x, P.z, 50, 160, VRN.lite ? 8 : 16, ["acacia", "baobab"], 1878);
},
function () {
if (VFW.fallT)
return VFW.fallT;
var t = wTex(128, 512, function (c, W, H) {
var g = c.createLinearGradient(0, 0, W, 0);
g.addColorStop(0, "rgba(200,220,224,0.55)");
g.addColorStop(0.5, "rgba(236,244,246,0.9)");
g.addColorStop(1, "rgba(200,220,224,0.55)");
c.fillStyle = g;
c.fillRect(0, 0, W, H);
for (var i = 0; i < 260; i++) {
var x = Math.random() * W, w = 1 + Math.random() * 4, y = Math.random() * H, l = 40 + Math.random() * 200;
c.fillStyle = "rgba(255,255,255," + (0.25 + Math.random() * 0.5) + ")";
c.fillRect(x, y, w, l);
if (y + l > H)
c.fillRect(x, y - H, w, l);
}
for (var k = 0; k < 120; k++) {
c.fillStyle = "rgba(90,120,130," + (0.15 + Math.random() * 0.2) + ")";
var x2 = Math.random() * W;
c.fillRect(x2, Math.random() * H, 1 + Math.random() * 2, 30 + Math.random() * 90);
}
}, [1, 3]);
t.wrapS = t.wrapT = THREE.RepeatWrapping;
return (VFW.fallT = t);
},
function (G, P, F) {
var A = VRN_AF.falls, R = wRand(1878), rock = vrnSurf("stone", 0x3A3632, 4), rock2 = vrnSurf("stone", 0x5A524A, 3);
var x0 = A.x + 6, x1 = A.x - 36, zc = A.z, w = 36, nx = 14, nz = 6, pos = [], uv = [], idx = [];
for (var i = 0; i <= nx; i++) {
var x = x0 + (x1 - x0) * i / nx;
for (var j = 0; j <= nz; j++) {
var z = zc - w / 2 + w * j / nz;
pos.push(x, vfwY(x, z) + 0.6 + Math.sin(j * 1.7 + i) * 0.15, z);
uv.push(j / nz * 2, 1 - i / nx);
}
if (i) {
for (var j2 = 0; j2 < nz; j2++) {
var a = (i - 1) * (nz + 1) + j2, b = a + nz + 1;
idx.push(a, b, a + 1, b, b + 1, a + 1);
}
}
}
var g = new THREE.BufferGeometry();
g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
g.setIndex(idx);
g.computeVertexNormals();
var tex = vfwFallTex(), fm = new THREE.MeshLambertMaterial({ map: tex, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false, emissive: 0x4A5A60 }), fall = new THREE.Mesh(g, fm);
fall.userData.keep = 1;
F.add(fall);
var tex2 = tex.clone();
tex2.needsUpdate = true;
tex2.repeat.set(1.4, 2);
var f2 = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex2, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
f2.position.y = 0.25;
f2.userData.keep = 1;
F.add(f2);
(VFW.flows || (VFW.flows = [])).push({ t: tex, sp: 1.2 }, { t: tex2, sp: 0.75 });
var yTop = vfwY(A.x + 4, A.z), yFoot = vfwY(x1, A.z);
for (var k = 0; k < (VRN.lite ? 26 : 60); k++) {
var z = A.z + (R() - 0.5) * 260, inF = Math.abs(z - A.z) < w / 2;
if (inF && R() < 0.6)
continue;
var x = A.x - R() * 34 + 4, s = inF ? 1 + R() * 2 : 2 + R() * 5, y = vfwY(x, z);
if ([[-30, 30], [-26, 34], [-60, 16], [30, 30], [36, 36]].some(function (c) { return Math.hypot(x - P.x - c[0], z - P.z - c[1]) < s + 5; }))
continue;
var r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 1), R() < 0.6 ? rock : rock2);
r.scale.set(1, 0.5 + R() * 0.6, 1);
r.position.set(x, y - s * 0.15, z);
r.rotation.set(R(), R() * 6, R());
G.add(r);
if (!inF)
vrnSolid({ x: x, z: z, r: s * 0.8, h: s * 1.2, b: y - 1 });
}
for (var f3 = 0; f3 < 5; f3++) {
var fx = x1 - 2 - f3 * 2.5, fz = A.z + (f3 % 2 ? -6 : 6), fy = vfwY(fx, fz);
var fo = new THREE.Mesh(new THREE.CircleGeometry(1, 18), new THREE.MeshLambertMaterial({ color: 0xF4F8F8, transparent: true, opacity: 0.6, depthWrite: false }));
fo.rotation.x = -Math.PI / 2;
fo.scale.set(5, w * 0.3, 1);
fo.position.set(fx, fy + 0.7, fz);
fo.userData.keep = 1;
F.add(fo);
}
for (var s2 = 0; s2 < 3; s2++)
VRN.smokers.push({ x: x1 - 4, y: yFoot + 1, z: A.z - w / 3 + s2 * w / 3, r: 5, steam: 1 });
vfwTrees(G, P.x, P.z, 40, 160, VRN.lite ? 10 : 22, ["jungle", "palm", "baobab"], 1879, function (x, z) { return Math.abs(z - A.z) < 40 && Math.abs(x - A.x) < 70; });
var sx = A.x - 50, sz = A.z - 34;
vrnSpot(sx, sz, 5, "The falls of Gouina", "look at them", function () { setStatus("💦 The Senegal falls over a wall of rock with a roar you feel in your chest; the spray hangs over it like smoke."); }, vfwY(sx, sz));
},
function (G, P, F) {
var y = vfwY(P.x, P.z), w = vfwMat(0xF0EAD8, "plaster", 3);
vfwWall(G, P.x, P.z, 30, 4.5, w, [0], VRN.lite ? 20 : 30);
vfwHouse(G, P.x, P.z - 10, 16, 8, 5, "s", { col: 0xF4F0E4, toron: false, crenel: true });
vfwHouse(G, P.x - 12, P.z + 6, 8, 7, 4, "e", { col: 0xF0EAD8, toron: false });
[[-30, -30], [30, -30], [-30, 30], [30, 30]].forEach(function (c) { var tw = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.6, 7, 12), w); tw.position.set(P.x + c[0], vfwY(P.x + c[0], P.z + c[1]) + 3.5, P.z + c[1]); G.add(tw); vrnSolid({ x: P.x + c[0], z: P.z + c[1], r: 3.6, h: 7 }); });
wCyl(0.06, 0.06, 10, vrnC(0x8A7A5A), P.x + 20, y + 5, P.z, G, 6);
var fl = vfwPlate(F, "tricolour", [""], 2.4, 1.6, P.x + 21.2, y + 9.2, P.z, 0, "#2A3A8A");
VRN.fx.push({ k: "flag", m: fl, ph: 1 });
for (var c2 = 0; c2 < 2; c2++)
wCyl(0.14, 0.18, 2.2, vrnMetal(0x2A2A2E), P.x + 28, y + 1, P.z - 6 + c2 * 12, G, 10).rotation.z = Math.PI / 2;
vfwFolk(F, 3300, P.x + 6, P.z + 12, "frenchoff", { name: "A sergeant of the post", say: "a French sergeant of marines at the post of Medina on the Senegal, 1862, sunburnt and cheerful, who has the soldiers drilling every morning", greet: "Bonjour, monsieur! Welcome to Medina, the last post of France." });
for (var s = 0; s < 6; s++)
vfwFolk(F, 3310 + s, P.x - 6 + s * 3, P.z + 16, "frenchoff", { r: 6 });
vfwCrowd(F, P.x + 60, P.z + 10, 30, VRN.lite ? 6 : 10, ["afr", "afrw", "afr"], 3320);
},
function () {
if (VFW.atex)
return VFW.atex;
VFW.atex = wTex(512, 640, function (c, W, H) {
c.fillStyle = "#E8DCC0";
c.fillRect(0, 0, W, H);
for (var i = 0; i < 2400; i++) {
c.fillStyle = "rgba(120,90,50," + (Math.random() * 0.06) + ")";
c.fillRect(Math.random() * W, Math.random() * H, 3, 3);
}
var A = [[0.22, 0.05], [0.42, 0.03], [0.6, 0.06], [0.72, 0.1], [0.78, 0.2], [0.88, 0.3], [0.97, 0.34], [0.86, 0.46], [0.8, 0.58], [0.76, 0.7], [0.68, 0.82], [0.6, 0.93], [0.52, 0.96], [0.46, 0.88], [0.42, 0.74], [0.38, 0.6], [0.36, 0.5], [0.26, 0.46], [0.12, 0.42], [0.04, 0.32], [0.06, 0.2], [0.12, 0.1]];
c.beginPath();
A.forEach(function (p, i) { var x = p[0] * W, y = p[1] * H; if (i)
c.lineTo(x, y);
else
c.moveTo(x, y); });
c.closePath();
c.fillStyle = "#D8C89A";
c.fill();
c.lineWidth = 3;
c.strokeStyle = "#5A4A30";
c.stroke();
c.fillStyle = "#5A86A0";
[[0.6, 0.42, 0.035], [0.42, 0.3, 0.03]].forEach(function (l) { c.beginPath(); c.arc(l[0] * W, l[1] * H, l[2] * W, 0, 7); c.fill(); });
c.strokeStyle = "#5A86A0";
c.lineWidth = 2;
c.beginPath();
c.moveTo(0.6 * W, 0.4 * H);
c.bezierCurveTo(0.62 * W, 0.3 * H, 0.66 * W, 0.2 * H, 0.68 * W, 0.08 * H);
c.stroke();
c.beginPath();
c.moveTo(0.3 * W, 0.32 * H);
c.bezierCurveTo(0.26 * W, 0.38 * H, 0.2 * W, 0.36 * H, 0.14 * W, 0.38 * H);
c.stroke();
c.fillStyle = "rgba(90,74,48,.55)";
c.font = "italic 22px serif";
c.textAlign = "center";
c.fillText("Unexplored", 0.52 * W, 0.5 * H);
c.strokeStyle = "#B8202A";
c.lineWidth = 4;
c.setLineDash([10, 7]);
c.beginPath();
c.moveTo(0.82 * W, 0.5 * H);
c.bezierCurveTo(0.66 * W, 0.44 * H, 0.6 * W, 0.3 * H, 0.48 * W, 0.3 * H);
c.bezierCurveTo(0.36 * W, 0.3 * H, 0.26 * W, 0.34 * H, 0.12 * W, 0.36 * H);
c.stroke();
c.setLineDash([]);
c.fillStyle = "#2A2218";
c.font = "bold 30px serif";
c.fillText("AFRICA", 0.5 * W, 0.62 * H);
c.font = "17px serif";
c.fillText("Zanzibar", 0.86 * W, 0.53 * H);
c.fillText("Senegal", 0.1 * W, 0.34 * H);
c.fillText("Lake Chad", 0.42 * W, 0.26 * H);
c.fillText("Nile", 0.7 * W, 0.2 * H);
c.font = "italic 16px serif";
c.fillText("Dr. Ferguson's proposed route, 1862", 0.5 * W, 0.97 * H);
});
return VFW.atex;
},
function (grp, I) {
var X = I.x - 22, Z = I.z - 6, wood = vrnSurf("wood", 0x4A2E1E, 1);
[[-1, 0], [1, 0]].forEach(function (k) { var l = wBox(0.1, 3.6, 0.1, wood, X + k[0] * 1.3, 1.8, Z, grp); l.rotation.z = k[0] * 0.08; });
var bk = wBox(0.1, 3.4, 0.1, wood, X, 1.7, Z - 0.9, grp);
bk.rotation.x = -0.25;
var m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.25), new THREE.MeshLambertMaterial({ map: vfwAfricaTex() }));
m.position.set(X, 2.3, Z + 0.06);
m.rotation.y = Math.PI / 2 * 0 + 0.6;
m.rotation.x = -0.08;
grp.add(m);
m.rotation.set(-0.08, 0.6, 0);
vrnSolid({ x: X, z: Z, r: 1.2 });
vrnSpot(X + 1.8, Z + 1.6, 3, "Dr Fergusson's map of Africa", "open Five Weeks in a Balloon", function () {
var B = store.vweeks;
if (VBK_BK === "weeks" && B && B.started && !B.done && vbkStep() && vbkStep().k !== "read") {
setStatus("🗺️ Dr Fergusson's map of Africa: the coasts, the great lakes, the Nile, and between them, blank; and his route across it in red, from Zanzibar to the Senegal.");
return;
}
vbkOpen("weeks");
}, 0);
},
function (grp, I) {
var X = I.x, Z = I.z;
vrnRoom(grp, X, Z, 24, 18, 4.6, { wall: vrnSurf("plaster", 0x6A4A3A, 3), floor: vrnSurf("wood", 0x5A3A22, 2), gaps: { s: [[12, 2.4, 0]] } });
vrnDoorOut(grp, X, Z + 8.6, "vfw_house", "The front door");
vrnShelf(grp, X - 11.6, Z - 4, 6, Math.PI / 2, 4.2);
vrnShelf(grp, X - 11.6, Z + 3, 6, Math.PI / 2, 4.2);
vrnShelf(grp, X + 11.6, Z - 4, 6, -Math.PI / 2, 4.2);
vrnShelf(grp, X - 6, Z - 8.6, 6, 0, 4.2);
var map = new THREE.Mesh(new THREE.PlaneGeometry(4, 5), new THREE.MeshLambertMaterial({ map: vfwAfricaTex() }));
map.position.set(X + 3, 2.6, Z - 8.84);
grp.add(map);
vrnTable(grp, X + 2, Z - 3, 3.4, 1.6, 0, 0x5A3A22);
vrnChair(grp, X + 2, Z - 4.4, 0, 0x6A2A22);
vrnChair(grp, X + 4.6, Z - 1, -Math.PI / 2, 0x6A2A22);
vrnChair(grp, X - 1, Z - 1, Math.PI / 2, 0x6A2A22);
for (var p = 0; p < 8; p++)
wBox(0.22, 0.004, 0.3, vrnC(0xF0E8D0), X + 0.8 + (p % 4) * 0.7, 0.87, Z - 3.3 + Math.floor(p / 4) * 0.5, grp).rotation.y = p * 0.3;
var gl = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16), new THREE.MeshLambertMaterial({ map: vrnGlobeTex() }));
gl.position.set(X + 8, 1.5, Z + 2);
grp.add(gl);
wCyl(0.08, 0.3, 0.95, vrnSurf("wood", 0x4A2E1E, 1), X + 8, 0.48, Z + 2, grp, 10);
vrnSolid({ x: X + 8, z: Z + 2, r: 0.6 });
vrnBoxM(3, 2.2, 0.8, vrnSurf("marble", 0xD8D0C4, 1), X + 6, 1.1, Z - 8.5, grp);
wBox(1.6, 1, 0.3, vrnC(0x1A1410), X + 6, 0.6, Z - 8.1, grp);
var f = wBox(1, 0.4, 0.2, vrnC(0xFF8A3A, { e: 0xFF7A2A, ei: 0.7 }), X + 6, 0.3, Z - 8, grp);
f.userData.keep = 1;
vrnRug(grp, X + 2, Z + 1, 7, 5, 0x6A2A2A);
vrnSpot(X + 3, Z - 7.4, 2.6, "The doctor's map", "look at it", function () { setStatus("🗺️ The doctor's own map: the routes of Burton and Speke from the east, of Barth from the north, the Nile coming down from the north; and his own line in red, right across the blank."); }, 0);
},
function (grp, I) {
var X = I.x, Z = I.z;
vrnRoom(grp, X, Z, 72, 44, 16, { wall: vrnSurf("brick", 0x8A5A44, 4), floor: vrnSurf("wood", 0x7A5A3A, 3), gaps: { s: [[36, 4, 0]] }, lamps: false });
vrnDoorOut(grp, X, Z + 21.6, "vfw_works", "The yard door");
for (var w = 0; w < 6; w++)
wBox(6, 0.2, 40, vrnC(0xC8D8E0, { e: 0xC8D8E0, ei: 0.35 }), X - 30 + w * 12, 15.8, Z, grp);
var env = new THREE.Mesh(new THREE.SphereGeometry(7, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), new THREE.MeshLambertMaterial({ map: vrnGoreTex(), side: THREE.DoubleSide }));
env.scale.set(1.6, 1, 1);
env.position.set(X - 10, 7.5, Z - 6);
grp.add(env);
for (var r = 0; r < 8; r++) {
var a = r / 8 * Math.PI * 2;
wCyl(0.02, 0.02, 7, vrnC(0x6A5A3A), X - 10 + Math.cos(a) * 6, 12.5, Z - 6 + Math.sin(a) * 4, grp, 4);
}
for (var t = 0; t < 6; t++) {
var tx = X + 8 + (t % 3) * 7, tz = Z - 12 + Math.floor(t / 3) * 7;
vrnTable(grp, tx, tz, 5, 2.4, 0, 0x8A6A4A);
wBox(4.6, 0.02, 2.2, vrnC(t % 2 ? 0xE8DCC0 : 0xC8A870), tx, 0.87, tz, grp);
}
var car = vrnBoxM(2.6, 1.2, 2.6, vrnSurf("wood", 0xB89A60, 0.8), X - 10, 0.6, Z + 8, grp);
vrnSolid({ x: X - 10, z: Z + 8, hw: 1.3, hd: 1.3, h: 1.3 });
vrnSpot(X - 10, Z + 10.4, 2.4, "The Victoria's car", "look into it", function () { setStatus("🧺 A car of wicker, round, light and strong, with an awning; in it will go the cases of the apparatus, the provisions, the water, the arms, the instruments, and the three of them."); }, 0);
for (var c = 0; c < 5; c++) {
vrnBoxM(1.4, 0.9, 1, vrnSurf("wood", 0x6A4A2A, 1), X + 20 + c * 2, 0.45, Z + 10, grp);
}
wCyl(0.6, 0.6, 1.6, vrnMetal(0x6A6A6E), X + 30, 0.8, Z + 12, grp, 14);
vrnSolid({ x: X + 24, z: Z + 10, hw: 5, hd: 0.6, h: 1 });
vrnSolid({ x: X + 30, z: Z + 12, r: 0.7 });
var sx = X - 24, sz = Z + 6;
vrnBoxM(2.4, 0.2, 2.4, vrnSurf("wood", 0x4A2E1E, 1), sx, 0.1, sz, grp);
wCyl(0.1, 0.12, 2.8, vrnMetal(0x2A2A2E), sx + 1.6, 1.4, sz, grp, 8);
var beam = wBox(2, 0.08, 0.08, vrnMetal(0x8A7A3A), sx + 1.6, 2.8, sz, grp);
for (var k = 0; k < 4; k++)
wCyl(0.12, 0.12, 0.12, vrnMetal(0x3A3A3E), sx + 2.4, 0.2 + k * 0.13, sz + 0.8, grp, 10);
vrnFloor(sx, sz, 1.2, 1.2, 0.2);
vrnSpot(sx, sz + 2, 2.4, "The weighing scales", "step on", function () { setStatus("⚖️ The great scales of the factory. The doctor must know to the pound what his balloon will carry: himself, Dick Kennedy and Joe, every case, every gun."); }, 0);
for (var f = 0; f < 6; f++)
vrnFolk(grp, 900 + f, X + 6 + (f % 3) * 7, Z - 10 + Math.floor(f / 3) * 7, { r: 3, look: { sex: "f", top: 0x5A3A4A, bottom: 0x3A2A3A, topKind: "dress", hat: "none" } });
for (var m2 = 0; m2 < 4; m2++)
vrnFolk(grp, 920 + m2, X - 18 + m2 * 6, Z - 14, { r: 6, look: { sex: "m", layer: "jacket", layerColor: 0x3A3A40, hat: "cap", hatColor: 0x2A2A30 } });
},
function (grp, I) {
var X = I.x, Z = I.z, deck = vrnSurf("wood", 0xB8966A, 2), wood = vrnSurf("wood", 0x5A3A22, 1);
var sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), vrnWaterMat(0x2A5A7A, 0.95));
sea.rotation.x = -Math.PI / 2;
sea.position.set(X, -3.2, Z);
grp.add(sea);
var hull = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), vrnC(0x1E1E22));
hull.scale.set(6, 3.4, 34);
hull.position.set(X, -0.1, Z);
grp.add(hull);
vrnInFloor(grp, X, Z, 10.4, 56, 0, deck);
vrnFloor(X, Z, 5.2, 28, 0);
for (var s = -1; s <= 1; s += 2) {
for (var i = 0; i < 28; i++) {
var z = Z - 27 + i * 2;
wCyl(0.05, 0.05, 1, vrnMetal(0xC8C0A8), X + s * 5.1, 0.5, z, grp, 4);
}
wBox(0.12, 0.08, 56, wood, X + s * 5.1, 1, Z, grp);
vrnSolid({ x: X + s * 5.3, z: Z, hw: 0.15, hd: 28, h: 2 });
}
vrnSolid({ x: X, z: Z - 28.5, hw: 5.4, hd: 0.4, h: 2 });
vrnSolid({ x: X, z: Z + 28.5, hw: 5.4, hd: 0.4, h: 2 });
wCyl(0.9, 0.9, 7, vrnC(0x1A1A1E), X, 3.5, Z - 2, grp, 14);
wCyl(0.95, 0.95, 0.6, vrnC(0xA8261E), X, 6.6, Z - 2, grp, 14);
vrnSolid({ x: X, z: Z - 2, r: 1 });
VRN.smokers.push({ x: X, y: 7.4, z: Z - 2, r: 0.9, dark: 1 });
[-14, 10].forEach(function (mz) { wCyl(0.18, 0.24, 18, wood, X, 9, Z + mz, grp, 8); wCyl(0.08, 0.08, 9, wood, X, 13, Z + mz, grp, 6).rotation.z = Math.PI / 2; vrnSolid({ x: X, z: Z + mz, r: 0.3 }); });
vrnBoxM(4, 2.4, 5, vrnSurf("wood", 0x8A6A4A, 1), X, 1.2, Z + 20, grp);
vrnSolid({ x: X, z: Z + 20, hw: 2, hd: 2.5, h: 2.4 });
for (var c = 0; c < 4; c++) {
vrnBoxM(1.6, 1, 1.2, wood, X - 2 + (c % 2) * 4, 0.5, Z + 6 + Math.floor(c / 2) * 2, grp);
}
vrnSolid({ x: X, z: Z + 7, hw: 3, hd: 1.4, h: 1 });
vrnRoom(grp, X, Z - 22, 9, 8, 2.6, { wall: vrnSurf("wood", 0x6A4A2A, 1), floor: deck, gaps: { s: [[4.5, 1.6, 0]] } });
for (var b = 0; b < 2; b++)
vrnBoxM(6, 0.45, 0.6, wood, X, 0.22, Z - 24.5 + b * 4, grp);
vrnTable(grp, X, Z - 22.5, 4, 1, 0, 0x6A4A2A);
for (var f = 0; f < 7; f++)
vrnFolk(grp, 940 + f, X - 3 + (f % 3) * 3, Z - 14 + Math.floor(f / 3) * 12, { sailor: 1, r: 5 });
I.yfx = 1;
},
function (dt) {
var B = VFW.beasts;
if (!B || !B.length)
return;
var L = worldLocal();
VFW.bt = (VFW.bt || 0) + dt;
B.forEach(function (b) {
if (!b.g || !b.g.parent || !b.r)
return;
var p = b.g.position;
if (Math.abs(p.x - L.x) > 220 || Math.abs(p.z - L.z) > 220)
return;
var a = VFW.bt * 0.05 + b.ph, x = b.x0 + Math.cos(a) * b.r, z = b.z0 + Math.sin(a * 0.8) * b.r * 0.7, dx = x - p.x, dz = z - p.z;
if (Math.abs(dx) + Math.abs(dz) < 0.0001)
return;
p.set(x, vfwY(x, z), z);
b.g.rotation.y = Math.atan2(dx, dz);
});
},
function () {
var S = store.vweeks, on = vfwOn() && S && S.started, ch = on ? (S.done ? 99 : S.ch) : -1;
if (ch === VFW.lastCh)
return;
VFW.lastCh = ch;
if (VFW.bal && !VFW.hover && !(typeof VLG !== "undefined" && VLG.sail)) {
var gone = on && (ch < 10 || ch >= 43);
VFW.bal.visible = !gone;
if (gone && VFW.anchor)
VFW.anchor.visible = false;
}
(VFW.lions || []).forEach(function (l) { if (l)
l.visible = !(on && ch >= 27); });
},
function () { if (typeof BHN_WHOLE === "undefined" || BHN_WHOLE.vn_balloon)
return; BHN_WHOLE.vn_balloon = function () { if (typeof vbkOpen === "function") {
if (typeof WLD !== "undefined" && WLD.on !== VRN_KEY && typeof worldGo === "function") {
store.vbookOn = "weeks";
worldGo(VRN_KEY, { vbk: "weeks" });
return true;
}
vbkOpen("weeks");
return true;
} }; }
];
});
