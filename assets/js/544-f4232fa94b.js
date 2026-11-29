/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
var ML = { on: false, level: 5, built: false, gtao: null, far: null, frame: 0, t: [], at: 0, since: 0, where: "", up: 0, scale: 1, base: 0, warned: 0 };
var ML_MAGIC = 0.999;
function mlWanted() {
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
}
var ML_FILM = { exposure: 1.25 };
if (typeof lookLightTick === "function") {
var mlLookLightTick = lookLightTick;
lookLightTick = function () {
var r = mlLookLightTick.apply(this, arguments);
try {
if (ML.on) {
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure *= ML_FILM.exposure;
}
else if (renderer.toneMapping === THREE.NeutralToneMapping)
renderer.toneMapping = THREE.ACESFilmicToneMapping;
}
catch (e) { }
return r;
};
}
(function () {
var SC = THREE.ShaderChunk, k = "lights_fragment_begin";
var A = "directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;";
if (typeof SC[k] !== "string" || SC[k].indexOf(A) < 0) {
if (window.console)
console.warn("modern look: far shadow code not found");
return;
}
var M = ML_MAGIC.toFixed(3);
var B = [
"#if NUM_DIR_LIGHT_SHADOWS > 1 && UNROLLED_LOOP_INDEX < 2",
"{ float mlS = getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] );",
"  if ( abs( directionalLightShadows[ 1 - UNROLLED_LOOP_INDEX ].shadowIntensity - " + M + " ) < 0.0002 && abs( directionalLightShadow.shadowIntensity - " + M + " ) >= 0.0002 ) {",
"    vec3 mlQ = vDirectionalShadowCoord[ i ].xyz / vDirectionalShadowCoord[ i ].w;",
"    float mlW = smoothstep( 0.0, 0.08, min( min( mlQ.x, 1.0 - mlQ.x ), min( mlQ.y, 1.0 - mlQ.y ) ) );",
"    if ( mlW < 1.0 ) {",
"      float mlF = getShadow( directionalShadowMap[ 1 - UNROLLED_LOOP_INDEX ], directionalLightShadows[ 1 - UNROLLED_LOOP_INDEX ].shadowMapSize, 1.0, directionalLightShadows[ 1 - UNROLLED_LOOP_INDEX ].shadowBias, directionalLightShadows[ 1 - UNROLLED_LOOP_INDEX ].shadowRadius, vDirectionalShadowCoord[ 1 - UNROLLED_LOOP_INDEX ] );",
"      mlS = mix( mlF, mlS, mlW );",
"    }",
"  }",
"  directLight.color *= ( directLight.visible && receiveShadow ) ? mlS : 1.0; }",
"#else",
"\t\t" + A,
"#endif"
].join("\n");
SC[k] = SC[k].replace(A, B);
})();
var ML_FAR = { half: 450, map: 2048, dist: 1600, every: 3 };
function mlFarMake() { return __ZC(544, 0, this, arguments, new.target); }
function mlFarTick(want) { return __ZC(544, 1, this, arguments, new.target); }
var ML_DEPTH = "uniform float mlLogF; uniform float mlLog; uniform float mlNear; uniform float mlFar;\n" +
"float mlDepth( float d ){ if( mlLog < 0.5 || d >= 1.0 ) return d; float z = exp2( d * mlLogF ) - 1.0; return clamp( mlFar * ( z - mlNear ) / ( max( z, 1e-4 ) * ( mlFar - mlNear ) ), 0.0, 0.99999 ); }\n";
function mlDepthFix(mat, U) { return __ZC(544, 2, this, arguments, new.target); }
function mlGtaoMake() {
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
}
function mlGtaoTick(want) {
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
}
if (typeof realShadeTick === "function") {
var mlShadeTick = realShadeTick;
realShadeTick = function () { var r = mlShadeTick.apply(this, arguments); if (ML.gtao && ML.gtao.enabled && GFX.shade)
GFX.shade.enabled = false; return r; };
}
function mlScaleTick(s) { return __ZC(544, 3, this, arguments, new.target); }
var ML_STEP = { slow: 26, fast: 15, look: 2000, settle: 8000, upAfter: 45000 };
function mlWatch(now) { return __ZC(544, 4, this, arguments, new.target); }
function mlTick() {
var want = mlWanted();
if (want !== ML.on) {
ML.on = want;
}
var L = want ? ML.level : 0;
if (typeof REAL_ENV !== "undefined" && REAL_ENV.u && REAL_ENV.u.mix)
REAL_ENV.u.mix.value = want && !window.ML_ENVOFF ? 1 : 0;
mlGtaoTick(want && L >= 5);
mlFarTick(want && L >= 4);
mlScaleTick(!want ? 1 : L >= 3 ? 1 : L === 2 ? 0.85 : 0.7);
}
if (typeof gfxRender === "function") {
var mlGfxRender = gfxRender;
gfxRender = function () {
try {
mlTick();
if (ML.on)
mlWatch(performance.now());
}
catch (e) {
if (!ML.warned) {
ML.warned = 1;
if (window.console)
console.warn("modern look:", e);
}
}
return mlGfxRender.apply(this, arguments);
};
}
