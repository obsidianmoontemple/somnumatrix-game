/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(545, function () {
"use strict";
return [
function (sh, mat) {
if (!mat || !mat.userData || mat.userData.thx !== 1 || !THX.ready)
return;
if (sh.fragmentShader.indexOf("thxWP") >= 0)
return;
sh.vertexShader = "uniform vec3 thxCam; varying vec3 thxWP; varying vec3 thxWN;\n" + sh.vertexShader.replace("#include <begin_vertex>", THX_VERT).replace("#include <project_vertex>", THX_VERT2);
var f = "uniform sampler2D thxA; uniform sampler2D thxB; uniform float thxK; varying vec3 thxWP; varying vec3 thxWN;\n" + (THX.lite ? "#define THX_LITE\n" : "") + (mat.map ? (thxPhoto(mat.map) ? "#define THX_OVER\n#define THX_PHOTO\n" : "#define THX_OVER\n") : "") + sh.fragmentShader;
f = f.replace("#include <color_fragment>", mat.userData.thxCrown ? THX_CFRAG : THX_FRAG);
sh.fragmentShader = f;
sh.uniforms.thxA = THX.u.A;
sh.uniforms.thxB = THX.u.B;
sh.uniforms.thxK = THX.u.K;
sh.uniforms.thxCam = THX.u.cam;
},
function (o, m) {
if (!m || (m.map && !thxPainted(m.map) && !thxPhoto(m.map)) || m.isShaderMaterial || m.isMeshBasicMaterial || m.wireframe || m.envMap)
return "r2";
if (!(m.isMeshLambertMaterial || m.isMeshPhongMaterial || m.isMeshStandardMaterial || m.isMeshToonMaterial))
return "r3";
if ((m.transparent && m.opacity < 0.97) || m.alphaTest > 0)
return "r4";
if (m.side === THREE.BackSide)
return "r5";
if (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) > 0.3)
return "r6";
var u = m.userData || {};
if ((u.noPhoto && ((m.map && !thxPhoto(m.map)) || o.userData.noPhoto)) || u.realSoft || u.realSkin || u.realFur || u.realHair || u.realWater || u.realKind || u.wsfSkip || u.thxSkip)
return "r8";
if (m.onBeforeCompile !== THX_DEFOBC && !m.__real)
return "r10";
if (m.onBeforeCompile === THX_DEFOBC && m.customProgramCacheKey !== THX_DEFKEY)
return "r11";
if (m.metalness > 0.5)
return "r12";
if (o.isSkinnedMesh || o.isPoints || o.isLine || o.isSprite)
return "r13";
var g = o.geometry;
if (!g || !g.attributes || !g.attributes.normal || !g.attributes.position)
return "r14";
if (thxOnBody(o))
return "r15";
for (var p = o, k = 0; p && k < 5; p = p.parent, k++) {
var pu = p.userData;
if (pu && (pu.person || pu.npc || pu.folk || pu.creature || pu.dreamer || pu.presence || pu.vehicle || pu.thxSkip))
return "r17";
if (p.name && THX_SKIPNAME.test(p.name))
return "r18";
}
if (!g.boundingBox)
g.computeBoundingBox();
var b = g.boundingBox;
if (!b)
return "r20";
o.getWorldScale(THX_V);
var d = [(b.max.x - b.min.x) * Math.abs(THX_V.x), (b.max.y - b.min.y) * Math.abs(THX_V.y), (b.max.z - b.min.z) * Math.abs(THX_V.z)].sort(function (x, y) { return y - x; });
if (!(d[0] * d[1] >= 0.2) || d[0] > 40000)
return "r24";
m.color.getHSL(THX_HSL);
if (!m.vertexColors && (b.max.y - b.min.y) * Math.abs(THX_V.y) < 0.6 && d[0] * d[1] > 300 && THX_HSL.h > 0.45 && THX_HSL.h < 0.7 && THX_HSL.s > 0.2)
return "water";
if (!m.vertexColors && (THX_HSL.l < 0.05))
return "r27";
return "";
},
function (m) {
m.userData.thx = 1;
THX.n++;
if (m.onBeforeCompile !== THX_DEFOBC) {
var rk = m.customProgramCacheKey;
m.customProgramCacheKey = function () { return rk.call(this) + "|thx" + (this.userData && this.userData.thx === 1 ? 1 : 0) + (this.map ? (thxPhoto(this.map) ? "p" : "m") : ""); };
}
else {
m.onBeforeCompile = function (sh) { thxShader(sh, this); };
m.customProgramCacheKey = function () { return "thx|" + (this.userData && this.userData.thx === 1 ? 1 : 0) + (this.map ? (thxPhoto(this.map) ? "p" : "m") : ""); };
}
m.needsUpdate = true;
},
function (on) {
THX.u.K.value = on ? 1 : 0;
THX_GLARED.forEach(function (r) {
var m = r[0];
if (m.isMeshPhongMaterial) {
if (!r.on) {
r.on = [m.shininess, m.specular ? m.specular.clone() : null];
}
var v = on ? r.on : [r[1], r[2]];
m.shininess = v[0];
if (v[1] && m.specular)
m.specular.copy(v[1]);
m.needsUpdate = true;
}
else {
if (r.on == null)
r.on = m.roughness;
m.roughness = on ? r.on : r[1];
}
});
},
function (o, m) {
if (!m || m.map && m.map.isVideoTexture)
return;
var u = m.userData || {};
if (u.realWater || u.realKind || u.noPhoto || m.transparent || m.metalness > 0.5)
return;
if (o.name && /water|sea|ice|glass|crystal|mirror|gem|jewel|emerald|pool|lake|river|wet|window|pane|chrome|steel|gold|silver/i.test(o.name))
return;
if (!m.color)
return;
m.color.getHSL(THX_HSL);
if (THX_HSL.l < 0.25 || (THX_HSL.h > 0.42 && THX_HSL.h < 0.75 && THX_HSL.s > 0.12))
return;
if (m.isMeshPhongMaterial && m.shininess > 60) {
THX_GLARED.push([m, m.shininess, m.specular ? m.specular.clone() : null]);
m.shininess = 40;
if (m.specular)
m.specular.multiplyScalar(0.6);
THX.glare++;
m.needsUpdate = true;
}
else if (m.isMeshStandardMaterial && !m.roughnessMap && m.roughness < 0.22) {
THX_GLARED.push([m, m.roughness]);
m.roughness = 0.42;
THX.glare++;
}
},
function (o, g, t) {
var uv = g.attributes.uv, pos = g.attributes.position, idx = g.index;
if (!uv || !pos)
return 1e9;
var im = t.image, W = im && (im.width || im.naturalWidth) || 0, H = im && (im.height || im.naturalHeight) || 0;
if (!W)
return 1e9;
var nT = idx ? idx.count / 3 : pos.count / 3, step = Math.max(1, Math.floor(nT / 24)), d = [];
for (var ti = 0; ti < nT && d.length < 24; ti += step) {
var i0 = idx ? idx.getX(ti * 3) : ti * 3, i1 = idx ? idx.getX(ti * 3 + 1) : ti * 3 + 1;
THX_A.fromBufferAttribute(pos, i0).applyMatrix4(o.matrixWorld);
THX_B.fromBufferAttribute(pos, i1).applyMatrix4(o.matrixWorld);
var lw = THX_A.distanceTo(THX_B);
if (lw < 0.2)
continue;
var du = (uv.getX(i1) - uv.getX(i0)) * Math.abs(t.repeat.x) * W, dv = (uv.getY(i1) - uv.getY(i0)) * Math.abs(t.repeat.y) * H;
d.push(Math.hypot(du, dv) / lw);
}
if (!d.length)
return 1e9;
d.sort(function (a, b) { return a - b; });
return d[d.length >> 1];
},
function (o, g, t, tile) {
var pos = g.attributes.position, nr = g.attributes.normal, uv = g.attributes.uv;
if (!pos || !uv)
return false;
o.getWorldScale(THX_SC);
var sx = Math.abs(THX_SC.x) || 1, sy = Math.abs(THX_SC.y) || 1, sz = Math.abs(THX_SC.z) || 1;
var kx = 1 / (tile * Math.abs(t.repeat.x || 1)), ky = 1 / (tile * Math.abs(t.repeat.y || 1));
if (!nr) {
g.computeVertexNormals();
nr = g.attributes.normal;
}
for (var i = 0; i < pos.count; i++) {
var x = pos.getX(i) * sx, y = pos.getY(i) * sy, z = pos.getZ(i) * sz, ax = Math.abs(nr.getX(i)), ay = Math.abs(nr.getY(i)), az = Math.abs(nr.getZ(i));
if (ay >= ax && ay >= az)
uv.setXY(i, x * kx, z * ky);
else if (ax >= az)
uv.setXY(i, z * kx, y * ky);
else
uv.setXY(i, x * kx, y * ky);
}
uv.needsUpdate = true;
return true;
},
function (G) {
if (!G || !THX.on)
return;
G.updateMatrixWorld(true);
var uses = new Map(), list = [], flats = [], box = new THREE.Box3(), sz = new THREE.Vector3();
G.traverse(function (o) { if (o.isMesh && o.geometry)
uses.set(o.geometry, (uses.get(o.geometry) || 0) + 1); });
G.traverse(function (o) {
if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.userData.thxFix)
return;
o.userData.thxFix = 1;
var m = o.material, g = o.geometry;
if (Array.isArray(m) || !m || !g || !g.attributes || !g.attributes.position)
return;
if (!g.boundingBox)
g.computeBoundingBox();
if (!g.boundingBox)
return;
box.copy(g.boundingBox).applyMatrix4(o.matrixWorld);
box.getSize(sz);
var d = [sz.x, sz.y, sz.z].sort(function (a, b) { return b - a; });
if (m.map && thxIsPhoto(m.map) && d[0] * d[1] >= 4 && d[0] < 3000 && !(o.name && THX_NOTSURF.test(o.name))) {
if (thxDensity(o, g, m.map) < 24)
list.push(o);
}
if (d[0] * d[1] >= 0.5 && d[2] < 0.06 && !m.transparent && !m.polygonOffset) {
var ax = sz.y === d[2] ? 1 : sz.x === d[2] ? 0 : 2;
flats.push({ o: o, ax: ax, c: ax === 1 ? (box.min.y + box.max.y) / 2 : ax === 0 ? (box.min.x + box.max.x) / 2 : (box.min.z + box.max.z) / 2, b: box.clone(), a: d[0] * d[1], m: m });
}
});
list.forEach(function (o) {
var g = o.geometry;
if ((uses.get(g) || 0) > 1) {
g = g.clone();
o.geometry = g;
}
if (thxMetreUVs(o, g, o.material.map, 2.5))
THX_FIX.stretch++;
});
var byAx = [[], [], []];
flats.forEach(function (f) { byAx[f.ax].push(f); });
byAx.forEach(function (L, ax) {
L.sort(function (a, b) { return a.c - b.c; });
for (var i = 0; i < L.length; i++)
for (var j = i + 1; j < L.length && L[j].c - L[i].c < 0.006; j++) {
var A = L[i], B = L[j];
if (A.m === B.m || A.o.renderOrder !== B.o.renderOrder || A.done || B.done)
continue;
var ov = A.b.clone().intersect(B.b);
if (ov.isEmpty())
continue;
ov.getSize(sz);
var oa = ax === 1 ? sz.x * sz.z : ax === 0 ? sz.y * sz.z : sz.x * sz.y;
if (oa < 0.3)
continue;
var S = A.a <= B.a ? A : B, o = S.o, dir = new THREE.Vector3(ax === 0 ? 1 : 0, ax === 1 ? 1 : 0, ax === 2 ? 1 : 0);
if (ax !== 1) {
var other = S === A ? B : A, ctr = new THREE.Vector3();
other.o.getWorldPosition(ctr);
var me = new THREE.Vector3();
S.b.getCenter(me);
if (me.getComponent(ax) < ctr.getComponent(ax))
dir.negate();
}
if (o.parent) {
var w0 = new THREE.Vector3(), w1 = new THREE.Vector3();
o.getWorldPosition(w0);
w1.copy(w0).addScaledVector(dir, 0.015);
o.parent.worldToLocal(w0);
o.parent.worldToLocal(w1);
o.position.add(w1.sub(w0));
o.updateMatrixWorld(true);
S.done = 1;
THX_FIX.lift++;
}
}
});
},
function (seed) {
var R = thxCrRand(seed), cl = [], n = 6 + Math.floor(R() * 4);
for (var i = 0; i < n; i++) {
var a = R() * Math.PI * 2, e = (R() * 1.25 - 0.35);
cl.push({ x: Math.cos(a) * Math.cos(e), y: Math.sin(e), z: Math.sin(a) * Math.cos(e), w: 0.55 + R() * 0.5, s: 0.28 + R() * 0.22 });
}
var ph = [R() * 9, R() * 9, R() * 9];
return function (dx, dy, dz) {
var b = 0;
for (var i = 0; i < cl.length; i++) {
var c = cl[i], dot = dx * c.x + dy * c.y + dz * c.z, ang = Math.acos(Math.max(-1, Math.min(1, dot)));
b = Math.max(b, c.w * Math.exp(-(ang * ang) / (c.s * c.s)));
}
var rf = Math.sin(dx * 7.1 + ph[0]) * Math.sin(dy * 6.3 + ph[1]) * Math.sin(dz * 7.7 + ph[2]);
var r = 0.74 + 0.34 * b + 0.06 * rf;
if (dy < -0.15)
r = Math.max(r, 1.0 - 0.1 * Math.min(1, (-dy - 0.15) / 0.5));
return r;
};
},
function (g, variant, solid) {
var key = g.uuid + "|" + variant;
if (THX_CR.geo.has(key))
return THX_CR.geo.get(key);
if (!g.boundingBox)
g.computeBoundingBox();
var bb = g.boundingBox, c = new THREE.Vector3(), h = new THREE.Vector3();
bb.getCenter(c);
bb.getSize(h).multiplyScalar(0.5);
var F = thxCrField(thxCrHash(g.uuid) + variant * 7919), out;
if (solid) {
var ico = new THREE.IcosahedronGeometry(1, THX.lite ? 2 : 3), P = ico.attributes.position;
for (var i = 0; i < P.count; i++) {
var x = P.getX(i), y = P.getY(i), z = P.getZ(i), l = Math.hypot(x, y, z) || 1, r = F(x / l, y / l, z / l);
P.setXYZ(i, c.x + x / l * r * h.x, c.y + y / l * r * h.y, c.z + z / l * r * h.z);
}
ico = thxCrIndex(ico);
ico.computeVertexNormals();
var U = ico.attributes.uv;
if (U) {
var Q = ico.attributes.position;
for (var j = 0; j < Q.count; j++) {
var dx = Q.getX(j) - c.x, dy = Q.getY(j) - c.y, dz = Q.getZ(j) - c.z;
U.setXY(j, 0.5 + Math.atan2(dz, dx) / 6.2832, 0.5 + Math.atan2(dy, Math.hypot(dx, dz)) / 3.1416);
}
}
out = ico;
}
else {
out = g.clone();
var Pp = out.attributes.position, N = out.attributes.normal;
for (var k = 0; k < Pp.count; k++) {
var px = (Pp.getX(k) - c.x) / (h.x || 1), py = (Pp.getY(k) - c.y) / (h.y || 1), pz = (Pp.getZ(k) - c.z) / (h.z || 1), pl = Math.hypot(px, py, pz) || 1, s = F(px / pl, py / pl, pz / pl);
Pp.setXYZ(k, c.x + (Pp.getX(k) - c.x) * s, c.y + (Pp.getY(k) - c.y) * s, c.z + (Pp.getZ(k) - c.z) * s);
if (N)
N.setXYZ(k, px / pl, py / pl * 1.2, pz / pl);
}
if (N)
N.needsUpdate = true;
}
out.computeBoundingBox();
out.computeBoundingSphere();
out.userData = Object.assign({}, g.userData, { thxCrown: 1 });
if (g.userData && g.userData.shared)
out.userData.shared = 1;
THX_CR.geo.set(key, out);
return out;
},
function (g) {
var P = g.attributes.position, map = {}, pos = [], idx = [];
for (var i = 0; i < P.count; i++) {
var x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = Math.round(x * 1e4) + "," + Math.round(y * 1e4) + "," + Math.round(z * 1e4), j = map[k];
if (j === undefined) {
j = map[k] = pos.length / 3;
pos.push(x, y, z);
}
idx.push(j);
}
var o = new THREE.BufferGeometry();
o.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
o.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
o.setIndex(idx);
g.dispose();
return o;
},
function (m) {
if (!m || !m.color || m.isMeshBasicMaterial || m.isShaderMaterial || m.wireframe)
return false;
if (m.emissive && (m.emissive.r + m.emissive.g + m.emissive.b) > 0.25)
return false;
if (m.transparent && !(m.alphaTest > 0) && m.opacity < 0.97)
return false;
if (m.metalness > 0.3 || m.envMap || (m.shininess || 0) > 80)
return false;
var u = m.userData || {};
if (u.thxSkip || u.realWater || u.realSkin || u.realHair || u.realFur || u.realSoft)
return false;
m.color.getHSL(THX_CRHSL);
return true;
},
function (g) {
if (g.userData && g.userData.thxCrown)
return false;
var t = g.type;
if (t === "SphereGeometry" || t === "IcosahedronGeometry" || t === "DodecahedronGeometry" || t === "OctahedronGeometry")
return true;
if (g.userData && g.userData.leaves)
return true;
var P = g.attributes && g.attributes.position;
if (!P || P.count < 12 || P.count > 6000)
return false;
if (!g.boundingBox)
g.computeBoundingBox();
var bb = g.boundingBox, c = new THREE.Vector3(), h = new THREE.Vector3();
bb.getCenter(c);
bb.getSize(h).multiplyScalar(0.5);
if (Math.min(h.x, h.y, h.z) < 0.3 * Math.max(h.x, h.y, h.z))
return false;
var lo = 0, n = 0;
for (var i = 0; i < P.count; i += Math.max(1, P.count >> 7)) {
var x = (P.getX(i) - c.x) / (h.x || 1), y = (P.getY(i) - c.y) / (h.y || 1), z = (P.getZ(i) - c.z) / (h.z || 1), d = Math.hypot(x, y, z);
n++;
if (d < 0.55 || d > 1.75)
lo++;
}
return lo <= n * 0.2;
},
function (o) {
var P = o.parent;
if (!P)
return false;
var ch = P.children;
if (ch.length > 400)
return false;
if (!o.geometry.boundingSphere)
o.geometry.computeBoundingSphere();
var r = o.geometry.boundingSphere.radius * Math.max(o.scale.x, o.scale.z), cx = o.position.x, cz = o.position.z, cy = o.position.y;
for (var i = 0; i < ch.length; i++) {
var t = ch[i];
if (t === o || !t.isMesh || t.isInstancedMesh)
continue;
var tg = t.geometry && t.geometry.type;
if (!(tg === "CylinderGeometry" || tg === "ConeGeometry"))
continue;
var tm = Array.isArray(t.material) ? t.material[0] : t.material;
if (!thxCrBrown(tm))
continue;
if (Math.hypot(t.position.x - cx, t.position.z - cz) < Math.max(0.6, r * 0.7) && t.position.y < cy)
return t;
}
return null;
},
function (o) {
var P = o.parent;
if (!P)
return false;
var ch = P.children;
for (var i = 0; i < ch.length; i++) {
var t = ch[i];
if (t === o || !t.isInstancedMesh || t.count !== o.count)
continue;
var tm = Array.isArray(t.material) ? t.material[0] : t.material;
if (thxCrBrown(tm))
return t;
if (tm && tm.alphaTest > 0 && tm.map && thxCrFoliage(tm) && thxCrGreen())
return true;
}
return null;
},
function (o) {
if (!o.isMesh || o.isSkinnedMesh || THX_CR.done.has(o))
return false;
var m = o.material, g = o.geometry;
if (Array.isArray(m) || !g || !g.attributes || !g.attributes.position)
return false;
if (o.userData.thxSkip || o.userData.noPhoto && !o.userData.rtPart || o.userData.baked)
return false;
for (var a = o.parent; a; a = a.parent) {
if (a.name === "kit-trees" || a.userData && a.userData.thxSkip)
return false;
}
if (!thxCrFoliage(m))
return false;
var leaf = o.userData.rtPart === "leaf" || (g.userData && g.userData.leaves) || (m.userData && (m.userData.ctuLeaf || m.userData.leaf));
if (!thxCrGreen() && !(leaf && m.map && THX_CRHSL.s < 0.15))
return false;
if (THX_CRNAME.test(o.name || "") || thxCrNamed(o, THX_CRNAME) && !thxCrNamed(o, THX_TREENAME))
return false;
if (thxOnBody(o))
return false;
for (var p = o.parent, k = 0; p && k < 5; p = p.parent, k++) {
var pu = p.userData;
if (pu && (pu.person || pu.npc || pu.folk || pu.creature || pu.dreamer || pu.presence || pu.vehicle || pu.thxSkip || pu.limbs))
return false;
}
if (!thxCrRound(g))
return false;
if (!g.boundingBox)
g.computeBoundingBox();
g.boundingBox.getSize(THX_CRV);
o.getWorldScale(THX_CRS);
var sz = Math.max(THX_CRV.x * Math.abs(THX_CRS.x), THX_CRV.y * Math.abs(THX_CRS.y), THX_CRV.z * Math.abs(THX_CRS.z));
if (!o.isInstancedMesh && (sz < 0.9 || sz > 60))
return false;
if (o.isInstancedMesh && (sz < 0.5 || sz > 60))
return false;
if (leaf || (m.alphaTest > 0 && m.map))
return true;
if (thxCrNamed(o, THX_TREENAME))
return true;
return !!(o.isInstancedMesh ? thxCrTrunkI(o) : thxCrTrunk(o));
},
function (o, adopt) {
var g = o.geometry, m = o.material, solid = !(m.alphaTest > 0) && !(g.userData && g.userData.leaves);
o.getWorldPosition(THX_CRV);
var v = o.isInstancedMesh ? 0 : Math.abs(Math.floor(THX_CRV.x * 0.37 + THX_CRV.z * 0.61)) % 4;
var ng = solid ? thxCrGeo(g, v, true) : g, nm = thxCrMat(m);
var tr = null;
try {
tr = o.isInstancedMesh ? thxCrTrunkI(o) : thxCrTrunk(o);
if (tr === true)
tr = null;
}
catch (e) { }
if (adopt && tr && typeof thxGrAdopt === "function")
try {
thxGrAdopt(o, tr);
}
catch (e) { }
THX_CR.swap.push([o, g, ng, m, nm]);
THX_CR.done.add(o);
o.geometry = ng;
o.material = nm;
THX_CR.n++;
},
function (G, adopt) {
if (!G || !THX.on || window.THX_CROWN_OFF)
return;
var list = [];
G.updateMatrixWorld(true);
G.traverse(function (o) { try {
if (thxCrWants(o))
list.push(o);
}
catch (e) { } });
list.forEach(function (o) { try {
thxCrown(o, adopt);
}
catch (e) {
if (window.console)
console.warn("[texture hunt] crown", e);
} });
return list.length;
},
function () {
var s = new Set(), v = new THREE.Vector3();
RT.list.forEach(function (w) {
var o = w.deref();
if (!o || THX_GR.pool.indexOf(o) >= 0)
return;
try {
if (o.getWorldPosition && o.parent)
o.getWorldPosition(v);
else if (o.matrixWorld)
v.setFromMatrixPosition(o.matrixWorld);
else if (o.position)
v.copy(o.position);
else
return;
}
catch (e) {
return;
}
for (var dx = -1; dx <= 1; dx++)
for (var dz = -1; dz <= 1; dz++)
s.add((Math.round(v.x / 3) + dx) + "," + (Math.round(v.z / 3) + dz));
});
return s;
},
function (crown, trunk, i, known, W) {
var cg = crown.geometry, tg = trunk.geometry;
if (!cg.boundingBox)
cg.computeBoundingBox();
if (!tg.boundingBox)
tg.computeBoundingBox();
var top, base, x, z;
if (crown.isInstancedMesh) {
crown.getMatrixAt(i, THX_GRM);
THX_GRM.premultiply(crown.matrixWorld);
THX_GRB.copy(cg.boundingBox).applyMatrix4(THX_GRM);
top = THX_GRB.max.y;
trunk.getMatrixAt(i, THX_GRM);
THX_GRM.premultiply(trunk.matrixWorld);
THX_GRB.copy(tg.boundingBox).applyMatrix4(THX_GRM);
base = THX_GRB.min.y;
}
else {
THX_GRB.copy(cg.boundingBox).applyMatrix4(crown.matrixWorld);
top = THX_GRB.max.y;
THX_GRB.copy(tg.boundingBox).applyMatrix4(trunk.matrixWorld);
base = THX_GRB.min.y;
}
x = (THX_GRB.min.x + THX_GRB.max.x) / 2;
z = (THX_GRB.min.z + THX_GRB.max.z) / 2;
var h = top - base;
if (!(h >= 2.5 && h <= 45))
return;
if (known.has(Math.round(x / 3) + "," + Math.round(z / 3)))
return;
var col = crown.material && crown.material.color ? crown.material.color.clone() : new THREE.Color(0x4E7A34);
if (crown.isInstancedMesh && crown.instanceColor) {
var ic = new THREE.Color();
crown.getColorAt(i, ic);
col.multiply(ic);
}
var hs = {};
col.getHSL(hs);
if ((hs.h > 0.15 && hs.h < 0.48) || hs.s < 0.15)
col.setHex(0x4E7A34);
THX_GR.trees.push({ x: x, y: base, z: z, h: h, a: Math.abs(x * 0.37 + z * 0.91) % 6.283, c: col, ims: crown.isInstancedMesh ? W.ims : null, i: i, ms: crown.isInstancedMesh ? null : W.ms, top: W.top, hid: false, saved: null });
},
function (crown, trunk) {
if (!thxGrOk() || !trunk || trunk === true)
return;
if (!THX_GR.known)
THX_GR.known = thxGrKnown();
crown.updateMatrixWorld(true);
trunk.updateMatrixWorld(true);
var top = crown;
while (top.parent && !(top.name && /^world-/.test(top.name)))
top = top.parent;
if (crown.isInstancedMesh) {
var ims = crown.parent.children.filter(function (c) { return c.isInstancedMesh && c.count === crown.count; });
var W = { ims: ims, top: top };
for (var i = 0; i < crown.count; i++)
thxGrNote(crown, trunk, i, THX_GR.known, W);
}
else
thxGrNote(crown, trunk, 0, THX_GR.known, { ms: [crown, trunk], top: top });
},
function (T, hide) {
if (T.hid === hide)
return;
T.hid = hide;
if (T.ims) {
THX_GR.Z = THX_GR.Z || new THREE.Matrix4().makeScale(0, 0, 0);
if (hide && !T.saved)
T.saved = T.ims.map(function (im) { var m = new THREE.Matrix4(); im.getMatrixAt(T.i, m); return m; });
T.ims.forEach(function (im, j) { im.setMatrixAt(T.i, hide ? THX_GR.Z : T.saved[j]); im.instanceMatrix.needsUpdate = true; });
}
else
T.ms.forEach(function (m) { if (hide) {
m.userData.thxGrVis = m.visible;
m.visible = false;
}
else
m.visible = m.userData.thxGrVis !== false; });
},
function (dt) {
if (!THX_GR.trees.length)
return;
var now = performance.now();
if (now < THX_GR.at)
return;
THX_GR.at = now + 500;
var on = thxGrOk() && rtWanted(), cam = camera.position, near = [], lim = (RT.near || 170);
THX_GR.trees = THX_GR.trees.filter(function (T) { var t = T.top; while (t && t.parent)
t = t.parent; if (t === scene)
return true; if (T.hid)
thxGrHide(T, false); return !!T.top.parent; });
if (on)
for (var i = 0; i < THX_GR.trees.length; i++) {
var T = THX_GR.trees[i], vis = T.top.visible !== false;
if (!vis)
continue;
var dx = T.x - cam.x, dz = T.z - cam.z, d = dx * dx + dz * dz;
if (d < lim * lim)
near.push({ T: T, d: d });
}
near.sort(function (a, b) { return a.d - b.d; });
if (near.length > 260)
near.length = 260;
thxGrPool(near.length);
var want = new Set();
near.forEach(function (q, j) {
var p = THX_GR.pool[j], T = q.T;
want.add(T);
if (p.userData.thxT !== T) {
p.userData.thxT = T;
p.position.set(T.x, T.y, T.z);
p.rotation.y = T.a;
p.scale.setScalar(T.h / 13);
p.userData.rtKind = Math.abs(Math.round(T.x * 7.13 + T.z * 3.71)) % 3 === 2 ? "ash" : "oak";
p.userData.rtCol = T.c;
p.userData.rtHid = false;
p.updateMatrixWorld(true);
}
p.visible = true;
thxGrHide(T, !!p.userData.rtHid);
});
for (var k = near.length; k < THX_GR.pool.length; k++) {
var p2 = THX_GR.pool[k];
if (p2.userData.thxT) {
var T2 = p2.userData.thxT;
p2.userData.thxT = null;
if (!want.has(T2))
thxGrHide(T2, false);
}
p2.visible = false;
}
THX_GR.trees.forEach(function (T) { if (T.hid && !want.has(T))
thxGrHide(T, false); });
THX_GR.n = near.length;
}
];
});
