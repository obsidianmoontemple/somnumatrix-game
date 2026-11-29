/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(524, function () {
"use strict";
return [
function (G) {
if (typeof swkTree !== "function")
return;
var W = WORLDS.northpole, gr = function (x, z) { try {
return W.ground ? (W.ground(x, z, 0.5) || 0) : 0;
}
catch (e) {
return 0;
} };
var D = new THREE.Group();
D.name = "npd-dress";
G.add(D);
var snow = swkM(0xE8EEF4, "snow"), fir = 0x2E5A3A;
function firs(x, z, n, s) {
for (var i = 0; i < n; i++) {
if (!swkKeep(i))
continue;
var r = swkR(Math.round(x * 7 + z * 3) + i), tx = x + (r() - 0.5) * 10, tz = z + (r() - 0.5) * 10, sc = (s || 0.8) * (0.7 + r() * 0.5);
var T = swkTree(D, tx, tz, { kind: "conifer", s: sc, c: fir, y: gr(tx, tz) });
var cap = swkMesh(T, new THREE.ConeGeometry(1.2 * sc * 1.4, 1.6 * sc, 9), snow, 0, 9 * sc * 0.3 + 3 * 9 * sc * 0.17 + 0.6, 0);
}
}
function lantern(x, z) { swkLamp(D, x, z, { h: 3.4, y: gr(x, z), post: 0x1E1A18, c: 0xFFD898 }); }
function sledge(x, z, ry) {
var S = swkAt(D, x, gr(x, z), z, ry), w = swkM(0x8A2A22, "wood");
swkBox(S, 1.0, 0.12, 2.0, w, 0, 0.45, 0);
[-0.45, 0.45].forEach(function (e) { swkBox(S, 0.06, 0.06, 2.3, swkM(0x8A8A8A, "metal"), e, 0.08, 0.05); swkBox(S, 0.06, 0.4, 0.06, w, e, 0.25, -0.7); swkBox(S, 0.06, 0.4, 0.06, w, e, 0.25, 0.7); });
for (var p = 0; p < 3; p++)
swkBox(S, 0.42, 0.32, 0.42, swkM([0xC83A3A, 0x2A6A3A, 0xE8C040][p]), -0.2 + p * 0.2, 0.67 + (p === 1 ? 0.3 : 0), -0.4 + p * 0.4);
return S;
}
function snowman(x, z) {
var M = swkAt(D, x, gr(x, z), z, swkR(x | 0)() * 6);
swkBall(M, 0.55, snow, 0, 0.5, 0, 2);
swkBall(M, 0.4, snow, 0, 1.25, 0, 2);
swkBall(M, 0.28, snow, 0, 1.8, 0, 2);
swkMesh(M, new THREE.ConeGeometry(0.05, 0.3, 6), swkM(0xE86A1A), 0, 1.8, 0.38).rotation.x = Math.PI / 2;
swkCyl(M, 0.2, 0.2, 0.3, swkM(0x1A1A1A), 0, 2.15, 0, 10);
}
function parcels(x, z) { var P = swkAt(D, x, gr(x, z), z, 0.3); [[0, 0, 0.8, 0xC83A3A], [0.7, 0, 0.6, 0x2A6A3A], [0.3, 0.65, 0.5, 0xE8C040], [-0.6, 0.1, 0.5, 0x3A5AA8]].forEach(function (q) { swkBox(P, q[2], q[2] * 0.8, q[2], swkM(q[3]), q[0], (q[1] > 0 ? 0.64 : 0) + q[2] * 0.4, q[1] > 0 ? 0 : 0.1 * q[0]); swkBox(P, q[2] + 0.02, 0.06, 0.1, swkM(0xF0E8D0), q[0], (q[1] > 0 ? 0.64 : 0) + q[2] * 0.8, q[1] > 0 ? 0 : 0.1 * q[0]); }); }
firs(-150, 20, 6, 0.9);
firs(-170, 70, 5, 0.8);
firs(-120, 95, 4, 0.7);
[[-90, 45], [-120, 45], [-150, 45], [-120, 70]].forEach(function (p) { lantern(p[0], p[1]); });
swkBench(D, -105, 52, Math.PI, gr(-105, 52));
swkBench(D, -135, 52, Math.PI, gr(-135, 52));
snowman(-140, 62);
sledge(-128, 30, 0.6);
parcels(-82, 118);
var Wp = swkAt(D, -160, gr(-160, 48), 48, Math.PI / 2);
swkBox(Wp, 4, 0.1, 2, swkM(0x5A3A22, "wood"), 0, 2.2, 0);
[-1.9, 1.9].forEach(function (e) { swkBox(Wp, 0.12, 2.2, 0.12, swkM(0x5A3A22, "wood"), e, 1.1, -0.9); swkBox(Wp, 0.12, 2.2, 0.12, swkM(0x5A3A22, "wood"), e, 1.1, 0.9); });
swkBox(Wp, 4, 0.12, 2.1, snow, 0, 2.31, 0);
for (var l = 0; l < (swkLite() ? 6 : 14); l++) {
var lg = swkCyl(Wp, 0.16, 0.16, 1.6, swkM(0x7A5A3A, "bark"), -1.6 + (l % 7) * 0.5, 0.18 + Math.floor(l / 7) * 0.32, 0, 8);
lg.rotation.x = Math.PI / 2;
}
var bx = -35, bz = 165;
[[-18, -6], [-16, -3], [-18, -0.5]].forEach(function (p, i) { var H = swkAt(D, bx + p[0], gr(bx + p[0], bz + p[1]), bz + p[1], i * 0.3); swkBox(H, 1.2, 0.6, 0.8, swkM(0xC8A858, "thatch"), 0, 0.3 + (i === 1 ? 0.6 : 0), 0); });
var Tr = swkAt(D, bx - 14, gr(bx - 14, bz - 12), bz - 12, 0.2);
swkBox(Tr, 2.4, 0.5, 0.7, swkM(0x6A4A2E, "wood"), 0, 0.25, 0);
swkBox(Tr, 2.2, 0.06, 0.5, swkM(0x8A9A6A, "foliage"), 0, 0.48, 0);
sledge(bx + 16, bz - 14, -0.4);
lantern(bx - 20, bz - 16);
lantern(bx + 18, bz - 18);
firs(bx + 28, bz + 4, 4, 0.8);
var ox = 20, oz = -115;
for (var s = 0; s < (swkLite() ? 3 : 6); s++) {
var Sk = swkAt(D, ox - 6 + s * 0.8, gr(ox - 6, oz + 16), oz + 16 + (s % 2) * 0.6, s);
var b = swkBall(Sk, 0.4, swkM(0xA89878, "plaster"), 0, 0.38, 0, 1);
b.scale.set(1, 1.1, 0.8);
}
var Pb = swkAt(D, ox + 8, gr(ox + 8, oz + 16), oz + 16, 0);
swkCyl(Pb, 0.35, 0.35, 1.5, swkM(0xB82A22, "metal"), 0, 0.75, 0, 14);
swkBall(Pb, 0.36, swkM(0xB82A22, "metal"), 0, 1.5, 0, 1).scale.y = 0.5;
swkBox(Pb, 0.4, 0.06, 0.05, swkM(0x1A1A1A), 0, 1.2, 0.34);
lantern(ox - 12, oz + 18);
lantern(ox + 14, oz + 18);
swkBench(D, ox + 2, oz + 22, Math.PI, gr(ox + 2, oz + 22));
parcels(ox - 14, oz + 10);
snowman(ox + 24, oz + 26);
firs(ox - 30, oz + 20, 4, 0.8);
var L = [], elf = { top: 0x2A6A3A, bottom: 0xC83A3A, hat: "hood", hatColor: 0xC83A3A };
[[-120, 58, 0, 1], [-140, 36, 2, 1], [-95, 100, 1, 0], [-50, 145, 3, 1], [ox - 4, oz + 19, 2, 1], [ox + 6, oz + 20, -1, 1], [ox, oz + 26, 0, 0], [-160, 60, 1, 0], [-30, 120, 2, 1], [60, 40, 3, 1]].forEach(function (p, i) {
L.push([p[0], p[1], p[2], p[3] ? "elf" : "", { walk: i % 3 === 0 ? 0 : 6, child: !!p[3], look: p[3] ? elf : { top: 0x8A2A2A, layer: "coat", layerColor: 0x5A3A2A, hat: "cap", hatColor: 0xE8E0D0 } }]);
});
swkPeople(D, "npd", L, gr);
},
function (x, z) {
if (Math.hypot(x, z - 18) < 46)
return true;
if (x > 178 && z > -230 && z < 270)
return true;
if (x > -205 && x < -128 && z > -48 && z < 98)
return true;
if (z < -162)
return true;
if (Math.hypot(x, z) > 445)
return true;
for (var i = 0; i < NP_SITES.length; i++) {
var q = NP_SITES[i];
if (Math.hypot(x - q[0], z - q[1]) < q[2] + 3)
return true;
}
return false;
},
function (x, z, r, lanes) {
if (npvZone(x, z))
return false;
var N = NPV.N, O = NPV.occ, i0 = Math.max(0, npvCell(x - r)), i1 = Math.min(N - 1, npvCell(x + r)), j0 = Math.max(0, npvCell(z - r)), j1 = Math.min(N - 1, npvCell(z + r));
for (var i = i0; i <= i1; i++)
for (var j = j0; j <= j1; j++) {
var o = O[j * N + i];
if (o === 1 || (o === 2 && lanes !== false))
return false;
}
return true;
},
function (G) {
NPV.occ = new Uint8Array(NPV.N * NPV.N);
var b = new THREE.Box3(), v = new THREE.Vector3(), M = new THREE.Matrix4(), bx = G.position.x;
G.updateMatrixWorld(true);
G.traverse(function (m) {
if (!m.isMesh || m === NP.ground || !m.geometry)
return;
if (m.isInstancedMesh) {
for (var i = 0; i < m.count; i++) {
m.getMatrixAt(i, M);
v.setFromMatrixPosition(M).applyMatrix4(m.matrixWorld);
if (v.y > 6)
continue;
npvMark(v.x - bx - 2.5, v.z - 2.5, v.x - bx + 2.5, v.z + 2.5, 1);
}
return;
}
if (!m.geometry.boundingBox)
m.geometry.computeBoundingBox();
if (!m.geometry.boundingBox)
return;
b.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);
if (b.min.y > 6 || b.max.x - b.min.x > 70 || b.max.z - b.min.z > 70)
return;
npvMark(b.min.x - bx - 1.5, b.min.z - 1.5, b.max.x - bx + 1.5, b.max.z + 1.5, 1);
});
NP.solids.forEach(function (s) { var r = s.r || Math.max(s.hw || 0, s.hd || 0) || 1; npvMark(s.x - r - 1, s.z - r - 1, s.x + r + 1, s.z + r + 1, 1); });
},
function (geo, c1, up, snowC) {
geo = geo.index ? geo.toNonIndexed() : geo;
geo.computeVertexNormals();
var n = geo.attributes.normal, P = geo.attributes.position, col = new Float32Array(P.count * 3), a = new THREE.Color(c1), s = new THREE.Color(snowC || 0xF2F6FC), t = new THREE.Color();
for (var i = 0; i < P.count; i++) {
var k = n.getY(i) > up ? 1 : 0;
t.copy(k ? s : a);
var j = 0.92 + ((i * 7919) % 100) / 100 * 0.16;
col[i * 3] = t.r * j;
col[i * 3 + 1] = t.g * j;
col[i * 3 + 2] = t.b * j;
}
geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
return geo;
},
function (geo, amt, seed) {
var r = swkR(seed || 7), P = geo.attributes.position, seen = {};
for (var i = 0; i < P.count; i++) {
var k = P.getX(i).toFixed(3) + "," + P.getY(i).toFixed(3) + "," + P.getZ(i).toFixed(3);
if (!seen[k])
seen[k] = [(r() - 0.5) * amt, (r() - 0.5) * amt, (r() - 0.5) * amt];
var d = seen[k];
P.setXYZ(i, P.getX(i) + d[0], P.getY(i) + d[1], P.getZ(i) + d[2]);
}
return geo;
},
function (g) {
var R = npvLite() ? 3 : 6, S = npvLite() ? 12 : 24, pos = [], idx = [];
for (var ri = 0; ri <= R; ri++) {
var rr = ri / R;
for (var si = 0; si < S; si++) {
var a = si / S * Math.PI * 2, x = Math.cos(a) * rr, z = Math.sin(a) * rr, q = rr * rr;
pos.push(x, Math.pow(1 - q, 2) * (1 + 0.12 * Math.sin(a * 3 + ri)), z);
}
}
for (var ri2 = 0; ri2 < R; ri2++)
for (var si2 = 0; si2 < S; si2++) {
var a0 = ri2 * S + si2, a1 = ri2 * S + (si2 + 1) % S, b0 = a0 + S, b1 = a1 + S;
idx.push(a0, a1, b0, a1, b1, b0);
}
var G = new THREE.BufferGeometry();
G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
G.setIndex(idx);
var uv = new Float32Array(pos.length / 3 * 2);
for (var u = 0; u < pos.length / 3; u++) {
uv[u * 2] = pos[u * 3];
uv[u * 2 + 1] = pos[u * 3 + 2];
}
G.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
return G;
},
function (G, drifts, fence) {
var lanes = NPV_LANES.concat([{ w: 3.6, p: npvRing(112, 0, 10, 72), ring: 1 }]);
var pos = [], col = [], idx = [], vi = 0, base = new THREE.Color(0xD2DAE6), rut = new THREE.Color(0xBCC6D4), r = swkR(911), lite = npvLite();
function quad(a, b, c, d, C1, C2) { [a, b, c, d].forEach(function (p, k) { pos.push(p[0], p[1], p[2]); var C = k < 2 ? C1 : C2; col.push(C.r, C.g, C.b); }); idx.push(vi, vi + 1, vi + 2, vi + 1, vi + 3, vi + 2); vi += 4; }
lanes.forEach(function (L, li) {
var pts = [];
for (var s = 0; s < L.p.length - 1; s++) {
var a = L.p[s], b = L.p[s + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(d / 2));
for (var k = 0; k < n; k++) {
var t = k / n;
pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
}
}
pts.push(L.p[L.p.length - 1]);
var ok = pts.map(function (p) { return !(npvCell(p[0]) < 0) && NPV.occ[npvCell(p[1]) * NPV.N + npvCell(p[0])] !== 1 && !(L.ring && npvZone(p[0], p[1]) && Math.hypot(p[0], p[1] - 18) >= 46); });
for (var i = 0; i < pts.length - 1; i++) {
if (!ok[i] || !ok[i + 1])
continue;
var p = pts[i], q = pts[i + 1], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l, hw = L.w / 2;
function V(pt, o) { var x = pt[0] + nx * o, z = pt[1] + nz * o; return [x, npHeight(x, z) + 0.05, z]; }
var C1 = base.clone().offsetHSL(0, 0, (r() - 0.5) * 0.03), C2 = base.clone().offsetHSL(0, 0, (r() - 0.5) * 0.03);
quad(V(p, -hw), V(p, -0.75), V(q, -hw), V(q, -0.75), C1, C2);
quad(V(p, -0.75), V(p, -0.55), V(q, -0.75), V(q, -0.55), rut, rut);
quad(V(p, -0.55), V(p, 0.55), V(q, -0.55), V(q, 0.55), C1, C2);
quad(V(p, 0.55), V(p, 0.75), V(q, 0.55), V(q, 0.75), rut, rut);
quad(V(p, 0.75), V(p, hw), V(q, 0.75), V(q, hw), C1, C2);
npvMark(Math.min(p[0], q[0]) - hw - 0.5, Math.min(p[1], q[1]) - hw - 0.5, Math.max(p[0], q[0]) + hw + 0.5, Math.max(p[1], q[1]) + hw + 0.5, 2);
if (i % (lite ? 3 : 2) === 0)
[-1, 1].forEach(function (sd) {
if (r() < 0.25)
return;
var o = sd * (hw + 0.9 + r() * 0.4), x = p[0] + nx * o, z = p[1] + nz * o;
drifts.push({ x: x, y: npHeight(x, z) - 0.04, z: z, ry: Math.atan2(dx, dz) + (r() - 0.5) * 0.3, sx: 1.1 + r() * 0.5, sy: 0.3 + r() * 0.25, sz: 2.6 + r() * 1.2, c: 0xF4F7FC });
});
if (L.fence && i % 2 === 0) {
var o2 = hw + 1.6, fx = p[0] + nx * o2, fz = p[1] + nz * o2, fx2 = q[0] + nx * o2, fz2 = q[1] + nz * o2;
fence.push([fx, fz, fx2, fz2]);
}
}
});
if (!pos.length)
return;
var g = new THREE.BufferGeometry();
g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
g.setIndex(idx);
g.computeVertexNormals();
var uv = new Float32Array(pos.length / 3 * 2);
for (var u = 0; u < pos.length / 3; u++) {
uv[u * 2] = pos[u * 3] * 0.25;
uv[u * 2 + 1] = pos[u * 3 + 2] * 0.25;
}
g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
var m = npvMat({ tex: "snow" });
m.polygonOffset = true;
m.polygonOffsetFactor = -2;
m.polygonOffsetUnits = -2;
var M = new THREE.Mesh(g, m);
M.name = "npv-lanes";
M.receiveShadow = true;
M.raycast = function () { };
G.add(M);
},
function (G) {
var r = swkR(4417), lite = npvLite(), want = lite ? 240 : 1050, L = [], tries = 0;
while (L.length < want && tries < want * 14) {
tries++;
var a = r() * Math.PI * 2, d = 105 + Math.pow(r(), 0.7) * 335, x = Math.cos(a) * d, z = 10 + Math.sin(a) * d;
var nz = wFbm(x * 0.012, z * 0.012, 301, 2);
if (nz < 0.36 + (d < 160 ? 0.06 : 0))
continue;
if (x > 40 && x < 190 && Math.abs(z - 30) < 16)
continue;
if (!npvFree(x, z, 2.4))
continue;
var s = 0.75 + r() * 0.9;
if (d > 300)
s *= 1.15;
L.push([x, npHeight(x, z), z, s, r() * 6.283]);
npvTake(x, z, 1.6);
NP.solids.push({ x: x, z: z, r: 0.5 * s });
}
npvPineSet(G, L);
},
function (G, L) {
if (!L.length)
return;
var gs = npPineGeos(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
var bm = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), sm = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
var ims = [[gs.b, bm], [gs.s, sm]].map(function (P) {
var im = new THREE.InstancedMesh(P[0], P[1], L.length);
L.forEach(function (p, i) { e.set(0, p[4], 0); q.setFromEuler(e); v.set(p[0], p[1] - 0.1, p[2]); sc.set(p[3], p[3] * (0.95 + ((i * 37) % 10) / 40), p[3]); m4.compose(v, q, sc); im.setMatrixAt(i, m4); });
im.instanceMatrix.needsUpdate = true;
im.castShadow = true;
im.receiveShadow = true;
im.raycast = function () { };
im.userData.noCull = true;
im.frustumCulled = false;
im.name = "np-pines";
G.add(im);
return im;
});
return ims;
},
function (G) {
if (typeof RT === "undefined" || !RT.list || typeof WeakRef === "undefined")
return;
var frost = new THREE.Color(0xA8BCB8), Z = new THREE.Matrix4().makeScale(0, 0, 0), m = new THREE.Matrix4(), p3 = new THREE.Vector3(), qq = new THREE.Quaternion(), s3 = new THREE.Vector3();
var sets = [];
G.children.forEach(function (c) { if (c.isInstancedMesh && c.name === "np-pines")
sets.push(c); });
for (var k = 0; k + 1 < sets.length; k += 2) {
var A = sets[k], S = sets[k + 1], B = { ims: [A, S], saved: [], hid: new Uint8Array(A.count), Z: Z };
for (var i = 0; i < A.count; i++) {
var mm = new THREE.Matrix4();
A.getMatrixAt(i, mm);
B.saved.push(mm);
mm.decompose(p3, qq, s3);
var px = new THREE.Group();
px.name = "np-pine-proxy";
px.position.copy(p3);
px.position.y -= 0.05;
px.quaternion.copy(qq);
px.scale.setScalar(s3.x * NPV_PINE_K);
px.userData.rtKind = "pine";
px.userData.rtArch = "pine";
px.userData.rtCol = frost;
G.add(px);
RT.list.push(new WeakRef(px));
NPV.prox.push({ p: px, B: B, i: i });
}
}
NPV.on = NPV.prox.length > 0;
},
function (dt) {
if (!NPV.on)
return;
NPV.at -= dt || 0;
if (NPV.at > 0)
return;
NPV.at = 0.5;
var dirty = [];
NPV.prox.forEach(function (q) {
var B = q.B, want = q.p.userData.rtHid ? 1 : 0;
if (B.hid[q.i] === want)
return;
B.hid[q.i] = want;
B.ims.forEach(function (im) { im.setMatrixAt(q.i, want ? B.Z : B.saved[q.i]); });
if (dirty.indexOf(B) < 0)
dirty.push(B);
});
dirty.forEach(function (B) { B.ims.forEach(function (im) { im.instanceMatrix.needsUpdate = true; }); });
},
function (G, drifts) {
var r = swkR(5153), lite = npvLite(), f = lite ? 0.35 : 1;
var shrubs = [], rocks = [], grass = [], logs = [], young = [];
function spot(rmin, rmax, clear) { for (var t = 0; t < 12; t++) {
var a = r() * Math.PI * 2, d = rmin + Math.pow(r(), 1.5) * (rmax - rmin), x = Math.cos(a) * d, z = 10 + Math.sin(a) * d;
if (npvFree(x, z, clear))
return [x, z];
} return null; }
var n, p, i;
for (i = 0, n = Math.round(1500 * f); i < n; i++) {
p = spot(48, 430, 1.2);
if (!p)
continue;
var s = 0.45 + r() * 0.8;
shrubs.push({ x: p[0], y: npHeight(p[0], p[1]) - 0.12 * s, z: p[1], ry: r() * 6.28, sx: s * (0.9 + r() * 0.4), sy: s * (0.6 + r() * 0.3), sz: s * (0.9 + r() * 0.4), c: 0xFFFFFF });
if (s > 0.8)
NP.solids.push({ x: p[0], z: p[1], r: 0.6 * s });
}
for (i = 0, n = Math.round(420 * f); i < n; i++) {
p = spot(50, 430, 1.4);
if (!p)
continue;
var s2 = 0.35 + Math.pow(r(), 2) * 1.6;
rocks.push({ x: p[0], y: npHeight(p[0], p[1]) + 0.1 * s2, z: p[1], ry: r() * 6.28, rx: (r() - 0.5) * 0.3, sx: s2 * (1 + r() * 0.5), sy: s2 * (0.6 + r() * 0.4), sz: s2, c: 0xFFFFFF });
if (s2 > 0.5)
NP.solids.push({ x: p[0], z: p[1], r: 0.8 * s2 });
}
for (i = 0, n = Math.round(1300 * f); i < n; i++) {
p = spot(46, 430, 0.8);
if (!p)
continue;
drifts.push({ x: p[0], y: npHeight(p[0], p[1]) - 0.04, z: p[1], ry: r() * 6.28, sx: 1.5 + r() * 3, sy: 0.25 + r() * 0.45, sz: 1.2 + r() * 1.8, c: 0xF4F7FC });
}
if (!lite)
for (i = 0; i < 3200; i++) {
p = spot(46, 420, 0.5);
if (!p)
continue;
var s3 = 0.6 + r() * 0.7;
grass.push({ x: p[0], y: npHeight(p[0], p[1]) - 0.02, z: p[1], ry: r() * 6.28, sx: s3, sy: s3 * (0.8 + r() * 0.6), sz: s3, c: [0xB8A070, 0xA89060, 0xC8B488, 0x9A8A64][i % 4] });
}
for (i = 0, n = Math.round(70 * f); i < n; i++) {
p = spot(90, 420, 3);
if (!p)
continue;
var ry = r() * 6.28;
logs.push({ x: p[0], y: npHeight(p[0], p[1]) + 0.22, z: p[1], ry: ry, sx: 1, sy: 1, sz: 0.7 + r() * 0.7, c: 0xFFFFFF });
NP.solids.push({ x: p[0], z: p[1], hw: 0.35, hd: 1.6, rot: ry });
npvTake(p[0], p[1], 1.6);
}
for (i = 0, n = Math.round((lite ? 160 : 260) * f); i < n; i++) {
p = spot(60, 420, 1.6);
if (!p)
continue;
young.push([p[0], npHeight(p[0], p[1]), p[1], 0.22 + r() * 0.3, r() * 6.28]);
npvTake(p[0], p[1], 0.8);
}
var lobes = [[0, 0.55, 0, 0.62], [0.5, 0.4, 0.2, 0.48], [-0.45, 0.38, 0.25, 0.5], [0.1, 0.35, -0.5, 0.45]], lp = [];
if (npvLite())
lobes = [[0, 0.5, 0, 0.7]];
lobes.forEach(function (q, k) { var g = npvJitter(new THREE.IcosahedronGeometry(q[3], 1), 0.16, 11 + k).toNonIndexed(); g.translate(q[0], q[1], q[2]); lp.push.apply(lp, Array.from(g.attributes.position.array)); });
var sg0 = new THREE.BufferGeometry();
sg0.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
var shrubG = npvSnowTop(sg0, 0x34573C, 0.5);
var rockG = npvSnowTop(npvJitter(new THREE.DodecahedronGeometry(1, 1), 0.3, 5), 0x6A6E74, 0.55);
var logG = new THREE.CylinderGeometry(0.24, 0.28, 3.2, 9, 1);
logG.rotateX(Math.PI / 2);
logG = npvSnowTop(logG, 0x4A3A2C, 0.6);
var tuft = [];
for (var b = 0; b < 5; b++) {
var pl = new THREE.PlaneGeometry(0.06, 0.55);
pl.translate(0, 0.27, 0);
pl.rotateZ((b - 2) * 0.22);
pl.rotateY(b * 1.26);
tuft.push(pl.toNonIndexed());
}
var tg = new THREE.BufferGeometry(), tp = [];
tuft.forEach(function (g) { tp.push.apply(tp, Array.from(g.attributes.position.array)); });
tg.setAttribute("position", new THREE.Float32BufferAttribute(tp, 3));
tg.computeVertexNormals();
npvInst(G, shrubG, npvMat({ tex: "foliage" }), shrubs, "npv-shrubs");
npvInst(G, rockG, npvMat({ tex: "stone" }), rocks, "npv-rocks");
npvInst(G, logG, npvMat({ tex: "bark" }), logs, "npv-logs");
var gm = new THREE.MeshLambertMaterial({ color: 0xFFFFFF, side: THREE.DoubleSide });
var GM = npvInst(G, tg, gm, grass, "npv-grass");
if (GM)
GM.castShadow = false;
npvPineSet(G, young);
},
function (G, people) {
var B = kitBatch(), r = swkR(7717), lite = npvLite(), glows = [];
var RED = 0xB83A30, GRN = 0x2E6A3E, GOLD = 0xE8C048, SNOW = 0xF2F6FC, WOOD = 0x7A5434, DARK = 0x3A2A1E, IRON = 0x2A2A2E;
function box(k, c, w, h, d, x, y, z, ry) { kitAdd(B, k, c, kitBoxG(w, h, d), x, y, z, ry || 0); }
function cyl(k, c, rt, rb, h, x, y, z, seg) { kitAdd(B, k, c, kitCylG(rt, rb, h, seg || 10), x, y, z, 0); }
function ball(k, c, rr, x, y, z) { kitAdd(B, k, c, kitBallG(rr, 1), x, y, z, 0); }
function F(x, z, ry) { return { x: x, y: npHeight(x, z), z: z, ry: ry }; }
function fb(Fr, k, c, w, h, d, lx, ly, lz, ry) { kitAddF(B, Fr, k, c, kitBoxG(w, h, d), lx, ly, lz, ry); }
function fc(Fr, k, c, rt, rb, h, lx, ly, lz, seg) { kitAddF(B, Fr, k, c, kitCylG(rt, rb, h, seg || 10), lx, ly, lz, 0); }
function fball(Fr, k, c, rr, lx, ly, lz) { kitAddF(B, Fr, k, c, kitBallG(rr, 1), lx, ly, lz, 0); }
function W(Fr, lx, lz) { var c = Math.cos(Fr.ry), s = Math.sin(Fr.ry); return [Fr.x + lx * c + lz * s, Fr.z - lx * s + lz * c]; }
function glow(Fr, lx, ly, lz, c, s) { var w = W(Fr, lx, lz); glows.push([w[0], Fr.y + ly, w[1], c || 0xFFC870, s || 2.2]); }
function folk(Fr, lx, lz, face, o) { var w = W(Fr, lx, lz); people.push([w[0], w[1], Fr.ry + (face || 0), "", o || {}]); }
var ELF = { top: 0x2A6A3A, bottom: 0xC83A3A, hat: "hood", hatColor: 0xC83A3A }, ELF2 = { top: 0xA8302A, bottom: 0x2A5A3A, hat: "hood", hatColor: 0x2A6A3A };
function townsfolk(i) { return { top: [0x8A2A2A, 0x2A4A7A, 0x5A3A6A, 0x3A5A3A][i % 4], layer: "coat", layerColor: [0x5A3A2A, 0x3A3A44, 0x6A4A2E][i % 3], hat: "cap", hatColor: [0xE8E0D0, 0xC83A3A, 0x2A6A3A][i % 3] }; }
var KINDS = {
woodpile: function (Fr) {
[-1.6, 1.6].forEach(function (e) { fb(Fr, "wood", DARK, 0.14, 2.4, 0.14, e, 1.2, -0.5); fb(Fr, "wood", DARK, 0.14, 1.9, 0.14, e, 0.95, 0.6); });
fb(Fr, "wood", WOOD, 3.6, 0.1, 1.6, 0, 2.2, 0.05);
fb(Fr, "snow", SNOW, 3.7, 0.16, 1.7, 0, 2.32, 0.05);
for (var l = 0; l < (lite ? 8 : 18); l++) {
var col = l % 6, row = Math.floor(l / 6);
kitAddF(B, Fr, "bark", 0x7A5A3A, kitCylG(0.15, 0.15, 1.0, 8), -1.25 + col * 0.5, 0.16 + row * 0.3, 0, 0, Math.PI / 2, 0);
}
fb(Fr, "wood", 0x5A4030, 0.7, 0.5, 0.7, 1.2, 0.25, 1.4);
kitAddF(B, Fr, "metal", 0x8A8A90, kitBoxG(0.05, 0.35, 0.3), 1.2, 0.68, 1.4, 0.3);
npvSolidBox(W(Fr, 0, 0)[0], W(Fr, 0, 0)[1], 1.9, 0.9, Fr.ry);
return 2.6;
},
stall: function (Fr) {
var cl = [RED, GRN, 0x2A4A8A][Math.floor(r() * 3)];
fb(Fr, "wood", WOOD, 3.0, 1.0, 1.0, 0, 0.5, 0.3);
fb(Fr, "wood", 0x9A7A52, 3.1, 0.06, 1.1, 0, 1.02, 0.3);
[[-1.5, -0.4], [1.5, -0.4], [-1.5, 0.8], [1.5, 0.8]].forEach(function (p) { fb(Fr, "wood", DARK, 0.1, 2.6, 0.1, p[0], 1.3, p[1]); });
for (var s = 0; s < 6; s++)
kitAddF(B, Fr, "plain", s % 2 ? SNOW : cl, kitBoxG(0.55, 0.06, 1.9), -1.38 + s * 0.55, 2.7, 0.2, 0, 0.32, 0);
fb(Fr, "snow", SNOW, 3.4, 0.12, 1.4, 0, 2.98, -0.05);
for (var g = 0; g < 6; g++)
fb(Fr, "plain", [GOLD, RED, GRN, 0xC88A4A, 0x8A5A2A, 0xE8E0D0][g], 0.28, 0.22, 0.28, -1.1 + g * 0.44, 1.16, 0.2);
glow(Fr, 0, 2.2, 0.2, 0xFFD898, 2.6);
folk(Fr, 0, -0.9, 0, { look: r() < 0.5 ? ELF : townsfolk(Math.floor(r() * 4)), child: r() < 0.5 });
folk(Fr, (r() - 0.5) * 2, 2.0, Math.PI, { look: townsfolk(Math.floor(r() * 4)), walk: lite ? 0 : 4 });
var w = W(Fr, 0, 0.3);
npvSolidBox(w[0], w[1], 1.6, 0.6, Fr.ry);
return 2.2;
},
brazier: function (Fr) {
fc(Fr, "metal", IRON, 0.55, 0.35, 0.6, 0, 0.75, 0, 12);
[-1, 1].forEach(function (e) { fb(Fr, "metal", IRON, 0.06, 0.5, 0.06, e * 0.3, 0.25, 0); });
fball(Fr, "glow", 0xFF8A2A, 0.4, 0, 1.05, 0);
glow(Fr, 0, 1.4, 0, 0xFF9A40, 3.2);
for (var p = 0; p < (lite ? 2 : 3); p++) {
var a = p / 3 * Math.PI * 2 + 0.4;
folk(Fr, Math.cos(a) * 1.4, Math.sin(a) * 1.4, Math.atan2(-Math.cos(a), -Math.sin(a)) - Fr.ry + Fr.ry, { look: p === 2 ? ELF2 : townsfolk(p), child: p === 2 });
}
fb(Fr, "wood", WOOD, 1.8, 0.45, 0.4, 0, 0.22, -2.2);
npvSolid(Fr.x, Fr.z, 0.7);
return 2.2;
},
littlefir: function (Fr) {
for (var t = 0; t < 4; t++)
kitAddF(B, Fr, "leafy", GRN, kitConeG(1.3 - t * 0.28, 1.3, 9), 0, 0.9 + t * 0.75, 0, 0);
fc(Fr, "bark", DARK, 0.12, 0.14, 0.6, 0, 0.3, 0, 6);
fb(Fr, "wood", RED, 0.9, 0.4, 0.9, 0, 0.2, 0);
for (var b = 0; b < (lite ? 8 : 16); b++) {
var y = 0.9 + r() * 2.5, rr = (1.3 - (y - 0.9) / 0.75 * 0.28) * 0.85, a = r() * 6.28;
kitAddF(B, Fr, "glow", [0xFF4A3A, 0xFFD24A, 0x4A9AFF, 0x5AE07A][b % 4], kitBallG(0.07, 0), Math.cos(a) * rr, y, Math.sin(a) * rr, 0);
}
kitAddF(B, Fr, "glow", 0xFFE070, kitBallG(0.18, 0), 0, 4.0, 0, 0);
glow(Fr, 0, 2.2, 0, 0xFFD890, 2.4);
npvSolid(Fr.x, Fr.z, 1.1);
return 1.7;
},
well: function (Fr) {
fc(Fr, "stone", 0x8A8A90, 1.0, 1.1, 0.9, 0, 0.45, 0, 14);
fc(Fr, "snow", SNOW, 1.02, 1.02, 0.08, 0, 0.93, 0, 14);
fc(Fr, "plain", 0x1A2230, 0.8, 0.8, 0.02, 0, 0.9, 0, 12);
[-0.9, 0.9].forEach(function (e) { fb(Fr, "wood", DARK, 0.14, 2.2, 0.14, e, 1.1, 0); });
kitAddF(B, Fr, "wood", WOOD, kitCylG(0.08, 0.08, 1.9, 8), 0, 1.7, 0, 0, 0, Math.PI / 2);
kitAddF(B, Fr, "wood", 0x5A3A26, kitBoxG(2.4, 0.08, 1.0), 0, 2.35, 0.34, 0, -0.6, 0);
kitAddF(B, Fr, "wood", 0x5A3A26, kitBoxG(2.4, 0.08, 1.0), 0, 2.35, -0.34, 0, 0.6, 0);
kitAddF(B, Fr, "snow", SNOW, kitBoxG(2.5, 0.1, 1.0), 0, 2.43, 0.36, 0, -0.6, 0);
kitAddF(B, Fr, "snow", SNOW, kitBoxG(2.5, 0.1, 1.0), 0, 2.43, -0.36, 0, 0.6, 0);
fc(Fr, "wood", WOOD, 0.2, 0.17, 0.3, 0.5, 1.2, 0, 8);
npvSolid(Fr.x, Fr.z, 1.3);
return 1.6;
},
sledge: function (Fr) {
fb(Fr, "wood", 0x8A2A22, 1.0, 0.12, 2.0, 0, 0.45, 0);
[-0.45, 0.45].forEach(function (e) { fb(Fr, "metal", 0x9A9AA0, 0.06, 0.06, 2.3, e, 0.08, 0.05); fb(Fr, "wood", 0x8A2A22, 0.06, 0.4, 0.06, e, 0.25, -0.7); fb(Fr, "wood", 0x8A2A22, 0.06, 0.4, 0.06, e, 0.25, 0.7); });
for (var p = 0; p < 4; p++) {
var sz = 0.32 + r() * 0.2;
fb(Fr, "plain", [RED, GRN, GOLD, 0x3A5AA8][p], sz, sz * 0.8, sz, -0.22 + (p % 2) * 0.44, 0.51 + sz * 0.4 + (p > 1 ? 0.32 : 0), -0.4 + (p % 2) * 0.5);
}
if (r() < 0.6)
folk(Fr, 0.9, -1.0, -0.5, { look: ELF, child: true });
npvSolidBox(Fr.x, Fr.z, 0.6, 1.2, Fr.ry);
return 1.6;
},
snowmen: function (Fr) {
[[0, 0, 1], [1.7, 0.6, 0.75]].forEach(function (q) {
var s = q[2];
fball(Fr, "snow", SNOW, 0.55 * s, q[0], 0.5 * s, q[1]);
fball(Fr, "snow", SNOW, 0.4 * s, q[0], 1.25 * s, q[1]);
fball(Fr, "snow", SNOW, 0.28 * s, q[0], 1.8 * s, q[1]);
kitAddF(B, Fr, "plain", 0xE86A1A, kitConeG(0.05 * s, 0.3 * s, 6), q[0], 1.8 * s, q[1] - 0.36 * s, 0, -Math.PI / 2, 0);
fc(Fr, "plain", 0x1A1A1A, 0.2 * s, 0.2 * s, 0.3 * s, q[0], 2.15 * s, q[1], 10);
fb(Fr, "plain", [RED, GRN][q[0] ? 1 : 0], 0.6 * s, 0.12 * s, 0.36 * s, q[0], 1.52 * s, q[1]);
kitAddF(B, Fr, "bark", DARK, kitCylG(0.025, 0.03, 0.9 * s, 5), q[0] + 0.45 * s, 1.3 * s, q[1], 0, 0, 1.0);
});
folk(Fr, 0.9, -1.4, 0.3, { look: ELF2, child: true });
folk(Fr, -1.0, -1.2, -0.4, { look: townsfolk(1), child: true });
npvSolid(Fr.x, Fr.z, 0.8);
return 2.2;
},
handcart: function (Fr) {
fb(Fr, "wood", WOOD, 1.3, 0.5, 2.0, 0, 0.75, 0);
[-0.75, 0.75].forEach(function (e) { kitAddF(B, Fr, "wood", DARK, kitCylG(0.5, 0.5, 0.08, 12), e, 0.5, 0.2, 0, 0, Math.PI / 2); fb(Fr, "wood", DARK, 0.06, 0.06, 1.4, e * 0.5, 0.85, -1.6); });
var milk = r() < 0.5;
for (var c = 0; c < (milk ? 4 : 9); c++) {
if (milk)
fc(Fr, "metal", 0xB8BCC2, 0.2, 0.22, 0.6, -0.3 + (c % 2) * 0.6, 1.3, -0.4 + Math.floor(c / 2) * 0.8, 10);
else
kitAddF(B, Fr, "bark", 0x7A5A3A, kitCylG(0.13, 0.13, 1.2, 7), -0.4 + (c % 3) * 0.4, 1.1 + Math.floor(c / 3) * 0.24, 0, 0, Math.PI / 2, 0);
}
fb(Fr, "snow", SNOW, 1.2, 0.06, 1.8, 0, 1.05 + (milk ? 0.6 : 0.6), 0);
npvSolidBox(Fr.x, Fr.z, 0.8, 1.3, Fr.ry);
return 1.8;
},
garden: function (Fr) {
var w = 6, d = 4.5;
for (var i = 0; i <= 8; i++) {
var t = i / 8;
[[-w / 2 + t * w, -d / 2], [-w / 2 + t * w, d / 2]].forEach(function (p) { fb(Fr, "plaster", 0xF4F0E6, 0.08, 0.8, 0.08, p[0], 0.4, p[1]); });
}
for (var j = 0; j <= 6; j++) {
var t2 = j / 6;
[[-w / 2, -d / 2 + t2 * d], [w / 2, -d / 2 + t2 * d]].forEach(function (p) { if (p[0] > 0 && Math.abs(p[1]) < 0.7)
return; fb(Fr, "plaster", 0xF4F0E6, 0.08, 0.8, 0.08, p[0], 0.4, p[1]); });
}
[[0, -d / 2, w, 0.06], [0, d / 2, w, 0.06]].forEach(function (q) { fb(Fr, "plaster", 0xF4F0E6, q[2], 0.06, q[3], q[0], 0.55, q[1]); fb(Fr, "plaster", 0xF4F0E6, q[2], 0.06, q[3], q[0], 0.3, q[1]); });
[[-w / 2, 0], [w / 2, 0]].forEach(function (q) { fb(Fr, "plaster", 0xF4F0E6, 0.06, 0.06, d, q[0], 0.55, q[1]); fb(Fr, "plaster", 0xF4F0E6, 0.06, 0.06, d, q[0], 0.3, q[1]); });
for (var bd = 0; bd < 3; bd++) {
fb(Fr, "snow", 0xE8EEF6, w - 1.2, 0.3, 0.8, 0, 0.15, -1.4 + bd * 1.4);
for (var k = 0; k < 5; k++)
fball(Fr, "leafy", [0x3A5A3A, 0x5A4A3A][k % 2], 0.22, -2 + k * 1, 0.38, -1.4 + bd * 1.4);
}
fb(Fr, "wood", DARK, 0.08, 1.4, 0.08, -2.2, 0.7, 1.7);
fb(Fr, "wood", 0x6A5038, 0.8, 0.5, 0.06, -2.2, 1.4, 1.7);
folk(Fr, 0.5, 0.8, Math.PI, { look: townsfolk(Math.floor(r() * 4)), walk: lite ? 0 : 2 });
npvSolidBox(Fr.x, Fr.z, 3.1, 2.4, Fr.ry);
return 4;
},
sculpture: function (Fr) {
fb(Fr, "stone", 0x9AA2AC, 1.6, 0.6, 1.6, 0, 0.3, 0);
fb(Fr, "snow", SNOW, 1.66, 0.08, 1.66, 0, 0.62, 0);
var ice = 0x8CC8F0;
kitAddF(B, Fr, "pane", ice, kitBallG(0.7, 1), 0, 1.4, 0, 0);
kitAddF(B, Fr, "pane", ice, kitConeG(0.5, 1.4, 6), 0, 2.6, 0, 0);
kitAddF(B, Fr, "pane", ice, kitBallG(0.35, 0), 0.5, 1.9, 0, 0);
kitAddF(B, Fr, "pane", ice, kitBallG(0.35, 0), -0.5, 1.9, 0, 0);
glow(Fr, 0, 1.8, 0, 0x9ADCFF, 2.0);
npvSolid(Fr.x, Fr.z, 1.0);
return 1.4;
},
benchlamp: function (Fr) {
fb(Fr, "wood", WOOD, 1.8, 0.08, 0.5, 0, 0.48, 0);
fb(Fr, "wood", WOOD, 1.8, 0.4, 0.06, 0, 0.75, 0.24);
[-0.8, 0.8].forEach(function (e) { fb(Fr, "metal", IRON, 0.06, 0.48, 0.45, e, 0.24, 0); });
fb(Fr, "snow", SNOW, 1.7, 0.05, 0.4, 0, 0.54, -0.02);
fc(Fr, "metal", IRON, 0.06, 0.09, 3.4, 1.4, 1.7, 0, 8);
fb(Fr, "glow", 0xFFDC98, 0.3, 0.42, 0.3, 1.4, 3.55, 0);
fb(Fr, "metal", IRON, 0.4, 0.06, 0.4, 1.4, 3.8, 0);
glow(Fr, 1.4, 3.5, 0, 0xFFD080, 2.2);
if (r() < 0.5)
folk(Fr, 0, 0.1, Math.PI, { look: townsfolk(Math.floor(r() * 4)) });
npvSolidBox(Fr.x, Fr.z, 1.0, 0.35, Fr.ry);
return 1.4;
}
};
var order = ["woodpile", "stall", "brazier", "littlefir", "sledge", "garden", "snowmen", "well", "handcart", "stall", "benchlamp", "woodpile", "littlefir", "brazier", "sculpture", "garden", "handcart"];
var want = lite ? 40 : 120, made = 0, tries = 0;
while (made < want && tries < 2500) {
tries++;
var a = r() * Math.PI * 2, d = 46 + Math.pow(r(), 1.2) * (made < want * 0.6 ? 80 : 170), x = Math.cos(a) * d, z = 10 + Math.sin(a) * d;
var kind = order[made % order.length], rad = kind === "garden" ? 4.4 : 3.2;
if (!npvFree(x, z, rad))
continue;
var ry = Math.atan2(-x, -(z - 18)) + Math.PI;
var Fr = F(x, z, ry);
try {
KINDS[kind](Fr);
}
catch (e) {
if (window.console)
console.warn("[npv]", kind, e);
}
npvTake(x, z, rad);
made++;
}
NPV.made += made;
var out = kitPress(B, G);
out.forEach(function (m) { m.castShadow = !lite; m.receiveShadow = true; m.name = "npv-life"; });
glows.forEach(function (q, i) { if (lite && i % 2)
return; var s = wGlow(q[3], q[4], 0.55); s.position.set(q[0], q[1], q[2]); G.add(s); });
},
function (G, people) {
var B = kitBatch(), lite = npvLite(), cx = -110, cz = -95, A = 18, Bz = 12, r = swkR(661);
var sx = cx, sz = cz - Bz - 5.5;
for (var t = 0; t < 3; t++) {
kitAdd(B, "wood", 0x6A4A2E, kitBoxG(16, 0.12, 1.1), sx, 0.5 + t * 0.55, sz - t * 1.1, 0);
kitAdd(B, "wood", 0x5A3E26, kitBoxG(16, 0.5 + t * 0.55, 0.1), sx, (0.5 + t * 0.55) / 2, sz - t * 1.1 + 0.5, 0);
kitAdd(B, "snow", 0xF2F6FC, kitBoxG(15.8, 0.05, 0.5), sx, 0.58 + t * 0.55, sz - t * 1.1 - 0.3, 0);
}
for (var p = 0; p < 5; p++)
kitAdd(B, "wood", 0x3A2A1E, kitBoxG(0.15, 2.2, 0.15), sx - 8 + p * 4, 1.1, sz - 2.8, 0);
kitAdd(B, "wood", 0x8A2A22, kitBoxG(16.4, 0.1, 3.8), sx, 2.6, sz - 1.1, 0, -0.12, 0);
kitAdd(B, "snow", 0xF2F6FC, kitBoxG(16.4, 0.12, 3.8), sx, 2.72, sz - 1.1, 0, -0.12, 0);
NP.solids.push({ x: sx, z: sz - 1.1, hw: 8.2, hd: 1.8 });
for (var o = 0; o < (lite ? 5 : 11); o++) {
var t2 = o % 3;
people.push([sx - 7 + o * 1.35, sz - t2 * 1.1, 0, "", { y: 0.55 + t2 * 0.55, look: o % 3 === 1 ? { top: 0x2A6A3A, bottom: 0xC83A3A, hat: "hood", hatColor: 0xC83A3A } : { top: [0x8A2A2A, 0x2A4A7A, 0x5A3A6A][o % 3], layer: "coat", layerColor: 0x5A3A2A, hat: "cap", hatColor: [0xE8E0D0, 0xC83A3A][o % 2] }, child: o % 3 === 1, seat: 1 }]);
}
[[-A - 4, -4], [-A - 4, 4]].forEach(function (q, i) {
var x = cx + q[0], z = cz + q[1];
kitAdd(B, "wood", 0x6A4A2E, kitBoxG(0.9, 1.4, 3.0), x, 0.7, z, 0);
for (var s = 0; s < 7; s++)
kitAdd(B, "wood", 0x4A3424, kitBoxG(0.06, 1.5, 0.06), x + 0.5, 1.4, z - 1.4 + s * 0.47, 0);
kitAdd(B, "thatch", 0xC8A858, kitBoxG(0.8, 0.7, 2.8), x, 1.6, z, 0);
kitAdd(B, "snow", 0xF2F6FC, kitBoxG(0.9, 0.12, 2.9), x, 2.0, z, 0);
NP.solids.push({ x: x, z: z, hw: 0.6, hd: 1.6 });
});
var tx = cx + A + 1, tz = cz + Bz - 1;
var hx = cx + 17, hz = cz - Bz - 2;
kitAdd(B, "wood", 0x5A3E26, kitBoxG(3.2, 0.12, 0.12), hx, 1.6, hz, 0);
[-1.5, 1.5].forEach(function (e) { kitAdd(B, "wood", 0x3A2A1E, kitBoxG(0.12, 1.7, 0.12), hx + e, 0.85, hz, 0); });
for (var h = 0; h < 4; h++) {
kitAdd(B, "plain", 0x6A2A1E, kitBoxG(0.08, 0.9, 0.5), hx - 1.2 + h * 0.8, 1.15, hz + 0.1, 0);
for (var bl = 0; bl < 3; bl++)
kitAdd(B, "metal", 0xE8C048, kitBallG(0.06, 0), hx - 1.2 + h * 0.8, 0.85 + bl * 0.22, hz + 0.4, 0);
}
NP.solids.push({ x: hx, z: hz, hw: 1.7, hd: 0.3 });
for (var sk = 0; sk < (lite ? 3 : 6); sk++) {
kitAdd(B, "plaster", 0xA89070, kitBallG(0.28, 1), cx + 11 + sk * 0.7, 0.32, cz + Bz + 3.5 + (sk % 2) * 0.5, 0);
}
kitAdd(B, "wood", 0x5A4030, kitBoxG(2.6, 0.5, 0.7), cx + 3, 0.25, cz - Bz - 1.6, 0);
kitAdd(B, "leafy", 0x8A9A6A, kitBoxG(2.4, 0.06, 0.5), cx + 3, 0.52, cz - Bz - 1.6, 0);
[[cx - 6, cz + 2, 1.2], [cx + 5, cz - 3, -1.6], [tx - 2, tz + 4, 2.4]].forEach(function (q, i) { if (lite && i === 2)
return; people.push([q[0], q[1], q[2], "", { look: i === 2 ? { top: 0x8A2A2A, layer: "coat", layerColor: 0x5A3A2A, hat: "cap", hatColor: 0xE8E0D0 } : { top: 0x2A6A3A, bottom: 0xC83A3A, hat: "hood", hatColor: 0xC83A3A }, child: i < 2, walk: i < 2 && !lite ? 5 : 0 }]); });
var out = kitPress(B, G);
out.forEach(function (m) { m.castShadow = !lite; m.receiveShadow = true; m.name = "npv-paddock"; });
[[cx - 8, cz - Bz - 4], [cx + 8, cz - Bz - 4]].forEach(function (q) { swkLamp(G, q[0], q[1], { h: 3.6, y: npHeight(q[0], q[1]), post: 0x1E1A18, c: 0xFFD898 }); NP.solids.push({ x: q[0], z: q[1], r: 0.3 }); });
},
function (G, people, drifts) {
var B = kitBatch(), lite = npvLite(), r = swkR(1212), glows = [];
for (var x = 58; x <= 180; x += lite ? 24 : 12) {
[-1, 1].forEach(function (sd, k) {
var z = 30 + sd * 11.5;
if (Math.round((x - 58) / 12) % 2 === 0) {
kitAdd(B, "stone", 0x9AA2AC, kitBoxG(1.8, 0.7, 1.8), x, 0.35, z, 0);
kitAdd(B, "snow", 0xF2F6FC, kitBoxG(1.86, 0.1, 1.86), x, 0.74, z, 0);
var ice = 0x8CC8F0, kd = (Math.round(x / 12) + k) % 3;
if (kd === 0) {
kitAdd(B, "pane", ice, kitBallG(0.65, 1), x, 1.45, z, 0);
kitAdd(B, "pane", ice, kitCylG(0.12, 0.2, 1.3, 8), x, 2.3, z + 0.35 * sd, 0);
kitAdd(B, "pane", ice, kitBallG(0.22, 1), x, 3.0, z + 0.2 * sd, 0);
kitAdd(B, "pane", ice, kitConeG(0.08, 0.3, 6), x, 3.0, z + 0.45 * sd, 0);
}
else if (kd === 1) {
for (var a = 0; a < 5; a++) {
var an = a / 5 * Math.PI * 2;
kitAdd(B, "pane", ice, kitConeG(0.28, 1.2, 4), x + Math.sin(an) * 0.55, 2.2 + Math.cos(an) * 0.55, z, 0, 0, -an);
}
kitAdd(B, "pane", ice, kitBallG(0.4, 1), x, 2.2, z, 0);
}
else {
kitAdd(B, "pane", ice, kitCylG(0.4, 0.55, 1.2, 8), x, 1.4, z, 0);
kitAdd(B, "pane", ice, kitBallG(0.45, 1), x, 2.2, z, 0);
[-1, 1].forEach(function (e) { kitAdd(B, "pane", ice, kitConeG(0.07, 1.2, 5), x + e * 0.4, 3.0, z, 0, 0, -e * 0.5); kitAdd(B, "pane", ice, kitConeG(0.05, 0.5, 5), x + e * 0.7, 3.2, z, 0, 0, -e * 1.2); });
}
glows.push([x, 1.6, z, 0x9ADCFF, 2.4]);
NP.solids.push({ x: x, z: z, r: 1.1 });
}
else {
kitAdd(B, "metal", 0x2A2A30, kitCylG(0.07, 0.1, 6.5, 8), x, 3.25, z, 0);
kitAdd(B, "metal", 0xE8C048, kitBallG(0.14, 1), x, 6.6, z, 0);
kitAdd(B, "plain", 0x1E3A8A, kitBoxG(0.04, 2.6, 1.1), x, 4.8, z - sd * 0.6, 0);
kitAdd(B, "plain", 0xE8C048, kitBoxG(0.05, 0.18, 1.12), x, 3.55, z - sd * 0.6, 0);
kitAdd(B, "plain", 0xE8C048, kitBoxG(0.05, 0.4, 0.4), x, 4.9, z - sd * 0.6, 0, Math.PI / 4, 0);
NP.solids.push({ x: x, z: z, r: 0.25 });
}
});
[-1, 1].forEach(function (sd) { for (var q = 0; q < (lite ? 2 : 4); q++) {
var bx = x + q * 3 + r() * 1.5, bz = 30 + sd * (5.2 + r() * 0.5);
drifts.push({ x: bx, y: npHeight(bx, bz) - 0.05, z: bz, ry: 0, sx: 1.6 + r() * 0.6, sy: 0.35 + r() * 0.2, sz: 0.7, c: 0xEEF3FA });
} });
}
var pin = [];
for (var px = 60; px <= 176; px += lite ? 16 : 8) {
[-1, 1].forEach(function (sd) { var pz = 30 + sd * (17 + r() * 4); if (npvFree(px, pz, 1.8, false)) {
pin.push([px, npHeight(px, pz), pz, 0.8 + r() * 0.4, r() * 6.28]);
NP.solids.push({ x: px, z: pz, r: 0.45 });
npvTake(px, pz, 1.5);
} });
}
npvPineSet(G, pin);
var sx = 126, sz = 33.4, SF = { x: sx, y: npHeight(sx, sz), z: sz, ry: Math.PI / 2 };
kitAddF(B, SF, "wood", 0x8A1A1A, kitBoxG(1.6, 0.9, 3.0), 0, 0.75, 0);
kitAddF(B, SF, "wood", 0x8A1A1A, kitBoxG(1.6, 1.0, 0.2), 0, 1.4, 1.4);
kitAddF(B, SF, "plain", 0xE8C048, kitBoxG(1.66, 0.1, 3.06), 0, 1.22, 0);
[-0.7, 0.7].forEach(function (e) { kitAddF(B, SF, "metal", 0xE8C048, kitBoxG(0.08, 0.08, 3.6), e, 0.15, -0.2); });
kitAddF(B, SF, "plain", 0x6A1A2A, kitBoxG(1.4, 0.3, 1.2), 0, 1.25, 0.6);
NP.solids.push({ x: sx, z: sz, hw: 1.7, hd: 0.9 });
if (typeof npReindeer === "function" && !lite) {
[[-0.6, -3.6], [0.6, -3.6]].forEach(function (q, k) { var rd = npReindeer("road" + k, false); var x = sx + q[1], z = sz - q[0]; rd.position.set(x, npHeight(x, z), z); rd.rotation.y = SF.ry + Math.PI; G.add(rd); NP.deer.push({ g: rd, ph: k * 1.3 + 0.2, x: x, z: z }); });
NP.solids.push({ x: sx - 3.6, z: sz, hw: 1.2, hd: 1.2 });
}
var out = kitPress(B, G);
out.forEach(function (m) { m.castShadow = !lite; m.receiveShadow = true; m.name = "npv-road"; });
glows.forEach(function (q, i) { if (lite && i % 2)
return; var s = wGlow(q[3], q[4], 0.5); s.position.set(q[0], q[1], q[2]); G.add(s); });
for (var w = 0; w < (lite ? 4 : 10); w++) {
var wx = 55 + w * 13 + r() * 5, wz = 30 + (w % 2 ? 2.5 : -2.5);
people.push([wx, wz, w % 2 ? -Math.PI / 2 : Math.PI / 2, "", { walk: 6, look: w % 3 === 0 ? { top: 0x2A6A3A, bottom: 0xC83A3A, hat: "hood", hatColor: 0xC83A3A } : { top: [0x8A2A2A, 0x2A4A7A, 0x5A3A6A][w % 3], layer: "coat", layerColor: [0x5A3A2A, 0x3A3A44][w % 2], hat: "cap", hatColor: [0xE8E0D0, 0xC83A3A][w % 2] }, child: w % 3 === 0 }]);
}
people.push([sx - 1.6, sz - 1.2, -0.4, "", { look: { top: 0x1E3A8A, layer: "coat", layerColor: 0x1E3A8A, hat: "cap", hatColor: 0xE8C048 } }]);
},
function () {
if (typeof IP === "undefined" || !IP.pg || !IP.mazes || !IP.mazes.length)
return;
var PG = IP.pg, GL = IP.GL, lite = npvLite(), posts = [], lamps = [], people = [], r = swkR(818);
IP.mazes.forEach(function (m, mi) {
for (var i = 0; i <= m.nx; i++)
for (var j = 0; j <= m.nz; j++) {
if ((i + j * 2) % (lite ? 6 : 3) !== 0)
continue;
var has = (m.v[i] && (m.v[i][j] || m.v[i][j - 1])) || (m.h[i] && m.h[i][j]) || (m.h[i - 1] && m.h[i - 1][j]);
if (!has)
continue;
var x = m.x0 + i * m.C, z = m.z0 + j * m.C;
posts.push({ x: x, y: GL + 3.4 + 0.25 + 0.35, z: z, c: 0x22262A });
lamps.push({ x: x, y: GL + 3.4 + 0.25 + 0.85, z: z, c: 0xFFD898 });
}
for (var v = 0; v < (lite ? 3 : 7); v++) {
var ci = Math.floor(r() * m.nx), cj = Math.floor(r() * m.nz);
var hi = Math.floor(m.nx / 2) - 2, hj = Math.floor(m.nz / 2) - 2;
if (ci >= hi && ci < hi + 4 && cj >= hj && cj < hj + 4)
continue;
people.push([m.x0 + (ci + 0.5) * m.C, m.z0 + (cj + 0.5) * m.C, r() * 6.28, "", { look: v % 3 === 0 ? { top: 0x2A6A3A, bottom: 0xC83A3A, hat: "hood", hatColor: 0xC83A3A } : { top: [0x8A2A2A, 0x2A4A7A, 0x5A3A6A][v % 3], layer: "coat", layerColor: [0x5A3A2A, 0x3A3A44][v % 2], hat: "cap", hatColor: [0xE8E0D0, 0xC83A3A][v % 2] }, child: v % 3 === 0 }]);
}
});
var pg = new THREE.CylinderGeometry(0.06, 0.09, 0.7, 6), lg = new THREE.BoxGeometry(0.28, 0.4, 0.28), cap = new THREE.ConeGeometry(0.26, 0.22, 4);
cap.translate(0, 0.31, 0);
cap.rotateY(Math.PI / 4);
var lg2 = new THREE.BufferGeometry();
(function () { var a = lg.toNonIndexed(), b = cap.toNonIndexed(), p = new Float32Array(a.attributes.position.array.length + b.attributes.position.array.length); p.set(a.attributes.position.array, 0); p.set(b.attributes.position.array, a.attributes.position.array.length); lg2.setAttribute("position", new THREE.BufferAttribute(p, 3)); lg2.computeVertexNormals(); })();
npvInst(PG, pg, new THREE.MeshLambertMaterial({ color: 0xFFFFFF }), posts, "npv-maze-posts");
var LM = npvInst(PG, lg2, new THREE.MeshBasicMaterial({ color: 0xFFFFFF }), lamps, "npv-maze-lamps");
if (LM)
LM.castShadow = false;
lamps.forEach(function (q, i) { if (i % (lite ? 8 : 4))
return; var s = wGlow(0xFFC870, 2.0, 0.45); s.position.set(q.x, q.y, q.z); PG.add(s); });
swkPeople(PG, "npv-maze", people, function () { return GL; });
},
function (G) {
if (typeof kitBatch !== "function" || typeof swkR !== "function" || typeof npHeight !== "function")
return;
var t0 = performance.now();
npvOcc(G);
var drifts = [], fence = [], people = [];
npvLanes(G, drifts, fence);
npvRoad(G, people, drifts);
npvPaddock(G, people);
npvLife(G, people);
npvForest(G);
npvGround(G, drifts);
var dg = new THREE.CircleGeometry(1, 20, 0, Math.PI * 2);
(function () { var P = dg.attributes.position; for (var i = 0; i < P.count; i++) {
var x = P.getX(i), y = P.getY(i), q = Math.min(1, x * x + y * y);
P.setXYZ(i, x, 0, -y);
P.setY(i, Math.pow(1 - q, 2));
} })();
dg = npvJitterR(dg);
dg.computeVertexNormals();
var dc = new Float32Array(dg.attributes.position.count * 3).fill(1);
dg.setAttribute("color", new THREE.BufferAttribute(dc, 3));
var DM = npvInst(G, dg, npvMat({ tex: "snow" }), drifts, "npv-drifts");
if (DM)
DM.castShadow = false;
if (fence.length) {
var FB = kitBatch();
fence.forEach(function (f) {
var dx = f[2] - f[0], dz = f[3] - f[1], L = Math.hypot(dx, dz) + 0.3, ry = Math.atan2(dx, dz), mx = (f[0] + f[2]) / 2, mz = (f[1] + f[3]) / 2, y = npHeight(mx, mz);
kitAdd(FB, "wood", 0x4A3424, kitBoxG(0.14, 1.2, 0.14), f[0], npHeight(f[0], f[1]) + 0.6, f[1], ry);
kitAdd(FB, "wood", 0x6A4A30, kitBoxG(0.09, 0.12, L), mx, y + 0.55, mz, ry);
kitAdd(FB, "wood", 0x6A4A30, kitBoxG(0.09, 0.12, L), mx, y + 1.0, mz, ry);
kitAdd(FB, "snow", 0xF2F6FC, kitBoxG(0.12, 0.05, L), mx, y + 1.08, mz, ry);
NP.solids.push({ x: mx, z: mz, hw: 0.1, hd: L / 2, rot: ry });
});
kitPress(FB, G).forEach(function (m) { m.receiveShadow = true; m.name = "npv-fence"; });
}
npvRealPines(G);
var lift = {};
people.forEach(function (p) { if (p[4] && p[4].y)
lift[p[0].toFixed(2) + "," + p[1].toFixed(2)] = p[4].y; });
swkPeople(G, "npv", people, function (x, z) { return npHeight(x, z) + (lift[x.toFixed(2) + "," + z.toFixed(2)] || 0); });
try {
npvMazes();
}
catch (e) {
if (window.console)
console.warn("[npv mazes]", e);
}
NPV.ms = Math.round(performance.now() - t0);
},
function (G, R) {
if (!R || R.id !== "northpole" || typeof kitBatch !== "function" || typeof GR_AT === "undefined")
return;
var T = GR_AT.terr[0], S = GR_AT.stairs[0], zW = T.z1, H = T.h, lite = npvLite(), B = kitBatch(), r = swkR(2026), glows = [], people = [];
var STONE = 0x8C949E, DARK = 0x5E6670, SNOW = 0xF2F6FC, IRON = 0x24262A, FIR = 0x24402E, RED = 0xB02A26;
function clear(x, z, rr) { if (typeof worldSolidAt !== "function")
return true; for (var a = 0; a < 6; a++) {
var px = x + Math.cos(a) * rr, pz = z + Math.sin(a) * rr;
if (worldSolidAt(GR.solids, px, pz, 0))
return false;
} return !worldSolidAt(GR.solids, x, z, 0); }
[-1, 1].forEach(function (sd) {
var xa = sd * (S.x1 + 0.6), xb = sd * (T.x1 - 0.4), x0 = Math.min(xa, xb), x1 = Math.max(xa, xb), L = x1 - x0, cx = (x0 + x1) / 2;
for (var c = 0; c < 6; c++) {
var y = 0.4 + c * 0.72;
kitAdd(B, "stone", new THREE.Color(STONE).offsetHSL(0, 0, (c % 2 ? -0.03 : 0.02)).getHex(), kitBoxG(L, 0.7, 0.3), cx, y, zW + 0.16, 0);
}
kitAdd(B, "stone", DARK, kitBoxG(L, 0.4, 0.6), cx, 0.2, zW + 0.3, 0);
kitAdd(B, "stone", 0xA8B0BA, kitBoxG(L + 0.4, 0.3, 0.8), cx, H + 0.15, zW + 0.2, 0);
kitAdd(B, "snow", SNOW, kitBoxG(L + 0.4, 0.14, 0.84), cx, H + 0.36, zW + 0.2, 0);
var n = Math.floor(L / 10);
for (var b = 0; b <= n; b++) {
var bx = x0 + b * (L / n);
kitAdd(B, "stone", STONE, kitBoxG(1.4, H + 0.2, 1.2), bx, (H + 0.2) / 2, zW + 0.6, 0);
kitAdd(B, "stone", DARK, kitBoxG(1.6, 0.3, 1.4), bx, 0.15, zW + 0.7, 0);
kitAdd(B, "snow", SNOW, kitBoxG(1.5, 0.14, 1.3), bx, H + 0.33, zW + 0.6, 0);
GR.solids.push({ x: bx, z: zW + 0.6, hw: 0.75, hd: 0.65 });
kitAdd(B, "metal", IRON, kitBoxG(0.08, 0.08, 0.7), bx, 3.0, zW + 1.5, 0);
kitAdd(B, "metal", IRON, kitBoxG(0.36, 0.06, 0.36), bx, 2.72, zW + 1.85, 0);
kitAdd(B, "glow", 0xFFD898, kitBoxG(0.28, 0.42, 0.28), bx, 2.45, zW + 1.85, 0);
kitAdd(B, "metal", IRON, kitConeG(0.26, 0.22, 4), bx, 2.82, zW + 1.85, Math.PI / 4);
glows.push([bx, 2.45, zW + 1.95]);
if (b % 2 === 0) {
var wr = new THREE.TorusGeometry(0.42, 0.13, 6, 14);
kitAdd(B, "leafy", FIR, wr, bx, 1.75, zW + 1.22, 0);
kitAdd(B, "plain", RED, kitBoxG(0.3, 0.18, 0.08), bx, 1.38, zW + 1.3, 0);
}
}
var sw = lite ? 6 : 3;
for (var g = 0; g < Math.floor(L / sw); g++) {
var gx = x0 + g * sw + sw / 2;
for (var k = 0; k < 10; k++) {
var t = k / 9, sx = gx - sw / 2 + t * sw, sy = H - 0.25 - Math.sin(t * Math.PI) * 0.7;
kitAdd(B, "leafy", new THREE.Color(0x3A6A40).offsetHSL(0, 0, (k % 2) * 0.04).getHex(), kitBallG(0.26, 1), sx, sy, zW + 0.4, 0);
if (k % 3 === 1)
kitAdd(B, "glow", [0xFFD24A, 0xFF4A3A, 0x8AD0FF][k % 3 === 1 ? (g % 3) : 0], kitBallG(0.07, 0), sx, sy - 0.18, zW + 0.62, 0);
}
kitAdd(B, "plain", RED, kitBoxG(0.32, 0.2, 0.1), gx - sw / 2, H - 0.2, zW + 0.42, 0);
}
for (var bay = 0; bay < n; bay++) {
var mx = x0 + (bay + 0.5) * (L / n), bz = zW + 2.2;
if (!clear(mx, bz + 1.5, 2.6))
continue;
var kind = (bay + (sd > 0 ? 1 : 0)) % 4;
if (kind === 0 || kind === 2) {
kitAdd(B, "stone", DARK, kitBoxG(6.4, 0.5, 1.6), mx, 0.25, bz, 0);
kitAdd(B, "snow", 0xE8EEF6, kitBoxG(6.2, 0.08, 1.4), mx, 0.53, bz, 0);
for (var s = 0; s < 5; s++) {
var bxs = mx - 2.4 + s * 1.2;
if (s === 2) {
for (var tt = 0; tt < 3; tt++)
kitAdd(B, "leafy", FIR, kitConeG(0.6 - tt * 0.15, 0.8, 8), bxs, 1.0 + tt * 0.45, bz, 0);
kitAdd(B, "snow", SNOW, kitConeG(0.2, 0.25, 8), bxs, 2.05, bz, 0);
}
else {
kitAdd(B, "leafy", 0x2A4630, kitBallG(0.42, 1), bxs, 0.78, bz, 0);
kitAdd(B, "snow", SNOW, kitBallG(0.3, 1), bxs, 0.98, bz, 0);
}
}
GR.solids.push({ x: mx, z: bz, hw: 3.2, hd: 0.8 });
}
else if (kind === 1) {
[-1.4, 1.4].forEach(function (o) {
var x = mx + o;
kitAdd(B, "wood", 0x6A4A30, kitBoxG(1.8, 0.08, 0.5), x, 0.48, bz, 0);
kitAdd(B, "wood", 0x6A4A30, kitBoxG(1.8, 0.4, 0.06), x, 0.75, bz - 0.24, 0);
[-0.8, 0.8].forEach(function (e) { kitAdd(B, "metal", IRON, kitBoxG(0.06, 0.48, 0.45), x + e, 0.24, bz, 0); });
kitAdd(B, "snow", SNOW, kitBoxG(1.7, 0.05, 0.4), x, 0.54, bz + 0.02, 0);
});
if (r() < 0.7)
people.push([mx - 1.4, bz + 0.1, 0, "", { look: { top: 0x2A4A7A, layer: "coat", layerColor: 0x3A3A44, hat: "cap", hatColor: 0xE8E0D0 } }]);
GR.solids.push({ x: mx, z: bz, hw: 2.4, hd: 0.35 });
}
else {
kitAdd(B, "metal", IRON, kitCylG(0.55, 0.35, 0.6, 12), mx, 0.75, bz + 1, 0);
[-0.3, 0.3].forEach(function (e) { kitAdd(B, "metal", IRON, kitBoxG(0.06, 0.5, 0.06), mx + e, 0.25, bz + 1, 0); });
kitAdd(B, "glow", 0xFF8A2A, kitBallG(0.4, 1), mx, 1.05, bz + 1, 0);
glows.push([mx, 1.4, bz + 1, 0xFF9A40, 3]);
kitAdd(B, "wood", 0x7A5434, kitBoxG(1.6, 0.9, 0.8), mx + 1.8, 0.45, bz, 0);
kitAdd(B, "plain", 0x6A3A22, kitCylG(0.25, 0.25, 0.12, 10), mx + 1.8, 0.96, bz, 0);
people.push([mx - 1.1, bz + 2.0, 2.4, "", { look: { top: 0x8A2A2A, layer: "coat", layerColor: 0x5A3A2A, hat: "cap", hatColor: 0xC83A3A } }]);
if (!lite)
people.push([mx + 0.9, bz + 2.2, -2.4, "", { look: { top: 0x2A6A3A, bottom: 0xC83A3A, hat: "hood", hatColor: 0xC83A3A }, child: true }]);
people.push([mx + 1.8, bz - 0.8, 0, "", { look: { top: 0xA8302A, bottom: 0x2A5A3A, hat: "hood", hatColor: 0x2A6A3A }, child: true }]);
GR.solids.push({ x: mx, z: bz + 1, r: 0.7 }, { x: mx + 1.8, z: bz, hw: 0.9, hd: 0.5 });
}
for (var d = 0; d < (lite ? 1 : 3); d++) {
var dx = mx + (r() - 0.5) * (L / n - 2);
kitAdd(B, "snow", 0xF4F7FC, kitBallG(1, 1), dx, -0.55, zW + 1.1 + r() * 0.5, 0);
}
}
for (var w = 0; w < (lite ? 2 : 4); w++) {
var wx = sd * (S.x1 + 4 + w * 7), wz = zW + 6 + (w % 2) * 3;
if (!clear(wx, wz, 0.8))
continue;
people.push([wx, wz, sd > 0 ? -1.2 : 1.2, "", { walk: lite ? 0 : 5, look: w % 2 ? { top: 0x2A6A3A, bottom: 0xC83A3A, hat: "hood", hatColor: 0xC83A3A } : { top: [0x5A3A6A, 0x2A4A7A][w % 2], layer: "coat", layerColor: 0x6A4A2E, hat: "cap", hatColor: 0xE8E0D0 }, child: w % 2 === 1 }]);
}
});
var out = kitPress(B, G);
out.forEach(function (m) { m.castShadow = !lite; m.receiveShadow = true; m.name = "nps-foot"; });
glows.forEach(function (q, i) { if (lite && i % 2)
return; var s = wGlow(q[3] || 0xFFC870, q[4] || 2.0, 0.5); s.position.set(q[0], q[1], q[2]); G.add(s); });
swkPeople(G, "nps", people, function () { return 0; });
}
];
});
