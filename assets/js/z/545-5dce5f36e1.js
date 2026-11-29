/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(545, function () {
"use strict";
return [
function (k, n, why) {
if (!k || !(n > 0) || typeof SB_SHIPS === "undefined" || !SB_SHIPS[k])
return;
var was = sgrLevel(k), X = sgrXpAll();
X[k] = Math.round((+(X[k] || 0) + n) * 10) / 10;
try {
localStorage.setItem("sb.shipxp", JSON.stringify(X));
}
catch (e) { }
var now = sgrLevel(k);
if (now > was) {
sgrApply(true);
var D = SB_SHIPS[k];
try {
if (typeof sbSay === "function")
sbSay("📈 <b>" + sbEsc(D.short || D.name) + " is now level " + now + ".</b> " + (why ? sbEsc(why) + " " : "") + "Her hull, shields, guns and engines are a little stronger" + (now >= (k === "corp" ? SGR_LENT_CAP : SGR_CAP) ? ": that is as high as she goes." : "."));
}
catch (e) { }
try {
if (typeof sbTone === "function") {
sbTone(660, 0.1);
setTimeout(function () { sbTone(990, 0.16); }, 140);
}
}
catch (e) { }
}
},
function (why) {
var L = sgrAreaLv(), w = String(why || "strike");
if (SGR_HARD.test(w))
L += 1;
try {
if (L > 1 && typeof SB !== "undefined")
L += Math.floor((sgrLevel(SB.k) - 1) / 3);
}
catch (e) { }
if (SGR_STORY.test(w))
L = Math.min(L, 3);
return Math.max(1, Math.min(SGR_CAP, L));
},
function (F, L) {
if (!F || F.side !== "foe" || F.sgr)
return;
F.sgr = 1;
F.lv = L;
if (L <= 1)
return;
var u = L - 1, T = F.T;
F.T = Object.assign({}, T, { dmg: Math.round(T.dmg * (1 + 0.07 * u) * 10) / 10, spd: T.spd * (1 + 0.025 * u), turn: (T.turn || 1) * (1 + 0.02 * u) });
F.hp = F.max = Math.round(F.max * (1 + 0.10 * u));
F.shMax = F.sh = Math.round(F.max * 0.05 * u);
F.shAt = -99;
},
function (dt) {
if (typeof sbHere !== "function" || !sbHere())
return;
if (SB.battle)
SB.foes.forEach(function (F) { if (F.down || !F.shMax || F.sh >= F.shMax)
return; if (SB.t - (F.shAt || -99) > 5)
F.sh = Math.min(F.shMax, F.sh + F.shMax * 0.1 * dt); });
if (SP && SP.vel && SP.vel.lengthSq() > 4) {
SGR.fly += dt;
if (SGR.fly >= 90) {
SGR.fly -= 90;
sgrGain(SB.k, 1);
}
}
SGR.chk += dt;
if (SGR.chk > 3) {
SGR.chk = 0;
sgrApply(false);
}
},
function (k) {
var D = SB_SHIPS[k], G = sgrGrade(k), L = sgrLevel(k), cap = k === "corp" ? SGR_LENT_CAP : SGR_CAP, x = sgrXp(k);
return [["Level", L + " of " + cap + (L < cap ? " · " + Math.max(0, Math.ceil(sgrXpFor(L + 1) - x)) + " more to level " + (L + 1) : "")], ["How she came to you", G.label],
["Speed", D.spd.toFixed(2) + " times the cutter's"], ["Guns", (Math.round(D.dmg * 10) / 10) + " a shot" + (D.n > 1 ? " × " + D.n : "") + ", every " + D.cool.toFixed(2) + " s"]];
}
];
});
