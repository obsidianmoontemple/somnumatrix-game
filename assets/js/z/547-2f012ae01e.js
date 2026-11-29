/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(547, function () {
"use strict";
return [
function (E) {
if (E.embB && E.embB.m === E.model)
return E.embB;
var by = {};
E.model.traverse(function (b) { if (b.isBone && !by[b.name])
by[b.name] = b; });
var B = { m: E.model };
Object.keys(EMB_NAMES).forEach(function (k) { var n = EMB_NAMES[k]; for (var i = 0; i < n.length; i++)
if (by[n[i]]) {
B[k] = by[n[i]];
break;
} });
["l", "r"].forEach(function (sd) {
var LR = sd === "l" ? "Left" : "Right", BL = sd === "l" ? "L" : "R", F = [];
for (var f = 0; f < 5; f++) {
var ch = [];
for (var j = 1; j <= 3; j++) {
var b = by[LR + "Hand" + EMB_FING[f] + j] || by[EMB_UE[f] + "_0" + j + "_" + sd] || by["Bip01_" + BL + "_Finger" + f + (j === 1 ? "" : String(j - 1))];
if (b)
ch.push(b);
}
F.push(ch);
}
B["f_" + sd] = F;
});
E.embB = B;
return B;
},
function (g, E, kind, t, len) {
var fn = EMB[kind];
if (!fn)
return false;
var B = embBones(E);
if (!B.ua_l || !B.ua_r || !B.la_l || !B.ha_l)
return false;
var now = performance.now(), S = E.embS;
if (!S || S.kind !== kind || now - S.at > 500) {
S = E.embS = { kind: kind, at: now, v: null };
}
var dt = Math.min(0.1, (now - S.at) / 1000);
S.at = now;
var a = 1 - Math.exp(-dt * 11), k = embSm(0, 0.45, t) * (1 - embSm(len - 0.5, len, t));
if (k <= 0)
return true;
var P = fn(t, len) || {}, rl = EMB_RELAX;
var want = { sp: P.sp || [0, 0, 0], hd: P.hd || [0, 0, 0], cl: P.cl || [0, 0], fl: P.fl || null, fr: P.fr || null, l: P.l || null, r: P.r || null, tl: P.tl || null, tr: P.tr || null };
if (!S.v)
S.v = JSON.parse(JSON.stringify(want));
var v = S.v, mix = function (o, n) {
if (!n)
return null;
if (!o)
return JSON.parse(JSON.stringify(n));
if (typeof n === "number")
return o + (n - o) * a;
return n.map(function (x, i) { return mix(o[i], x); });
};
["sp", "hd", "cl", "fl", "fr", "l", "r", "tl", "tr"].forEach(function (key) { v[key] = mix(v[key], want[key]); });
E.model.updateMatrixWorld(true);
var F = togFwd(g, { m: E.model }), U = EMB_V[0].set(0, 1, 0), Lf = new THREE.Vector3();
var pa = B.ua_l.getWorldPosition(new THREE.Vector3()), pb = B.ua_r.getWorldPosition(new THREE.Vector3());
Lf.subVectors(pa, pb);
Lf.y = 0;
if (Lf.lengthSq() < 1e-6)
Lf.crossVectors(U, F);
Lf.normalize();
var spines = [B.sp1, B.sp2, B.sp3].filter(Boolean), sh = [0.3, 0.35, 0.35];
spines.forEach(function (b, i) {
var w = (sh[i] || 0.33) * k;
embTurn(b, Lf, v.sp[0] * w);
embTurn(b, F, -v.sp[1] * w);
embTurn(b, U, v.sp[2] * w);
});
if (B.cl_l && v.cl[0])
embTurn(B.cl_l, F, -v.cl[0] * 0.35 * k);
if (B.cl_r && v.cl[1])
embTurn(B.cl_r, F, v.cl[1] * 0.35 * k);
["l", "r"].forEach(function (sd) {
var q = v[sd];
if (!q)
return;
var o = sd === "l" ? 1 : -1;
var d = function (x) { return new THREE.Vector3().addScaledVector(F, x[0]).addScaledVector(U, x[1]).addScaledVector(Lf, x[2] * o); };
togAim(B["ua_" + sd], B["la_" + sd], d(q[0]), k);
togAim(B["la_" + sd], B["ha_" + sd], d(q[1]), k);
var tw = v["t" + sd], Fg = B["f_" + sd], hand = B["ha_" + sd];
if (tw && hand && Fg && Fg[1][0] && (Fg[4][0] || Fg[3][0])) {
var hp = hand.getWorldPosition(new THREE.Vector3()), ax = hp.clone().sub(B["la_" + sd].getWorldPosition(new THREE.Vector3())).normalize();
var cur = Fg[1][0].getWorldPosition(new THREE.Vector3()).sub((Fg[4][0] || Fg[3][0]).getWorldPosition(new THREE.Vector3()));
var tg = d(tw);
cur.addScaledVector(ax, -cur.dot(ax));
tg.addScaledVector(ax, -tg.dot(ax));
if (cur.lengthSq() > 1e-10 && tg.lengthSq() > 1e-6) {
cur.normalize();
tg.normalize();
var ang = Math.atan2(new THREE.Vector3().crossVectors(cur, tg).dot(ax), cur.dot(tg));
embTurn(hand, ax, ang * k);
}
}
});
var hs = [[B.neck, 0.35], [B.head, 0.65]].filter(function (x) { return x[0]; });
hs.forEach(function (x) { var w = x[1] * k; embTurn(x[0], Lf, v.hd[0] * w); embTurn(x[0], U, v.hd[1] * w); embTurn(x[0], F, -v.hd[2] * w); });
["l", "r"].forEach(function (sd) {
var h = v["f" + sd], hand = B["ha_" + sd], Fg = B["f_" + sd];
if (!hand || !Fg || !Fg[2] || !Fg[2].length)
return;
var c = h || rl, curl = c[0], th = c[1], rel = !h;
var w = rel ? k * 0.6 : k;
embFingers(hand, Fg, curl, th, w);
});
return true;
},
function (hand, Fg, curl, th, w) {
var hp = hand.getWorldPosition(EMB_V[1]).clone();
var mid = Fg[2][0].getWorldPosition(new THREE.Vector3()), idx = (Fg[1][0] || Fg[2][0]).getWorldPosition(new THREE.Vector3()), lit = (Fg[4][0] || Fg[3][0] || Fg[2][0]).getWorldPosition(new THREE.Vector3());
var dir = mid.clone().sub(hp).normalize(), across = idx.clone().sub(lit);
if (across.lengthSq() < 1e-10)
return;
across.normalize();
var palm = new THREE.Vector3().crossVectors(across, dir).normalize();
if (Fg[0][1]) {
var tt = Fg[0][1].getWorldPosition(new THREE.Vector3()).sub(hp);
if (tt.dot(palm) < 0)
palm.negate();
}
var ax = new THREE.Vector3().crossVectors(dir, palm).normalize();
for (var f = 1; f < 5; f++) {
var ch = Fg[f];
if (!ch.length)
continue;
var cv = Array.isArray(curl) ? curl[f - 1] : curl;
for (var j = 0; j < ch.length; j++)
embTurn(ch[j], ax, cv * EMB_FA[j] * w);
}
var T = Fg[0];
if (T.length) {
var tax = dir.clone().negate();
for (var j2 = 0; j2 < T.length; j2++)
embTurn(T[j2], tax, th * (j2 ? 0.55 : 0.35) * w * (ax.dot(Fg[0][0].getWorldPosition(new THREE.Vector3()).sub(hp)) > 0 ? 1 : -1));
}
}
];
});
