/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(542, function () {
return [
function (m) {
if (!m.isMesh || m.isInstancedMesh || m.isSkinnedMesh || m.isSprite || m.isLine || m.isPoints)
return false;
if (!m.visible || m.children.length || m.userData.noBatch || m.morphTargetInfluences)
return false;
if (m.onBeforeRender && m.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender)
return false;
var mt = m.material, g = m.geometry;
if (!mt || Array.isArray(mt) || mt.transparent || mt.opacity < 1 || mt.alphaTest > 0 || mt.isShaderMaterial || mt.isRawShaderMaterial)
return false;
if (!g || !g.isBufferGeometry || !g.attributes.position || g.morphAttributes && Object.keys(g.morphAttributes).length)
return false;
if (g.attributes.position.count > 6000)
return false;
return true;
},
function (mt, noCol) {
if (mt.onBeforeCompile && mt.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile)
return mt.uuid;
var k = [mt.type, mt.color && !noCol ? mt.color.getHex() : "", mt.emissive ? mt.emissive.getHex() : "", mt.emissiveIntensity, mt.roughness, mt.metalness, mt.shininess,
mt.specular ? mt.specular.getHex() : "", mt.envMapIntensity, mt.side, mt.flatShading, mt.vertexColors, mt.fog, mt.wireframe, mt.depthWrite, mt.depthTest,
mt.polygonOffset, mt.polygonOffsetFactor, mt.polygonOffsetUnits, mt.toneMapped, mt.dithering, mt.colorWrite, mt.normalScale ? mt.normalScale.x + "," + mt.normalScale.y : "", mt.aoMapIntensity, mt.lightMapIntensity, mt.bumpScale, mt.displacementScale];
for (var i = 0; i < SBT_TX.length; i++) {
var t = mt[SBT_TX[i]];
k.push(t ? t.uuid : "");
}
return k.join("|");
},
function (root) {
if (!root || typeof THREE === "undefined")
return 0;
SBT.runs = (SBT.runs || 0) + 1;
root.updateMatrixWorld(true);
var inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), B = {}, order = [];
(function walk(o, top) {
for (var i = 0; i < o.children.length; i++) {
var c = o.children[i], t = top || (c.isMesh && !c.children.length ? root : c);
if (c.name === "sbt-cell" || c.userData.noBatch)
continue;
if (c.isMesh && !c.__sbt && !c.userData.sbtMoved && sbtOk(c)) {
var L = new THREE.Matrix4().multiplyMatrices(inv, c.matrixWorld), e = L.elements;
var k = sbtSig(c.material, true) + "|" + t.uuid + "|" + Math.floor(e[12] / SBT.cell) + "," + Math.floor(e[14] / SBT.cell) + "|" + (c.geometry.attributes.color ? "c" : "") + (c.geometry.attributes.uv ? "u" : "");
if (!B[k]) {
B[k] = { mat: c.material, list: [] };
order.push(k);
}
B[k].list.push({ m: c, L: L });
}
else if (!c.isMesh || c.children.length)
walk(c, t);
}
})(root, null);
var made = 0, cells = [];
order.forEach(function (k) {
var b = B[k];
if (b.list.length < SBT.min)
return;
var vc = sbtMix(b.list), mg = sbtGeo(b.list);
var mesh = new THREE.Mesh(mg, vc || b.mat);
mesh.name = "sbt-cell";
mesh.raycast = function () { };
mesh.userData.noBatch = 1;
mesh.userData.sbtCell = 1;
mesh.matrixAutoUpdate = false;
mesh.castShadow = b.list.some(function (it) { return it.m.castShadow; });
mesh.receiveShadow = b.list.some(function (it) { return it.m.receiveShadow; });
root.add(mesh);
mesh.updateMatrixWorld(true);
var cell = { mesh: mesh, root: root, list: b.list, off: false, nh: 0, vc: !!vc };
b.list.forEach(function (it) {
var m = it.m;
it.par = m.parent;
it.geo = m.geometry;
it.mat = m.material;
it.sig = sbtSig(m.material);
it.L0 = it.L.elements.slice();
it.anc = [];
for (var q = m.parent; q && q !== root; q = q.parent)
it.anc.push(q);
it.vis = true;
m.__sbt = { cell: cell, it: it };
Object.defineProperty(m, "visible", { configurable: true, enumerable: true, get: function () { return SBT.drawing && !cell.split ? false : it.vis; }, set: function (v) { v = !!v; if (v === it.vis)
return; it.vis = v; cell.nh += v ? -1 : 1; } });
});
cells.push(cell);
made += b.list.length;
});
var S = root.userData.sbt;
if (!S) {
S = root.userData.sbt = { cells: [] };
}
S.cells = S.cells.concat(cells);
made += sbtLocal(root, S);
try {
made += sbsShadows(root, S);
}
catch (e) {
if (!SBT.sbsWarn && window.console) {
SBT.sbsWarn = 1;
console.warn("[shadow batch]", e);
}
}
if (S.cells.length && SBT.worlds.indexOf(root) < 0) {
SBT.worlds.push(root);
}
if (S.cells.length)
sbtWatch();
SBT.lastMade = made;
return made;
},
function (root, S) {
var made = 0, groups = [];
root.traverse(function (o) { if (o === root || o.isMesh || o.name === "sbt-cell" || o.userData.noBatch)
return; if (o.children.length >= 2)
groups.push(o); });
groups.forEach(function (P) {
var B = {}, order = [], C = [], x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
for (var i = 0; i < P.children.length; i++) {
var c = P.children[i];
if (!c.isMesh || c.__sbt || c.name === "sbt-cell" || !sbtOk(c))
continue;
if (c.userData.noBatch && !c.userData.sbtMoved)
continue;
if (c.matrixAutoUpdate)
c.updateMatrix();
var e = c.matrix.elements;
C.push(c);
x0 = Math.min(x0, e[12]);
x1 = Math.max(x1, e[12]);
z0 = Math.min(z0, e[14]);
z1 = Math.max(z1, e[14]);
}
var small = x1 - x0 < SBT.cell && z1 - z0 < SBT.cell;
for (i = 0; i < C.length; i++) {
c = C[i];
e = c.matrix.elements;
var k = sbtSig(c.material, true) + "|" + (small ? "" : Math.floor(e[12] / SBT.cell) + "," + Math.floor(e[14] / SBT.cell)) + "|" + (c.geometry.attributes.color ? "c" : "") + (c.geometry.attributes.uv ? "u" : "");
if (!B[k]) {
B[k] = { mat: c.material, list: [] };
order.push(k);
}
B[k].list.push({ m: c, L: c.matrix.clone() });
}
order.forEach(function (k) {
var b = B[k];
if (b.list.length < 2)
return;
b.list.forEach(function (it) { it.L0 = it.L.elements.slice(); });
var vc = sbtMix(b.list), mesh = new THREE.Mesh(sbtGeo(b.list), vc || b.mat);
mesh.name = "sbt-cell";
mesh.raycast = function () { };
mesh.userData.noBatch = 1;
mesh.userData.sbtCell = 1;
mesh.matrixAutoUpdate = false;
mesh.castShadow = b.list.some(function (it) { return it.m.castShadow; });
mesh.receiveShadow = b.list.some(function (it) { return it.m.receiveShadow; });
mesh.frustumCulled = b.list.every(function (it) { return it.m.frustumCulled !== false; });
mesh.renderOrder = b.list[0].m.renderOrder;
P.add(mesh);
var cell = { mesh: mesh, root: root, frame: P, loc: true, list: b.list, off: false, nh: 0, min: 2, vc: !!vc };
b.list.forEach(function (it) {
var m = it.m;
it.par = P;
it.geo = m.geometry;
it.mat = m.material;
it.sig = sbtSig(m.material);
it.anc = [];
it.vis = true;
m.__sbt = { cell: cell, it: it };
delete m.visible;
Object.defineProperty(m, "visible", { configurable: true, enumerable: true, get: function () { return SBT.drawing && !cell.split ? false : it.vis; }, set: function (v) { v = !!v; if (v === it.vis)
return; it.vis = v; cell.nh += v ? -1 : 1; } });
});
S.cells.push(cell);
made += b.list.length;
});
});
return made;
},
function (list) {
var h = list[0].m.material.color ? list[0].m.material.color.getHex() : null, mixed = false;
for (var i = 1; i < list.length; i++) {
var c = list[i].m.material.color;
if ((c ? c.getHex() : null) !== h) {
mixed = true;
break;
}
}
if (!mixed || h === null)
return null;
var m0 = list[0].m.material, k = sbtSig(m0, true), vm = SBT_VC[k];
if (!vm) {
vm = m0.clone();
vm.color.setRGB(1, 1, 1);
vm.vertexColors = true;
vm.needsUpdate = true;
vm.userData = { sbtVc: 1 };
SBT_VC[k] = vm;
}
list.forEach(function (it) { it.col = it.m.material.color.clone(); it.vca = !!it.m.material.vertexColors; });
return vm;
},
function (list) {
var n = 0, ni = 0, col = false, uv = false, idx = false, L = new THREE.Matrix4(), N = new THREE.Matrix3(), V = new THREE.Vector3();
list.forEach(function (it) { var g = it.m.geometry; col = col || !!g.attributes.color || !!it.col; uv = uv || !!g.attributes.uv; n += g.attributes.position.count; if (g.index)
idx = true; });
list.forEach(function (it) { var g = it.m.geometry; ni += g.index ? g.index.count : g.attributes.position.count; });
var pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), u = uv ? new Float32Array(n * 2) : null, cc = col ? new Float32Array(n * 3) : null, ix = idx ? (n > 65535 ? new Uint32Array(ni) : new Uint16Array(ni)) : null, o = 0, oi = 0;
list.forEach(function (it) {
var g = it.m.geometry, P = g.attributes.position, c = P.count, Nn = g.attributes.normal;
L.fromArray(it.L0 || it.L.elements);
N.getNormalMatrix(L);
if (!Nn) {
g = g.clone();
g.computeVertexNormals();
Nn = g.attributes.normal;
}
for (var i = 0; i < c; i++) {
var q = (o + i) * 3;
V.fromBufferAttribute(P, i).applyMatrix4(L);
pos[q] = V.x;
pos[q + 1] = V.y;
pos[q + 2] = V.z;
V.fromBufferAttribute(Nn, i).applyMatrix3(N).normalize();
nor[q] = V.x;
nor[q + 1] = V.y;
nor[q + 2] = V.z;
}
if (u && g.attributes.uv) {
var U = g.attributes.uv;
for (i = 0; i < c; i++) {
u[(o + i) * 2] = U.getX(i);
u[(o + i) * 2 + 1] = U.getY(i);
}
}
if (cc) {
var C = g.attributes.color, own = C && C.itemSize >= 3 && (!it.col || it.vca);
for (i = 0; i < c; i++) {
var k = (o + i) * 3;
if (own) {
cc[k] = C.getX(i);
cc[k + 1] = C.getY(i);
cc[k + 2] = C.getZ(i);
}
else {
cc[k] = 1;
cc[k + 1] = 1;
cc[k + 2] = 1;
}
if (it.col) {
cc[k] *= it.col.r;
cc[k + 1] *= it.col.g;
cc[k + 2] *= it.col.b;
}
}
}
var flip = L.determinant() < 0;
if (ix) {
if (g.index) {
var I = g.index.array, ic = g.index.count;
for (var j = 0; j < ic; j += 3) {
ix[oi + j] = I[j] + o;
ix[oi + j + 1] = I[j + (flip ? 2 : 1)] + o;
ix[oi + j + 2] = I[j + (flip ? 1 : 2)] + o;
}
oi += ic;
}
else {
for (j = 0; j < c; j += 3) {
ix[oi + j] = o + j;
ix[oi + j + 1] = o + j + (flip ? 2 : 1);
ix[oi + j + 2] = o + j + (flip ? 1 : 2);
}
oi += c;
}
}
else if (flip) {
for (j = 0; j < c; j += 3) {
sbtSwap(pos, o + j + 1, o + j + 2, 3);
sbtSwap(nor, o + j + 1, o + j + 2, 3);
if (u)
sbtSwap(u, o + j + 1, o + j + 2, 2);
if (cc)
sbtSwap(cc, o + j + 1, o + j + 2, 3);
}
}
o += c;
});
var mg = new THREE.BufferGeometry();
mg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
mg.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
if (u)
mg.setAttribute("uv", new THREE.BufferAttribute(u, 2));
if (cc)
mg.setAttribute("color", new THREE.BufferAttribute(cc, 3));
if (ix)
mg.setIndex(new THREE.BufferAttribute(ix, 1));
mg.computeBoundingSphere();
mg.computeBoundingBox();
mg.userData.sbtSrc = list.map(function (it) { return { g: it.m.geometry, L: (it.L0 || it.L.elements).slice() }; });
sbtLetGo(mg.attributes.position, mg);
sbtLetGo(mg.attributes.normal, mg);
if (u)
sbtLetGo(mg.attributes.uv, mg);
if (cc)
sbtLetGo(mg.attributes.color, mg);
if (ix)
sbtLetGo(mg.index, mg);
return mg;
},
function (a, g) {
if (!a || !a.onUpload)
return;
a.onUpload(function () {
var C = this.array.constructor, at = this, v = at.version;
at.array = SBT_NONE[C.name] || (SBT_NONE[C.name] = new C(0));
at.onUpload(function () { });
Object.defineProperty(at, "version", { configurable: true, enumerable: true, get: function () { return v; }, set: function (x) { if (x > v) {
g.userData.sbtStale = 1;
SBT.stale = (SBT.stale || 0) + 1;
} } });
});
},
function (cell, why) {
if (cell.off)
return;
cell.off = true;
SBT.offs = (SBT.offs || 0) + 1;
if (why)
(SBT.why = SBT.why || {})[why] = (SBT.why[why] || 0) + 1;
cell.list.forEach(function (it) {
var m = it.m, v = it.vis;
delete m.visible;
m.visible = v;
delete m.__sbt;
if (cell.sh) {
delete m.castShadow;
m.castShadow = it.cs;
if (why && m.name !== "sbt-cell")
m.userData.sbsNo = 1;
return;
}
if (cell.loc || why)
m.userData.noBatch = 1;
else
m.userData.sbtMoved = 1;
});
if (cell.mesh.parent)
cell.mesh.parent.remove(cell.mesh);
cell.mesh.geometry.dispose();
},
function () {
var F = SBT.frame = (SBT.frame || 0) + 1;
for (var w = 0; w < SBT.worlds.length; w++) {
var root = SBT.worlds[w], S = root.userData.sbt;
if (!S || !root.visible)
continue;
for (var c = 0; c < S.cells.length; c++) {
var cell = S.cells[c];
if (cell.off)
continue;
var split = cell.nh > 0 || !!SBT.pause;
for (var i = 0; i < cell.list.length && !split; i++) {
var A = cell.list[i].anc;
for (var j = 0; j < A.length; j++)
if (!A[j].visible) {
split = true;
break;
}
}
cell.split = split;
if (!cell.sh)
cell.mesh.visible = !split;
}
}
},
function (cell, i, why) {
var it = cell.list[i], m = it.m;
SBT.drops = (SBT.drops || 0) + 1;
if (why)
(SBT.why = SBT.why || {})[why] = (SBT.why[why] || 0) + 1;
cell.list.splice(i, 1);
if (!it.vis)
cell.nh--;
delete m.visible;
m.visible = it.vis;
delete m.__sbt;
if (cell.sh) {
delete m.castShadow;
m.castShadow = it.cs;
if (it.deep && why === "moved")
(m.userData.sbsNot = m.userData.sbsNot || []).push(cell.frame.id);
else if (m.name !== "sbt-cell" && why !== "taken away")
m.userData.sbsNo = 1;
}
else if (why === "moved" && !cell.loc)
m.userData.sbtMoved = 1;
else
m.userData.noBatch = 1;
if (cell.list.length < (cell.min || SBT.min)) {
sbtOff(cell);
return;
}
if (cell.sh) {
cell.remake = true;
return;
}
var old = cell.mesh.geometry;
cell.mesh.geometry = sbtGeo(cell.list);
old.dispose();
if (!cell.vc && (cell.mesh.material === it.mat || cell.mesh.material !== cell.list[0].m.material && sbtSig(cell.mesh.material) !== cell.list[0].sig))
cell.mesh.material = cell.list[0].m.material;
},
function () {
SBT.n = (SBT.n || 0) + 1;
if (!SBT_M) {
SBT_M = new THREE.Matrix4();
SBT_I = new THREE.Matrix4();
}
for (var w = SBT.worlds.length - 1; w >= 0; w--) {
var root = SBT.worlds[w], S = root.userData.sbt;
if (!S || !root.parent) {
SBT.worlds.splice(w, 1);
continue;
}
if (!root.visible)
continue;
root.updateMatrixWorld();
SBT_I.copy(root.matrixWorld).invert();
var live = 0;
for (var c = 0; c < S.cells.length; c++) {
var cell = S.cells[c];
if (cell.off)
continue;
if (cell.loc) {
var g = cell.frame;
while (g && g !== root)
g = g.parent;
if (!g || cell.mesh.parent !== cell.frame) {
sbtOff(cell, "group gone");
continue;
}
}
live++;
if (cell.mesh.geometry.userData.sbtStale) {
if ((cell.stale = (cell.stale || 0) + 1) > 2) {
sbtOff(cell, "written to");
continue;
}
if (cell.sh)
cell.remake = true;
else {
var sg = cell.mesh.geometry;
cell.mesh.geometry = sbtGeo(cell.list);
sg.dispose();
}
}
for (var i = 0; i < cell.list.length; i++) {
var it = cell.list[i], m = it.m;
if (cell.sh) {
if (m.name === "sbt-cell" && m.parent === it.par && m.geometry !== it.geo) {
it.geo = m.geometry;
cell.remake = true;
}
if (m.parent !== it.par || m.geometry !== it.geo || !it.cs || sbsKey(m.material) !== it.sk) {
sbtDrop(cell, i, m.parent !== it.par ? "taken away" : "new look");
i--;
if (cell.off)
break;
continue;
}
if (m.material !== it.mat) {
it.mat = m.material;
}
}
else if (m.parent !== it.par || m.geometry !== it.geo || m.material !== it.mat) {
sbtDrop(cell, i, m.parent !== it.par ? "taken away" : "new look");
i--;
if (cell.off)
break;
continue;
}
if (!cell.sh && (SBT.n & 7) === c % 8 && sbtSig(m.material) !== it.sig) {
sbtDrop(cell, i, "new paint");
i--;
if (cell.off)
break;
continue;
}
var e, e0 = it.L0, moved = false;
if (it.deep) {
var a2 = m.parent, ok2 = true;
for (var q2 = 0; q2 < it.anc.length; q2++) {
if (a2 !== it.anc[it.anc.length - 1 - q2]) {
ok2 = false;
break;
}
a2 = a2.parent;
}
if (!ok2 || a2 !== cell.frame) {
sbtDrop(cell, i, "taken away");
i--;
if (cell.off)
break;
continue;
}
cell.frame.updateMatrixWorld();
SBT_M.copy(cell.frame.matrixWorld).invert().multiply(m.matrixWorld);
e = SBT_M.elements;
}
else if (cell.loc)
e = m.matrix.elements;
else {
var a = m.parent;
while (a && a !== root)
a = a.parent;
if (a !== root) {
sbtDrop(cell, i, "taken away");
i--;
if (cell.off)
break;
continue;
}
SBT_M.multiplyMatrices(SBT_I, m.matrixWorld);
e = SBT_M.elements;
}
for (var j = 0; j < 16; j++)
if (Math.abs(e[j] - e0[j]) > 1e-4) {
moved = true;
break;
}
if (moved) {
sbtDrop(cell, i, "moved");
i--;
if (cell.off)
break;
continue;
}
}
if (cell.remake && !cell.off) {
cell.remake = false;
var og = cell.mesh.geometry;
cell.mesh.geometry = sbsGeo(cell.list);
og.dispose();
}
}
if (SBT.n % 40 === 0) {
S.cells = S.cells.filter(function (x) { return !x.off; });
}
if (!live) {
SBT.worlds.splice(w, 1);
}
}
},
function (c) {
if (c.__sbt || c.userData.sbsNo || c.castShadow !== true || !c.isMesh)
return false;
if (c.customDepthMaterial || c.customDistanceMaterial)
return false;
if (c.name === "sbt-cell") {
if (!c.userData.sbtCell || !c.visible || Array.isArray(c.material))
return false;
}
else if (!sbtOk(c))
return false;
var mt = c.material;
if (mt.visible === false || mt.clippingPlanes && mt.clippingPlanes.length)
return false;
return true;
},
function (list) {
var src = [], n = 0, ni = 0, idx = false, V = new THREE.Vector3();
list.forEach(function (it) {
var g = it.m.geometry, L = new THREE.Matrix4().fromArray(it.L0), S = g.userData && g.userData.sbtSrc;
if (S)
S.forEach(function (p) { var M = L.clone().multiply(new THREE.Matrix4().fromArray(p.L)); src.push({ g: p.g, L: M, flip: new THREE.Matrix4().fromArray(p.L).determinant() < 0 }); });
else
src.push({ g: g, L: L, flip: false });
});
src.forEach(function (p) { var g = p.g; n += g.attributes.position.count; if (g.index)
idx = true; });
src.forEach(function (p) { var g = p.g; ni += g.index ? g.index.count : g.attributes.position.count; });
var pos = new Float32Array(n * 3), ix = idx ? (n > 65535 ? new Uint32Array(ni) : new Uint16Array(ni)) : null, o = 0, oi = 0;
src.forEach(function (p) {
var g = p.g, P = g.attributes.position, c = P.count, L = p.L, a = p.flip ? 2 : 1, b = p.flip ? 1 : 2;
for (var i = 0; i < c; i++) {
V.fromBufferAttribute(P, i).applyMatrix4(L);
pos[(o + i) * 3] = V.x;
pos[(o + i) * 3 + 1] = V.y;
pos[(o + i) * 3 + 2] = V.z;
}
if (ix) {
if (g.index) {
var I = g.index.array, ic = g.index.count;
for (var j = 0; j < ic; j += 3) {
ix[oi + j] = I[j] + o;
ix[oi + j + 1] = I[j + a] + o;
ix[oi + j + 2] = I[j + b] + o;
}
oi += ic;
}
else {
for (j = 0; j < c; j += 3) {
ix[oi + j] = o + j;
ix[oi + j + 1] = o + j + a;
ix[oi + j + 2] = o + j + b;
}
oi += c;
}
}
else if (p.flip) {
for (j = 0; j < c; j += 3)
sbtSwap(pos, o + j + 1, o + j + 2, 3);
}
o += c;
});
var mg = new THREE.BufferGeometry(), pa = new THREE.BufferAttribute(pos, 3);
mg.setAttribute("position", pa);
if (ix)
mg.setIndex(new THREE.BufferAttribute(ix, 1));
mg.computeBoundingSphere();
mg.computeBoundingBox();
sbtLetGo(pa, mg);
if (ix)
sbtLetGo(mg.index, mg);
return mg;
},
function (root, S) {
var made = 0, groups = [root], PI = new THREE.Matrix4(), R = new THREE.Matrix4();
root.traverse(function (o) { if (o === root || o.isMesh || o.userData.noBatch)
return; if (o.children.length)
groups.push(o); });
groups.forEach(function (P) {
var C = [], x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
PI.copy(P.matrixWorld).invert();
var deepest = P === root ? 0 : 2;
(function collect(o, anc) {
for (var i = 0; i < o.children.length; i++) {
var c = o.children[i];
if (c.isMesh) {
if (sbsOk(c) && (!anc.length || !c.userData.sbsNot || c.userData.sbsNot.indexOf(P.id) < 0)) {
var L = anc.length ? R.multiplyMatrices(PI, c.matrixWorld).elements.slice() : (c.matrixAutoUpdate && c.updateMatrix(), c.matrix.elements.slice());
var x = L[12], z = L[14];
if (c.name === "sbt-cell") {
if (!c.geometry.boundingSphere)
c.geometry.computeBoundingSphere();
var v = c.geometry.boundingSphere.center.clone().applyMatrix4(R.fromArray(L));
x = v.x;
z = v.z;
}
C.push({ m: c, L0: L, anc: anc, x: x, z: z });
x0 = Math.min(x0, x);
x1 = Math.max(x1, x);
z0 = Math.min(z0, z);
z1 = Math.max(z1, z);
}
}
else if (c.children.length && !c.isBone && !c.userData.noBatch && anc.length < deepest && c.visible)
collect(c, anc.concat([c]));
}
})(P, []);
if (!C.length)
return;
var small = x1 - x0 < SBT.cell && z1 - z0 < SBT.cell, B = {}, order = [], K = P.userData.__sbs || (P.userData.__sbs = {});
C.forEach(function (it) {
var k = sbsKey(it.m.material) + "|" + (small ? "" : Math.floor(it.x / SBT.cell) + "," + Math.floor(it.z / SBT.cell));
if (!B[k]) {
B[k] = { mat: it.m.material, list: [] };
order.push(k);
}
B[k].list.push(it);
});
order.forEach(function (k) {
var b = B[k], cell = K[k];
if (cell && (cell.off || cell.mesh.parent !== P))
cell = K[k] = null;
if (!cell && b.list.length < 2)
return;
if (!cell) {
var m0 = b.mat, mk = sbsKey(m0), mat = SBT_SM[mk];
if (!mat) {
mat = SBT_SM[mk] = new THREE.MeshBasicMaterial({ side: m0.side, wireframe: !!m0.wireframe, colorWrite: false, depthWrite: false });
if (m0.shadowSide != null)
mat.shadowSide = m0.shadowSide;
mat.userData = { sbsShadow: 1 };
}
var mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
mesh.name = "sbt-shadow";
mesh.raycast = function () { };
mesh.userData.noBatch = 1;
mesh.matrixAutoUpdate = false;
mesh.castShadow = true;
mesh.receiveShadow = false;
mesh.frustumCulled = true;
cell = K[k] = { mesh: mesh, root: root, frame: P, loc: true, sh: true, list: [], off: false, nh: 0, min: 2, split: false };
(function (cell) { Object.defineProperty(mesh, "visible", { configurable: true, enumerable: true, get: function () { return !!SBT.shadow && !cell.split && !cell.off; }, set: function () { } }); })(cell);
P.add(mesh);
S.cells.push(cell);
}
b.list.forEach(function (it) {
var m = it.m;
it.par = m.parent;
it.deep = it.anc.length > 0;
it.geo = m.geometry;
it.mat = m.material;
it.sk = sbsKey(m.material);
it.vis = !!m.visible;
it.cs = true;
m.__sbt = { cell: cell, it: it };
if (m.frustumCulled === false)
cell.mesh.frustumCulled = false;
delete m.visible;
delete m.castShadow;
Object.defineProperty(m, "visible", { configurable: true, enumerable: true, get: function () { return it.vis; }, set: function (v) { v = !!v; if (v === it.vis)
return; it.vis = v; cell.nh += v ? -1 : 1; } });
Object.defineProperty(m, "castShadow", { configurable: true, enumerable: true, get: function () { return SBT.shadow && !cell.split && !cell.off ? false : it.cs; }, set: function (v) { it.cs = !!v; } });
cell.list.push(it);
});
var og = cell.mesh.geometry;
cell.mesh.geometry = sbsGeo(cell.list);
og.dispose();
made += b.list.length;
});
});
return made;
},
function (W) {
if (!W || !W.g || W.sbtWait)
return;
W.sbtWait = setTimeout(function () { W.sbtWait = 0; if (WLD.w === W && W.g && W.g.parent) {
try {
sbtBatch(W.g);
}
catch (e) {
if (window.console)
console.warn("static batch", e);
}
} }, 2500);
if (!W.sbtIv)
W.sbtIv = setInterval(function () { if (WLD.w !== W || !W.g || !W.g.parent) {
clearInterval(W.sbtIv);
W.sbtIv = 0;
return;
} try {
sbtBatch(W.g);
}
catch (e) { } }, 4000);
},
function (im) {
var g = im.geometry;
if (!g.boundingSphere)
g.computeBoundingSphere();
var gs = g.boundingSphere;
if (!gs)
return false;
var M = new THREE.Matrix4(), c = new THREE.Vector3(), box = new THREE.Box3(), n = Math.min(im.count, im.instanceMatrix.count), rmax = 0;
for (var i = 0; i < n; i++) {
im.getMatrixAt(i, M);
c.copy(gs.center).applyMatrix4(M);
var r = gs.radius * M.getMaxScaleOnAxis();
if (r > rmax)
rmax = r;
box.expandByPoint(c);
}
if (!n) {
im.__sbi.s = null;
}
else {
var S = im.__sbi.s || new THREE.Sphere();
box.getBoundingSphere(S);
S.radius += rmax;
im.__sbi.s = S;
}
im.__sbi.ver = im.instanceMatrix.version;
im.__sbi.cnt = im.count;
return true;
},
function (cam) {
if (!SBI.list.length || !cam || !cam.isCamera)
return;
if (SBT.pause) {
for (var p = 0; p < SBI.list.length; p++)
if (SBI.list[p].__sbi)
SBI.list[p].__sbi.out = false;
return;
}
if (!SBI.fr) {
SBI.fr = new THREE.Frustum();
SBI.pm = new THREE.Matrix4();
SBI.s = new THREE.Sphere();
SBI.v = new THREE.Vector3();
}
var xr = typeof renderer !== "undefined" && renderer.xr && renderer.xr.isPresenting;
cam.updateMatrixWorld();
SBI.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
SBI.fr.setFromProjectionMatrix(SBI.pm);
SBI.v.setFromMatrixPosition(cam.matrixWorld);
var far = cam.far || 6000;
for (var i = 0; i < SBI.list.length; i++) {
var im = SBI.list[i], st = im.__sbi;
if (!st)
continue;
if (im.instanceMatrix.version !== st.ver || im.count !== st.cnt) {
st.out = false;
continue;
}
if (!st.s) {
st.out = true;
continue;
}
var S = SBI.s.copy(st.s).applyMatrix4(im.matrixWorld), d = S.center.distanceTo(SBI.v) - S.radius;
if (d > far + 50)
st.out = true;
else if (xr)
st.out = false;
else
st.out = !SBI.fr.intersectsSphere(S) && (!im.castShadow || d > 80);
}
}
];
});
