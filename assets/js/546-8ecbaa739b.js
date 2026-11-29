/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
"use strict";
var THX = { on: !(typeof window !== "undefined" && window.THX_OFF), ready: 0, n: 0, glare: 0,
lite: typeof LITE !== "undefined" && !!LITE,
u: { A: { value: null }, B: { value: null }, K: { value: 1.0 }, cam: { value: new THREE.Vector3() } }, f: -1 };
THX.hi = !THX.lite && (typeof PHOTO_TEX === "undefined" || PHOTO_TEX.hi);
(function () {
if (!THX.on || typeof THREE === "undefined")
return;
var got = 0, sfx = THX.hi ? "-1k" : "";
function load(k, u) {
var t = new THREE.TextureLoader().load("assets/textures/hunt/" + k + sfx + ".jpg", function () { if (++got === 2)
THX.ready = 1; }, undefined, function () { THX.on = false; });
t.wrapS = t.wrapT = THREE.RepeatWrapping;
try {
t.anisotropy = Math.min(THX.lite ? 2 : 8, renderer.capabilities.getMaxAnisotropy());
}
catch (e) { }
u.value = t;
}
load("ground", THX.u.A);
load("built", THX.u.B);
})();
var THX_VERT = [
"#include <begin_vertex>",
"{ vec3 thn=objectNormal;",
"  #ifdef USE_INSTANCING",
"  thn=mat3( instanceMatrix )*thn;",
"  #endif",
"  thxWN=normalize( mat3( modelMatrix )*thn ); }"
].join("\n");
var THX_VERT2 = [
"#include <project_vertex>",
"thxWP=( vec4( mvPosition.xyz, 0.0 )*viewMatrix ).xyz+thxCam;"
].join("\n");
var THX_FRAG = [
"#include <color_fragment>",
"float thxD=0.5, thxS=0.0;",
"{ vec3 n=normalize( thxWN ); vec3 c=diffuseColor.rgb;",
"  float mx=max( c.r, max( c.g, c.b ) ), mn=min( c.r, min( c.g, c.b ) ), iv=1.0/max( mx, 0.002 );",
"  float sat=( mx-mn )*iv, lum=dot( c, vec3( 0.299, 0.587, 0.114 ) );",
"  float gr=smoothstep( 0.0, 0.07, ( c.g-max( c.r, c.b ) )*iv )*smoothstep( 0.06, 0.18, sat );",
"  float wm=smoothstep( 0.05, 0.15, ( c.r-c.b )*iv )*smoothstep( 0.0, 0.06, ( c.g-c.b )*iv )*( 1.0-gr );",
"  float nu=max( 1.0-gr-wm, 0.0 ), pt=smoothstep( 0.32, 0.55, sat );",
"  float up=smoothstep( 0.5, 0.85, n.y ), lt=smoothstep( 0.3, 0.5, lum );",
"  float wG=gr, wSa=wm*lt*up, wE=wm*( 1.0-lt )*up, wW=wm*( 1.0-lt )*( 1.0-up ), wP=wm*lt*( 1.0-up )+nu*max( pt, smoothstep( 0.62, 0.9, lum ) );",
"  float wR=max( nu-wP, 0.0 );",
"  vec3 p=thxWP/3.0;",
"  #ifdef THX_LITE",
"  vec3 an=abs( n ); vec2 q=an.y>=an.x&&an.y>=an.z?p.xz:( an.x>=an.z?p.zy:p.xy );",
"  vec3 A=texture2D( thxA, q ).rgb, B=texture2D( thxB, q ).rgb;",
"  #else",
"  vec3 w=pow( abs( n ), vec3( 4.0 ) ); w/=( w.x+w.y+w.z+1e-5 );",
"  vec3 A=texture2D( thxA, p.zy ).rgb*w.x+texture2D( thxA, p.xz ).rgb*w.y+texture2D( thxA, p.xy ).rgb*w.z;",
"  vec3 B=texture2D( thxB, p.zy ).rgb*w.x+texture2D( thxB, p.xz ).rgb*w.y+texture2D( thxB, p.xy ).rgb*w.z;",
"  #endif",
"  float sum=wG+wSa+wE+wW+wP+wR+1e-5;",
"  vec3 M=texture2D( thxA, thxWP.xz/12.0+vec2( 0.13, 0.71 ) ).rgb; float mac=texture2D( thxA, thxWP.xz/36.0+vec2( 0.37, 0.61 ) ).b;",
"  thxD=( wG*mix( A.r, M.b, 0.55*up )+wSa*mix( A.g, M.g, 0.35*up )+wE*mix( A.b, M.b, 0.4*up )+wR*B.r+wW*B.g+wP*B.b )/sum;",
"  thxS=( wG*1.25+wSa*0.8+wE*1.0+wR*1.0+wW*0.75+wP*0.45 )/sum*thxK;",
"  #ifdef THX_OVER",
"  thxS*=0.5;",
"  #endif",
"  #ifdef THX_PHOTO",
"  thxD=0.5+( M.b-0.5 )*0.8*up;",
"  #endif",
"  diffuseColor.rgb*=clamp( 1.0+( thxD-0.5 )*1.9*thxS, 0.4, 1.6 )*( 1.0+( mac-0.5 )*0.6*thxK );",
"  float dry=smoothstep( 0.5, 0.7, M.b*0.4+mac*0.6 ), lush=smoothstep( 0.5, 0.7, 1.0-( M.g*0.4+mac*0.6 ) );",
"  vec3 tint=mix( vec3( 1.0 ), vec3( 1.06, 1.0, 0.72 ), dry*0.7 )*mix( vec3( 1.0 ), vec3( 0.78, 0.86, 0.8 ), lush*0.6 );",
"  diffuseColor.rgb*=mix( vec3( 1.0 ), tint, ( wG/sum )*thxK );",
"}"
].join("\n");
var THX_CFRAG = [
"#include <color_fragment>",
"{ vec3 n=normalize( thxWN ); vec3 p=thxWP/0.9;",
"  #ifdef THX_LITE",
"  vec3 an=abs( n ); vec2 q=an.y>=an.x&&an.y>=an.z?p.xz:( an.x>=an.z?p.zy:p.xy );",
"  float lf=texture2D( thxA, q ).r;",
"  #else",
"  vec3 w=pow( abs( n ), vec3( 4.0 ) ); w/=( w.x+w.y+w.z+1e-5 );",
"  float lf=texture2D( thxA, p.zy ).r*w.x+texture2D( thxA, p.xz ).r*w.y+texture2D( thxA, p.xy ).r*w.z;",
"  #endif",
"  float cl=texture2D( thxA, thxWP.xz/5.0+vec2( thxWP.y*0.07, 0.43 ) ).b;",
"  float sh=mix( 0.52, 1.1, smoothstep( -0.7, 0.85, n.y ) );",
"  #ifdef THX_OVER",
"  float ls=0.8;",
"  #else",
"  float ls=1.7;",
"  #endif",
"  diffuseColor.rgb*=mix( 1.0, sh*clamp( 1.0+( lf-0.5 )*ls, 0.4, 1.55 )*( 1.0+( cl-0.5 )*0.55 ), thxK );",
"  diffuseColor.rgb*=mix( vec3( 1.0 ), mix( vec3( 0.82, 0.94, 0.88 ), vec3( 1.12, 1.07, 0.76 ), smoothstep( 0.35, 0.72, cl ) ), 0.75*thxK );",
"}"
].join("\n");
function thxShader(sh, mat) {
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
}
if (typeof realShader === "function") {
var thxRealShader = realShader;
realShader = function (sh, mat) { thxRealShader.apply(this, arguments); try {
if (REAL.on)
thxShader(sh, mat);
}
catch (e) { } };
}
var THX_DEFKEY = THREE.Material.prototype.customProgramCacheKey, THX_DEFOBC = THREE.Material.prototype.onBeforeCompile;
var THX_SKIPNAME = /sky|cloud|star|sun\b|moon(?!stair)|glow|beam|halo|fog|mist|water|sea\b|ocean|lake|river|pond|wave|flame|fire|smoke|spark|light|lamp|neon|screen|sign|banner|portal|aurora|rainbow|ghost|shadow|hit|aim|ring-gate|dust|rain|snowfall/i;
var THX_V = new THREE.Vector3(), THX_HSL = { h: 0, s: 0, l: 0 };
function thxPainted(t) {
var im = t && t.image;
if (!im || t.isVideoTexture || t.wrapS !== THREE.RepeatWrapping)
return false;
if (im.__pht)
return false;
return im.tagName === "CANVAS" && (im.width || 0) <= 256;
}
function thxOnBody(o) {
if (o.isSkinnedMesh)
return true;
for (var p = o.parent, k = 0; p && k < 3; p = p.parent, k++) {
if (p.isScene || (p.name && /^world-/.test(p.name)))
return false;
var ch = p.children;
for (var i = 0; i < ch.length && i < 40; i++)
if (ch[i].isSkinnedMesh)
return true;
}
return false;
}
function thxWhy(o, m) { return __ZC(546, 0, this, arguments, new.target); }
function thxWants(o, m) { return thxWhy(o, m) === ""; }
function thxPhoto(t) {
var im = t && t.image;
if (!im || t.wrapS !== THREE.RepeatWrapping)
return false;
return !!(im.__pht || (im.src && /textures\/(photo|bundles|maze)\/[a-z]+(-1k)?\.jpg/.test(im.src)));
}
function thxPatch(m) { return __ZC(546, 1, this, arguments, new.target); }
var THX_GLARED = [];
function thxShow(on) { return __ZC(546, 2, this, arguments, new.target); }
function thxGlare(o, m) {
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
}
(function () {
if (!THX.on || !THREE.Object3D)
return;
var ob = THREE.Object3D.prototype.onBeforeRender;
THREE.Object3D.prototype.onBeforeRender = function (r, s, c, g, mat) {
var fr = r && r.info ? r.info.render.frame : 0;
if (c && c.matrixWorld && (fr !== THX.f || c !== THX.c) && !(mat && (mat.isMeshDepthMaterial || mat.isMeshDistanceMaterial))) {
THX.f = fr;
THX.c = c;
var e = c.matrixWorld.elements, v = THX.u.cam.value;
v.set(e[12] - Math.floor(e[12] / 360) * 360, e[13] - Math.floor(e[13] / 360) * 360, e[14] - Math.floor(e[14] / 360) * 360);
}
var im = mat && mat.map && mat.map.image;
if (mat && mat.__thx === undefined && THX.ready && !Array.isArray(this.material) && !(mat.map && !(im && (im.width || im.naturalWidth)))) {
mat.__thx = 0;
try {
if (mat.userData && mat.userData.thxCrown) {
mat.__thx = 1;
thxPatch(mat);
}
else if (mat.userData && !mat.isShaderMaterial) {
thxGlare(this, mat);
if (thxWants(this, mat)) {
mat.__thx = 1;
thxPatch(mat);
}
}
}
catch (e) { }
}
return ob.apply(this, arguments);
};
})();
(function () {
if (!THX.on || typeof figMat !== "function")
return;
var fm = figMat;
figMat = function () { var m = fm.apply(this, arguments); if (m && m.userData)
m.userData.thxSkip = 1; return m; };
})();
"use strict";
var THX_FIX = { stretch: 0, lift: 0, worlds: {} };
var THX_M4 = new THREE.Matrix4(), THX_A = new THREE.Vector3(), THX_B = new THREE.Vector3(), THX_SC = new THREE.Vector3();
function thxDensity(o, g, t) { return __ZC(546, 3, this, arguments, new.target); }
function thxMetreUVs(o, g, t, tile) { return __ZC(546, 4, this, arguments, new.target); }
function thxIsPhoto(t) {
var im = t && t.image;
if (!im || t.wrapS !== THREE.RepeatWrapping)
return false;
return !!(im.__pht || (im.src && /textures\/(photo|bundles|pbr|maze|trees)\//.test(im.src)));
}
var THX_NOTSURF = /sign|paint|poster|map|portrait|label|screen|picture|banner|sky|card|book|page|flag|face|glass|window/i;
function thxFixGroup(G) { return __ZC(546, 5, this, arguments, new.target); }
(function () {
if (!THX.on || typeof worldGo !== "function")
return;
var wg = worldGo;
worldGo = function (key) {
var W = WORLDS[key], fresh = !!(W && !W.g);
var r = wg.apply(this, arguments);
try {
if (r && W && W.g && (fresh || !THX_FIX.worlds[key])) {
THX_FIX.worlds[key] = 1;
thxFixGroup(W.g);
setTimeout(function () { try {
if (W.g)
thxFixGroup(W.g);
}
catch (e) { } }, 5000);
}
}
catch (e) {
if (window.console)
console.warn("[texture hunt]", key, e);
}
return r;
};
})();
"use strict";
var THX_CR = { n: 0, geo: new Map(), mat: new Map(), swap: [], done: new WeakSet() };
var THX_CRNAME = /gem|orb\b|ball|lamp|glass|emerald|bead|apple|fruit|pea\b|head|eye|bubble|globe|light|jewel|crystal|sign|balloon|bauble|pearl|egg|planet|moon|sun\b|star|cloud|smoke|puff|snow|rock|stone|boulder/i;
var THX_TREENAME = /tree|bush|shrub|hedge|crown|canop|leaf|leaves|foliage|topiar|orchard|copse|grove|wood\b|forest|oak|elm|ash\b|beech|birch|willow|lime|chestnut|apple-tree|palm|thicket|bramble|holly|box\b/i;
function thxCrRand(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function thxCrHash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) {
h ^= str.charCodeAt(i);
h = Math.imul(h, 16777619);
} return (h >>> 0) % 2147483646 + 1; }
function thxCrField(seed) { return __ZC(546, 6, this, arguments, new.target); }
function thxCrGeo(g, variant, solid) { return __ZC(546, 7, this, arguments, new.target); }
function thxCrIndex(g) { return __ZC(546, 8, this, arguments, new.target); }
function thxCrMat(m) {
if (THX_CR.mat.has(m))
return THX_CR.mat.get(m);
var c = m;
if (!(m.onBeforeCompile !== THX_DEFOBC && !m.__real)) {
c = m.clone();
c.userData = Object.assign({}, m.userData, { thxCrown: 1 });
delete c.userData.thx;
c.name = m.name;
c.flatShading = false;
c.needsUpdate = true;
}
THX_CR.mat.set(m, c);
return c;
}
var THX_CRV = new THREE.Vector3(), THX_CRS = new THREE.Vector3(), THX_CRHSL = { h: 0, s: 0, l: 0 };
function thxCrFoliage(m) { return __ZC(546, 9, this, arguments, new.target); }
function thxCrGreen() { return THX_CRHSL.h > 0.13 && THX_CRHSL.h < 0.48 && THX_CRHSL.s > 0.12 && THX_CRHSL.l > 0.06 && THX_CRHSL.l < 0.72; }
function thxCrBrown(m) { if (!m || !m.color)
return false; m.color.getHSL(THX_CRHSL); return THX_CRHSL.h > 0.02 && THX_CRHSL.h < 0.15 && THX_CRHSL.s > 0.12 && THX_CRHSL.l < 0.55; }
function thxCrNamed(o, re) { for (var p = o, k = 0; p && k < 4; p = p.parent, k++) {
if (p.name && re.test(p.name))
return true;
if (p.name && /^world-/.test(p.name))
break;
} return false; }
function thxCrRound(g) { return __ZC(546, 10, this, arguments, new.target); }
function thxCrTrunk(o) { return __ZC(546, 11, this, arguments, new.target); }
function thxCrTrunkI(o) { return __ZC(546, 12, this, arguments, new.target); }
function thxCrWants(o) { return __ZC(546, 13, this, arguments, new.target); }
function thxCrown(o, adopt) { return __ZC(546, 14, this, arguments, new.target); }
function thxCrownGroup(G, adopt) { return __ZC(546, 15, this, arguments, new.target); }
function thxCrShow(on) { THX_CR.swap.forEach(function (s) { var o = s[0]; if (!o.userData.baked) {
o.geometry = on ? s[2] : s[1];
o.material = on ? s[4] : s[3];
} }); }
(function () {
if (!THX.on)
return;
if (typeof gwBake === "function") {
var gb = gwBake;
gwBake = function (root) { try {
thxCrownGroup(root);
}
catch (e) { } return gb.apply(this, arguments); };
}
if (typeof build === "function") {
var b0 = build;
build = function (spec) {
var g = b0.apply(this, arguments);
try {
var a = spec && spec.archetype;
if (g && a === "tree" && !(g.userData && g.userData.ghost))
g.traverse(function (m) { if (m.isMesh && m.userData.rtPart === "leaf" && thxCrWants(m))
thxCrown(m); });
}
catch (e) { }
return g;
};
}
if (typeof worldGo === "function") {
var wg = worldGo;
worldGo = function (key) {
var W = WORLDS[key], r = wg.apply(this, arguments);
try {
if (r && W && W.g) {
thxCrownGroup(W.g, true);
setTimeout(function () { try {
if (W.g)
thxCrownGroup(W.g, true);
}
catch (e) { } }, 5000);
}
}
catch (e) { }
return r;
};
}
if (typeof thxShow === "function") {
var ts = thxShow;
thxShow = function (on) { var r = ts.apply(this, arguments); try {
thxCrShow(on);
}
catch (e) { } return r; };
}
})();
"use strict";
var THX_GR = { trees: [], pool: [], at: 0, Z: null, n: 0, used: new Map(), known: null };
function thxGrOk() { return THX.on && !window.THX_GROWN_OFF && !THX_GR.off && typeof RT !== "undefined" && RT.list && typeof WeakRef !== "undefined" && typeof rtWanted === "function"; }
function thxGrKnown() { return __ZC(546, 16, this, arguments, new.target); }
var THX_GRB = new THREE.Box3(), THX_GRM = new THREE.Matrix4(), THX_GRV = new THREE.Vector3();
function thxGrNote(crown, trunk, i, known, W) { return __ZC(546, 17, this, arguments, new.target); }
function thxGrAdopt(crown, trunk) { return __ZC(546, 18, this, arguments, new.target); }
function thxGrHide(T, hide) { return __ZC(546, 19, this, arguments, new.target); }
function thxGrPool(n) {
while (THX_GR.pool.length < n) {
var p = new THREE.Group();
p.name = "thx-grown";
p.visible = false;
p.userData.rtArch = "leafy";
scene.add(p);
RT.list.push(new WeakRef(p));
THX_GR.pool.push(p);
}
}
function thxGrTick(dt) {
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
(function () {
if (!THX.on || typeof stepFigures !== "function")
return;
var sf = stepFigures;
stepFigures = function (dt) { var r = sf.apply(this, arguments); try {
thxGrTick(dt || 0.016);
}
catch (e) {
if (window.console && !THX_GR.warned) {
THX_GR.warned = 1;
console.warn("[texture hunt] grown", e);
}
} return r; };
if (typeof thxShow === "function") {
var ts = thxShow;
thxShow = function (on) { var r = ts.apply(this, arguments); THX_GR.off = !on; return r; };
}
if (typeof worldGo === "function") {
var wg = worldGo;
worldGo = function () { THX_GR.known = null; return wg.apply(this, arguments); };
}
})();
