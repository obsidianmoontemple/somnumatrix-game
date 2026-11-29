/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(544, function () {
return [
function () {
var L = new THREE.DirectionalLight(0xffffff, 0);
L.name = "modern-far-sun";
L.castShadow = true;
var s = L.shadow;
s.intensity = ML_MAGIC;
s.mapSize.set(ML_FAR.map, ML_FAR.map);
var c = s.camera;
c.left = -ML_FAR.half;
c.right = ML_FAR.half;
c.top = ML_FAR.half;
c.bottom = -ML_FAR.half;
c.near = 1;
c.far = ML_FAR.dist * 2;
c.updateProjectionMatrix();
s.bias = -0.0006;
s.normalBias = 0.9;
s.radius = 1.2;
s.autoUpdate = false;
return L;
},
function (want) {
var L = ML.far;
if (!want) {
if (L && L.parent) {
L.parent.remove(L);
if (L.target.parent)
L.target.parent.remove(L.target);
}
return;
}
if (!sun || !sun.castShadow || !sun.visible || sun.intensity <= 0.001) {
if (L && L.parent) {
L.parent.remove(L);
L.target.parent && L.target.parent.remove(L.target);
}
return;
}
if (!L) {
L = ML.far = mlFarMake();
}
if (!L.parent) {
scene.add(L);
scene.add(L.target);
L.shadow.needsUpdate = true;
}
ML.frame++;
if (ML.frame % ML_FAR.every !== 0 && L.shadow.map)
return;
var d = new THREE.Vector3().subVectors(sun.position, sun.target.position);
if (d.lengthSq() < 1e-6)
return;
d.normalize();
var P = camera.position, step = 2 * ML_FAR.half / ML_FAR.map;
var f = d.clone().negate(), up = Math.abs(f.y) > 0.99 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
var rx = new THREE.Vector3().crossVectors(up, f).normalize(), ry = new THREE.Vector3().crossVectors(f, rx);
var a = P.dot(rx), b = P.dot(ry), c = P.dot(f);
var t = rx.clone().multiplyScalar(Math.round(a / step) * step).add(ry.clone().multiplyScalar(Math.round(b / step) * step)).add(f.clone().multiplyScalar(c));
L.target.position.copy(t);
L.position.copy(t).addScaledVector(d, ML_FAR.dist);
L.target.updateMatrixWorld();
L.updateMatrixWorld();
L.shadow.needsUpdate = true;
},
function (mat, U) {
var f = mat.fragmentShader;
f = f.split("return textureLod(tDepth, uv.xy, 0.0).r;").join("return mlDepth(textureLod(tDepth, uv.xy, 0.0).r);");
f = f.split("return texelFetch(tDepth, uv.xy, 0).r;").join("return mlDepth(texelFetch(tDepth, uv.xy, 0).r);");
if (f.indexOf("mlDepth(") < 0)
throw new Error("depth read not found");
mat.fragmentShader = ML_DEPTH + f;
mat.uniforms.mlLogF = U.logF;
mat.uniforms.mlLog = U.log;
mat.uniforms.mlNear = U.near;
mat.uniforms.mlFar = U.far;
mat.needsUpdate = true;
},
function (s) {
if (typeof gfxPixelRatio !== "function")
return;
if (s === 1 && ML.scale === 1)
return;
var base = gfxPixelRatio(), want = base * s, now = renderer.getPixelRatio();
ML.scale = s;
if (Math.abs(now - want) < 0.01)
return;
renderer.setPixelRatio(want);
if (GFX.composer) {
GFX.composer.setPixelRatio(want);
GFX.composer.setSize(innerWidth, innerHeight);
}
},
function (now) {
if (typeof navigator !== "undefined" && navigator.webdriver)
return;
if (document.hidden) {
ML.t.length = 0;
ML.at = 0;
return;
}
var w = (typeof WLD !== "undefined" && WLD.on) || "city";
if (w !== ML.where) {
ML.where = w;
ML.since = now;
ML.t.length = 0;
ML.at = 0;
return;
}
if (ML.at) {
var d = now - ML.at;
if (d < 500)
ML.t.push(d);
}
ML.at = now;
if (now - ML.since < ML_STEP.settle || ML.t.length < 90)
return;
if (now - (ML.judged || 0) < ML_STEP.look)
return;
ML.judged = now;
var a = ML.t.slice(-90).sort(function (x, y) { return x - y; }), med = a[45];
ML.t.length = 0;
if (med > ML_STEP.slow && ML.level > 1) {
ML.level--;
ML.up = now;
ML.since = now - ML_STEP.settle + 1500;
if (window.console)
console.info("modern look: one step back to " + ML.level + " (" + Math.round(med) + " ms a frame)");
}
else if (med < ML_STEP.fast && ML.level < 5 && now - ML.up > ML_STEP.upAfter && (ML.drops = ML.drops || {})[ML.level + 1] !== 2) {
ML.drops[ML.level + 1] = (ML.drops[ML.level + 1] || 0) + 1;
ML.level++;
ML.up = now;
}
}
];
});
