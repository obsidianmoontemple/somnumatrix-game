/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(489, function () {
return [
function (k, dx, dz, yaw, h, msg) {
var p = vmiAt(k, dx, dz);
return { k: "until", h: h, at: null, on: function (f) { f.vgl = 0; setTimeout(function () { vrnMove(p.x, p.z, yaw || 0, msg || null, null, { fn: function () { f.vgl = 1; vbkSave(); } }); }, 1200); },
test: function (f) { return !!f.vgl && !VRN.insideOf; }, sim: function (f) { f.vgl = 1; vrnMove(p.x, p.z, yaw || 0, null); } };
},
function (key, lx, lz, yaw, h, msg) {
return { k: "until", h: h, at: null, on: function (f) { f.vgo = 0; setTimeout(function () { var I = VRN_IN[key]; if (!I)
return; vrnInBuild(I); vrnMove(I.x + lx, I.z + lz, yaw || 0, msg || null, 0, { fn: function () { f.vgo = 1; vbkSave(); } }); }, 1200); },
test: function (f) { var I = VRN_IN[key]; return !!f.vgo && !!I && VRN.insideOf === I; }, sim: function (f) { f.vgo = 1; var I = VRN_IN[key]; vrnInBuild(I); vrnMove(I.x + lx, I.z + lz, yaw || 0, null, 0); } };
},
function (S) {
var fns = { ok: function () { worldCard(null); } };
worldCard("<div style='font-size:12px;opacity:.7'>Jules Verne · The Mysterious Island</div><h3 style='margin:4px 0'>🏝️ The end of the book</h3><p>" + QI("There, to conclude, all were happy, united in the present as they had been in the past; but never could they forget that island upon which they had arrived poor and friendless") + ".</p><p>All 62 chapters walked: from the balloon falling out of the storm to the rock in the Pacific, and home. Your keepsakes are in the book.</p>" + worldBtn("ok", "Close the book", ""), fns);
},
function (grp, I) {
var X = I.x, Z = I.z, R = wRand(1854), sand = vrnSurf("sand", 0xD8C8A0, 4), grass = vrnSurf("grass", 0x5A6A30, 4), wood = vrnSurf("wood", 0x6A5038, 2);
var sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), vrnWaterMat(0x2A6A8A, 0.95));
sea.rotation.x = -Math.PI / 2;
sea.position.set(X, -0.4, Z);
grp.add(sea);
var beach = new THREE.Mesh(new THREE.CircleGeometry(150, 40), sand);
beach.rotation.x = -Math.PI / 2;
beach.position.set(X, 0, Z);
grp.add(beach);
var green = new THREE.Mesh(new THREE.CircleGeometry(115, 40), grass);
green.rotation.x = -Math.PI / 2;
green.position.set(X, 0.03, Z);
grp.add(green);
var hill = new THREE.Mesh(new THREE.SphereGeometry(40, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), grass);
hill.scale.y = 0.35;
hill.position.set(X - 20, 0, Z - 50);
grp.add(hill);
vrnSolid({ x: X - 20, z: Z - 50, r: 38 });
for (var t = 0; t < (VRN.lite ? 50 : 130); t++) {
var a = R() * Math.PI * 2, d = 30 + R() * 80, tx = Math.cos(a) * d, tz = Math.sin(a) * d;
if (Math.abs(tx) < 10 && tz > 40)
continue;
if (Math.hypot(tx - 40, tz + 10) < 22)
continue;
if (Math.hypot(tx + 20, tz + 50) < 42)
continue;
var s = 0.7 + R() * 0.7;
vmnTree(grp, R() < 0.5 ? "palm" : "jungle", X + tx, 0, Z + tz, s, R() * 6);
vrnSolid({ x: X + tx, z: Z + tz, r: 0.6 * s });
}
var H = { x: X + 40, z: Z - 10 };
vrnBoxM(8, 3.4, 6, wood, H.x, 1.7, H.z, grp);
var roof = wBox(9, 0.3, 7, vrnSurf("wood", 0x5A4030, 1), H.x, 3.6, H.z, grp);
roof.rotation.z = 0.06;
var door = wBox(1.4, 2.4, 0.1, vrnC(0x2A2016), H.x, 1.2, H.z + 3.05, grp);
vrnSolid({ x: H.x, z: H.z, hw: 4, hd: 3, h: 3.4 });
vrnSpot(H.x, H.z + 4.2, 3, "Captain Grant's hut", "look inside", function () { setStatus("🛖 A table, a bed, a hearth, a few tools gone to rust; dust on everything. " + QI("It is a long time since this room has been inhabited,\" observed Herbert.")); }, 0);
var cg = vmtCrownCards(77, 0.55, 0.4, 0.55, VRN.lite ? 0 : 1), cm = [0x8ABA6A, 0x9AC87A, 0x7AAA5A].map(function (c) { return vmtLeafMat(c, "small"); }), soil = new THREE.Mesh(new THREE.PlaneGeometry(13, 8), vrnSurf("earth", 0x5A4632, 3));
soil.rotation.x = -Math.PI / 2;
soil.position.set(H.x - 10, 0.05, H.z + 14.5);
grp.add(soil);
for (var g = 0; g < (VRN.lite ? 18 : 40); g++) {
var pl = new THREE.Mesh(cg, cm[g % 3]);
var s = 0.7 + R() * 0.7;
pl.scale.set(s, s * (0.7 + R() * 0.6), s);
pl.position.set(H.x - 15.5 + (g % 8) * 1.6 + R() * 0.3, 0.25, H.z + 11.5 + Math.floor(g / 8) * 1.5);
grp.add(pl);
}
for (var f = 0; f < 16; f++) {
var fx = H.x - 17 + f * 0.95;
wCyl(0.05, 0.06, 1.1, wood, fx, 0.55, H.z + 10.2, grp, 4);
wCyl(0.05, 0.06, 1.1, wood, fx, 0.55, H.z + 18.8, grp, 4);
}
for (var w2 = 0; w2 < 8; w2++) {
var lg = wCyl(0.16, 0.16, 1.6, vrnSurf("wood", 0x7A5A3A, 1), H.x + 5.2, 0.18 + Math.floor(w2 / 4) * 0.32, H.z - 2 + (w2 % 4) * 0.34, grp, 7);
lg.rotation.z = Math.PI / 2;
}
wCyl(0.4, 0.45, 1, vrnSurf("wood", 0x5A4030, 1), H.x - 4.6, 0.5, H.z + 2.6, grp, 10);
vrnBoxM(1.2, 4.8, 1.2, vrnSurf("stone", 0x7A746C, 1), H.x + 3.6, 2.4, H.z - 2, grp);
for (var rk = 0; rk < (VRN.lite ? 8 : 20); rk++) {
var a = R() * Math.PI * 2, d = 118 + R() * 24, rr = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6 + R() * 1.6, 0), vrnSurf("stone", 0x4A4642, 2));
rr.position.set(X + Math.cos(a) * d, 0, Z + Math.sin(a) * d);
rr.rotation.set(R(), R() * 6, R());
grp.add(rr);
}
var boat = new THREE.Group();
boat.position.set(X, 0.4, Z + 138);
grp.add(boat);
var hull = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), wood);
hull.scale.set(2, 1.4, 7);
boat.add(hull);
wCyl(0.1, 0.12, 9, wood, 0, 4.5, 1, boat, 6);
wBox(0.04, 6, 4, vrnC(0xE8E0CC, { ds: true }), 0, 5, -1, boat);
vrnSpot(X + 3, Z + 134, 4, "The Bonadventure", "sail home to Lincoln Island", function () { vrnLeave("vmi_tabor"); }, 0);
I.boat = boat;
},
function () {
if (VMI_SC.built || !VRN.built || !VRN.G)
return;
VMI_SC.built = 1;
var G = new THREE.Group();
G.name = "vmi-scenes";
VRN.G.add(G);
VMI_SC.G = G;
var bx = -2400, sp = vlgShipModel({ L: 34, B: 8, D: 4.4, masts: [7, -7], mh: 22, funnel: false, ports: false, flag: false, hull: 0x1A1614, band: 0x6A2A20 });
sp.position.set(0, -1.1, 0);
var spg = new THREE.Group();
spg.position.set(bx + 40, 0, 560);
spg.rotation.y = 0.35;
spg.add(sp);
G.add(spg);
var black = new THREE.MeshLambertMaterial({ color: 0x0A0A0A, side: THREE.DoubleSide });
var bf = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.2, 6, 3), black);
bf.position.set(-17 - 1.6, 7.2, 0);
sp.add(bf);
wCyl(0.05, 0.05, 6, vrnSurf("wood", 0x3A2A1A, 1), -17 - 0.2, 4.6, 0, sp, 4);
var sk = new THREE.Mesh(new THREE.CircleGeometry(0.4, 10), new THREE.MeshBasicMaterial({ color: 0xE8E4DA, side: THREE.DoubleSide }));
sk.position.set(-17 - 1.6, 7.3, 0.02);
sp.add(sk);
for (var a = 0; a < 2; a++) {
var ar = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.12), sk.material);
ar.position.set(-17 - 1.6, 6.7, 0.02);
ar.rotation.z = a ? 0.7 : -0.7;
sp.add(ar);
}
var al = wGlow(0xFFC070, 3, 0.5);
al.position.set(16, 8, 0);
sp.add(al);
var bt = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), vrnSurf("wood", 0x4A3A2A, 1));
bt.scale.set(3, 0.8, 1.1);
bt.position.set(4, -0.2, 6);
sp.add(bt);
VMI_SC.speedy = spg;
var wx = -2420, wk = vlgShipModel({ L: 34, B: 8, D: 4.4, masts: [7], mh: 9, funnel: false, ports: false, flag: false, hull: 0x1E1812, band: 0x3A2A20 });
var wg = new THREE.Group();
wg.position.set(wx, -1.4, 640);
wg.rotation.set(0, -0.6, 0.42);
wg.add(wk);
G.add(wg);
var R = wRand(1866);
for (var j = 0; j < (VRN.lite ? 8 : 22); j++) {
var sx = wx - 14 + R() * 28, sz = 640 - 14 + R() * 28, ly = Math.max(vrnLand(sx, sz), -0.4) + 0.15;
var pl = wBox(0.3 + R() * 0.3, 0.12, 2 + R() * 4, vrnSurf("wood", [0x4A3A28, 0x3A2C20, 0x5A4632][j % 3], 1), sx, ly, sz, G);
pl.rotation.y = R() * 6;
}
for (var c = 0; c < (VRN.lite ? 3 : 8); c++) {
var cx = wx - 10 + R() * 20, cz = 640 - 12 + R() * 24;
var cs = wBox(0.9, 0.8, 0.9, vrnSurf("wood", 0x6A5038, 1), cx, Math.max(vrnLand(cx, cz), -0.4) + 0.4, cz, G);
cs.rotation.y = R() * 3;
}
VMI_SC.wreck = wg;
var M = { x: VRN_ISL.mx, z: VRN_ISL.mz, y: VRN_ISL.peak }, ash = new THREE.Group();
ash.position.set(M.x, M.y, M.z);
G.add(ash);
var am = new THREE.MeshLambertMaterial({ color: 0x4A4644, transparent: true, opacity: 0.8, depthWrite: false });
var pg = new THREE.SphereGeometry(1, 14, 10);
for (var p = 0; p < (VRN.lite ? 14 : 40); p++) {
var lv = p / (VRN.lite ? 14 : 40), hh = lv * 340, wide = 16 + lv * 90, s = new THREE.Mesh(pg, am), sz = 14 + lv * 50 + R() * 20;
s.scale.set(sz * (0.8 + R() * 0.5), sz * (0.6 + R() * 0.4), sz * (0.8 + R() * 0.5));
s.position.set((R() - 0.5) * wide + lv * lv * 120, 10 + hh + (R() - 0.5) * 20, (R() - 0.5) * wide);
s.rotation.set(R() * 3, R() * 3, R() * 3);
ash.add(s);
}
var cg = wGlow(0xFF6A20, 60, 0.7);
cg.position.set(0, 6, 0);
ash.add(cg);
VMI_SC.ash = ash;
VMI_SC.ashMat = am;
var lava = new THREE.Group();
G.add(lava);
var lm = new THREE.MeshBasicMaterial({ color: 0xFF5A14 }), crust = new THREE.MeshLambertMaterial({ color: 0x2A2220, emissive: 0x601808 });
[[0.4, 1], [0.9, 0.8], [-0.3, 0.7]].forEach(function (f, q) {
var pts = [], ang = f[0], n = 22;
for (var t = 0; t <= n; t++) {
var d = 30 + t * (18 + q * 4), x = M.x - Math.cos(ang) * d + Math.sin(t * 0.7 + q) * 6, z = M.z + Math.sin(ang) * d;
pts.push(new THREE.Vector3(x, vrnLand(x, z) + 0.6, z));
}
var cv = new THREE.CatmullRomCurve3(pts), tb = new THREE.Mesh(new THREE.TubeGeometry(cv, 60, 2.2 * f[1], 6, false), lm);
lava.add(tb);
var cr = new THREE.Mesh(new THREE.TubeGeometry(cv, 60, 3.4 * f[1], 6, false), crust);
cr.position.y = -0.9;
lava.add(cr);
for (var g = 0; g < 4; g++) {
var P = cv.getPoint(0.15 + g * 0.22), lg = wGlow(0xFF7030, 26, 0.55);
lg.position.copy(P);
lg.position.y += 3;
lava.add(lg);
}
});
VMI_SC.lava = lava;
vmiScenesShow(true);
},
function (force) {
if (!VMI_SC.built)
return;
var ch = vmiOpenCh(), done = !!(store.visland && store.visland.done);
if (!force && ch === VMI_SC.ch && done === VMI_SC.done)
return;
VMI_SC.ch = ch;
VMI_SC.done = done;
VMI_SC.speedy.visible = ch >= 42 && ch <= 44;
VMI_SC.wreck.visible = ch >= 45;
VMI_SC.ash.visible = ch >= 55;
var big = ch >= 59;
VMI_SC.ash.scale.setScalar(big ? 1.6 : 0.7);
VMI_SC.ashMat.opacity = big ? 0.7 : 0.4;
VMI_SC.lava.visible = ch >= 60;
var on = ch >= 0;
VRN.talk.forEach(function (T) { if (T.name === "The old captain") {
if (on && T.r > 0) {
T.ro = T.r;
T.r = 0;
}
else if (!on && T.ro) {
T.r = T.ro;
T.ro = 0;
}
if (T.p && T.p.g)
T.p.g.visible = !on;
} });
VRN.spots.forEach(function (S) { if (S.name === "The old captain") {
if (on && S.r > 0) {
S.ro = S.r;
S.r = 0;
}
else if (!on && S.ro) {
S.r = S.ro;
S.ro = 0;
}
} });
VRN.people.forEach(function (P) { if (P && P.g && P.name === "The old captain")
P.g.visible = !on; });
},
function (grp, I) {
var X = I.x, Z = I.z, R = wRand(1869), rock = vrnSurf("stone", 0x7A746C, 2), wet = vrnSurf("stone", 0x4A4642, 2);
var sea = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400, 1, 1), vrnWaterMat(0x284A5A, 0.96));
sea.rotation.x = -Math.PI / 2;
sea.position.set(X, -0.3, Z);
grp.add(sea);
var bed = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), vrnC(0x0E1A20));
bed.rotation.x = -Math.PI / 2;
bed.position.set(X, -6, Z);
grp.add(bed);
var top = new THREE.Mesh(vmdRockGeo(1869, 2), rock);
top.scale.set(5.2, 1.6, 3.6);
top.position.set(X, 1.2, Z);
grp.add(top);
for (var i = 0; i < (VRN.lite ? 10 : 26); i++) {
var a = R() * Math.PI * 2, d = 3 + R() * 4, b = new THREE.Mesh(vmdRockGeo(1870 + i, 1), i % 3 ? rock : wet);
b.scale.setScalar(0.6 + R() * 1.4);
b.position.set(X + Math.cos(a) * d * 1.3, -0.4 + R() * 1.4, Z + Math.sin(a) * d);
b.rotation.set(R() * 3, R() * 3, R() * 3);
grp.add(b);
}
var ashc = new THREE.Mesh(new THREE.CircleGeometry(4, 16), vrnC(0x6A6662));
ashc.rotation.x = -Math.PI / 2;
ashc.scale.set(1.2, 0.8, 1);
ashc.position.set(X, 2.55, Z);
grp.add(ashc);
vrnFloor(X, Z, 5, 3.4, 2.6);
vrnSolid({ x: X, z: Z, hw: 6.4, hd: 4.6, h: 0.01, b: -9 });
for (var f = 0; f < (VRN.lite ? 6 : 16); f++) {
var fa = f / 16 * Math.PI * 2, fm = new THREE.Mesh(new THREE.PlaneGeometry(3 + R() * 3, 0.8), new THREE.MeshBasicMaterial({ color: 0xE8F0F0, transparent: true, opacity: 0.55, depthWrite: false }));
fm.rotation.x = -Math.PI / 2;
fm.rotation.z = fa;
fm.position.set(X + Math.cos(fa) * 7.2, -0.2, Z + Math.sin(fa) * 5.4);
grp.add(fm);
}
var sail = wBox(2.4, 0.05, 1.6, vrnC(0xC8BCA0), X - 2, 2.6, Z + 1, grp);
sail.rotation.y = 0.4;
wCyl(0.35, 0.35, 0.8, vrnSurf("wood", 0x5A4030, 1), X + 2.6, 2.9, Z - 0.6, grp, 10);
var am = new THREE.MeshLambertMaterial({ color: 0x5A5654, transparent: true, opacity: 0.5, depthWrite: false });
for (var p = 0; p < (VRN.lite ? 4 : 9); p++) {
var s = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), am);
s.scale.set(60 + R() * 40, 30 + R() * 20, 40);
s.position.set(X - 200 + R() * 80, 40 + p * 16, Z + 260 + R() * 60);
grp.add(s);
}
var du = vlgShipModel({ L: 56, B: 9, D: 5, masts: [12, -12], mh: 24, ports: true, flag: true, hull: 0x16171A, band: 0xE8E4DA });
du.position.set(X + 80, -1.2, Z - 150);
du.rotation.y = -0.6;
grp.add(du);
I.duncan = du;
vrnSpot(X + 4.4, Z + 1.6, 2.4, "The Duncan's boat", "go aboard the Duncan", function () { var S = store.visland; if (vmiOn() && S && S.started && !S.done) {
setStatus("⛵ Not yet: the Duncan's boat is still pulling towards the rock.");
return;
} vrnLeave("vmi_rock"); }, 2.6);
},
function (seed, detail) {
var g = new THREE.IcosahedronGeometry(1, detail || 1), p = g.attributes.position, R = wRand(seed);
var v = new THREE.Vector3();
for (var i = 0; i < p.count; i++) {
v.fromBufferAttribute(p, i);
var n = 0.72 + 0.5 * wFbm(v.x * 1.3 + seed, v.z * 1.3 + v.y, seed, 3) + R() * 0.06;
v.multiplyScalar(n);
p.setXYZ(i, v.x, v.y * 0.8, v.z);
}
g.computeVertexNormals();
return g;
},
function (n, h, w, seed) {
var R = wRand(seed), pos = [], col = [];
for (var i = 0; i < n; i++) {
var a = R() * Math.PI, r = R() * 0.25, ox = Math.cos(a * 2) * r, oz = Math.sin(a * 2) * r, hh = h * (0.6 + R() * 0.7), lean = (R() - 0.5) * 0.5, lx = Math.cos(a) * w, lz = Math.sin(a) * w, tx = ox + Math.cos(a + 1.57) * lean, tz = oz + Math.sin(a + 1.57) * lean;
pos.push(ox - lx, 0, oz - lz, ox + lx, 0, oz + lz, tx, hh, tz, ox + lx, 0, oz + lz, ox - lx, 0, oz - lz, tx, hh, tz);
col.push(0.35, 0.4, 0.3, 0.35, 0.4, 0.3, 1, 1, 0.92, 0.35, 0.4, 0.3, 0.35, 0.4, 0.3, 1, 1, 0.92);
}
var g = new THREE.BufferGeometry();
g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
g.computeVertexNormals();
var nr = g.attributes.normal;
for (var k = 0; k < nr.count; k++) {
var nx = nr.getX(k) * 0.25, nz = nr.getZ(k) * 0.25;
nr.setXYZ(k, nx, 0.97, nz);
}
return g;
},
function () {
var g = new THREE.BufferGeometry(), pos = [], col = [];
for (var i = 0; i < 5; i++) {
var a = i / 5 * Math.PI * 2, x = Math.cos(a) * 0.09, z = Math.sin(a) * 0.09;
pos.push(0, 0.5, 0, x + Math.cos(a + 0.6) * 0.05, 0.52, z + Math.sin(a + 0.6) * 0.05, x + Math.cos(a - 0.6) * 0.05, 0.52, z + Math.sin(a - 0.6) * 0.05);
col.push(1, 1, 0.6, 1, 1, 1, 1, 1, 1);
}
pos.push(-0.01, 0, 0, 0.01, 0, 0, 0, 0.5, 0);
col.push(0.3, 0.5, 0.2, 0.3, 0.5, 0.2, 0.3, 0.5, 0.2);
g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
g.computeVertexNormals();
return g;
},
function () {
if (VMD.G && VMD.G.parent === VRN.G)
return;
var lite = VRN.lite, G = new THREE.Group();
G.name = "vmi-ground";
VRN.G.add(G);
VMD.G = G;
var grassM = new THREE.MeshLambertMaterial({ vertexColors: true }), flowerM = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
function inst(geo, mat, n, ic) { var m = new THREE.InstancedMesh(geo, mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); if (ic)
m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); m.count = 0; m.frustumCulled = false; m.userData.notGround = 1; G.add(m); return m; }
var big = lite ? 0.45 : 1;
VMD.k = {
tuft: inst(vmdTuftGeo(lite ? 5 : 8, 0.55, 0.035, 11), grassM, Math.round(9000 * big), 1),
tall: inst(vmdTuftGeo(lite ? 5 : 8, 1.1, 0.04, 12), grassM, Math.round(2200 * big), 1),
dune: inst(vmdTuftGeo(5, 0.8, 0.035, 13), grassM, Math.round(1400 * big), 1),
fern: inst(vrnFrondGeo(lite ? 5 : 7, 0.9, 0.22, 0.55, 0.25), (lite ? vmdOwn(vrnLeafMat(0x3E7A34)) : vmtFrondMat(0x4E8A40)), Math.round(1300 * big)),
flower: inst(vmdFlowerGeo(), flowerM, Math.round(2200 * big), 1),
bush: inst(vmtCrownCards(31, 1, 0.75, 1, lite ? 0 : 1), vmtLeafMat(0x8ABA6A, "small"), Math.round(900 * big), 1),
stone: inst(vmdRockGeo(41, 1), new THREE.MeshLambertMaterial({ color: 0xA49C90 }), Math.round(900 * big)),
wet: inst(vmdRockGeo(51, 1), new THREE.MeshLambertMaterial({ color: 0x4A4642 }), Math.round(900 * big)),
weed: inst(new THREE.PlaneGeometry(0.5, 2.2).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x3A4A1E, side: THREE.DoubleSide }), Math.round(700 * big)),
drift: inst(new THREE.CylinderGeometry(0.12, 0.16, 1, 6).rotateZ(Math.PI / 2), vmdOwn(vrnSurf("wood", 0xA89A88, 1)), Math.round(160 * big)),
shell: inst(new THREE.SphereGeometry(0.07, 6, 4, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0xF0E4D4 }), Math.round(500 * big))
};
VMD.cx = 1e9;
},
function (cx, cz) {
var K = VMD.k, lite = VRN.lite, RAD = lite ? 40 : 60, CS = lite ? 1.5 : 1.1, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), col = new THREE.Color();
for (var k in K)
K[k].count = 0;
var cliffX = VRN_ISL.cliffX, LK = VRN_ISL.lake, MX = VRN_ISL.mx, MZ = VRN_ISL.mz;
function put(mesh, x, y, z, sc, sy, ry, rx, rz, c) { if (mesh.count >= mesh.instanceMatrix.count)
return; e.set(rx || 0, ry, rz || 0); q.setFromEuler(e); s.set(sc, sy, sc); p.set(x, y, z); m.compose(p, q, s); mesh.setMatrixAt(mesh.count, m); if (c != null && mesh.instanceColor !== undefined) {
col.setHex(c);
mesh.setColorAt(mesh.count, col);
} mesh.count++; }
var i0 = Math.floor((cx - RAD) / CS), i1 = Math.ceil((cx + RAD) / CS), j0 = Math.floor((cz - RAD) / CS), j1 = Math.ceil((cz + RAD) / CS);
for (var i = i0; i <= i1; i++)
for (var j = j0; j <= j1; j++) {
var h = ((i * 73856093) ^ (j * 19349663)) >>> 0, R = function () { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return (h % 100000) / 100000; };
R();
var x = (i + R()) * CS, z = (j + R()) * CS, dd = Math.hypot(x - cx, z - cz);
if (dd > RAD)
continue;
if (!vmdIsle(x, z))
continue;
var T = VMD.tab, y;
if (T) {
y = vmdLand(x, z);
if (y < 0)
continue;
var yy = y;
y = 0.02;
if (vrnSolidAt(x, z, 0.2))
continue;
if (Math.hypot(x - (T.x + 40), z - (T.z - 10)) < 6)
continue;
}
else {
if (x > cliffX - 2 && x < cliffX + 9 && z > 236 && z < 864)
continue;
y = vrnLand(x, z);
if (y < -0.6)
continue;
if (Math.hypot(x - LK.x, z - LK.z) < LK.r + 4)
continue;
var w = vrnWaterAt ? vrnWaterAt(x, z) : null;
if (w !== null && w !== undefined)
continue;
if (vrnSolidAt(x, z, y + 0.2))
continue;
}
var yk = T ? yy : y;
var far = dd / RAD, r = R(), md = Math.hypot(x - MX, z - MZ);
if (yk < 1.4) {
if (r < 0.12)
put(K.wet, x, y - 0.1, z, 0.3 + R() * 0.9, 0.5 + R() * 0.4, R() * 6);
else if (r < 0.22 && y < 0.6)
put(K.weed, x, y + 0.03, z, 1, 1, R() * 6);
else if (r < 0.32)
put(K.shell, x, y, z, 0.8 + R(), 1, R() * 6);
else if (r < 0.335)
put(K.drift, x, y + 0.1, z, 0.8 + R() * 0.6, 1, R() * 6, 0, 0);
continue;
}
if (yk < 3.2) {
if (r < 0.3)
put(K.dune, x, y, z, 0.8 + R() * 0.6, 0.8 + R() * 0.5, R() * 6);
else if (r < 0.34)
put(K.stone, x, y - 0.1, z, 0.2 + R() * 0.4, 0.6, R() * 6);
else if (r < 0.38)
put(K.shell, x, y, z, 0.8 + R(), 1, R() * 6);
continue;
}
if (!T && md < 240 && y > 150) {
if (r < 0.18)
put(K.stone, x, y - 0.15, z, 0.25 + R() * 0.8, 0.6, R() * 6);
else if (r < 0.4)
put(K.dune, x, y, z, 0.7 + R() * 0.5, 0.7, R() * 6);
continue;
}
var lush = wFbm(x / 40, z / 40, 7, 2);
if (far < 0.55 || R() < 0.55) {
if (r < 0.62 + lush * 0.25)
put(lush > 0.5 && R() < 0.4 ? K.tall : K.tuft, x, y - 0.05, z, 1 + R() * 0.9, 0.8 + R() * 0.7, R() * 6);
else if (r < 0.72)
put(K.flower, x, y, z, 0.8 + R() * 0.8, 0.7 + R() * 0.8, R() * 6);
else if (r < 0.78 + lush * 0.08)
put(K.fern, x, y, z, 0.7 + R() * 0.9, 0.6 + R() * 0.6, R() * 6);
else if (r < 0.8)
put(K.stone, x, y - 0.12, z, 0.15 + R() * 0.5, 0.6, R() * 6);
}
if (r > 0.97)
put(K.bush, x, y + 0.1, z, 0.35 + R() * 0.55, 0.7 + R() * 0.4, R() * 6);
}
var fc = [0xF0D040, 0xF4F0E8, 0xD8402A, 0x6A7AE0, 0xE890C0, 0xF0A030];
for (var f = 0; f < K.flower.count; f++) {
col.setHex(fc[f % fc.length]);
K.flower.setColorAt(f, col);
}
var gc = [0x4E7A2C, 0x3E6A26, 0x6A8A3A, 0x5A7A30, 0x7A8A44];
[K.tuft, K.tall].forEach(function (M, mi) { for (var g = 0; g < M.count; g++) {
col.setHex(gc[(g + mi * 3) % gc.length]);
M.setColorAt(g, col);
} });
for (var b2 = 0; b2 < K.bush.count; b2++) {
col.setHex([0xC8E0B0, 0xA8C890, 0xE0E8C0, 0x98B880][b2 % 4]);
K.bush.setColorAt(b2, col);
}
for (var d = 0; d < K.dune.count; d++) {
col.setHex([0x8A8A4A, 0x6A7A3A, 0x9A9058][d % 3]);
K.dune.setColorAt(d, col);
}
for (var k2 in K) {
K[k2].instanceMatrix.needsUpdate = true;
if (K[k2].instanceColor)
K[k2].instanceColor.needsUpdate = true;
}
VMD.cx = cx;
VMD.cz = cz;
},
function (dt) {
if (!VRN.built || !VRN.G)
return;
var L = worldLocal(), I = VRN.insideOf, tab = I && I.key === "vmi_tabor", on = (!I && vmdIsle(L.x, L.z)) || tab;
var want = I && I.key === "vmi_tabor" ? "island" : I && I.key === "vmi_rock" ? "vmirock" : null;
if (want !== VMD.env) {
if (want)
VRN.envOver = want;
else if (VMD.env && VRN.envOver === VMD.env)
VRN.envOver = null;
VMD.env = want;
}
VMD.tab = tab ? I : null;
if (!VMD.G || VMD.G.parent !== VRN.G) {
if (!on)
return;
vmdBuild();
}
VMD.G.visible = on;
(VRN.isWins || []).forEach(function (w) { if (w.userData.frame)
w.userData.frame.visible = w.visible; });
if (!on)
return;
VMD.t += dt;
if (VMD.t < 0.4)
return;
VMD.t = 0;
if (tab !== VMD.wasTab) {
VMD.wasTab = tab;
VMD.cx = 1e9;
}
if (Math.hypot(L.x - VMD.cx, L.z - VMD.cz) > (VRN.lite ? 16 : 26))
vmdLay(L.x, L.z);
},
function (grp) {
var cliffX = VRN_ISL.cliffX, H = VRN_ISL.heights, WX = cliffX + 7.6, z0 = 236, z1 = 864, lite = VRN.lite, NZ = lite ? 90 : 200, NY = lite ? 20 : 44;
var g = new THREE.PlaneGeometry(z1 - z0, H + 6, NZ, NY), p = g.attributes.position, uv = g.attributes.uv, wins = [];
var Gh = VRN_IS.granite;
for (var w = 0; w < 5; w++)
wins.push({ z: Gh.z - 26 + w * 12, y: 36, hw: 1.8, hh: 2.1 });
wins.push({ z: Gh.z, y: 30, hw: 2.3, hh: 2.8 });
for (var i = 0; i < p.count; i++) {
var u = p.getX(i), v = p.getY(i), z = z0 + (u + (z1 - z0) / 2), y = v + (H + 6) / 2 - 3;
var col = Math.abs(Math.sin(z * 0.37 + wFbm(z / 30, y / 40, 3, 2) * 4)) * 1.4, led = Math.max(0, Math.sin(y * 0.55 + wFbm(z / 50, 0, 5, 2) * 3)) * 0.9, n = wFbm(z / 9, y / 9, 9, 3) * 2.2;
var out = col + n + led * (y % 9 < 1.4 ? 1 : 0.2), top = y > H - 3 ? (y - (H - 3)) * 1.6 : 0;
for (var k = 0; k < wins.length; k++) {
var W = wins[k], dz = Math.abs(z - W.z) - W.hw, dy = Math.abs(y - W.y) - W.hh;
if (dz < 1.2 && dy < 1.2) {
var f = Math.max(dz, dy);
out = f < 0 ? 0.2 : out * Math.min(1, f / 1.2);
}
}
var ends = Math.min(1, Math.min(z - z0, z1 - z) / 14);
p.setXYZ(i, u, y, (out - top) * ends + (1 - ends) * -4);
}
g.computeVertexNormals();
var rock = vrnSurf("stone", 0x9C948A, 7), m = new THREE.Mesh(g, rock);
m.rotation.y = Math.PI / 2;
m.position.set(WX, 0, (z0 + z1) / 2);
m.userData.notGround = 1;
grp.add(m);
vrnSolid({ x: WX - 4, z: (z0 + z1) / 2, hw: 4, hd: (z1 - z0) / 2, h: H + 8 });
var R = wRand(1856), bg = vmdRockGeo(61, 1), sm = vrnSurf("stone", 0x8A8279, 3);
for (var b = 0; b < (lite ? 50 : 140); b++) {
var z = z0 + R() * (z1 - z0), x = WX + 1 + R() * R() * 14, s = 0.4 + R() * R() * 3.6, y = vrnLand(x, z);
if (Math.abs(z - Gh.z) < 6)
continue;
var r = new THREE.Mesh(bg, sm);
r.scale.set(s * (0.8 + R() * 0.6), s * 0.7, s * (0.8 + R() * 0.6));
r.position.set(x, y + s * 0.2, z);
r.rotation.set(R(), R() * 6, R());
grp.add(r);
if (s > 1.6)
vrnSolid({ x: x, z: z, r: s * 0.9 });
}
var tg = vmdTuftGeo(8, 0.7, 0.05, 71), tm = new THREE.MeshLambertMaterial({ color: 0x6A8A3A, side: THREE.DoubleSide }), tu = new THREE.InstancedMesh(tg, tm, lite ? 120 : 360), M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(1, 1, 1), pv = new THREE.Vector3(), n2 = 0;
for (var t = 0; t < tu.count; t++) {
var z2 = z0 + R() * (z1 - z0), y2 = 4 + Math.floor(R() * 5) * 9 + 1.4;
pv.set(WX + 0.9 + R() * 0.6, y2, z2);
sv.setScalar(0.8 + R() * 1.2);
q.setFromEuler(new THREE.Euler(0, R() * 6, 0));
M4.compose(pv, q, sv);
tu.setMatrixAt(n2++, M4);
}
tu.count = n2;
grp.add(tu);
var gull = new THREE.MeshLambertMaterial({ color: 0xF0F0EC, side: THREE.DoubleSide });
for (var gb = 0; gb < (lite ? 6 : 18); gb++) {
var bd = new THREE.Group(), wl = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.22), gull);
wl.position.x = -0.35;
wl.rotation.z = 0.25;
var wr = wl.clone();
wr.position.x = 0.35;
wr.rotation.z = -0.25;
bd.add(wl);
bd.add(wr);
var piv = new THREE.Group();
piv.position.set(WX + 20 + R() * 60, 25 + R() * 40, z0 + 80 + R() * 400);
piv.rotation.y = R() * 6;
grp.add(piv);
bd.position.set(14 + R() * 20, 0, 0);
bd.rotation.z = 0.3;
piv.add(bd);
VRN.fx.push({ k: "spin", m: piv, sp: 0.25 + R() * 0.3 });
}
var frame = vrnSurf("wood", 0x5A4030, 1);
(VRN.isWins || []).forEach(function (win, k) {
win.position.x = WX + 0.25;
var fr = new THREE.Group();
fr.position.set(WX + 0.3, win.position.y, win.position.z);
grp.add(fr);
wBox(0.2, 0.18, 2.4, frame, 0, 1.4, 0, fr);
wBox(0.2, 0.18, 2.4, frame, 0, -1.4, 0, fr);
wBox(0.2, 2.9, 0.18, frame, 0, 0, 1.1, fr);
wBox(0.2, 2.9, 0.18, frame, 0, 0, -1.1, fr);
wBox(0.2, 2.8, 0.08, frame, 0, 0, 0, fr);
wBox(0.2, 0.08, 2.2, frame, 0, 0, 0, fr);
win.userData.frame = fr;
});
if (VRN.isDoor)
VRN.isDoor.position.x = WX + 0.25;
if (VRN.isLift) {
VRN.isLift.position.x = WX + 1.6;
}
},
function (grp) {
var C = VRN_IS.chimneys, y0 = vrnLand(C.x, C.z), R = wRand(1865), hide = 0;
var olds = grp.children.slice();
olds.forEach(function (o) { if (o.isMesh && o !== VRN.isFire && o.geometry && o.geometry.attributes.position && o.geometry.attributes.position.count <= 36 && Math.hypot(o.position.x - C.x, o.position.z - C.z) < 24 && Math.abs(o.position.y - (y0 + 2)) < 0.6) {
grp.remove(o);
hide++;
} });
var sm = vrnSurf("stone", 0x948A80, 4), dark = vrnSurf("stone", 0x6A625A, 3);
var WX = VRN_ISL.cliffX + 7.6;
for (var i = 0; i < (VRN.lite ? 12 : 26); i++) {
var x = WX + 2.5 + R() * R() * 12, z = C.z - 24 + R() * 48, s = 2.2 + R() * 4.2;
var r = new THREE.Mesh(vmdRockGeo(100 + i, 1), i % 3 ? sm : dark);
r.scale.set(s, s * (0.9 + R() * 0.8), s * (0.7 + R() * 0.6));
r.position.set(x, vrnLand(x, z) + s * 0.45, z);
r.rotation.set(R() * 0.6, R() * 6, R() * 0.6);
grp.add(r);
if (x - s * 0.8 < C.x - 12)
vrnSolid({ x: x, z: z, r: s * 0.75 });
}
var sl = new THREE.Mesh(vmdRockGeo(140, 1), sm);
sl.scale.set(9, 2.2, 5);
sl.position.set(WX + 6, y0 + 7, C.z + 2);
sl.rotation.set(0.2, 0.3, 0.5);
grp.add(sl);
return hide;
},
function (kind) {
if (VMT.tex[kind])
return VMT.tex[kind];
var N = 256, c = document.createElement("canvas");
c.width = c.height = N;
var x = c.getContext("2d"), R = wRand(kind === "needle" ? 303 : kind === "small" ? 202 : 101);
x.clearRect(0, 0, N, N);
x.strokeStyle = "rgba(70,52,30,0.9)";
x.lineWidth = 2;
for (var t = 0; t < 7; t++) {
x.beginPath();
x.moveTo(N / 2, N / 2);
x.lineTo(N / 2 + (R() - 0.5) * N * 0.9, N / 2 + (R() - 0.5) * N * 0.9);
x.stroke();
}
var n = kind === "needle" ? 520 : kind === "small" ? 260 : 120;
for (var i = 0; i < n; i++) {
var a = R() * Math.PI * 2, d = Math.sqrt(R()) * N * 0.44, px = N / 2 + Math.cos(a) * d, py = N / 2 + Math.sin(a) * d, rot = a + (R() - 0.5) * 1.2;
var L = kind === "needle" ? 10 + R() * 8 : kind === "small" ? 9 + R() * 7 : 18 + R() * 16, W = kind === "needle" ? 1.2 : kind === "small" ? L * 0.45 : L * 0.38;
var g = 150 + Math.floor(R() * 90), r = Math.floor(g * (0.45 + R() * 0.25)), b = Math.floor(g * (0.3 + R() * 0.2));
x.save();
x.translate(px, py);
x.rotate(rot);
x.fillStyle = "rgb(" + r + "," + g + "," + b + ")";
x.beginPath();
x.moveTo(0, 0);
x.quadraticCurveTo(L * 0.5, -W, L, 0);
x.quadraticCurveTo(L * 0.5, W, 0, 0);
x.fill();
if (kind !== "needle") {
x.strokeStyle = "rgba(255,255,230,0.25)";
x.lineWidth = 0.8;
x.beginPath();
x.moveTo(1, 0);
x.lineTo(L * 0.9, 0);
x.stroke();
x.fillStyle = "rgba(0,0,0,0.18)";
x.beginPath();
x.moveTo(0, 0);
x.quadraticCurveTo(L * 0.5, W, L, 0);
x.quadraticCurveTo(L * 0.5, W * 0.3, 0, 0);
x.fill();
}
x.restore();
}
var T = new THREE.CanvasTexture(c);
T.anisotropy = 4;
return (VMT.tex[kind] = T);
},
function () {
if (VMT.tex.frond)
return VMT.tex.frond;
var W = 128, H = 256, c = document.createElement("canvas");
c.width = W;
c.height = H;
var x = c.getContext("2d"), R = wRand(404);
x.clearRect(0, 0, W, H);
for (var i = 0; i < 12; i++) {
var y = H - i * H / 12 - 4;
[-1, 1].forEach(function (sd) {
var L = W * 0.47 * (0.85 + R() * 0.15), g = 120 + Math.floor(R() * 60);
x.save();
x.translate(W / 2, y);
x.scale(sd, 1);
x.rotate(-0.55);
x.fillStyle = "rgb(" + Math.floor(g * 0.5) + "," + g + "," + Math.floor(g * 0.35) + ")";
x.beginPath();
x.moveTo(0, 0);
x.quadraticCurveTo(L * 0.5, -9, L, -2);
x.quadraticCurveTo(L * 0.5, 7, 0, 4);
x.fill();
x.fillStyle = "rgba(0,0,0,0.16)";
x.beginPath();
x.moveTo(0, 2);
x.quadraticCurveTo(L * 0.5, 6, L, -2);
x.quadraticCurveTo(L * 0.5, 2, 0, 2);
x.fill();
x.restore();
});
}
x.fillStyle = "rgb(96,120,50)";
x.fillRect(W / 2 - 2, 0, 4, H);
var T = new THREE.CanvasTexture(c);
T.wrapS = THREE.ClampToEdgeWrapping;
T.wrapT = THREE.RepeatWrapping;
T.anisotropy = 4;
return (VMT.tex.frond = T);
},
function (seed, sx, sy, sz, det) {
var R = wRand(seed * 131 + 7), n = VRN.lite ? (det > 0 ? 26 : 18) : (det > 0 ? 64 : 40), pos = [], nor = [], uv = [], idx = [], v = new THREE.Vector3(), up = new THREE.Vector3(), rt = new THREE.Vector3(), o = new THREE.Vector3();
var size = (sx + sy + sz) / 3 * (VRN.lite ? 0.95 : 0.72);
for (var i = 0; i < n; i++) {
var u = R() * 2 - 1, th = R() * Math.PI * 2;
if (u < -0.3 && R() < 0.5)
u = -u;
var rr = Math.sqrt(1 - u * u), sh = 0.62 + R() * 0.38;
o.set(Math.cos(th) * rr * sx * sh, u * sy * sh, Math.sin(th) * rr * sz * sh);
v.set(o.x / sx, o.y / sy, o.z / sz).normalize();
up.set(0, 1, 0);
if (Math.abs(v.y) > 0.9)
up.set(1, 0, 0);
rt.crossVectors(up, v).normalize();
up.crossVectors(v, rt).normalize();
var roll = R() * Math.PI * 2, cr = Math.cos(roll), sr = Math.sin(roll), ax = rt.clone().multiplyScalar(cr).add(up.clone().multiplyScalar(sr)), ay = up.clone().multiplyScalar(cr).sub(rt.clone().multiplyScalar(sr));
var s = size * (0.75 + R() * 0.5), b = pos.length / 3;
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) {
pos.push(o.x + (ax.x * q[0] + ay.x * q[1]) * s, o.y + (ax.y * q[0] + ay.y * q[1]) * s, o.z + (ax.z * q[0] + ay.z * q[1]) * s);
var nn = v.clone().multiplyScalar(0.8).add(new THREE.Vector3(0, 0.35, 0)).normalize();
nor.push(nn.x, nn.y, nn.z);
uv.push((q[0] + 1) / 2, (q[1] + 1) / 2);
});
idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
}
var g = new THREE.BufferGeometry();
g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
g.setIndex(idx);
g.userData.cards = 1;
return g;
},
function (G) {
var P = VMI_P.shore, y = vrnLand(P.x, P.z), g = new THREE.Group();
g.position.set(P.x - 4, y, P.z + 3);
g.rotation.y = 0.5;
G.add(g);
var wick = vrnSurf("wood", 0x8A6A3A, 1), cloth = vrnC(0xD8CCB0, { ds: true });
var car = vrnBoxM(1.6, 1.1, 1.6, wick, 0, 0.55, 0, g);
car.rotation.z = 0.5;
var env = new THREE.Mesh(new THREE.SphereGeometry(4, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), cloth);
env.scale.set(1.4, 0.18, 1);
env.position.set(4, 0.2, 1.4);
g.add(env);
for (var i = 0; i < 6; i++) {
var rope = wBox(0.03, 0.03, 4.2, vrnC(0x6A5A3A), 1.6 + i * 0.4, 0.25, 0.2 + i * 0.3, g);
rope.rotation.y = 0.4 + i * 0.15;
}
vrnSolid({ x: P.x - 4, z: P.z + 3, r: 1.2 });
vrnSpot(P.x - 2, P.z + 3, 3.2, "The balloon's torn car", "open The Mysterious Island", function () {
var B = store.visland;
if (VBK_BK === "island" && B && B.started && !B.done && vbkStep() && vbkStep().k !== "read") {
setStatus("🎈 The car of the balloon that brought them out of Richmond: wicker, torn netting, and the envelope's silk sprawled over the sand.");
return;
}
vbkOpen("island");
}, y);
},
function (dt) {
VMI.t += dt;
if (!VMI.rr) {
VMI.rr = 1;
vmiReroute();
}
var on = vmiOn() && store.visland && store.visland.started && !store.visland.done;
if (VRN.isFolk) {
for (var k in VRN.isFolk) {
var P = VRN.isFolk[k];
if (P && P.g && P.g.visible === on)
P.g.visible = !on;
}
}
if (on) {
VRN.talk.forEach(function (T) { if (T.p && T.p.g && T.p.g.visible === false && T.r > 0) {
T.r0 = T.r;
T.r = 0;
} });
}
else
VRN.talk.forEach(function (T) { if (T.r0) {
T.r = T.r0;
T.r0 = 0;
} });
var ch = on ? store.visland.ch : -1;
if (ch !== VMI.lastCh) {
VMI.lastCh = ch;
try {
if (VRN.built && typeof vrnIslandShow === "function")
vrnIslandShow();
}
catch (e) { }
}
},
function () { if (typeof BHN_WHOLE === "undefined" || BHN_WHOLE.vn_island)
return; BHN_WHOLE.vn_island = function () { if (typeof vbkOpen === "function") {
if (typeof WLD !== "undefined" && WLD.on !== VRN_KEY && typeof worldGo === "function") {
store.vbookOn = "island";
worldGo(VRN_KEY, { vbk: "island" });
return true;
}
vbkOpen("island");
return true;
} }; },
function (grp, I) {
var X = I.x, Z = I.z, lite = VRN.lite, R = wRand(1868);
grp.children.slice().forEach(function (o) { var g = o.geometry; if (o.isMesh && g && g.type === "CylinderGeometry" && g.parameters && g.parameters.radialSegments === 6 && g.parameters.height > 20)
grp.remove(o); });
var hex = new THREE.CylinderGeometry(1, 1, 1, 6), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), col = new THREE.Color();
function field(mat, list) {
var M = new THREE.InstancedMesh(hex, mat, list.length);
M.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3).fill(1), 3);
list.forEach(function (c, i) { e.set(0, c[5] || 0, 0); q.setFromEuler(e); p.set(c[0], c[1], c[2]); s.set(c[3], c[4], c[3]); m4.compose(p, q, s); M.setMatrixAt(i, m4); var k = 0.75 + R() * 0.4; col.setRGB(k, k, k * 1.04); M.setColorAt(i, col); });
M.instanceMatrix.needsUpdate = true;
M.instanceColor.needsUpdate = true;
M.userData.keep = 1;
grp.add(M);
return M;
}
function vault(dx, dz) { return 40 * Math.sqrt(Math.max(0, 1 - (dx * dx) / (72 * 72) - (dz * dz) / (48 * 48))); }
var wall = [], A = 68, B = 44;
for (var rank = 0; rank < 3; rank++) {
var sc = 0.9 + rank * 0.045, per = Math.round((lite ? 150 : 260) * sc);
for (var i = 0; i < per; i++) {
var a = i / per * Math.PI * 2 + (rank % 2) * 0.01, r = 0.78 + R() * 0.22, dx = Math.cos(a) * A * sc, dz = Math.sin(a) * B * sc, cx = X + dx, cz = Z + dz, top = vault(dx, dz);
var h = rank === 0 ? 3 + R() * 5 : rank === 1 ? Math.max(8, top * (0.55 + R() * 0.3)) : top + 3;
if (rank === 0 && Math.abs(Math.sin(a)) < 0.12 && Math.cos(a) < 0)
continue;
wall.push([cx, h / 2 - 0.2, cz, r, h, R()]);
if (rank === 0)
vrnSolid({ x: cx, z: cz, hw: r * 0.85, hd: r * 0.85, h: h });
}
}
field(vmgHexMat(0x34343A, 2), wall);
var st = [];
for (var j = 0; j < (lite ? 90 : 220); j++) {
var a2 = R() * Math.PI * 2, f = 0.8 + R() * 0.06, sx = X + Math.cos(a2) * A * f, sz = Z + Math.sin(a2) * B * f;
if (Math.abs(sx - X) < 31)
continue;
var h2 = 0.3 + R() * R() * 2.6;
st.push([sx, h2 / 2, sz, 0.7 + R() * 0.25, h2, R()]);
if (h2 > 0.45)
vrnSolid({ x: sx, z: sz, hw: 0.65, hd: 0.65, h: h2 });
}
field(vmgHexMat(0x3E3E44, 1), st);
var fl = [], step = lite ? 2.2 : 1.55;
[[-1], [1]].forEach(function (sd) {
for (var gx = 31; gx < 69; gx += step * 0.87)
for (var gz = -44; gz < 44; gz += step) {
var zz = gz + ((Math.round(gx / (step * 0.87)) % 2) ? step / 2 : 0), xx = sd[0] * gx;
if ((xx * xx) / (A * A * 0.8) + (zz * zz) / (B * B * 0.8) > 1)
continue;
fl.push([X + xx, -0.3 + R() * 0.1, Z + zz, step * 0.6, 0.7, 0]);
}
});
field(vmgHexMat(0x2E2E34, 1), fl);
var hang = [];
for (var k = 0; k < (lite ? 60 : 180); k++) {
var a3 = R() * Math.PI * 2, f3 = Math.sqrt(R()) * 0.92, dx3 = Math.cos(a3) * 72 * f3, dz3 = Math.sin(a3) * 48 * f3, top3 = vault(dx3, dz3), hh = 2 + R() * 7;
hang.push([X + dx3, top3 - hh / 2 + 1.5, Z + dz3, 0.6 + R() * 0.35, hh + 3, R()]);
}
field(vmgHexMat(0x2A2A30, 1), hang);
grp.children.forEach(function (o) { var g = o.geometry; if (o.isMesh && g && g.type === "SphereGeometry" && g.parameters && g.parameters.radius === 80) {
var vm = vrnSurf("stone", 0x3A3A42, 6).clone();
vm.userData = {};
vm.side = THREE.BackSide;
if (vm.emissive)
vm.emissive.setHex(0x101820);
o.material = vm;
} });
var quay = vrnSurf("stone", 0x5A5A60, 2), iron = vrnMetal(0x2A2E34);
vrnBoxM(1.6, 0.7, 60, quay, X - 30.6, 0.15, Z, grp);
for (var b = 0; b < 6; b++)
wCyl(0.25, 0.3, 0.8, iron, X - 30.4, 0.6, Z - 25 + b * 10, grp, 10);
for (var l = 0; l < 4; l++) {
var lz = Z - 24 + l * 16;
wCyl(0.08, 0.12, 4.2, iron, X - 33, 2.1, lz, grp, 8);
var gl = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), vrnC(0xFFF0D0, { e: 0xFFE8B0, ei: 1 }));
gl.position.set(X - 33, 4.3, lz);
grp.add(gl);
var g2 = wGlow(0xFFE0A0, 10, 0.45);
g2.position.set(X - 33, 4.3, lz);
grp.add(g2);
}
var ng = wGlow(0x7AD0F0, 70, 0.28);
ng.position.set(X, 9, Z);
grp.add(ng);
var sheen = new THREE.Mesh(new THREE.PlaneGeometry(58, 86), new THREE.MeshBasicMaterial({ color: 0x1E5A70, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending }));
sheen.rotation.x = -Math.PI / 2;
sheen.position.set(X, -0.32, Z);
grp.add(sheen);
var mm = new THREE.MeshBasicMaterial({ color: 0xA8C8D0, transparent: true, opacity: 0.08, depthWrite: false });
for (var mi = 0; mi < (lite ? 3 : 8); mi++) {
var mp = new THREE.Mesh(new THREE.PlaneGeometry(30 + R() * 20, 14 + R() * 10), mm);
mp.rotation.x = -Math.PI / 2;
mp.position.set(X + (R() - 0.5) * 40, 0.4 + R() * 1.2, Z + (R() - 0.5) * 70);
grp.add(mp);
}
},
function (x, z, y) {
if (x > VRN_AFR.x0 - 200) {
if (y < 4)
return "beach";
if (z < -1500)
return "sahara";
if (y > 300)
return "afhigh";
return "savanna";
}
if (y < 3.4)
return "beach";
if (Math.hypot(x - VRN_STROM.x, z - VRN_STROM.z) < VRN_STROM.r + 80)
return "volcano";
if (Math.hypot(x - VRN_STONE.x, z - VRN_STONE.z) < 1400)
return "florida";
var sn = Math.hypot(x - VRN_SNF.x, z - VRN_SNF.z);
if (y > 380)
return "snow";
if (sn < 880)
return "lava";
return "turf";
},
function () {
if (VWD.G && VWD.G.parent === VRN.G)
return;
var lite = VRN.lite, G = new THREE.Group();
G.name = "vwd-ground";
VRN.G.add(G);
VWD.G = G;
function inst(geo, mat, n) { var m = new THREE.InstancedMesh(geo, mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); m.count = 0; m.frustumCulled = false; m.userData.notGround = 1; G.add(m); return m; }
var big = lite ? 0.45 : 1, vc = function (ds) { return new THREE.MeshLambertMaterial({ vertexColors: true, side: ds ? THREE.DoubleSide : THREE.FrontSide }); };
var mound = vmdRockGeo(77, 1);
mound.scale(1, 2.4, 1);
mound.translate(0, 0.9, 0);
VWD.k = {
tuft: inst(vmdTuftGeo(lite ? 5 : 8, 0.55, 0.035, 21), vc(), Math.round(9000 * big)),
tall: inst(vmdTuftGeo(lite ? 6 : 10, 1.2, 0.04, 22), vc(), Math.round(3600 * big)),
moss: inst(vmdTuftGeo(lite ? 5 : 9, 0.16, 0.07, 23), vc(), Math.round(3000 * big)),
flower: inst(vmdFlowerGeo(), vc(true), Math.round(1600 * big)),
stone: inst(vmdRockGeo(43, 1), new THREE.MeshLambertMaterial({ color: 0xFFFFFF }), Math.round(1000 * big)),
palmetto: inst(vrnFrondGeo(lite ? 6 : 9, 1.3, 0.34, 0.35, 0.3), lite ? new THREE.MeshLambertMaterial({ color: 0x6A8A4A, side: THREE.DoubleSide }) : vmtFrondMat(0x6A8A50), Math.round(700 * big)),
shrub: inst(vmtCrownCards(57, 1, 0.6, 1, lite ? 0 : 1), vmtLeafMat(0xFFFFFF, "small"), Math.round(500 * big)),
mound: inst(mound, vmdOwn(vrnSurf("earth", 0xFFFFFF, 2)), Math.round(60 * big))
};
VWD.cx = 1e9;
},
function (cx, cz) {
var K = VWD.k, lite = VRN.lite, RAD = lite ? 40 : 60, CS = lite ? 1.5 : 1.1, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3(), col = new THREE.Color(), T = VRN_TOWN;
for (var k in K)
K[k].count = 0;
function put(mesh, x, y, z, sc, sy, ry, c) { if (mesh.count >= mesh.instanceMatrix.count)
return; e.set(0, ry, 0); q.setFromEuler(e); s.set(sc, sy, sc); p.set(x, y, z); m.compose(p, q, s); mesh.setMatrixAt(mesh.count, m); col.setHex(c); mesh.setColorAt(mesh.count, col); mesh.count++; }
function pick(a, R) { return a[Math.floor(R() * a.length) % a.length]; }
var i0 = Math.floor((cx - RAD) / CS), i1 = Math.ceil((cx + RAD) / CS), j0 = Math.floor((cz - RAD) / CS), j1 = Math.ceil((cz + RAD) / CS);
for (var i = i0; i <= i1; i++)
for (var j = j0; j <= j1; j++) {
var h = ((i * 73856093) ^ (j * 19349663) ^ 0x5bd1e995) >>> 0, R = function () { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return (h % 100000) / 100000; };
R();
var x = (i + R()) * CS, z = (j + R()) * CS, dd = Math.hypot(x - cx, z - cz);
if (dd > RAD)
continue;
if (x > T.x0 - 6 && x < T.x1 + 6 && z > T.z0 - 6 && z < T.z1 + 6)
continue;
if (typeof vmdIsle === "function" && vmdIsle(x, z))
continue;
var y = vrnLand(x, z);
if (y < -0.4)
continue;
var w = vrnWaterAt(x, z);
if (w !== null && w !== undefined)
continue;
if (vrnSolidAt(x, z, y + 0.2))
continue;
var b = vwdBiome(x, z, y), C = VWD_COL[b], r = R(), far = dd / RAD, lush = wFbm(x / 40, z / 40, 9, 2), thin = far > 0.55 && R() < 0.45;
if (b === "beach") {
if (y < 1.2) {
if (r < 0.05)
put(K.stone, x, y - 0.1, z, 0.2 + R() * 0.5, 0.6, R() * 6, 0x4A4642);
continue;
}
if (r < 0.28)
put(K.tuft, x, y, z, 1 + R() * 0.6, 1 + R() * 0.5, R() * 6, pick(C.g, R));
else if (r < 0.31)
put(K.stone, x, y - 0.1, z, 0.2 + R() * 0.4, 0.6, R() * 6, C.s);
continue;
}
if (b === "snow") {
if (r < 0.04)
put(K.stone, x, y - 0.25, z, 0.3 + R() * 1.4, 0.7, R() * 6, C.s);
else if (r < 0.07 && y < 430)
put(K.moss, x, y, z, 1 + R(), 1, R() * 6, pick(C.m, R));
continue;
}
if (b === "sahara") {
if (r < 0.05)
put(K.tuft, x, y, z, 0.8 + R() * 0.5, 0.8, R() * 6, pick(C.g, R));
else if (r < 0.07)
put(K.stone, x, y - 0.12, z, 0.2 + R() * 0.6, 0.6, R() * 6, C.s);
else if (r < 0.072)
put(K.shrub, x, y + 0.1, z, 0.5 + R() * 0.4, 0.6, R() * 6, 0x9AA070);
continue;
}
if (thin)
continue;
if (b === "lava") {
if (r < 0.36)
put(K.moss, x, y, z, 1 + R() * 1.4, 0.8 + R() * 0.8, R() * 6, pick(C.m, R));
else if (r < 0.42)
put(K.stone, x, y - 0.12, z, 0.15 + R() * R() * 0.9, 0.5 + R() * 0.3, R() * 6, C.s);
else if (r < 0.62 + lush * 0.1)
put(K.tuft, x, y - 0.03, z, 0.8 + R() * 0.5, 0.6 + R() * 0.5, R() * 6, pick(C.g, R));
else if (r < 0.64)
put(K.flower, x, y, z, 0.5 + R() * 0.4, 0.4 + R() * 0.3, R() * 6, pick(C.f, R));
continue;
}
if (b === "volcano") {
if (r < 0.22)
put(K.stone, x, y - 0.12, z, 0.25 + R() * R() * 1.4, 0.55 + R() * 0.3, R() * 6, R() < 0.5 ? C.s : 0x4A403A);
else if (r < 0.5)
put(K.tuft, x, y, z, 0.8 + R() * 0.6, 0.7 + R() * 0.5, R() * 6, pick(C.g, R));
else if (r < 0.6 && y < 90)
put(K.moss, x, y, z, 1 + R(), 1, R() * 6, pick(C.m, R));
else if (r < 0.45)
put(K.shrub, x, y + 0.1, z, 0.4 + R() * 0.4, 0.6 + R() * 0.3, R() * 6, 0xB8C860);
else if (r < 0.47)
put(K.flower, x, y, z, 0.9, 0.9, R() * 6, pick(C.f, R));
continue;
}
if (b === "florida") {
if (r < 0.5 + lush * 0.15)
put(K.tuft, x, y - 0.03, z, 1 + R() * 0.7, 0.8 + R() * 0.6, R() * 6, pick(C.g, R));
else if (r < 0.6)
put(K.palmetto, x, y, z, 0.7 + R() * 0.7, 0.6 + R() * 0.5, R() * 6, 0xFFFFFF);
else if (r < 0.63)
put(K.flower, x, y, z, 0.7 + R() * 0.5, 0.7 + R() * 0.6, R() * 6, pick(C.f, R));
else if (r < 0.65)
put(K.stone, x, y - 0.1, z, 0.15 + R() * 0.3, 0.5, R() * 6, C.s);
else if (r > 0.985)
put(K.shrub, x, y + 0.1, z, 0.5 + R() * 0.5, 0.7 + R() * 0.3, R() * 6, 0xB8D098);
continue;
}
if (b === "savanna") {
if (dd < 2.5)
continue;
if (r < 0.58 + lush * 0.2)
put(R() < 0.5 ? K.tall : K.tuft, x, y - 0.05, z, 1 + R() * 0.8, 0.6 + R() * 0.5, R() * 6, pick(C.g, R));
else if (r < 0.62)
put(K.stone, x, y - 0.12, z, 0.2 + R() * 0.6, 0.6, R() * 6, C.s);
else if (r < 0.64)
put(K.flower, x, y, z, 0.7 + R() * 0.5, 0.8 + R() * 0.6, R() * 6, pick(C.f, R));
else if (r > 0.993)
put(K.shrub, x, y + 0.2, z, 0.8 + R() * 0.9, 0.6 + R() * 0.3, R() * 6, 0xC8C890);
else if (r > 0.9915)
put(K.mound, x, y - 0.2, z, 0.8 + R() * 0.8, 0.8 + R() * 0.9, R() * 6, 0xC8946A);
continue;
}
if (r < 0.6 + lush * 0.22)
put(lush > 0.55 && R() < 0.4 ? K.tall : K.tuft, x, y - 0.05, z, 1 + R() * 0.8, 0.8 + R() * 0.7, R() * 6, pick(C.g, R));
else if (r < 0.7)
put(K.moss, x, y, z, 1 + R(), 1, R() * 6, pick(C.m, R));
else if (r < 0.76)
put(K.flower, x, y, z, 0.6 + R() * 0.6, 0.5 + R() * 0.6, R() * 6, pick(C.f, R));
else if (r < 0.79)
put(K.stone, x, y - 0.12, z, 0.15 + R() * 0.6, 0.6, R() * 6, C.s);
else if (r > 0.985)
put(K.shrub, x, y + 0.1, z, 0.4 + R() * 0.5, 0.7 + R() * 0.4, R() * 6, b === "afhigh" ? 0xA8C890 : 0xB8C8A0);
}
for (var k2 in K) {
K[k2].instanceMatrix.needsUpdate = true;
K[k2].instanceColor.needsUpdate = true;
}
VWD.cx = cx;
VWD.cz = cz;
},
function (dt) {
if (!VRN.built || !VRN.G)
return;
var L = worldLocal(), I = VRN.insideOf, T = VRN_TOWN;
var home = L.x > VRN_BOUND.x0 - 200 && L.x < VRN_AFR.x1 + 300 && L.z > VRN_BOUND.z0 - 200 && L.z < VRN_BOUND.z1 + 200;
var on = !I && home && !(typeof vmdIsle === "function" && vmdIsle(L.x, L.z));
if (!VWD.G || VWD.G.parent !== VRN.G) {
if (!on)
return;
vwdBuild();
}
VWD.G.visible = on;
if (!on)
return;
VWD.t += dt;
if (VWD.t < 0.4)
return;
VWD.t = 0;
if (Math.hypot(L.x - VWD.cx, L.z - VWD.cz) > (VRN.lite ? 16 : 26))
vwdLay(L.x, L.z);
},
function (D) {
var T = VRN_TOWN, lite = VRN.lite, R = wRand(1870), y0 = T.y, spots = [];
for (var k in VRN_SPOTS)
spots.push(VRN_SPOTS[k]);
function clearOfSpots(x, z) { for (var i = 0; i < spots.length; i++)
if (Math.hypot(x - spots[i].x, z - spots[i].z) < 16)
return false; return true; }
var trees = [], SP = lite ? 26 : 18, max = lite ? 300 : 950;
for (var gx = T.x0 + 12; gx < T.x1 - 12; gx += SP)
for (var gz = T.z0 + 12; gz < T.z1 - 12; gz += SP) {
var x = gx + (R() - 0.5) * 3, z = gz + (R() - 0.5) * 3, y = vrnLand(x, z);
if (Math.abs(y - y0) > 0.6)
continue;
if (!clearOfSpots(x, z))
continue;
if (!vrnSwFree(x, z, y, 3.6))
continue;
trees.push([x, y, z, 0.85 + R() * 0.35, R() * 6]);
}
if (trees.length > max) {
var keep = [], stp = trees.length / max;
for (var ti = 0; ti < max; ti++)
keep.push(trees[Math.floor(ti * stp)]);
trees = keep;
}
if (trees.length) {
var trunkG = vrnTrunkGeo(0.32, 0.2, 6.5, 0.3, lite ? 5 : 7), crownG = vmtCrownCards(81, 3.6, 3.0, 3.6, lite ? 0 : 1);
crownG.translate(0, 8.2, 0);
var bark = new THREE.MeshLambertMaterial({ color: 0xB8AA98, map: vrnTex("bark", 1.2) }), leaf = vmtLeafMat(0x9AC07A, "broad");
var tm = new THREE.InstancedMesh(trunkG, bark, trees.length), cm = new THREE.InstancedMesh(crownG, leaf, trees.length), M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sv = new THREE.Vector3(), pv = new THREE.Vector3();
trees.forEach(function (t, i) { e.set(0, t[4], 0); q.setFromEuler(e); sv.setScalar(t[3]); pv.set(t[0], t[1], t[2]); M4.compose(pv, q, sv); tm.setMatrixAt(i, M4); cm.setMatrixAt(i, M4); vrnSolid({ x: t[0], z: t[2], r: 0.45, h: 6, b: t[1] }); });
tm.userData.keep = cm.userData.keep = 1;
D.add(tm);
D.add(cm);
var grate = vrnMetal(0x2A2E30);
trees.forEach(function (t, i) {
var x = t[0], y = t[1], z = t[2];
var gr = new THREE.Mesh(new THREE.RingGeometry(0.5, 1.3, lite ? 8 : 14), grate);
gr.rotation.x = -Math.PI / 2;
gr.position.set(x, y + 0.03, z);
D.add(gr);
if (i % 3 === 0) {
var bx = x + Math.cos(t[4]) * 2.2, bz = z + Math.sin(t[4]) * 2.2;
if (vrnSwFree(bx, bz, y, 1.2))
vrnSwBench(D, bx, bz, y, t[4] + Math.PI / 2);
}
else if (i % 7 === 1) {
var cx2 = x + 2.6, cz2 = z;
if (vrnSwFree(cx2, cz2, y, 1.0))
vwdColumn(D, cx2, y, cz2, i);
}
else if (i % 5 === 2) {
var lx = x - 2.4, lz = z;
if (vrnSwFree(lx, lz, y, 0.6))
vrnLamp(D, lx, y, lz);
}
});
}
var beds = [], SB = lite ? 70 : 52;
for (var bx = T.x0 + 30; bx < T.x1 - 30; bx += SB)
for (var bz = T.z0 + 30; bz < T.z1 - 30; bz += SB) {
var x3 = bx + (R() - 0.5) * 8, z3 = bz + (R() - 0.5) * 8, y3 = vrnLand(x3, z3);
if (Math.abs(y3 - y0) > 0.6 || !clearOfSpots(x3, z3) || !vrnSwFree(x3, z3, y3, 7.5))
continue;
beds.push([x3, y3, z3, 2.6 + R() * 1.6]);
}
if (beds.length) {
var kerb = vrnSurf("stone", 0xC8C0B0, 1.2), soil = vrnC(0x4A3A2A), flw = [], hedge = [];
beds.forEach(function (b, i) {
var x = b[0], y = b[1], z = b[2], r = b[3];
var k = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.25, r + 0.3, 0.4, lite ? 16 : 28, 1, true), kerb);
k.position.set(x, y + 0.2, z);
D.add(k);
wCyl(r + 0.25, r + 0.25, 0.06, kerb, x, y + 0.39, z, D, lite ? 16 : 28);
wCyl(r, r, 0.08, soil, x, y + 0.42, z, D, lite ? 16 : 28);
var n = Math.round(r * r * (lite ? 6 : 12));
for (var f = 0; f < n; f++) {
var a = R() * Math.PI * 2, d = Math.sqrt(R()) * (r - 0.3);
flw.push([x + Math.cos(a) * d, y + 0.44, z + Math.sin(a) * d, i]);
}
hedge.push([x, y + 0.9, z]);
vrnSolid({ x: x, z: z, r: r + 0.3, h: 0.45, b: y });
if (i % 3 === 1 && vrnSwFree(x + r + 3, z, y, 1.4))
vwdKiosk(D, x + r + 3, y, z, i);
});
var fm = new THREE.InstancedMesh(vmdFlowerGeo(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), flw.length);
fm.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(flw.length * 3).fill(1), 3);
var M5 = new THREE.Matrix4(), q5 = new THREE.Quaternion(), e5 = new THREE.Euler(), s5 = new THREE.Vector3(), p5 = new THREE.Vector3(), c5 = new THREE.Color(), bc = [[0xD8402A, 0xF0D040], [0xE890C0, 0xF4F0E8], [0x6A7AE0, 0xF0A030], [0xC8342A, 0xF4F0E8]];
flw.forEach(function (f, i) { e5.set(0, R() * 6, 0); q5.setFromEuler(e5); s5.setScalar(0.9 + R() * 0.6); p5.set(f[0], f[1], f[2]); M5.compose(p5, q5, s5); fm.setMatrixAt(i, M5); c5.setHex(bc[f[3] % 4][R() < 0.7 ? 0 : 1]); fm.setColorAt(i, c5); });
fm.userData.keep = 1;
D.add(fm);
var hm = new THREE.InstancedMesh(vmtCrownCards(91, 0.9, 0.7, 0.9, 0), vmtLeafMat(0x7AA060, "small"), hedge.length);
hedge.forEach(function (h, i) { p5.set(h[0], h[1], h[2]); q5.identity(); s5.setScalar(1); M5.compose(p5, q5, s5); hm.setMatrixAt(i, M5); });
hm.userData.keep = 1;
D.add(hm);
var nf = lite ? Math.min(10, beds.length) : Math.min(30, beds.length * 2);
for (var pf = 0; pf < nf; pf++) {
var b2 = beds[pf % beds.length], a2 = R() * Math.PI * 2, fx = b2[0] + Math.cos(a2) * (b2[3] + 2.5), fz = b2[2] + Math.sin(a2) * (b2[3] + 2.5);
if (vrnSwFree(fx, fz, b2[1], 0.8))
vrnFolk(D, 2000 + pf, fx, fz, { y: b2[1], r: 10 });
}
}
var F = { x: -60, z: -78 }, fy = vrnLand(F.x, F.z);
if (vrnSwFree(F.x, F.z, fy, 7)) {
vwdFountain(D, F.x, fy, F.z);
for (var fb = 0; fb < 6; fb++) {
var fa = fb / 6 * Math.PI * 2 + 0.26, fx2 = F.x + Math.cos(fa) * 10, fz2 = F.z + Math.sin(fa) * 10;
if (vrnSwFree(fx2, fz2, fy, 1.2))
vrnSwBench(D, fx2, fz2, fy, -fa + Math.PI / 2);
}
for (var fl2 = 0; fl2 < 4; fl2++) {
var la = fl2 / 4 * Math.PI * 2 + Math.PI / 4, lx2 = F.x + Math.cos(la) * 13, lz2 = F.z + Math.sin(la) * 13;
if (vrnSwFree(lx2, lz2, fy, 0.6))
vrnLamp(D, lx2, fy, lz2);
var ba = la + Math.PI / 4, bx2 = F.x + Math.cos(ba) * 19, bz2 = F.z + Math.sin(ba) * 19;
if (vrnSwFree(bx2, bz2, fy, 4.2))
vwdBed(D, bx2, fy, bz2, 3.2, fl2);
}
for (var fp = 0; fp < (lite ? 3 : 7); fp++) {
var pa = fp / 7 * Math.PI * 2, px = F.x + Math.cos(pa) * 7.4, pz = F.z + Math.sin(pa) * 7.4;
if (vrnSwFree(px, pz, fy, 0.7))
vrnFolk(D, 2100 + fp, px, pz, { y: fy, r: 6 });
}
}
var C = [[-40, -40], [160, -110], [-300, 10], [460, -150], [620, 10], [-150, -300], [300, -330], [-700, -120], [880, 60], [40, -250]];
C.forEach(function (c, i) {
var y = vrnLand(c[0], c[1]);
if (Math.abs(y - y0) > 0.8)
return;
vrnSwScatter(D, { y: y }, c[0], c[1], 5, 34, ["stall", "bench", "barrels", "crates", "cart", "bay", "stall", "bench"], 1880 + i, lite ? 4 : 7);
});
var B = VRN_SPOTS.field, by = vrnLand(B.x, B.z);
vrnSwScatter(D, { y: by }, B.x, B.z, 22, 60, ["barrels", "crates", "cart", "barrels", "bench", "crates", "barrels", "cart"], 1890, lite ? 8 : 16);
},
function (D, x, y, z, seed) {
var g = new THREE.Group();
g.position.set(x, y, z);
D.add(g);
var green = vrnC(0x2A4A3A), R = wRand(seed * 31 + 5);
wCyl(0.55, 0.6, 0.4, green, 0, 0.2, 0, g, 14);
wCyl(0.5, 0.5, 2.6, vrnC(0xE8DCC0), 0, 1.7, 0, g, 14);
var pc = [0xC8342A, 0xE8B83A, 0x2A5A9A, 0xF0E8D0, 0x3A7A4A];
for (var i = 0; i < 6; i++) {
var a = i / 6 * Math.PI * 2 + R() * 0.3, p = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.8 + R() * 0.5), vrnC(pc[(i + seed) % pc.length]));
p.position.set(Math.cos(a) * 0.51, 1.5 + R() * 0.6, Math.sin(a) * 0.51);
p.rotation.y = Math.PI / 2 - a;
g.add(p);
}
wCyl(0.6, 0.56, 0.2, green, 0, 3.1, 0, g, 14);
var dm = new THREE.Mesh(new THREE.SphereGeometry(0.56, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), green);
dm.position.y = 3.2;
g.add(dm);
wCyl(0.05, 0.05, 0.4, green, 0, 3.9, 0, g, 6);
vrnSolid({ x: x, z: z, r: 0.65, h: 3.5, b: y });
},
function (D, x, y, z, r, seed) {
var kerb = vrnSurf("stone", 0xC8C0B0, 1.2), R = wRand(seed * 41 + 9);
var k = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.25, r + 0.3, 0.4, 24, 1, true), kerb);
k.position.set(x, y + 0.2, z);
D.add(k);
wCyl(r + 0.25, r + 0.25, 0.06, kerb, x, y + 0.39, z, D, 24);
wCyl(r, r, 0.08, vrnC(0x4A3A2A), x, y + 0.42, z, D, 24);
var n = Math.round(r * r * (VRN.lite ? 6 : 12)), fm = new THREE.InstancedMesh(vmdFlowerGeo(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), n);
fm.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3);
var M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sv = new THREE.Vector3(), pv = new THREE.Vector3(), c = new THREE.Color(), cols = [[0xD8402A, 0xF0D040], [0xE890C0, 0xF4F0E8], [0x6A7AE0, 0xF0A030], [0xC8342A, 0xF4F0E8]][seed % 4];
for (var i = 0; i < n; i++) {
var a = R() * Math.PI * 2, d = Math.sqrt(R()) * (r - 0.3);
e.set(0, R() * 6, 0);
q.setFromEuler(e);
sv.setScalar(0.9 + R() * 0.6);
pv.set(x + Math.cos(a) * d, y + 0.44, z + Math.sin(a) * d);
M.compose(pv, q, sv);
fm.setMatrixAt(i, M);
c.setHex(cols[R() < 0.7 ? 0 : 1]);
fm.setColorAt(i, c);
}
fm.userData.keep = 1;
D.add(fm);
vrnSolid({ x: x, z: z, r: r + 0.3, h: 0.45, b: y });
},
function (D, x, y, z, seed) {
var g = new THREE.Group();
g.position.set(x, y, z);
D.add(g);
var green = vrnC(0x2A4A3A), R = wRand(seed * 17 + 3);
wCyl(1.0, 1.0, 2.2, vrnC(0xE8DCC0), 0, 1.1, 0, g, 6);
wCyl(1.05, 1.05, 0.15, green, 0, 0.08, 0, g, 6);
var pc = [0xC8342A, 0xE8B83A, 0x2A5A9A, 0xF0E8D0];
for (var i = 0; i < 6; i++) {
var a = i / 6 * Math.PI * 2 + Math.PI / 6, p = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.9), vrnC(pc[(i + seed) % 4]));
p.position.set(Math.cos(a) * 0.88, 1.4, Math.sin(a) * 0.88);
p.rotation.y = Math.PI / 2 - a;
g.add(p);
}
wBox(1.2, 0.08, 0.5, vrnC(0x6A4A32), 0, 1.0, 0.95, g);
for (var n = 0; n < 5; n++)
wBox(0.3, 0.03, 0.4, vrnC(0xF0ECE0), -0.45 + n * 0.22, 1.06 + n * 0.005, 0.95, g);
var rf = new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.9, 6), green);
rf.position.y = 2.65;
g.add(rf);
var fn = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), vrnMetal(0xC8A040));
fn.position.y = 3.15;
g.add(fn);
vrnSolid({ x: x, z: z, r: 1.1, h: 2.6, b: y });
},
function (D, x, y, z) {
var st = vrnSurf("stone", 0xD8D0C0, 1.4), wa = new THREE.MeshPhongMaterial({ color: 0x4A7A8A, shininess: 80, specular: 0x99AABB, transparent: true, opacity: 0.85 });
wCyl(6, 6.2, 0.8, st, x, y + 0.4, z, D, 32);
var w = new THREE.Mesh(new THREE.CircleGeometry(5.6, 32), wa);
w.rotation.x = -Math.PI / 2;
w.position.set(x, y + 0.7, z);
D.add(w);
wCyl(0.6, 0.9, 2.6, st, x, y + 1.3, z, D, 16);
wCyl(2.6, 1.0, 0.6, st, x, y + 2.8, z, D, 24);
var w2 = new THREE.Mesh(new THREE.CircleGeometry(2.4, 24), wa);
w2.rotation.x = -Math.PI / 2;
w2.position.set(x, y + 3.08, z);
D.add(w2);
wCyl(0.3, 0.45, 1.6, st, x, y + 3.9, z, D, 12);
wCyl(1.2, 0.5, 0.4, st, x, y + 4.8, z, D, 18);
var fall = new THREE.MeshBasicMaterial({ color: 0xD8ECF4, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
var c1 = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 2.55, 2.0, 24, 1, true), fall);
c1.position.set(x, y + 3.9, z);
D.add(c1);
var c2 = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 5.5, 2.2, 32, 1, true), fall);
c2.position.set(x, y + 1.8, z);
c2.scale.set(1, 1, 1);
D.add(c2);
vrnSolid({ x: x, z: z, r: 6.3, h: 1, b: y });
},
function (D) {
var V = VRN_SNF.village, cx = V.x + 30, cz = V.z + 40, y = vrnLand(V.x, V.z), lite = VRN.lite;
var frame = vrnC(0xF4F2EC), pane = vrnC(0x22303A, { shine: 60, spec: 0x8899AA }), red = vrnC(0x8A2A22), wood = vrnSurf("wood", 0x6A4A32, 1);
for (var s = -1; s <= 1; s += 2)
for (var w = 0; w < 3; w++) {
var wz = cz - 3.6 + w * 3.6, wx = cx + s * 3.53;
wBox(0.06, 1.5, 0.9, frame, wx, y + 2.1, wz, D);
wBox(0.08, 1.3, 0.7, pane, wx + s * 0.01, y + 2.1, wz, D);
}
wBox(1.5, 2.4, 0.08, wood, cx, y + 1.2, cz + 6.04, D);
wBox(1.8, 0.12, 0.1, frame, cx, y + 2.46, cz + 6.05, D);
var rw = new THREE.Mesh(new THREE.CircleGeometry(0.55, 18), pane);
rw.scale.setScalar(0.6);
rw.position.set(cx, y + 3.25, cz + 6.06);
D.add(rw);
vrnBoxM(1.7, 2.8, 1.7, vrnC(0xE8E4DA), cx, y + 5.8, cz + 4.6, D);
for (var b = 0; b < 4; b++) {
var a = b * Math.PI / 2;
wBox(0.5, 0.8, 0.05, vrnC(0x1A1A1A), cx + Math.sin(a) * 0.86, y + 7.1, cz + 4.6 + Math.cos(a) * 0.86, D).rotation.y = a;
}
var pr = new THREE.Mesh(new THREE.ConeGeometry(1.4, 2.0, 4), red);
pr.rotation.y = Math.PI / 4;
pr.position.set(cx, y + 8.7, cz + 4.6);
D.add(pr);
wBox(0.08, 0.9, 0.08, vrnMetal(0x3A3A3A), cx, y + 10.1, cz + 4.6, D);
wBox(0.5, 0.08, 0.08, vrnMetal(0x3A3A3A), cx, y + 10.3, cz + 4.6, D);
var dike = vrnSurf("stone", 0x6A6658, 1.5), cap = vrnSurf("stone", 0x5A5A50, 1.2), HW = 10, HD = 14;
[[0, -HD, HW * 2, 0], [-HW, 0, 0, HD * 2], [HW, 0, 0, HD * 2], [-HW / 2 - 1.2, HD, HW - 2.4, 0], [HW / 2 + 1.2, HD, HW - 2.4, 0]].forEach(function (s2) {
var lx = s2[2] || 0.9, lz = s2[3] || 0.9, wx2 = cx + s2[0], wz2 = cz + s2[1], gy = vrnLand(wx2, wz2);
vrnBoxM(lx, 0.7, lz, dike, wx2, gy + 0.3, wz2, D);
vrnBoxM(lx + 0.1, 0.16, lz + 0.1, cap, wx2, gy + 0.72, wz2, D);
vrnSolid({ x: wx2, z: wz2, hw: lx / 2, hd: lz / 2, h: 0.9, b: gy });
});
var R = wRand(1864);
for (var c = 0; c < (lite ? 5 : 11); c++) {
var gx = cx + (R() < 0.5 ? -1 : 1) * (5 + R() * 3.5), gz = cz - 12 + R() * 22, gy2 = vrnLand(gx, gz);
wBox(0.08, 0.9, 0.08, wood, gx, gy2 + 0.45, gz, D);
wBox(0.5, 0.08, 0.08, wood, gx, gy2 + 0.65, gz, D);
}
var houses = [];
D.traverse(function (o) { if (o.isMesh && o.material && !o.material.map && o.material.color && o.material.color.getHex() === 0x5A7A3A && o.geometry && o.geometry.type !== "BoxGeometry") {
o.material = vrnSurf("grass", 0x7A9A50, 2);
if (o.parent && o.parent !== D)
houses.push(o.parent);
} });
var paints = [0xF0ECE2, 0x8A2A22, 0x2A2A2A, 0xE8E0C8], tri = new THREE.Shape();
tri.moveTo(-3.1, 0);
tri.lineTo(3.1, 0);
tri.lineTo(0, 2.5);
tri.lineTo(-3.1, 0);
var triG = new THREE.ShapeGeometry(tri);
houses.forEach(function (hs, i) {
var pm = vrnC(paints[i % paints.length], { ds: true }), trim = vrnC(i % paints.length === 0 ? 0x8A2A22 : 0xF4F2EC);
wBox(5.9, 2.3, 0.08, pm, 0, 1.15, 4.52, hs);
var gb = new THREE.Mesh(triG, pm);
gb.position.set(0, 2.35, 4.53);
hs.add(gb);
for (var bd = -2; bd <= 2; bd++)
wBox(0.05, 2.3 + (2 - Math.abs(bd)) * 0.9, 0.04, trim, bd * 1.3, 1.15 + (2 - Math.abs(bd)) * 0.45, 4.58, hs);
[-1.9, 1.9].forEach(function (wx) { wBox(0.9, 0.8, 0.06, trim, wx, 1.55, 4.58, hs); wBox(0.7, 0.6, 0.07, pane, wx, 1.55, 4.6, hs); });
});
}
];
});
