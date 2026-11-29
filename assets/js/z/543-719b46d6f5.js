/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(543, function () {
return [
function () {
if (window.MODERN_OFF || typeof LOOK_OFF !== "undefined" && LOOK_OFF)
return false;
if (typeof REAL === "undefined" || !REAL.on)
return false;
if (typeof LOOK_PHONE !== "undefined" && LOOK_PHONE)
return false;
if (typeof LITE !== "undefined" && LITE)
return false;
if (typeof lookFinish === "function" && lookFinish() !== "high")
return false;
if (typeof GFX === "undefined" || GFX.mode !== "high" || !GFX.composer || GFX.ink)
return false;
if (renderer.xr && renderer.xr.isPresenting)
return false;
return true;
},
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
function () {
if (!THREE.GTAOPass || !THREE.DepthTexture)
return null;
var w = innerWidth, h = innerHeight, P = new THREE.GTAOPass(scene, camera, w, h);
var U = { logF: { value: 1 }, log: { value: 0 }, near: { value: 0.1 }, far: { value: 1000 } };
P.mlU = U;
var D = new THREE.DepthTexture();
P.setGBuffer(D);
mlDepthFix(P.gtaoMaterial, U);
mlDepthFix(P.pdMaterial, U);
var gf = P.gtaoMaterial.fragmentShader, G0 = "ao = pow(ao, scale);";
if (gf.indexOf(G0) < 0)
throw new Error("shade end not found");
P.gtaoMaterial.fragmentShader = gf.replace(G0, G0 + "\n\t\t\tao = mix(ao, 1., smoothstep(ML_AO_NEAR, ML_AO_FAR, -viewPos.z));");
P.gtaoMaterial.defines = Object.assign(P.gtaoMaterial.defines || {}, { ML_AO_NEAR: "50.0", ML_AO_FAR: "110.0" });
P.gtaoMaterial.needsUpdate = true;
P.output = THREE.GTAOPass.OUTPUT.Default;
P.blendIntensity = 1.0;
P.updateGtaoMaterial({ radius: 1.4, distanceExponent: 1.3, thickness: 2.0, distanceFallOff: 1.0, scale: 2.0, samples: 12, screenSpaceRadius: false });
P.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 1, rings: 2, samples: 12 });
var setSize = P.setSize;
P.setSize = function (W, H) { return setSize.call(this, Math.max(1, Math.round(W / 2)), Math.max(1, Math.round(H / 2))); };
P.setSize(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
var render = P.render;
P.render = function (r, wb, rb) {
var dt = rb && rb.depthTexture;
if (!dt)
return;
this.gtaoMaterial.uniforms.tDepth.value = dt;
this.pdMaterial.uniforms.tDepth.value = dt;
this.camera = camera;
U.log.value = renderer.capabilities.logarithmicDepthBuffer ? 1 : 0;
U.logF.value = Math.log2(camera.far + 1);
U.near.value = camera.near;
U.far.value = camera.far;
return render.apply(this, arguments);
};
return P;
},
function (want) {
var C = GFX.composer;
if (want && !ML.gtao && C && GFX.shade && C.passes.indexOf(GFX.shade) >= 0) {
try {
ML.gtao = mlGtaoMake();
if (ML.gtao) {
ML.gtao.mlComposer = C;
C.insertPass(ML.gtao, 1);
}
}
catch (e) {
ML.gtao = null;
ML.gtaoFailed = 1;
if (window.console)
console.warn("modern look shade:", e);
}
}
if (ML.gtao && ML.gtao.mlComposer !== C) {
try {
ML.gtao.dispose();
}
catch (e) { }
ML.gtao = null;
}
var on = !!(want && ML.gtao);
if (ML.gtao)
ML.gtao.enabled = on;
if (on && GFX.shade)
GFX.shade.enabled = false;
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
