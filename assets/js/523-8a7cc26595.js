/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
"use strict";
function npdDress(G) { return __ZC(523, 0, this, arguments, new.target); }
(function () {
if (typeof npPeople !== "function")
return;
var f = npPeople;
npPeople = function (G) { var r = f.apply(this, arguments); try {
npdDress(G);
}
catch (e) {
if (window.console)
console.warn("north pole dressing:", e);
} return r; };
})();
"use strict";
var NPV = { occ: null, N: 460, X0: -460, pines: [], prox: [], at: 0, on: false, made: 0 };
function npvLite() { return typeof kitLite === "function" ? kitLite() : swkLite(); }
function npvCell(v) { return Math.floor((v - NPV.X0) / 2); }
function npvMark(x0, z0, x1, z1, val) {
var N = NPV.N, O = NPV.occ, i0 = Math.max(0, npvCell(x0)), i1 = Math.min(N - 1, npvCell(x1)), j0 = Math.max(0, npvCell(z0)), j1 = Math.min(N - 1, npvCell(z1));
for (var i = i0; i <= i1; i++)
for (var j = j0; j <= j1; j++)
O[j * N + i] = Math.max(O[j * N + i], val || 1);
}
function npvZone(x, z) { return __ZC(523, 1, this, arguments, new.target); }
function npvFree(x, z, r, lanes) { return __ZC(523, 2, this, arguments, new.target); }
function npvTake(x, z, r) { npvMark(x - r, z - r, x + r, z + r, 1); }
function npvOcc(G) { return __ZC(523, 3, this, arguments, new.target); }
function npvSolid(x, z, r) { NP.solids.push({ x: x, z: z, r: r }); }
function npvSolidBox(x, z, hw, hd, ry) { NP.solids.push(ry ? { x: x, z: z, hw: hw, hd: hd, rot: ry } : { x: x, z: z, hw: hw, hd: hd }); }
function npvSnowTop(geo, c1, up, snowC) { return __ZC(523, 4, this, arguments, new.target); }
function npvJitter(geo, amt, seed) { return __ZC(523, 5, this, arguments, new.target); }
function npvJitterR(g) { return __ZC(523, 6, this, arguments, new.target); }
function npvMat(o) { o = o || {}; var m = new THREE.MeshLambertMaterial({ vertexColors: true, side: o.ds ? THREE.DoubleSide : THREE.FrontSide }); if (o.tex && typeof texOf === "function") {
var t = texOf(o.tex);
if (t)
m.map = t;
} m.userData.npv = 1; return m; }
function npvInst(G, geo, mat, L, name) { if (!L.length)
return null; var M = kitInst(G, geo, mat, L); if (M) {
M.name = name;
M.castShadow = !npvLite();
M.receiveShadow = true;
} return M; }
var NPV_LANES = [
{ w: 4.2, p: [[0, 62], [4, 100], [18, 126]] },
{ w: 3.8, p: [[-26, 54], [-45, 92], [-55, 113]] },
{ w: 3.4, p: [[-45, 92], [-40, 146]] },
{ w: 4.2, p: [[-44, 4], [-80, -55], [-92, -82]], fence: 1 },
{ w: 4.2, p: [[34, -8], [42, -62], [28, -100]] },
{ w: 3.4, p: [[24, -104], [-34, -128]] },
{ w: 3.4, p: [[30, -104], [50, -122]] },
{ w: 3.4, p: [[42, -62], [85, -92]] },
{ w: 4.6, p: [[-46, 22], [-128, 22]], fence: 1 },
{ w: 4.0, p: [[-165, -40], [-165, 90]] },
{ w: 9.0, p: [[45, 30], [188, 30]] },
{ w: 3.6, p: [[-30, -40], [-38, -158]] }
];
function npvRing(r, cx, cz, n) { var p = []; for (var i = 0; i <= n; i++) {
var a = i / n * Math.PI * 2;
p.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
} return p; }
function npvLanes(G, drifts, fence) { return __ZC(523, 7, this, arguments, new.target); }
function npvForest(G) { return __ZC(523, 8, this, arguments, new.target); }
function npvPineSet(G, L) { return __ZC(523, 9, this, arguments, new.target); }
var NPV_PINE_K = 9.35 / 17;
function npvRealPines(G) { return __ZC(523, 10, this, arguments, new.target); }
function npvTick(dt) { return __ZC(523, 11, this, arguments, new.target); }
function npvGround(G, drifts) { return __ZC(523, 12, this, arguments, new.target); }
function npvLife(G, people) { return __ZC(523, 13, this, arguments, new.target); }
function npvPaddock(G, people) { return __ZC(523, 14, this, arguments, new.target); }
function npvRoad(G, people, drifts) { return __ZC(523, 15, this, arguments, new.target); }
function npvMazes() { return __ZC(523, 16, this, arguments, new.target); }
function npvBuild(G) { return __ZC(523, 17, this, arguments, new.target); }
(function () {
if (typeof WORLDS === "undefined" || !WORLDS.northpole)
return;
var np = WORLDS.northpole, b0 = np.build, t0 = np.tick;
np.build = function (G) { b0.apply(this, arguments); try {
npvBuild(G);
}
catch (e) {
if (window.console)
console.warn("[north pole village]", e);
} };
np.tick = function (dt) { if (t0)
t0.apply(this, arguments); try {
npvTick(dt);
}
catch (e) { } };
})();
"use strict";
function npsFoot(G, R) { return __ZC(523, 18, this, arguments, new.target); }
(function () {
if (typeof grBuildOutside !== "function")
return;
var f = grBuildOutside;
grBuildOutside = function (G, R) { var out = f.apply(this, arguments); try {
npsFoot(G, R);
}
catch (e) {
if (window.console)
console.warn("[starhearth foot]", e);
} return out; };
})();
