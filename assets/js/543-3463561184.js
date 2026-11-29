/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
var ML = { on: false, level: 5, built: false, gtao: null, far: null, frame: 0, t: [], at: 0, since: 0, where: "", up: 0, scale: 1, base: 0, warned: 0 };
var ML_MAGIC = 0.999;
function mlWanted() { return __ZC(543, 0, this, arguments, new.target); }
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
function mlFarMake() { return __ZC(543, 1, this, arguments, new.target); }
function mlFarTick(want) { return __ZC(543, 2, this, arguments, new.target); }
var ML_DEPTH = "uniform float mlLogF; uniform float mlLog; uniform float mlNear; uniform float mlFar;\n" +
"float mlDepth( float d ){ if( mlLog < 0.5 || d >= 1.0 ) return d; float z = exp2( d * mlLogF ) - 1.0; return clamp( mlFar * ( z - mlNear ) / ( max( z, 1e-4 ) * ( mlFar - mlNear ) ), 0.0, 0.99999 ); }\n";
function mlDepthFix(mat, U) { return __ZC(543, 3, this, arguments, new.target); }
function mlGtaoMake() { return __ZC(543, 4, this, arguments, new.target); }
function mlGtaoTick(want) { return __ZC(543, 5, this, arguments, new.target); }
if (typeof realShadeTick === "function") {
var mlShadeTick = realShadeTick;
realShadeTick = function () { var r = mlShadeTick.apply(this, arguments); if (ML.gtao && ML.gtao.enabled && GFX.shade)
GFX.shade.enabled = false; return r; };
}
function mlScaleTick(s) { return __ZC(543, 6, this, arguments, new.target); }
var ML_STEP = { slow: 26, fast: 15, look: 2000, settle: 8000, upAfter: 45000 };
function mlWatch(now) { return __ZC(543, 7, this, arguments, new.target); }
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
