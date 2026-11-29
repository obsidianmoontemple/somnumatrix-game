/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(544, function () {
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
function (k) {
var D = (typeof SB_SHIPS !== "undefined" && SB_SHIPS[k]) || { own: "all" }, own = D.own || "all", G = { label: "Standard", why: "", hull: 1, shield: 1, spd: 1, dmg: 1, cool: 1 };
function mul(o) { ["hull", "shield", "spd", "dmg", "cool"].forEach(function (s) { if (o[s])
G[s] *= o[s]; }); }
if (own === "all") {
G.label = "Lent by the Corp";
G.why = "The Corp's own loan ship: plain and steady, and she goes no higher than level " + SGR_LENT_CAP + ".";
return G;
}
if (own.indexOf("thing:") === 0) {
G.label = "Bought new";
G.why = "Straight from the Transport Yard: the yard's standard ship, with nothing taken off and nothing added.";
return G;
}
if (own.indexOf("mm:") === 0) {
var F = SGR_FOUND[own.slice(3)] || { where: "Found", what: "as she was found" };
G.label = F.where;
G.why = "Found, not built for you: " + F.what + ".";
mul(F);
return G;
}
var p = own.slice(3);
if (p === "warden" || p === "hollow") {
var R = sgrWd().rank || 0, base = p === "warden" ? 3 : 2, up = Math.max(0, Math.min(3, R - base)), f = 1 + up * 0.06;
G.label = (p === "warden" ? "The Order's gift" : "The Hollow's gift") + (up ? ", rank " + R : "");
G.why = (p === "warden" ? "The Order fits a Warden's blade-ship to her rank" : "The Hollow fits an ashfang to the rank of the one who flies her") + (up ? ": " + Math.round(up * 6) + "% stronger for yours." : "; she grows as your rank does.");
mul({ hull: f, shield: f, dmg: f, spd: 1 + up * 0.02 });
return G;
}
if (p === "halcyra") {
G.label = "From Saffa Morrow's hoard";
G.why = "Taken from a pirate's hidden hoard: her sails of light are still Saffa's own, quicker and better shielded than a yard could make.";
mul({ spd: 1.08, shield: 1.08 });
return G;
}
var n = sgrStand(p), who = SGR_PEOPLE[p] || "Her people";
if (n >= 60) {
G.label = "Honoured gift";
G.why = who.charAt(0).toUpperCase() + who.slice(1) + " honour you, and gave you their finest: stronger hull, shields and guns, and a quicker engine.";
mul({ hull: 1.12, shield: 1.12, dmg: 1.12, spd: 1.05 });
}
else {
G.label = "Ally's gift";
G.why = who.charAt(0).toUpperCase() + who.slice(1) + " gave you a good ship of theirs, as to an Ally. Be Honoured by them (standing 60) and they fit her as their finest.";
}
if (k === "longship" && sgrKaldra()) {
G.label = (n >= 60 ? "Honoured, and " : "") + "Won from Kaldra";
G.why = "Won ship to ship from Kaldra the Unbowed: she came to you war-fitted, with a heavier broadside and thicker plate." + (n >= 60 ? " The Hrovan honour you too, and fitted her as their finest." : "");
mul({ hull: 1.15, shield: 1.1, dmg: 1.2 });
}
return G;
},
function (force) {
var sig = sgrSig();
if (!force && sig === SGR.sig)
return;
SGR.sig = sig;
if (typeof ugrShipApply === "function") {
try {
ugrShipApply();
}
catch (e) { }
return;
}
for (var k in SB_SHIPS) {
var B = sgrBase(k), D = SB_SHIPS[k];
if (!B)
continue;
var cur = typeof SB !== "undefined" && SB.k === k, fh = cur ? SB.hull / Math.max(1, D.hull) : 0, fs = cur ? SB.shield / Math.max(1, D.shield) : 0;
D.hull = B.hull;
D.shield = B.shield;
D.spd = B.spd;
D.dmg = B.dmg;
D.cool = B.cool;
if (cur) {
SB.hull = fh * D.hull;
SB.shield = Math.min(D.shield, fs * D.shield);
}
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
