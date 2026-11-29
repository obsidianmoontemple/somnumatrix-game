/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
"use strict";
var EMB_NAMES = {
hips: ["Hips", "pelvis", "Bip01_Pelvis"],
sp1: ["Spine", "spine_01", "Bip01_Spine"], sp2: ["Spine1", "spine_02", "Bip01_Spine1"], sp3: ["Spine2", "spine_03", "Bip01_Spine2"],
neck: ["Neck", "neck_01", "Bip01_Neck"], head: ["Head", "head", "Bip01_Head"],
cl_l: ["LeftShoulder", "clavicle_l", "Bip01_L_Clavicle"], cl_r: ["RightShoulder", "clavicle_r", "Bip01_R_Clavicle"],
ua_l: ["LeftArm", "upperarm_l", "Bip01_L_UpperArm"], ua_r: ["RightArm", "upperarm_r", "Bip01_R_UpperArm"],
la_l: ["LeftForeArm", "lowerarm_l", "Bip01_L_Forearm"], la_r: ["RightForeArm", "lowerarm_r", "Bip01_R_Forearm"],
ha_l: ["LeftHand", "hand_l", "Bip01_L_Hand"], ha_r: ["RightHand", "hand_r", "Bip01_R_Hand"]
};
var EMB_FING = ["Thumb", "Index", "Middle", "Ring", "Pinky"], EMB_UE = ["thumb", "index", "middle", "ring", "pinky"];
function embBones(E) { return __ZC(547, 0, this, arguments, new.target); }
var EMB_V = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], EMB_Q = [new THREE.Quaternion(), new THREE.Quaternion()];
function embTurn(b, axis, ang) {
if (!b || !ang)
return;
var q = EMB_Q[0].setFromAxisAngle(axis, ang), bw = b.getWorldQuaternion(EMB_Q[1]);
bw.premultiply(q);
var pw = b.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
b.quaternion.copy(pw.multiply(bw));
b.updateMatrixWorld(true);
}
function embSm(a, b, t) { var x = Math.max(0, Math.min(1, (t - a) / (b - a))); return x * x * (3 - 2 * x); }
var EMB_RELAX = [0.28, 0.22];
var EMB = {
wave: function (t) { var s = Math.sin(t * 7.5); return { tr: [0, 0, -1], r: [[0.18, 0.5, 0.8], [0.08, 1, 0.12 + 0.42 * s]], fr: [0.06, 0.12], sp: [0, -0.04 + 0.025 * s, 0.05], hd: [-0.04, -0.06, 0.07] }; },
bow: function (t, len) { var b = embSm(0.15, 0.95, t) * (1 - embSm(len - 1.25, len - 0.35, t)); return { sp: [0.62 * b, 0, 0], hd: [0.22 * b, 0, 0], l: [[0.05 + 0.3 * b, -1, 0.06], [0.12 + 0.35 * b, -1, 0.02]], r: [[0.05 + 0.3 * b, -1, 0.06], [0.12 + 0.35 * b, -1, 0.02]], fl: [0.3, 0.2], fr: [0.3, 0.2] }; },
curtsey: function (t, len) { var b = embSm(0.2, 0.9, t) * (1 - embSm(len - 1.1, len - 0.3, t)); return { sp: [0.22 * b, 0, 0], hd: [0.3 * b, 0, 0.06 * b], l: [[0.2, -1, 0.42], [0.35, -0.8, 0.55]], r: [[0.2, -1, 0.42], [0.35, -0.8, 0.55]], fl: [0.55, 0.45], fr: [0.55, 0.45] }; },
cheer: function (t) { var p = 0.5 + 0.5 * Math.sin(t * 6.4); return { tl: [1, 0, -0.3], tr: [1, 0, -0.3], l: [[0.1, 0.85, 0.5], [0.05, 1, 0.2 - 0.12 * p]], r: [[0.1, 0.85, 0.5], [0.05, 1, 0.2 - 0.12 * p]], fl: [0.95, 0.75], fr: [0.95, 0.75], sp: [-0.08, 0, 0.03 * Math.sin(t * 3.2)], hd: [-0.22, 0, 0.05 * Math.sin(t * 3.2)], cl: [0.12, 0.12] }; },
clap: function (t) { var c = 0.07 + 0.33 * (0.5 + 0.5 * Math.cos(t * 11)); return { tl: [0, 1, 0], tr: [0, 1, 0], l: [[0.55, -0.72, 0.28], [0.86, 0.22, -c]], r: [[0.55, -0.72, 0.28], [0.86, 0.22, -c]], fl: [0.1, 0.2], fr: [0.1, 0.2], sp: [0.04, 0, 0], hd: [0.06 + 0.04 * Math.sin(t * 5.5), 0, 0] }; },
laugh: function (t) { var s = Math.abs(Math.sin(t * 9)); return { l: [[0.2, -1, 0.18], [0.58, 0.12, -0.72]], r: [[0.2, -1, 0.18], [0.58, 0.12, -0.72]], fl: [0.3, 0.25], fr: [0.3, 0.25], sp: [-0.12 + 0.07 * s, 0, 0], hd: [-0.28 + 0.06 * s, 0, 0.04 * Math.sin(t * 4)], cl: [0.08 * s, 0.08 * s] }; },
point: function (t) { return { tr: [0, 1, 0], r: [[0.92, 0.14, 0.12], [1, 0.1, 0.02]], fr: [[0, 1, 1, 1], 0.85], sp: [0, 0, -0.14], hd: [0.02, -0.12, 0] }; },
heart: function (t) { return { l: [[0.22, 0.55, 0.8], [0.15, 0.78, -0.62]], r: [[0.22, 0.55, 0.8], [0.15, 0.78, -0.62]], fl: [0.55, 0.3], fr: [0.55, 0.3], hd: [-0.08, 0, 0.12 * Math.sin(t * 1.8)], sp: [-0.04, 0.03 * Math.sin(t * 1.8), 0] }; },
shrug: function (t, len) { var b = embSm(0.25, 0.7, t) * (1 - embSm(len - 1.4, len - 0.5, t)); return { tl: [0, 0, 1], tr: [0, 0, 1], l: [[0.12, -1, 0.32], [0.78, 0.3, 0.62]], r: [[0.12, -1, 0.32], [0.78, 0.3, 0.62]], fl: [0.05, 0.1], fr: [0.05, 0.1], cl: [0.4 * b, 0.4 * b], hd: [-0.05, 0, 0.14 * b], sp: [-0.03, 0, 0] }; },
nod: function (t) { var n = 0.5 - 0.5 * Math.cos(Math.min(t, 2.0) * 6.3); return { hd: [0.24 * n, 0, 0], sp: [0.04 * n, 0, 0] }; },
no: function (t) { var d = 1 - embSm(1.4, 2.2, t); return { hd: [0.05, 0.42 * Math.sin(t * 6.5) * d, 0], sp: [0, 0, 0.06 * Math.sin(t * 6.5) * d] }; },
thumbs: function (t) { return { tr: [0, 1, 0], r: [[0.55, -0.62, 0.3], [0.85, 0.45, 0.05]], fr: [1, 0], hd: [0.05 + 0.05 * Math.sin(t * 5), 0, 0.06], sp: [0, 0, -0.05] }; },
salute: function (t) { return { tr: [-0.3, 0, -1], r: [[0.3, 0.2, 0.92], [0.32, 0.58, -0.75]], fr: [0, 0.35], sp: [-0.05, 0, 0], hd: [-0.03, 0, 0], cl: [0, 0.06] }; },
think: function (t) { return { r: [[0.4, -0.85, 0.2], [0.25, 0.93, -0.26]], l: [[0.3, -0.92, 0.22], [0.82, 0.15, -0.55]], fr: [[0.35, 0.75, 0.8, 0.85], 0.6], fl: [0.4, 0.3], hd: [0.12, 0.1, 0.1 + 0.03 * Math.sin(t * 1.3)], sp: [0.05, 0, 0.04] }; },
facepalm: function (t) { return { r: [[0.6, -0.45, 0.2], [0.25, 0.85, -0.42]], fr: [0.12, 0.2], hd: [0.36, 0, 0.04 * Math.sin(t * 2.5)], sp: [0.16, 0, 0], cl: [0, 0.1] }; },
cry: function (t) { var s = Math.sin(t * 9); return { l: [[0.55, -0.6, 0.25], [0.2, 0.9, -0.35]], r: [[0.55, -0.6, 0.25], [0.2, 0.9, -0.35]], fl: [0.25, 0.2], fr: [0.25, 0.2], hd: [0.32 + 0.04 * s, 0, 0], sp: [0.2, 0, 0], cl: [0.05 + 0.05 * s, 0.05 + 0.05 * s] }; },
kiss: function (t) { var w = embSm(0.9, 1.45, t); return { r: [[0.6 + 0.3 * w, -0.55 + 0.85 * w, 0.2], [0.25 + 0.75 * w, 0.9 - 0.6 * w, -0.35 + 0.45 * w]], fr: [0.35 - 0.3 * w, 0.3 - 0.2 * w], hd: [-0.06 * w, 0, 0.1], sp: [0, 0, -0.06] }; },
flex: function (t) { var p = 0.5 + 0.5 * Math.sin(t * 3.5); return { l: [[0, 0.08, 1], [0.12, 1, 0.05]], r: [[0, 0.08, 1], [0.12, 1, 0.05]], fl: [1, 0.8], fr: [1, 0.8], sp: [-0.06, 0, 0], hd: [-0.08, 0.15 * Math.sin(t * 1.7), 0], cl: [0.1 + 0.06 * p, 0.1 + 0.06 * p] }; },
pray: function (t) { return { tl: [-1, 0.3, 0], tr: [-1, 0.3, 0], l: [[0.4, -0.9, 0.12], [0.62, 0.75, -0.42]], r: [[0.4, -0.9, 0.12], [0.62, 0.75, -0.42]], fl: [0.02, 0.1], fr: [0.02, 0.1], hd: [0.36, 0, 0], sp: [0.12, 0, 0] }; },
stretch: function (t, len) { var s = Math.sin(t * 1.7); return { l: [[0, 1, 0.22], [0, 1, -0.06]], r: [[0, 1, 0.22], [0, 1, -0.06]], fl: [0.15, 0.2], fr: [0.15, 0.2], sp: [-0.16, 0.12 * s, 0], hd: [-0.22, 0, 0.06 * s], cl: [0.2, 0.2] }; },
yawn: function (t) { return { r: [[0.55, -0.6, 0.2], [0.25, 0.92, -0.3]], l: [[0.1, 0.85, 0.5], [0, 1, 0.15]], fr: [0.35, 0.3], fl: [0.3, 0.25], hd: [-0.3, 0, 0.05], sp: [-0.1, 0.05, 0] }; },
jump: function (t) { var p = Math.abs(Math.sin(t * 5.2)); return { l: [[0.1, 0.9, 0.45], [0.05, 1, 0.18]], r: [[0.1, 0.9, 0.45], [0.05, 1, 0.18]], fl: [0.9, 0.7], fr: [0.9, 0.7], hd: [-0.18 * p, 0, 0], sp: [-0.06 * p, 0, 0] }; },
beckon: function (t) { var c = Math.max(0, Math.sin(t * 6)); return { tr: [0, 0, 1], r: [[0.6, -0.6, 0.22], [0.86, 0.36, 0.08]], fr: [0.15 + 0.75 * c, 0.3], hd: [0.04, -0.06, 0.1], sp: [0.03, 0, -0.05] }; },
scared: function (t) { var s = 0.03 * Math.sin(t * 21); return { tl: [0, 0, -1], tr: [0, 0, -1], l: [[0.55, -0.25, 0.35], [0.35, 0.93, -0.1]], r: [[0.55, -0.25, 0.35], [0.35, 0.93, -0.1]], fl: [0, 0], fr: [0, 0], sp: [-0.14 + s, 0, 0], hd: [-0.1 + s, 0, 0], cl: [0.25, 0.25] }; },
angry: function (t) { var s = Math.abs(Math.sin(t * 6)); return { l: [[0.12, -1, 0.2], [0.28, -0.95, 0.1]], r: [[0.12, -1, 0.2], [0.28, -0.95, 0.1]], fl: [1, 0.85], fr: [1, 0.85], sp: [0.12 + 0.04 * s, 0, 0], hd: [0.16, 0, 0], cl: [0.15, 0.15] }; },
guitar: function (t) { return { l: [[0.6, -0.3, 0.5], [0.6, 0.32, -0.75]], r: [[0.35, -0.85, 0.3], [0.75, -0.1 + 0.3 * Math.sin(t * 12), -0.6]], fl: [[0.7, 0.5, 0.6, 0.75], 0.5], fr: [0.55, 0.4], hd: [0.1 + 0.12 * Math.abs(Math.sin(t * 4)), 0, 0.08], sp: [0.08, 0.05 * Math.sin(t * 2), 0] }; },
victory: function (t) { return { tr: [0, 0, -1], r: [[0.15, 0.95, 0.35], [0.05, 1, 0.1]], fr: [[0, 0, 1, 1], 0.9], hd: [-0.12, 0, 0.06], sp: [-0.05, -0.04, 0] }; },
look: function (t) { var s = Math.sin(t * 1.6); return { r: [[0.5, 0.1, 0.6], [0.22, 0.6, -0.75]], fr: [0.08, 0.2], hd: [0.02, 0.75 * s, 0], sp: [0, 0, 0.25 * s] }; },
dance: function (t) { var s = Math.sin(t * 6); return { l: [[0.2, 0.3 + 0.6 * s, 0.95], [0.2, 1, 0.3]], r: [[0.2, 0.3 - 0.6 * s, 0.95], [0.2, 1, 0.3]], fl: [0.4, 0.3], fr: [0.4, 0.3], sp: [0, 0.1 * s, 0.25 * Math.sin(t * 3)], hd: [-0.05, 0, -0.1 * s] }; },
hug: function (t) { return { l: [[0.92, 0.1, 0.32], [0.35, 0.05, -0.95]], r: [[0.92, 0.1, 0.32], [0.35, 0.05, -0.95]], fl: [0.35, 0.3], fr: [0.35, 0.3], sp: [0.06, 0, 0], hd: [0.06, 0, 0.16] }; },
five: function (t) { var hit = embSm(0.6, 1.0, t) - embSm(1.5, 1.9, t); return { tr: [0, 0, -1], r: [[0.5 + 0.25 * hit, 0.8, 0.3], [0.4 + 0.3 * hit, 1, 0.05]], fr: [0, 0.05], sp: [-0.04, 0, -0.08 * hit], hd: [-0.08, 0, 0] }; },
shake: function (t) { return { tr: [0, 1, 0], r: [[0.6, -0.75, 0.1], [1, 0.05 + 0.14 * Math.sin(t * 9), -0.18]], fr: [0.55, 0.3], sp: [0.05, 0, 0], hd: [0.06 + 0.04 * Math.sin(t * 4.5), 0, 0] }; },
bump: function (t) { return { tr: [0, 1, 0], r: [[0.7, -0.45, 0.15], [1, 0.08, -0.12]], fr: [1, 0.85], sp: [0.04, 0, -0.05], hd: [0, 0, 0] }; },
slow: function (t) { var s = Math.sin(t * 1.5); return { l: [[0.8, 0.2, 0.35], [0.55, 0.4, -0.75]], r: [[0.8, -0.3, 0.3], [0.6, -0.1, -0.7]], fl: [0.3, 0.25], fr: [0.45, 0.3], sp: [0.04, 0.05 * s, 0.08 * s], hd: [0.08, 0, 0.14] }; }
};
function embPose(g, E, kind, t, len) { return __ZC(547, 1, this, arguments, new.target); }
var EMB_FA = [0.95, 1.25, 0.9];
function embFingers(hand, Fg, curl, th, w) { return __ZC(547, 2, this, arguments, new.target); }
(function () {
if (typeof togHDPose !== "function")
return;
var tp = togHDPose;
togHDPose = function (g, E, kind, t, len) {
if (kind === "sit")
return tp.apply(this, arguments);
if (kind === "dance" && typeof rbdIs === "function" && rbdIs(E))
return;
try {
if (embPose(g, E, kind, t, len))
return;
}
catch (e) {
if (!EMB.warned) {
EMB.warned = 1;
console.warn("[emotes]", e);
}
}
return tp.apply(this, arguments);
};
})();
(function () {
if (typeof togPose !== "function")
return;
var tp = togPose;
togPose = function (g, kind, t, len) {
var r = tp.apply(this, arguments);
try {
var b = g.children[0], X = TOG_EMO[kind];
if (b && EMB[kind] && typeof togHD === "function" && togHD(g)) {
b.rotation.x = 0;
b.rotation.z = 0;
if (!(X && X.pair))
b.rotation.y = 0;
}
}
catch (e) { }
return r;
};
})();
