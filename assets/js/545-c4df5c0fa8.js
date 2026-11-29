/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
"use strict";
var SGR = { xp: null, sig: "", chk: 0, fly: 0, warn: 0, said: {} };
var SGR_CAP = 10, SGR_LENT_CAP = 5;
function sgrXpAll() { if (!SGR.xp) {
try {
SGR.xp = JSON.parse(localStorage.getItem("sb.shipxp") || "{}") || {};
}
catch (e) {
SGR.xp = {};
}
} return SGR.xp; }
function sgrXp(k) { return +(sgrXpAll()[k] || 0); }
function sgrLvFromXp(x) { return 1 + Math.floor(Math.sqrt(Math.max(0, x) / 50)); }
function sgrXpFor(lv) { return 50 * (lv - 1) * (lv - 1); }
function sgrLevel(k) { return Math.min(k === "corp" ? SGR_LENT_CAP : SGR_CAP, sgrLvFromXp(sgrXp(k))); }
function sgrGain(k, n, why) { return __ZC(545, 0, this, arguments, new.target); }
function sgrStand(p) { try {
return typeof frStand === "function" ? frStand(p) : 0;
}
catch (e) {
return 0;
} }
function sgrWd() { try {
return typeof wdGet === "function" ? wdGet() : { rank: 0 };
}
catch (e) {
return { rank: 0 };
} }
function sgrKaldra() { try {
var S = frStandGet();
return !!(S._log && S._log._hrovan_duel);
}
catch (e) {
return false;
} }
var SGR_FOUND = {
shrike: { where: "Found on the Moon", what: "kept dry and light in the Moon's cold: quicker still", spd: 1.06 },
kestrel: { where: "Found on Pluto", what: "a smuggler's old fittings under the dents: harder-hitting turret", dmg: 1.1, cool: 0.95 },
domeship: { where: "Found on Veyar", what: "the Veyari grew her shields round her while she slept", shield: 1.08 },
nightwyrm: { where: "Found on Venus", what: "tempered in Venus's heat: a tougher hide", hull: 1.08 },
emberwing: { where: "Found on Mercury", what: "fed on the near sun: hotter sun-fire", dmg: 1.08, spd: 1.03 }
};
var SGR_PEOPLE = { kharn: "the Kharn", veyari: "the Veyari", hrovan: "the Hrovan", tullik: "the Tullik", drifters: "the Drifters", concord: "the Concord", merrowin: "the Merrowin", iskari: "the Iskari" };
function sgrGrade(k) {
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
}
var SGR_RAW = {};
function sgrRaw(k) {
if (!SGR_RAW[k]) {
var B = (typeof UGR_SB_BASE !== "undefined" && UGR_SB_BASE[k]) || null, D = SB_SHIPS[k];
if (!D)
return null;
SGR_RAW[k] = B ? { hull: B.hull, shield: B.shield, spd: B.spd, dmg: B.dmg, cool: B.cool } : { hull: D.hull, shield: D.shield, spd: D.spd, dmg: D.dmg, cool: D.cool };
}
return SGR_RAW[k];
}
function sgrBase(k) {
var R = sgrRaw(k);
if (!R)
return null;
var G = sgrGrade(k), L = sgrLevel(k) - 1;
return { hull: Math.round(R.hull * G.hull * (1 + 0.03 * L)), shield: Math.round(R.shield * G.shield * (1 + 0.03 * L)), spd: R.spd * G.spd * (1 + 0.015 * L),
dmg: Math.round(R.dmg * G.dmg * (1 + 0.03 * L) * 10) / 10, cool: R.cool * G.cool };
}
(function () { try {
for (var k in SB_SHIPS)
sgrRaw(k);
}
catch (e) { } })();
if (typeof ugrSbBase === "function") {
ugrSbBase = function (k) { return sgrBase(k); };
}
function sgrSig() { var s = []; try {
for (var k in SB_SHIPS) {
var G = sgrGrade(k);
s.push(k + ":" + sgrLevel(k) + ":" + G.label);
}
}
catch (e) { } return s.join("|"); }
function sgrApply(force) {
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
}
try {
sgrApply(true);
}
catch (e) { }
var SGR_STARS = { reach: 4, corvanne: 4, aurelion: 3, hallowmere: 5, lantern: 5, wanderers: 6, shatterline: 7 };
var SGR_HARD = /^(hunt|bounty|siege|assault|barge)$/, SGR_STORY = /^(saga|quest|hl_|hh_)/;
function sgrAreaLv() {
try {
if (typeof frIn === "function" && frIn())
return SGR_STARS[(typeof FR !== "undefined" && FR.sys) || "reach"] || 4;
}
catch (e) { }
var au = 1;
try {
au = sbAU();
}
catch (e) { }
return au < 1.6 ? 1 : au < 4 ? 2 : au < 20 ? 3 : 4;
}
function sgrFoeLv(why) { return __ZC(545, 1, this, arguments, new.target); }
function sgrLevelFoe(F, L) { return __ZC(545, 2, this, arguments, new.target); }
(function () {
if (typeof sbSpawn !== "function")
return;
var sp = sbSpawn;
sbSpawn = function (type, at, side, name) {
var F = sp.apply(this, arguments);
try {
if (F && side === "foe") {
var B = typeof SB !== "undefined" && SB.battle;
if (!(B && B.why === "duel"))
sgrLevelFoe(F, sgrFoeLv(B && B.why));
}
}
catch (e) {
if (!SGR.warn) {
SGR.warn = 1;
console.warn("[ship-grades] spawn", e);
}
}
return F;
};
})();
(function () {
if (typeof sbDamage !== "function")
return;
var dm = sbDamage;
sbDamage = function (F, dmg, s) {
try {
if (F && F.sh > 0 && dmg > 0) {
var take = Math.min(F.sh, dmg);
F.sh -= take;
dmg -= take;
F.shAt = (typeof SB !== "undefined" ? SB.t : 0);
if (typeof sbPuff === "function")
sbPuff(s ? s.p : F.p, 0x7AC8FF, F.T.len * 0.5, 0.8);
}
}
catch (e) { }
return dm.call(this, F, dmg, s);
};
})();
(function () {
if (typeof sbKnockOut !== "function")
return;
var ko = sbKnockOut;
sbKnockOut = function (F) {
var was = F && F.down;
var r = ko.apply(this, arguments);
try {
if (F && !was && F.side === "foe" && typeof SB !== "undefined" && SB.battle)
sgrGain(SB.k, 4 * (F.T.worth || 1) * (F.lv || 1));
}
catch (e) { }
return r;
};
})();
(function () {
if (typeof sbEndBattle !== "function")
return;
var eb = sbEndBattle;
sbEndBattle = function (how) {
var B = typeof SB !== "undefined" && SB.battle;
var r = eb.apply(this, arguments);
try {
if (B && how === "won")
sgrGain(SB.k, B.why === "duel" ? 60 : 15 * sgrAreaLv(), B.why === "duel" ? "A duel won teaches a ship a great deal." : "");
}
catch (e) { }
return r;
};
})();
(function () {
if (typeof spTick !== "function")
return;
var st = spTick;
spTick = function (dt) {
var r = st.apply(this, arguments);
try {
sgrTick(dt);
}
catch (e) {
if (!SGR.warn) {
SGR.warn = 1;
console.warn("[ship-grades]", e);
}
}
return r;
};
})();
function sgrTick(dt) { return __ZC(545, 3, this, arguments, new.target); }
(function () {
if (typeof sbHudTick !== "function")
return;
var ht = sbHudTick;
sbHudTick = function (dt) {
var r = ht.apply(this, arguments);
try {
var H = SB.hud;
if (!H || H.style.display === "none")
return r;
var t = H.querySelector(".t span"), s = t && t.querySelector(".sgr-lv");
if (t && !s) {
s = document.createElement("b");
s.className = "sgr-lv";
s.style.cssText = "margin-left:6px;font:600 11px var(--sans,system-ui);color:#FFE7B0;opacity:.9";
t.appendChild(s);
}
if (s) {
var lv = "Lv " + sgrLevel(SB.k);
if (s.textContent !== lv)
s.textContent = lv;
}
var T = SB.target && !SB.target.down ? SB.target : null, foe = H.querySelector(".foe");
if (foe) {
var el = foe.querySelector(".sgr-foe");
if (!el) {
el = document.createElement("div");
el.className = "sgr-foe r";
el.style.cssText = "font-size:11.5px;opacity:.9";
foe.appendChild(el);
}
var txt = T && T.lv ? "Level " + T.lv + (T.shMax ? " · shields " + Math.round(T.sh / T.shMax * 100) + "%" : " · no shields") : "";
if (el.textContent !== txt)
el.textContent = txt;
el.style.display = txt ? "" : "none";
}
}
catch (e) { }
return r;
};
})();
(function () {
if (typeof sbScreenTick !== "function")
return;
var sc = sbScreenTick;
sbScreenTick = function () {
var r = sc.apply(this, arguments);
try {
var M = SB.mark, T = SB.target && !SB.target.down ? SB.target : null;
if (M && T && T.lv && M.dataset.l && M.dataset.sg !== M.dataset.l) {
M.dataset.sg = M.dataset.l;
M.firstChild.innerHTML = "Lv " + T.lv + " · " + M.dataset.l;
}
}
catch (e) { }
return r;
};
})();
function sgrLine(k) {
var D = SB_SHIPS[k], G = sgrGrade(k), L = sgrLevel(k), cap = k === "corp" ? SGR_LENT_CAP : SGR_CAP;
return "Lv " + L + (L < cap ? "" : " (top)") + " · " + G.label + " · hull " + Math.round(D.hull) + ", shields " + Math.round(D.shield) + ", speed " + D.spd.toFixed(2) + ", guns " + (Math.round(D.dmg * 10) / 10) + (D.n > 1 ? " × " + D.n : "");
}
function sgrRows(k) { return __ZC(545, 4, this, arguments, new.target); }
(function () {
if (typeof sbShipsCard !== "function")
return;
var sc = sbShipsCard;
sbShipsCard = function () {
try {
sgrApply(true);
}
catch (e) { }
var r = sc.apply(this, arguments);
try {
var c = WLD.card;
if (!c)
return r;
SB_ORDER.forEach(function (k) { var b = c.querySelector("[data-w='s-" + k + "']"); if (!b || !sbOwns(k))
return; var sub = b.querySelector("div"); if (sub)
sub.textContent = sgrLine(k); });
var hd = c.querySelector("div[style*='opacity:.8']");
if (hd && !c.querySelector(".sgr-note")) {
var n = document.createElement("div");
n.className = "sgr-note";
n.style.cssText = "margin-top:4px;font-size:12.5px;opacity:.85";
n.textContent = "Every ship grows with you, level 1 to 10, from the raiders she knocks out, the battles she wins and the miles she flies. How she came to you matters too: a people's Honoured gift, a ship won in a duel or found in a strange place is stronger than a plain one. Raiders far from home come at higher levels, with shields of their own.";
hd.parentNode.insertBefore(n, hd.nextSibling);
}
}
catch (e) {
console.warn("[ship-grades] card", e);
}
return r;
};
})();
(function () {
if (typeof worldFacts !== "function")
return;
var wf = worldFacts;
worldFacts = function (title, sub, rows, notes, extra) {
try {
if (Array.isArray(rows) && rows[0] && rows[0][0] === "Hull" && typeof SB_SHIPS !== "undefined") {
var k = null;
for (var q in SB_SHIPS)
if (SB_SHIPS[q].name === title) {
k = q;
break;
}
if (k) {
var G = sgrGrade(k);
rows = rows.filter(function (x) { return x[0] !== "Speed" && x[0] !== "Guns"; }).concat(sgrRows(k));
notes = (notes || []).concat([G.why]);
}
}
}
catch (e) { }
return wf.call(this, title, sub, rows, notes, extra);
};
})();
