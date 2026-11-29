/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
var SBT = { cell: 48, min: 3, worlds: [], at: 0 };
function sbtOk(m) { return __ZC(542, 0, this, arguments, new.target); }
var SBT_TX = ["map", "normalMap", "roughnessMap", "metalnessMap", "emissiveMap", "aoMap", "lightMap", "bumpMap", "alphaMap", "envMap", "specularMap", "displacementMap"];
function sbtSig(mt, noCol) { return __ZC(542, 1, this, arguments, new.target); }
function sbtBatch(root) { return __ZC(542, 2, this, arguments, new.target); }
function sbtLocal(root, S) { return __ZC(542, 3, this, arguments, new.target); }
var SBT_VC = {};
function sbtMix(list) { return __ZC(542, 4, this, arguments, new.target); }
function sbtGeo(list) { return __ZC(542, 5, this, arguments, new.target); }
function sbtSwap(a, i, j, s) { for (var k = 0; k < s; k++) {
var t = a[i * s + k];
a[i * s + k] = a[j * s + k];
a[j * s + k] = t;
} }
var SBT_NONE = {};
function sbtLetGo(a, g) { return __ZC(542, 6, this, arguments, new.target); }
function sbtOff(cell, why) { return __ZC(542, 7, this, arguments, new.target); }
function sbtFrame() { return __ZC(542, 8, this, arguments, new.target); }
function sbtDrop(cell, i, why) { return __ZC(542, 9, this, arguments, new.target); }
var SBT_M = null, SBT_I = null;
function sbtCheck() { return __ZC(542, 10, this, arguments, new.target); }
var SBT_SM = {};
function sbsKey(mt) { return mt.visible === false ? "x" : mt.side + "|" + mt.shadowSide + "|" + (mt.wireframe ? 1 : 0); }
function sbsOk(c) { return __ZC(542, 11, this, arguments, new.target); }
function sbsGeo(list) { return __ZC(542, 12, this, arguments, new.target); }
function sbsShadows(root, S) { return __ZC(542, 13, this, arguments, new.target); }
function sbtWatch() {
if (typeof renderer !== "undefined" && renderer && !renderer.__sbt) {
var rr = renderer.render;
renderer.__sbt = 1;
renderer.render = function (sc, cam) { try {
sbtFrame();
}
catch (e) { } try {
sbiFrame(cam);
}
catch (e) { } SBT.drawing = true; try {
return rr.apply(this, arguments);
}
finally {
SBT.drawing = false;
SBT.shadow = false;
} };
}
if (typeof renderer !== "undefined" && renderer && renderer.shadowMap && !renderer.shadowMap.__sbt) {
var sm = renderer.shadowMap, sr = sm.render;
sm.__sbt = 1;
sm.render = function () { SBT.shadow = true; try {
return sr.apply(this, arguments);
}
finally {
SBT.shadow = false;
} };
}
if (SBT.iv)
return;
SBT.iv = setInterval(function () { if (!SBT.worlds.length) {
clearInterval(SBT.iv);
SBT.iv = 0;
return;
} try {
sbtCheck();
}
catch (e) { } }, 250);
}
function sbtWorldLater(W) { return __ZC(542, 14, this, arguments, new.target); }
var SBT_INT = { root: null, at: 0, iv: 0 };
function sbtRoomTick() {
var r = typeof INT !== "undefined" && INT && INT.root && INT.root.parent ? INT.root : null;
if (r !== SBT_INT.root) {
SBT_INT.root = r;
SBT_INT.at = Date.now() + 2500;
return;
}
if (!r || Date.now() < SBT_INT.at)
return;
SBT_INT.at = Date.now() + 4000;
try {
sbtBatch(r);
}
catch (e) { }
}
if (typeof setInterval === "function")
SBT_INT.iv = setInterval(sbtRoomTick, 1000);
var SBI = { list: [], at: 0, fr: null, pm: null, s: null, v: null };
function sbiFit(im) { return __ZC(542, 15, this, arguments, new.target); }
function sbiScan() {
if (typeof scene === "undefined" || !scene)
return;
scene.traverse(function (o) {
if (!o.isInstancedMesh || o.__sbi || o.frustumCulled !== false || o.userData.noCull)
return;
if (o.instanceMatrix.usage === THREE.DynamicDrawUsage)
return;
var st = o.__sbi = { vis: o.visible, out: false, s: null, ver: -1, cnt: -1, moves: 0 };
if (!sbiFit(o)) {
delete o.__sbi;
return;
}
Object.defineProperty(o, "visible", { configurable: true, enumerable: true, get: function () { return SBT.drawing && st.out ? false : st.vis; }, set: function (v) { st.vis = !!v; } });
SBI.list.push(o);
});
}
function sbiFree(im, why) { var st = im.__sbi; if (!st)
return; SBI.freed = (SBI.freed || 0) + 1; if (why)
(SBI.why = SBI.why || {})[why] = (SBI.why[why] || 0) + 1; delete im.visible; im.visible = st.vis; delete im.__sbi; im.userData.noCull = true; }
function sbiCheck() {
for (var i = SBI.list.length - 1; i >= 0; i--) {
var im = SBI.list[i], st = im.__sbi;
if (!st) {
SBI.list.splice(i, 1);
continue;
}
var a = im;
while (a.parent)
a = a.parent;
if (a !== scene) {
SBI.list.splice(i, 1);
sbiFree(im, "gone");
continue;
}
if (im.frustumCulled !== false) {
SBI.list.splice(i, 1);
sbiFree(im, "culled by the game");
continue;
}
if (im.instanceMatrix.version !== st.ver || im.count !== st.cnt) {
if (++st.moves > 4) {
SBI.list.splice(i, 1);
sbiFree(im, "moving");
continue;
}
sbiFit(im);
}
}
}
function sbiFrame(cam) { return __ZC(542, 16, this, arguments, new.target); }
function sbiStart() {
if (SBI.iv || typeof setInterval !== "function")
return;
SBI.iv = setInterval(function () { try {
sbtWatch();
var n = Date.now();
if (n - SBI.at > 3000) {
SBI.at = n;
sbiScan();
}
sbiCheck();
}
catch (e) {
if (!SBI.warned && window.console) {
SBI.warned = 1;
console.warn("[copies cull]", e);
}
} }, 500);
}
sbiStart();
