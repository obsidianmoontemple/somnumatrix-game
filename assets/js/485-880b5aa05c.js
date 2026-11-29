/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
var VLG_Q = [];
function Q(s) { VLG_Q.push(s); return "<i>“" + s + "”</i>"; }
var VLG_CH = [];
VBK_BOOKS.leagues = { k: "leagues", title: "Twenty Thousand Leagues Under the Sea", icon: "📘", store: "vleagues", text: "data/verne-leagues/leagues.json", ch: VLG_CH,
by: "Jules Verne · Twenty Thousand Leagues Under the Sea (1870), the whole book, Parts One and Two",
blurb: "1866: a monster is sinking ships. Professor Aronnax, his servant Conseil and Ned Land the harpooner sail to hunt it on the frigate Abraham Lincoln, and find Captain Nemo instead. Ten months under the seas of the world aboard the Nautilus, every chapter as Verne wrote it: about five hours and more at your own pace.",
begin: "the frigate Abraham Lincoln, at her pier on the quay" };
function vlgAdult() { try {
return typeof ageAdult === "function" ? !!ageAdult() : true;
}
catch (e) {
return true;
} }
function vlgA(adult, young) { return function () { return vlgAdult() ? adult : young; }; }
function vC(title, html, btn) { var o = { 0: title, 2: btn, length: 3 }; Object.defineProperty(o, 1, { get: function () { return typeof html === "function" ? html() : html; } }); return o; }
(function () {
if (typeof VBK_WEAR === "undefined")
return;
Object.assign(VBK_WEAR, {
farragut: { cut: "long", coat: 0x1A2238, vest: 0x1A2238, trou: 0x1A2238, tie: 0x101418, hat: "naval", hc: 0x141A2A, held: "spyglass" },
usnavy: { cut: "sailor", coat: 0x1A2238, vest: 0xF2F2F2, trou: 0x1A2238, tie: 0x101418, hat: "cap", hc: 0x1A2238 },
crew: { cut: "sailor", coat: 0x3A4048, vest: 0x5A6068, trou: 0x2A3038, tie: 0x1A1E24, hat: "cap", hc: 0x2A3038 },
mate: { cut: "long", coat: 0x2A3038, vest: 0x3A4048, trou: 0x2A3038, tie: 0x1A1E24, hat: "naval", hc: 0x2A3038, held: "spyglass" },
steward: { cut: "jacket", coat: 0x3A4048, vest: 0xE8E4DC, trou: 0x2A3038, tie: 0x1A1E24, hat: null },
nemo_dive: { cut: "work", coat: 0x6A5A40, vest: 0x5A4A34, trou: 0x5A4A34, tie: null, hat: "dive", hc: 0xC89A4A, held: "lamp" },
dive: { cut: "work", coat: 0x5A5040, vest: 0x4A4434, trou: 0x4A4434, tie: null, hat: "dive", hc: 0xB88A40, held: "lamp" },
divegun: { cut: "work", coat: 0x5A5040, vest: 0x4A4434, trou: 0x4A4434, tie: null, hat: "dive", hc: 0xB88A40, held: "airgun" },
divepick: { cut: "work", coat: 0x5A5040, vest: 0x4A4434, trou: 0x4A4434, tie: null, hat: "dive", hc: 0xB88A40, held: "pick" },
islander: { cut: "bare", coat: 0xB89A6A },
islandbow: { cut: "bare", coat: 0xA88A5A, held: "staff" },
greek: { cut: "bare", coat: 0xE8E0D0 },
fisher: { cut: "knit", coat: 0x4A4A3A, vest: 0x6A5A4A, trou: 0x3A3A30, hat: "cap", hc: 0x3A3A30 },
fisherwife: { cut: "lady", coat: 0x3A3A4A, hat: "bonnet", hc: 0xE8E4D8 },
clerkny: { cut: "jacket", coat: 0x3A3A40, vest: 0x6A5A4A, trou: 0x3A3A40, tie: 0x2A2020, hat: "bowler", hc: 0x2A2A2A }
});
VBK_ROLE.unshift([/^Commander Farragut/, "farragut"], [/Nemo's mate|^The mate of the Nautilus/, "mate"], [/steward of the Nautilus/i, "steward"]);
if (typeof VBK_HAT !== "undefined") {
VBK_HAT.dive = function (add, c) {
var g = new THREE.Group(), m = vbkM(c, { r: 0.35, m: 0.85 });
var h = new THREE.Mesh(vbkG("dvh", function () { return new THREE.SphereGeometry(0.2, 16, 12); }), m);
h.scale.set(1, 1.08, 1);
g.add(h);
var col = new THREE.Mesh(vbkG("dvc", function () { return new THREE.CylinderGeometry(0.22, 0.26, 0.1, 16); }), m);
col.position.y = -0.2;
g.add(col);
var gl = vbkM(0x1A2A34, { r: 0.05, m: 0.2 });
[[0, 0, 0.19, 0], [0.17, 0, 0.08, Math.PI / 2], [-0.17, 0, 0.08, -Math.PI / 2]].forEach(function (p, i) {
var w = new THREE.Mesh(vbkG("dvw" + (i ? 1 : 0), function () { return new THREE.CircleGeometry(i ? 0.05 : 0.075, 14); }), gl);
w.position.set(p[0], p[1], p[2]);
w.rotation.y = p[3];
g.add(w);
var r = new THREE.Mesh(vbkG("dvr" + (i ? 1 : 0), function () { return new THREE.TorusGeometry(i ? 0.05 : 0.075, 0.012, 5, 14); }), m);
r.position.copy(w.position);
r.rotation.y = p[3];
g.add(r);
});
add("Head", [0, 0.05, 0], g);
};
}
if (typeof VBK_HELD !== "undefined") {
VBK_HELD.lamp = function (add) {
var g = new THREE.Group();
g.add(new THREE.Mesh(vbkG("rlb", function () { return new THREE.CylinderGeometry(0.05, 0.05, 0.16, 10); }), vbkM(0x3A3A3A, { r: 0.5, m: 0.6 })));
var l = new THREE.Mesh(vbkG("rll", function () { return new THREE.CircleGeometry(0.04, 10); }), new THREE.MeshBasicMaterial({ color: 0xFFF2C8 }));
l.position.set(0, 0, 0.051);
g.add(l);
add("hand_l", [0, -0.08, 0.03], g);
};
VBK_HELD.airgun = function (add) {
var g = new THREE.Group();
var b = new THREE.Mesh(vbkG("agb", function () { return new THREE.CylinderGeometry(0.016, 0.018, 0.85, 8); }), vbkM(0x3A3A40, { r: 0.4, m: 0.8 }));
g.add(b);
var s = new THREE.Mesh(vbkG("ags", function () { return new THREE.BoxGeometry(0.05, 0.22, 0.08); }), vbkM(0x5A3A22, { r: 0.7 }));
s.position.y = -0.48;
g.add(s);
add("hand_r", [0, 0.1, 0], g);
};
VBK_HELD.axe = function (add) {
var g = new THREE.Group();
g.add(new THREE.Mesh(vbkG("axs", function () { return new THREE.CylinderGeometry(0.014, 0.016, 0.7, 6); }), vbkM(0x6A4A2A)));
var h = new THREE.Mesh(vbkG("axh", function () { return new THREE.BoxGeometry(0.16, 0.12, 0.02); }), vbkM(0x7A7A80, { r: 0.3, m: 0.85 }));
h.position.set(0.06, 0.3, 0);
g.add(h);
add("hand_r", [0, 0.1, 0], g);
};
}
})();
var VLG = { aim: null, sail: null, sets: {}, t: 0 };
function vlgSea(grp, X, Z, y, size, col) { var m = new THREE.Mesh(new THREE.PlaneGeometry(size || 700, size || 700, 1, 1), vrnWaterMat(col || 0x1E4A62, 0.96)); m.rotation.x = -Math.PI / 2; m.position.set(X, y, Z); grp.add(m); return m; }
function vlgDome(grp, X, Z, r, col, op) { return __ZC(485, 0, this, arguments, new.target); }
function vlgSet(key, grp) { var S = VLG.sets[key]; if (S && S.g === grp)
return S; S = VLG.sets[key] = { g: grp, on: false, floors: [], spots: [] }; grp.visible = false; grp.userData.keep = 1; return S; }
function vlgBakeSets() { if (typeof gwBake !== "function")
return; Object.keys(VLG.sets).forEach(function (k) { var S = VLG.sets[k]; if (S.baked)
return; S.baked = 1; try {
gwBake(S.g);
}
catch (e) { } }); }
function vlgLoose(o) { if (o)
o.userData.keep = 1; return o; }
function vlgSetFloor(key, f) { var S = VLG.sets[key]; f.off = function () { return !S.on; }; S.floors.push(f); return f; }
function vlgSetSpot(key, x, z, r, name, verb, fn, y) { var S = VLG.sets[key], s = vrnSpot(x, z, r, name, verb, function () { if (S.on)
return fn.apply(this, arguments); }, y); S.spots.push(s); if (!S.on) {
var j = VRN.spots.indexOf(s);
if (j >= 0)
VRN.spots.splice(j, 1);
} return s; }
function vlgShow(key, on) {
var S = VLG.sets[key];
if (!S)
return;
on = !!on;
if (S.on === on)
return;
S.on = on;
S.g.visible = on;
S.spots.forEach(function (s) { var j = VRN.spots.indexOf(s); if (on && j < 0)
VRN.spots.push(s); if (!on && j >= 0)
VRN.spots.splice(j, 1); });
}
function vlgScene(list) { VLG.want = list || []; Object.keys(VLG.sets).forEach(function (k) { vlgShow(k, VLG.want.indexOf(k) >= 0); }); }
function vlgAim(o) { return __ZC(485, 1, this, arguments, new.target); }
function vlgAimPos(T) { if (T.g && T.g.parent) {
var v = new THREE.Vector3();
T.g.getWorldPosition(v);
return { x: v.x - VRN.base, z: v.z, y: v.y };
} return T; }
function vlgAimHit() { return __ZC(485, 2, this, arguments, new.target); }
function vlgAimEnd(quiet) { if (!VLG.aim)
return; VLG.aim = null; vrnRidePanel(false); }
function vlgAimNext() { var A = VLG.aim; if (!A || !A.left.length)
return null; var P = vlgAimPos(A.left[0]); return { x: P.x, z: P.z, y: P.y, area: vbkAreaAt(P.x, P.z) }; }
function vlgSail(pts, o, done) { return __ZC(485, 3, this, arguments, new.target); }
function vlgSailTick(dt) { return __ZC(485, 4, this, arguments, new.target); }
function vlgSailFinish() { var S = VLG.sail; if (!S)
return; var f = S.done; vlgSailEnd(true); if (!S.o.boat && S.o.boat !== false)
vrnSubHome(); if (f)
try {
f();
}
catch (e) {
if (window.console)
console.warn("[vlg] sail", e);
} }
function vlgSailEnd(quiet) { if (!VLG.sail)
return; VLG.sail = null; if (VRN.ride && VRN.ride.k === "vlg") {
VRN.ride = null;
vrnRidePanel(false);
} }
function vSail(pts, msg, after) { return function (next) { vlgSail(pts, { msg: msg }, function () { if (after)
after(next);
else
next(); }); }; }
function vToIn(key, lx, lz, ly, yawTo, msg) { return function (next) { var I = VRN_IN[key]; vrnInBuild(I); vrnMove(I.x + lx, I.z + lz, yawTo != null ? yawTo : null, msg || null, ly || 0, { fn: function () { setTimeout(next, 300); } }); }; }
function vDiveTo(x, z, yawTo, msg) { return function (next) { vrnDive(true, true); vrnMove(x, z, yawTo != null ? yawTo : null, msg || null, vrnLand(x, z), { fn: function () { setTimeout(next, 300); } }); }; }
function vAboard(msg) { return function (next) { vrnDive(false, true); vrnSubHome(); var I = VRN_IN.nautilus; vrnInBuild(I); vrnMove(I.x - 12, I.z, Math.PI / 2, msg || null, 0, { fn: function () { setTimeout(next, 300); } }); }; }
function vNote(title, html, btn, o) { var b = Object.assign({ k: "puzzle", title: title, answers: [btn || "▶ Go on"], right: 0, why: [""] }, o || {}); Object.defineProperty(b, "html", { get: function () { return typeof html === "function" ? html() : html; }, enumerable: true }); return b; }
function vAim(h, start, o) {
return Object.assign({ k: "until", h: h, on: function (f) { f.aim = 0; setTimeout(function () { try {
start(f);
}
catch (e) {
if (window.console)
console.warn("[vlg] aim", e);
} }, 400); },
test: function (f) { return !!f.aim; }, at: function () { return vlgAimNext(); }, sim: function () { var A = VLG.aim; vlgAimEnd(); var f = vbkS().f; f.aim = 1; if (A && A.o.done)
try {
A.o.done();
}
catch (e) { } } }, o || {});
}
function vSailStep(h, pts, msg, o) {
return Object.assign({ k: "until", h: h, at: null, on: function (f) { f.sailed = 0; setTimeout(function () { if (f.sailed)
return; vlgSail(pts, Object.assign({ msg: msg }, o && o.sail || {}), function () { if (o && o.then) {
o.then(function () { f.sailed = 1; });
return;
} if (o && o.stay) {
f.sailed = 1;
return;
} vAboard(o && o.back)(function () { f.sailed = 1; }); }); }, 500); },
test: function (f) { return !!f.sailed; }, sim: function () { if (VLG.sail)
vlgSailFinish();
else
vbkS().f.sailed = 1; } }, o || {});
}
function vlgSubAt(x, z, y, ry) { var s = vrnSubOut(); s.position.set(x, y, z); s.rotation.y = ry || 0; return s; }
function vlgBeast(arch, s, x, z, y, seed) { var c = vrnCreature(arch, s, seed || 1); if (!c)
return null; c.position.set(x, y, z); VRN.G.add(c); (VLG.beasts || (VLG.beasts = [])).push(c); return c; }
function vlgBeastsClear() { (VLG.beasts || []).forEach(function (c) { if (c.parent)
c.parent.remove(c); }); VLG.beasts = []; }
function vlgMat(c, o) { return vrnC(c, o); }
function vlgRail(grp, x0, z0, x1, z1, y, h, mat) { return __ZC(485, 5, this, arguments, new.target); }
function vlgPalm(grp, x, y, z, h, R) {
var tr = wCyl(0.16, 0.26, h, vrnSurf("bark", 0x7A6A4A, 1), x, y + h / 2, z, grp, 6);
tr.rotation.z = (R() - 0.5) * 0.25;
var lm = vlgMat(0x3A7A2A, { ds: true });
for (var i = 0; i < 7; i++) {
var lf = wBox(0.6, 0.04, 3.4, lm, x, y + h, z, grp);
lf.rotation.set(0.5, i / 7 * 6.28, 0);
lf.translateZ(1.5);
}
vrnSolid({ x: x, z: z, r: 0.4 });
}
function vlgTree(grp, x, y, z, s, col, R) { wCyl(0.3 * s, 0.45 * s, 5 * s, vrnSurf("bark", 0x5A4A32, 1), x, y + 2.5 * s, z, grp, 6); var c = new THREE.Mesh(vrnCrownGeo((R() * 99) | 0, 2.6 * s, 2.2 * s, 2.6 * s, VRN.lite ? 0 : 1), vlgMat(col)); c.position.set(x, y + 5.6 * s, z); grp.add(c); vrnSolid({ x: x, z: z, r: 0.6 * s }); return c; }
function vlgHullGeo(L, B, D, o) { return __ZC(485, 6, this, arguments, new.target); }
function vlgHullMesh(L, B, D, o) { var m = vrnC(0xFFFFFF, { shine: 30 }).clone(); m.vertexColors = true; m.side = THREE.DoubleSide; m.needsUpdate = true; return new THREE.Mesh(vlgHullGeo(L, B, D, o), m); }
function vlgCraterWall(r0, r1, h) { return __ZC(485, 7, this, arguments, new.target); }
function vlgGrotto(r, R) { return __ZC(485, 8, this, arguments, new.target); }
function vlgHill(r, hgt, R) { return __ZC(485, 9, this, arguments, new.target); }
function vlgFlagMat() { return __ZC(485, 10, this, arguments, new.target); }
function vlgShipModel(o) { return __ZC(485, 11, this, arguments, new.target); }
function vlgFrigateKit(grp, X0, Z0, dy, L, hb, masts, o) { return __ZC(485, 12, this, arguments, new.target); }
vrnInDef("vlg_hotel", { name: "Professor Aronnax's rooms, New York", hw: 18, hd: 13, arrive: [0, 9, 0], out: [738, 140, 0, "Out onto the quay of the Voyages: Brooklyn pier for today, and the frigate alongside."],
say: "🏨 <b>Professor Aronnax's rooms, New York, March 1867.</b> A parlour heaped with the crates of his six months in Nebraska; the newspapers of two continents on the desk.",
build: function (grp, I) { return __ZC(485, 13, this, arguments, new.target); } });
vrnInDef("vlg_lincoln", { name: "the frigate Abraham Lincoln", hw: 150, hd: 150, arrive: [-34, 3, -Math.PI / 2], out: [738, 140, 0, "Back down the gangway onto the quay."],
say: "⚓ <b>The Abraham Lincoln.</b> A frigate of great speed, United States Navy, under Commander Farragut: three masts, a tall funnel, every gun loaded, every man looking out to sea.",
build: function (grp, I) { return __ZC(485, 14, this, arguments, new.target); } });
vrnInDef("vlg_cabins", { name: "the Nautilus: the cabins", hw: 46, hd: 12, arrive: [-6, 0, Math.PI / 2], out: [1164, 240, Math.PI, "Back on the jetty in the sea cave."],
say: "🌊 <b>The Nautilus, the cabins.</b> A passage of riveted plate lit by electric globes: the cells, the professor's room, Captain Nemo's room, the galley and the crew's quarters; the iron stair up to the platform.",
build: function (grp, I) { return __ZC(485, 15, this, arguments, new.target); } });
vrnInDef("vlg_deck", { name: "the Nautilus, on the surface", hw: 290, hd: 290, arrive: [3, 0, -Math.PI / 2, null, 4.3], out: [1164, 240, Math.PI, "Back on the jetty in the sea cave."],
say: "🌊 <b>The platform of the Nautilus.</b> Her back of riveted iron, two or three feet out of the sea; the lantern's cage forward, the pilot's cage aft of it; the hatch open behind you.",
build: function (grp, I) { return __ZC(485, 16, this, arguments, new.target); } });
vrnInDef("vlg_crater", { name: "the hollow volcano", hw: 140, hd: 140, arrive: [-30, 0, Math.PI / 2], out: [1164, 240, Math.PI, "Back on the jetty in the sea cave."],
say: "🌋 <b>Inside the volcano.</b> A lake of sea-water ringed by black walls a hundred metres high, open to the sky at the top. The Nautilus lies at a quay of basalt. Along the walls, the crew are mining coal.",
build: function (grp, I) { return __ZC(485, 17, this, arguments, new.target); } });
vrnInDef("vlg_ice", { name: "under the ice", hw: 80, hd: 40, arrive: [-30, 6, Math.PI / 2], out: [1164, 240, Math.PI, "Back on the jetty in the sea cave."],
say: "🧊 <b>Under the ice.</b> Walls of ice above, below, on every side. The Nautilus hangs in the middle of it, her lantern lighting the blue. The crew go out in the diving dress with picks.",
build: function (grp, I) { return __ZC(485, 18, this, arguments, new.target); } });
vrnInDef("vlg_hut", { name: "a fisherman's hut, the Lofoten Isles", hw: 16, hd: 12, arrive: [-4, 3, 0], out: [1000, 196, Math.PI, "Out onto the mole by the lighthouse, the sea calm."],
say: "🏠 <b>A fisherman's hut on the Lofoten Isles, off Norway.</b> Plank walls, a stove, nets drying; out of the window, the grey northern sea.",
build: function (grp, I) { return __ZC(485, 19, this, arguments, new.target); } });
var VLG_VANI = { x: 2150, z: 1250 }, VLG_OYSTER = { x: -520, z: 1180 };
function vlgDeepExtras(G) { return __ZC(485, 20, this, arguments, new.target); }
Object.assign(VBK_TUNES, { funeral: "assets/erebos/funeral-march.mp3", largo: "assets/lost-world/largo.mp3", morning: "assets/neverland/morning-mood.mp3",
gymno: "assets/erebos/gymnopedie.mp3", sailor: "assets/neverland/drunken-sailor.mp3" });
var VLG_GANG = { x: 722, z: 140 };
function vlgL(lx, lz, ly) { return { room: "vlg_lincoln", lx: lx, lz: lz, ly: ly }; }
function vlgC(lx, lz) { return { room: "vlg_cabins", lx: lx, lz: lz }; }
function vlgN(lx, lz) { return { room: "nautilus", lx: lx, lz: lz }; }
function vlgD(lx, lz, ly) { return { room: "vlg_deck", lx: lx, lz: lz, ly: ly == null ? 4.3 : ly }; }
var VLG_NED = "Ned Land, the Canadian harpooner, 'the prince of harpooners', about forty, tall, strong, grave, quick to anger; from Quebec, speaks French and English; a whaler who believes only what he has seen. In 1867-68 he is aboard the frigate Abraham Lincoln and then, a prisoner, aboard the Nautilus, where all he wants is to escape.";
var VLG_CON = "Conseil, Professor Aronnax's servant, a Flemish lad of thirty, devoted, calm in every danger, who speaks to his master in the third person ('if master pleases') and classifies every creature by branch, class, order, family, genus and species.";
var VLG_NEM = "Captain Nemo, commander of the Nautilus, 1867-68: a man of science and of great sorrow, who has broken with the land and all its laws. Proud, courteous, cold, generous to the oppressed; you never learn his country or his past. Speak as he does in Verne's book.";
var VLG_ARO = "Professor Pierre Aronnax of the Museum of Natural History in Paris, the narrator of the book: a naturalist, curious, honest, torn between wonder at the Nautilus and longing for freedom.";
VLG_CH.push({ t: "A Shifting Reef", tune: "hebrides", keep: ["vlg_gazette", "A page of the Shipping Gazette, 1867", "📰"], start: VLG_GANG, intro: "1866 and 1867: something enormous in the seas",
cast: [{ key: "clerk", name: "A clerk of the Cunard Line", role: "clerkny", at: { x: 712, z: 136 }, ry: Math.PI * 0.8, persona: "A shipping clerk of the Cunard Line in New York, 1867, full of the news of the Scotia, struck by something in mid-Atlantic. Talkative, sure it is a monster.", greet: "You've heard about the Scotia? Struck in the open sea, sir, by something nobody saw." },
{ key: "whaler", name: "An old whaling captain", role: "captain", at: { x: 735, z: 132 }, ry: Math.PI, persona: "An old whaling captain on the New York quays, 1867, who has hunted whales thirty years and has never seen anything like what the log-books report. Gruff, honest.", greet: "Thirty years I've hunted whales. Never one three hundred feet long." }],
steps: [
vRead(),
vTalk("A clerk of the Cunard Line", "A clerk of the Cunard Line has the latest news. Ask him about the Scotia.", vC("🚢 The Scotia, 13 April 1867", "Mid-Atlantic, a fine sea, the passengers at lunch. " + Q("At seventeen minutes past four in the afternoon, whilst the passengers were assembled at lunch in the great saloon, a slight shock was felt on the hull of the Scotia, on her quarter, a little aft of the port-paddle.") + " When they put her in dry dock, there in her iron hull was a hole.", "▶ 'What kind of hole?'")),
vPuzzle("🔺 The Scotia's wound", "The engineers could hardly believe it: two yards and a half below the water-line, a clean rent in two inches of iron. What shape was it?", ["A ragged split, like a rock would make", "A regular isosceles triangle", "A round hole, like a cannon ball"], 1, ["A rock tears and crumples. This was clean.", "", "No gun fired at the Scotia."], { yes: "✓ " + Q("at two yards and a half below water-mark was a regular rent, in the form of an isosceles triangle.") }),
vTalk("An old whaling captain", "An old whaling captain on the quay has read every log-book. Ask him what the ships have seen.", vC("🐋 The log-books", "July 1866, the Governor Higginson, off Australia: a 'moving sandbank' spouting water a hundred and fifty feet high. Days later, the Christopher Columbus, in the Pacific. Then the Helvetia and the Shannon, in the Atlantic, two thousand miles away: " + Q("Fifteen days later, two thousand miles farther off, the Helvetia, of the Compagnie-Nationale, and the Shannon, of the Royal Mail Steamship Company, sailing to windward in that portion of the Atlantic lying between the United States and Europe, respectively signalled the monster to each other") + ".", "▶ 'How big?'")),
vPuzzle("📏 How big?", "The Shannon and the Helvetia, side by side, measured it against their own hulls: they said it was more than 350 English feet long. The largest whales ever measured were about a third of that. If it was a whale...", ["...it was the largest whale ever seen", "...it was a perfectly ordinary whale", "...the sailors must have been asleep"], 0, ["", "Three hundred and fifty feet is no ordinary whale.", "Two ships' crews, two thousand miles from the first sighting, saw the same thing."], { yes: "✓ " + Q("If it was a whale, it surpassed in size all those hitherto classified in science.") }),
vFind("telegram", { x: 728, z: 133 }, "A page of the Shipping Gazette", "A page of the Shipping Gazette has blown along the quay. Pick it up: every sinking of the year is in it, and every one 'put down to the monster'."),
vNote("📰 The monster in the fashion", Q("In every place of great resort the monster was the fashion.") + " They sang of it in the cafés, laughed at it in the papers, played it on the stage. And then the Scotia: after that, nobody laughed. " + Q("From this moment all unlucky casualties which could not be otherwise accounted for were put down to the monster."), "▶ What can it be?"),
vHold({ x: 740, z: 142 }, 10, "Stand at the quay's edge by the frigate and look out over the harbour, where the sea runs out to the ocean.")
] });
VLG_CH.push({ t: "Pro and Con", tune: "hebrides", keep: ["vlg_letter", "The Secretary of the Navy's letter", "✉️"], start: { room: "vlg_hotel" }, jump: 1, intro: "Professor Aronnax's rooms in New York, spring 1867",
cast: [{ key: "herald", name: "A reporter of the New York Herald", role: "clerkny", at: { room: "vlg_hotel", lx: -6, lz: 2 }, ry: 0, persona: "A reporter of the New York Herald, 1867, who wants Professor Aronnax of the Paris Museum to say, in print, what the monster is. Eager, quick, a notebook in hand.", greet: "Professor! One word for the Herald: what is the thing? A reef? A ship? A beast?" },
{ key: "aronnax", name: "Professor Aronnax", role: "aronnax", at: { room: "vlg_hotel", lx: -10, lz: -5 }, ry: 0.4, persona: VLG_ARO, greet: "Ah, you have come at a lively moment. Everyone wants my opinion on this monster." }],
steps: [
vRead(),
vSpot("The newspapers on the desk", "Look at the newspapers on Professor Aronnax's desk: every one of them is full of the monster.", { room: "vlg_hotel" }),
vSpot("The Nebraska collection", "Look at the crates from Nebraska, the professor's six months of work, waiting for the ship home to Paris.", { room: "vlg_hotel" }),
vTalk("Professor Aronnax", "Speak with Professor Aronnax, of the Paris Museum. He is the one telling this story.", vC("📖 Aronnax", "'" + Q("At the period when these events took place, I had just returned from a scientific research in the disagreeable territory of Nebraska, in the United States.") + " I am Assistant Professor in the Museum of Natural History in Paris, and the newspapers have found me out. I wrote a book, The Mysteries of the Great Submarine Grounds. So now they want me to say what this thing is.'", "▶ Go on"), { room: "vlg_hotel" }),
vTalk("A reporter of the New York Herald", "The reporter of the New York Herald wants the professor's answer for tomorrow's paper. Hear the two sides.", vC("🗞️ Two parties", Q("There remained, then, only two possible solutions of the question, which created two distinct parties: on one side, those who were for a monster of colossal strength; on the other, those who were for a submarine vessel of enormous motive power.") + " But no government admits to building such a ship; and no private man could build it in secret. Could he?", "▶ What does the professor say?"), { room: "vlg_hotel" }),
vPuzzle("🦄 The professor's answer", "Aronnax reasons it out: no reef moves; no government has such a ship. It must be an animal, and one that can drive a horn through iron. Which of the sea's creatures is armed with a long ivory sword?", ["The sperm whale", "The narwhal, the unicorn of the sea", "The giant squid"], 1, ["The sperm whale has teeth, but no sword.", "", "A squid has arms and a beak, no sword."], { yes: "✓ " + Q("The common narwhal, or unicorn of the sea, often attains a length of sixty feet.") + " Make it ten times stronger and larger, Aronnax writes, and you have the monster." }),
vFind("parchment", { room: "vlg_hotel", lx: -11, lz: -7.6 }, "A letter from the Secretary of the Navy", "A letter has just come. It lies on the desk, under the newspapers. Open it.", { room: "vlg_hotel" }),
vNote("✉️ The letter", Q("SIR,—If you will consent to join the Abraham Lincoln in this expedition, the Government of the United States will with pleasure see France represented in the enterprise.") + " " + Q("Commander Farragut has a cabin at your disposal.") + " The frigate sails from Brooklyn pier in three hours.", "▶ 'Conseil!'")
] });
VLG_CH.push({ t: "I Form My Resolution", tune: "post", keep: ["vlg_label", "A label for the Nebraska crates", "🏷️"], start: { room: "vlg_hotel", lx: 8, lz: 4 }, intro: "Three hours to pack; then the frigate",
cast: [{ key: "conseil", name: "Conseil", role: "conseil", at: { room: "vlg_hotel", lx: 11, lz: 3 }, ry: 0, persona: VLG_CON, greet: "Did master call me?" },
{ key: "farragut", name: "Commander Farragut", role: "farragut", at: vlgL(-30, 0), ry: Math.PI / 2, persona: "Commander Farragut of the United States frigate Abraham Lincoln, 1867: a good seaman, worthy of his frigate, who believes in the monster as a matter of faith and has sworn to rid the seas of it.", greet: "Professor Aronnax? Welcome aboard. Your cabin is ready." },
{ key: "aronnax", name: "Professor Aronnax", role: "aronnax", at: vlgL(-24, 3), ry: -Math.PI / 2, persona: VLG_ARO, greet: "We are off, my friend, after the monster!" }],
steps: [
vRead(),
vTalk("Conseil", "Call Conseil, the professor's servant, and tell him the news.", vC("🧳 Conseil", "'Conseil, we start in two hours. Pack all my travelling things: coats, shirts, stockings, as many as you can, and make haste.' 'And master's collections?' 'We will see to them later.' 'We go, then, to the Abraham Lincoln?' 'With the monster, my friend.' " + Q("\"As you please, sir,\"") + " says Conseil, and nothing ever surprises him.", "▶ Help him pack")),
vSpot("The trunks", "Help with the trunks in the bedroom.", { room: "vlg_hotel" }),
vGather("card", { room: "vlg_hotel", lx: -12, lz: 7 }, 3, "A label for the Nebraska crates", "The collection must go to Paris without them. Write a label for each crate: three of them, by the crates.", { room: "vlg_hotel", spread: 3, each: "A crate labelled for the Jardin des Plantes." }),
vPuzzle("🔬 Conseil's mania", "Conseil cannot tell a fish when he sees one, but he can classify anything. Branch, class, order, family, genus, species: which comes first?", ["Species", "Branch", "Family"], 1, ["Species is the last and smallest.", "", "Family is in the middle."], { yes: "✓ Branch, class, order, family, genus, species. Conseil can say them in his sleep, and does." }),
vSpot("The door to the street", "Out of the hotel, down to Brooklyn pier.", { room: "vlg_hotel" }),
vSpot("The Abraham Lincoln, at Brooklyn pier", "Up the gangway of the frigate Abraham Lincoln."),
vTalk("Commander Farragut", "Report to Commander Farragut on the deck.", vC("⚓ Commander Farragut", "'Welcome aboard, Professor.' The commander believes in the monster as some old women believe in the Leviathan: by faith. " + Q("The Abraham Lincoln had been well chosen and equipped for her new destination.") + " 'Cast off!' Ropes run, the paddle-tugs pull her out, and the crowds along the quays of Brooklyn cheer her down the East River.", "▶ Out to sea"), { room: "vlg_lincoln" }),
vHold(vlgL(-40, 2), 10, "Stand at the stern by the wheel and watch New York go down behind the frigate's wake.", { room: "vlg_lincoln" })
] });
VLG_CH.push({ t: "Ned Land", tune: "sailor", keep: ["vlg_harpoon", "A harpoon line's splice", "🔱"], start: vlgL(30, 0), jump: 1, intro: "The frigate at sea; the prince of harpooners",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgL(39, -2), ry: -Math.PI / 2, persona: VLG_NED, greet: "A monster? I've hunted whales twenty years. I'll believe it when I see it." },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgL(28, 3), ry: Math.PI / 2, persona: VLG_CON, greet: "Master will find Mr Land very obstinate." },
{ key: "s1", name: "A sailor of the frigate", role: "usnavy", at: vlgL(10, 4), ry: 0, persona: "A sailor of the US frigate Abraham Lincoln, 1867, keen to see and harpoon the monster.", greet: "Every eye on board's looking for it, sir." }],
steps: [
vRead(),
vTalk("Ned Land", "On the forecastle, Ned Land the harpooner, a Canadian, sharpening his iron. Meet him.", vC("🔱 Ned Land", Q("Thus the Abraham Lincoln wanted for no means of destruction; and, what was better still she had on board Ned Land, the prince of harpooners.") + " " + Q("Skill, coolness, audacity, and cunning he possessed in a superior degree, and it must be a cunning whale to escape the stroke of his harpoon.") + " And he does not believe in the monster at all.", "▶ 'Why not, Ned?'"), { room: "vlg_lincoln" }),
vSpot("Ned Land's harpoons", "Look at the harpoons on their rack by the forecastle.", { room: "vlg_lincoln" }),
vAim("Ned shows you how: a cask floats off the bow. Face it and throw the harpoon (the button, or F).", function (f) {
var I = VRN_IN.vlg_lincoln;
vlgAim({ targets: [{ g: I.cask, r: 3 }], label: "🔱 Throw the harpoon", range: 120, tol: 0.12,
msg: "🔱 <b>Throw at the cask.</b> Turn till it is dead ahead of you, then throw. Ned watches.", miss: "Wide! 'Lead it a little,' says Ned. Face the cask and throw again.", done: function () { f.aim = 1; setStatus("🔱 <b>Thunk!</b> The iron bites the staves. 'Not bad,' says Ned, 'for a professor's friend.'"); } });
}, { room: "vlg_lincoln", cast: "ned" }),
vTalk("Ned Land", "Argue with Ned about the monster.", vC("🐋 Ned's argument", Q("\"As a whaler I have followed many a cetacean, harpooned a great number, and killed several; but, however strong or well-armed they may have been, neither their tails nor their weapons would have been able even to scratch the iron plates of a steamer.\"") + " 'But an animal that lives in the great depths,' says the professor, 'must be built to bear the weight of the sea.'", "▶ The weight of the sea"), { room: "vlg_lincoln" }),
vPuzzle("🌊 The weight of the sea", "Aronnax explains: every 32 feet of sea-water above you presses on you as much as the whole air does: one atmosphere more. How many atmospheres of water press on a creature 320 feet down?", ["Three", "Ten", "A hundred"], 1, ["32 feet makes one. 320 feet...", "", "That is 3,200 feet."], { yes: "✓ " + Q("It follows, then, that at 320 feet this pressure equals that of 10 atmospheres, of 100 atmospheres at 3,200 feet, and of 1,000 atmospheres at 32,000 feet") + ". An animal that lives down there, Aronnax says, would be strong enough to go through iron." }),
vTalk("A sailor of the frigate", "Talk with the sailors amidships: everyone wants to be first to see it.", vC("👀 The crew", Q("As to the ship's company, they desired nothing better than to meet the unicorn, to harpoon it, hoist it on board, and despatch it.") + " Day and night they watch from the shrouds.", "▶ Go on"), { room: "vlg_lincoln" }),
vTalk("Conseil", "Conseil has been classifying the gulls following the ship. Ask him what he makes of Ned.", vC("🐦 Conseil", "'If master pleases: Mr Land is of the order of the obstinate. But a very good harpooner. If the monster comes, master will be glad of him.'", "▶ Go on"), { room: "vlg_lincoln" })
] });
VLG_CH.push({ t: "At a Venture", tune: "sailor", keep: ["vlg_dollar", "A promise of two thousand dollars", "💵"], start: vlgL(0, 4), intro: "Cape Horn, the Pacific, three months of watching",
cast: [{ key: "farragut", name: "Commander Farragut", role: "farragut", at: vlgL(-36, -1), ry: Math.PI / 2, persona: "Commander Farragut of the frigate Abraham Lincoln, 1867, three months into a fruitless hunt; he has promised two thousand dollars to the first man to sight the monster.", greet: "Keep your eyes open, Professor. Two thousand dollars to the first man who sights it." },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgL(40, 2), ry: -Math.PI / 2, persona: VLG_NED, greet: "Still nothing. Three months of nothing." },
{ key: "s2", name: "A look-out of the frigate", role: "usnavy", at: vlgL(4, -4), ry: 0, persona: "A US Navy look-out on the frigate Abraham Lincoln, 1867, tired after months of watching an empty sea.", greet: "Nothing but sea, sir, and the sea again." }],
steps: [
vRead(),
vTalk("Commander Farragut", "Commander Farragut has the crew mustered. Hear what he promises.", vC("💵 The reward", "'Two thousand dollars,' says the commander, 'to the man, cabin-boy or officer, who first sights the monster.' " + Q("Both eyes and glasses, a little dazzled, it is true, by the prospect of two thousand dollars, had not an instant's repose.") + "", "▶ Up the shrouds"), { room: "vlg_lincoln" }),
vSpot("The shrouds of the mainmast", "Climb the shrouds to the main top and take a watch yourself.", { room: "vlg_lincoln" }),
vHold(vlgL(1, 0, 22.1), 20, "Keep the watch from the main top: look all round the sea. Twenty seconds without blinking.", { room: "vlg_lincoln" }),
vSpot("The way down the shrouds", "Nothing. Climb back down.", { room: "vlg_lincoln" }),
vSpot("The commander's charts", "Look at the commander's charts in the deckhouse: the frigate's course so far.", { room: "vlg_lincoln" }),
vPuzzle("🗺️ The course", "From New York, how does the frigate reach the North Pacific, where the monster was seen last? (In 1867 there is no Panama Canal.)", ["Through the Suez Canal", "Round Cape Horn, at the bottom of South America", "Overland by railway"], 1, ["The Suez Canal will not open until 1869, and it leads to the Indian Ocean.", "", "A frigate does not go by train."], { yes: "✓ Down the Atlantic, through the Straits of Magellan and round Cape Horn, then north up the whole Pacific to the seas of Japan." }),
vTalk("A look-out of the frigate", "Three months. Talk to a tired look-out.", vC("😩 Three months", "The crew grows weary of watching. Farragut asks for three days more; if the monster has not come, the frigate turns for home. On the last evening the professor says to Conseil: " + Q("said I, \"this is the last chance of pocketing the two thousand dollars.\"") + "", "▶ The last night"), { room: "vlg_lincoln" }),
vTalk("Ned Land", "The last night of the three days. Go forward to Ned Land.", vC("🔱 Ned", "Ned stands on the forecastle, his harpoon at his side, looking out into the dark. He says nothing for a long time. Then, very quietly: 'Look out there. To leeward.'", "▶ Look"), { room: "vlg_lincoln" })
] });
VLG_CH.push({ t: "At Full Steam", tune: "toccata", night: 1, keep: ["vlg_glow", "A drop of the monster's light", "✨"], start: vlgL(40, 0), intro: "Night: the light under the sea",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgL(44, 2), ry: -Math.PI / 2, persona: VLG_NED, greet: "There she is! I'll get my iron into her yet." },
{ key: "farragut", name: "Commander Farragut", role: "farragut", at: vlgL(30, -3), ry: -Math.PI / 2, persona: "Commander Farragut chasing the glowing monster at full steam, by night, November 1867. Determined, grim.", greet: "Full steam! I'll run it down." }],
steps: [
vRead(),
vHold(vlgL(44, 0), 10, "Stand on the forecastle in the dark and watch. Ned Land's voice: 'Look out there! The very thing we are looking for, on our weather beam!'", { room: "vlg_lincoln" }),
vNote("✨ The light", "Two cable-lengths off, the sea is lit from below: a long oval of white light, shining as if the water itself burned. " + Q("But Ned Land was not mistaken, and we all perceived the object he pointed to.") + " The frigate turns; the light follows, then darts away faster than the frigate can steam.", "▶ 'Full steam!'"),
vTalk("Commander Farragut", "The commander orders the engines to full steam. Go to him.", vC("🔥 Full steam", "All night and all the next day the frigate chases. The monster plays with her: lets her come close, then flies off. 'Put on more steam!' The stokers pile on coal, the safety-valves are weighted, the frigate shakes from stem to stern. At night the light shines again, still, two miles off. It is asleep, Ned says.", "▶ Creep up on it"), { room: "vlg_lincoln" }),
vSpot("The engine-room skylight", "Listen at the engine-room skylight: the frigate going at the top of her speed.", { room: "vlg_lincoln" }),
vSpot("The long gun on the forecastle", "The long gun fires a shell at it. Look at the gun.", { room: "vlg_lincoln" }),
vTalk("Ned Land", "Ned is in the bobstays under the bowsprit, his harpoon raised. Go to him.", vC("🔱 Ned Land", "'" + Q("Ned Land contented himself with sharpening his harpoon—a terrible weapon in his hands.") + "' The frigate creeps up on the sleeping light, silent. Twenty feet. Ned rises up. 'Now, Ned. Throw!'", "▶ Throw with Ned"), { room: "vlg_lincoln" }),
vAim("Throw a harpoon with Ned: face the light in the sea and throw.", function (f) {
var I = VRN_IN.vlg_lincoln;
vlgAim({ targets: [{ g: I.glow, r: 20 }], label: "🔱 Throw!", range: 260, tol: 0.2, tone: 120,
msg: "🔱 <b>The light is dead ahead of the bow.</b> Face it and throw!", miss: "Turn to face the light first.", done: function () { f.aim = 1; setStatus("🔱 A sound of iron on iron: the harpoon rings and drops off, as if it had struck something hard."); } });
}, { room: "vlg_lincoln" }),
vNote("🌊 Overboard!", vlgA("The light goes out. Then two enormous spouts of water crash onto the frigate's deck, sweeping it from stem to stern, knocking men down, snapping the lashings. A terrible shock: the professor is thrown over the rail into the sea. Down he goes, twenty feet; up again, gasping. The frigate's lights are already far away.", "Two great spouts of water crash over the deck. A shock, and Professor Aronnax is thrown over the rail into the sea. He comes up, gasping. The frigate's lights are already far away, and it is very dark."), "▶ Swim", { act: null, done: function () { var D = VRN_IN.vlg_deck; vrnInBuild(D); vlgScene(["night"]); vrnMove(D.x - 8, D.z, Math.PI / 2, "🌊 <b>Night, the open sea.</b> You are on something hard and black, half out of the water.", 4.3); } })
] });
VLG_CH.push({ t: "An Unknown Species of Whale", tune: "moon", scene: ["night"], keep: ["vlg_rivet", "A rivet from the monster's back", "🔩"], start: vlgD(-8, 0), jump: 1, intro: "In the sea at night; something hard underfoot",
cast: [{ key: "conseil", name: "Conseil", role: "conseil", at: vlgD(-12, 1), ry: Math.PI / 2, persona: VLG_CON + " He has just jumped into the sea after his master and is calmly holding him up.", greet: "Master need not be alarmed. I am here." },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(2, -1), ry: -Math.PI / 2, persona: VLG_NED + " He was thrown overboard too and climbed onto the 'monster' first.", greet: "Hard as iron, this beast. Because it is iron!" },
{ key: "mate", name: "The mate of the Nautilus", role: "mate", at: vlgD(5, 0.5), ry: -Math.PI / 2, persona: "The mate (lieutenant) of the Nautilus, 1867, who speaks only the crew's unknown language: silent, strong, unsmiling, in a cap of sea-otter fur.", greet: "(He says something in a language nobody aboard the frigate ever heard.)" }],
steps: [
vRead(),
vTalk("Conseil", "Conseil has jumped into the sea after you. Talk to him.", vC("🌊 Conseil", Q("answered Conseil; \"and waiting master's orders.\"") + " He cuts the professor's clothes off with his knife so that he can swim. They swim for hours, holding each other up. The frigate does not come back. Just as they are going under, a voice calls, and a hand pulls them up onto something hard.", "▶ Whose hand?")),
vTalk("Ned Land", "It is Ned Land. He is sitting on the monster's back. Ask him what it is.", vC("🔩 Sheet iron", "'Your monster,' says Ned. " + Q("\"Because, Professor, that beast is made of sheet iron.\"") + " The professor kicks it. " + Q("The blow produced a metallic sound; and, incredible though it may be, it seemed, I might say, as if it was made of riveted plates.") + "", "▶ Feel it yourself")),
vFind("stone", vlgD(-2, 1.2), "A rivet head in the iron plates", "Kneel and run your hand along the plates: there is a rivet head, big as a fist.", { room: "vlg_deck" }),
vPuzzle("❓ What is it?", "Iron plates. Rivets. A light that goes out at will. It dives and rises, faster than any frigate. What is the 'monster'?", ["A gigantic narwhal after all", "A submarine boat built by men", "A floating reef"], 1, ["No narwhal is riveted.", "", "A reef does not race at eighteen knots."], { yes: "✓ A submarine boat. And somewhere inside it, men: someone is steering." }),
vHold(vlgD(-6, 0), 12, "Hold on through the night on the black back of the boat, the sea washing round your feet. Do not let go.", { room: "vlg_deck" }),
vNote("🌅 Morning", "At dawn, the boat starts to move. Ned hammers on the plates and shouts. A sound of iron bolts sliding: a hatch opens in the back, and a man looks out, cries out, and disappears. Then eight strong men with masked faces come up and, without a word, draw the three of them down into the boat.", "▶ Down into the dark"),
vTalk("The mate of the Nautilus", "One of them, the leader, looks at you without a word. Face him.", vC("🚪 Below", "He says a few words in a language none of you knows, and the three of you are led down an iron ladder, into the dark, along a passage, and pushed into a room. A door shuts. Bolts slide.", "▶ Go on"), { room: "vlg_deck", act: function (next) { var C = VRN_IN.vlg_cabins; vrnInBuild(C); if (C.cellLamp)
C.cellLamp.material.opacity = 0.0; vlgScene([]); vrnMove(C.x - 40, C.z - 4, Math.PI, "⬛ <b>Pitch dark.</b> An iron room, its door bolted.", 0, { fn: function () { setTimeout(next, 300); } }); } })
] });
VLG_CH.push({ t: "Mobilis in Mobili", tune: "toccata", keep: ["vlg_n", "A plate with the letter N", "🍽️"], start: vlgC(-40, -4), jump: 1, intro: "A cell of iron, somewhere inside the boat",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgC(-43, -7), ry: 0.6, persona: VLG_NED + " Locked in a dark iron cell, he is furious.", greet: "Locked in like rats! I'll break the first head that comes through that door." },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgC(-37, -7), ry: -0.6, persona: VLG_CON, greet: "Master will notice there are five stools. They expect company, or more prisoners." },
{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgC(-40, -3), ry: Math.PI, persona: VLG_NEM + " He is pretending not to understand the prisoners' languages, testing them.", greet: "(He looks at you long and calmly, and says nothing.)" },
{ key: "mate", name: "The mate of the Nautilus", role: "mate", at: vlgC(-38.5, -3), ry: Math.PI, persona: "The mate of the Nautilus, silent, speaking only the crew's unknown language.", greet: "(He says a word you do not know.)" }],
steps: [
vRead(),
vSpot("The cell's iron walls", "Feel your way round the walls in the dark.", { room: "vlg_cabins" }),
vNote("💡 Light", "Suddenly the cell is flooded with light, from a globe in the ceiling, bright and white: electric light. The professor knows it at once: " + Q("At six o'clock day began to break; and, with the first glimmer of light, the electric light of the narwhal disappeared.") + " The same light the monster shone under the sea.", "▶ Look round", { done: function () { var C = VRN_IN.vlg_cabins; if (C && C.cellLamp)
C.cellLamp.material.opacity = 0.45; } }),
vTalk("Ned Land", "Ned Land is pacing like a caged bear. Calm him down.", vC("😠 Ned", "'Locked in! Well, they shall see that a Canadian's fists are good for something.' 'Patience, Ned. Let us first see who they are.'", "▶ The door opens"), { room: "vlg_cabins" }),
vTalk("Captain Nemo", "Two men come in. The taller one, the commander, studies you. Speak to him.", vC("🗣️ Four languages", "The professor tells their story in French. No answer. Ned tells it in English. No answer. " + Q("\"If master will permit me, I will relate it in German.\"") + " says Conseil. Nothing. " + Q("At last, nonplussed, I tried to remember my first lessons, and to narrate our adventures in Latin, but with no better success.") + " The two strangers exchange a few words in their own tongue, and go.", "▶ Go on"), { room: "vlg_cabins" }),
vPuzzle("🗣️ How many languages?", Q("\"We speak to those rogues in French, English, German, and Latin, and not one of them has the politeness to answer!\"") + " says Ned. How many languages did they try?", ["Three", "Four", "Five"], 1, ["Count again: French, English, German...", "", "Count again."], { yes: "✓ Four. And yet (you will learn) the commander understood every word." }),
vGather("ticket", { room: "vlg_cabins", lx: -40, lz: -6 }, 3, "A covered dish, with the letter N", "A steward brings dinner: covered dishes on the table, each marked with a letter N. Take the three dishes.", { room: "vlg_cabins", spread: 1.2, each: "Fish, delicious; but what fish?" }),
vNote("Ⓝ The motto", "Round the N on every plate, a motto: " + Q("MOBILIS IN MOBILI N") + ". Mobile in the mobile element: moving in the moving sea. The bread, the wine, the meat are none of them like anything on land.", "▶ Sleep", {}),
vHold(vlgC(-41, -6), 10, "Sleep. Ned and Conseil are asleep already on the floor of the cell.", { room: "vlg_cabins" })
] });
VLG_CH.push({ t: "Ned Land's Tempers", tune: "toccata", keep: ["vlg_air", "A breath of fresh sea air", "💨"], start: vlgC(-40, -4), intro: "The air runs thin; Ned loses patience",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgC(-43, -7), ry: 0.6, persona: VLG_NED + " Starving and furious after a day with no food, he means to seize the steward when he comes.", greet: "If they don't feed us, I'll eat the steward." },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgC(-37, -7), ry: -0.6, persona: VLG_CON, greet: "Master is breathing quickly. The air is used up." },
{ key: "steward", name: "The steward of the Nautilus", role: "steward", at: vlgC(-40, -3), ry: Math.PI, persona: "The steward of the Nautilus, a silent crewman who brings the prisoners' meals.", greet: "(He sets down the dishes without a word.)" },
{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgC(-39, -2.4), ry: Math.PI, persona: VLG_NEM + " He now speaks to the prisoners for the first time, in perfect French.", greet: "Gentlemen, I speak French, English, German, and Latin equally well." }],
steps: [
vRead(),
vHold(vlgC(-41, -6), 10, "Wake up. The air in the cell is heavy; you breathe with difficulty. Wait.", { room: "vlg_cabins" }),
vNote("💨 Fresh air", "Suddenly a cool current of air, smelling of salt, pours into the cell: the boat has come up to the surface to breathe, like a whale. You fill your lungs.", "▶ But no breakfast"),
vTalk("Ned Land", "No food comes all day. Ned has a plan. Hear it.", vC("😠 Ned's temper", Q("For two hours more Ned Land's temper increased; he cried, he shouted, but in vain.") + " 'When the steward comes, I'll have him by the throat.' 'Ned, no!'", "▶ The door opens"), { room: "vlg_cabins" }),
vTalk("The steward of the Nautilus", "The steward comes in. Ned leaps. Get between them.", vC("⚡ The steward", vlgA("Ned throws himself on the steward, flings him down and takes him by the throat; the poor man is choking under his hands. Conseil and the professor pull at Ned. And then, in perfect French, a voice: 'Be quiet, Master Land; and you, Professor, will you be so good as to listen to me?'", "Ned flings himself on the steward and wrestles him to the floor. Conseil and the professor pull Ned off. And then, in perfect French, a voice: 'Be quiet, Master Land; and you, Professor, will you be so good as to listen to me?'"), "▶ Turn round"), { room: "vlg_cabins" }),
vTalk("Captain Nemo", "The commander is in the doorway. He spoke French. Listen.", vC("Ⓝ He understood every word", "'Gentlemen, I speak French, English, German, and Latin equally well. I could have answered you at our first interview, but I wished to know you first. I hesitated long. You have come to trouble my existence.' 'Unintentionally.' 'Unintentionally?'", "▶ 'Who are you?'"), { room: "vlg_cabins" }),
vPuzzle("🤔 Why did he pretend?", "Why did Captain Nemo listen to your story in four languages without answering?", ["He wanted to think, and to know you, before he decided what to do with you", "He really did not understand", "He was deaf"], 0, ["", "He understood perfectly: he speaks all four.", "He hears everything."], { yes: "✓ He was deciding whether to let you live in his boat, or to put you back on the sea where he found you." }),
vSpot("The cell's iron walls", "Wait for his decision, alone in the cell again.", { room: "vlg_cabins" })
] });
VLG_CH.push({ t: "The Man of the Seas", tune: "toccata", keep: ["vlg_motto", "Nemo's word of honour", "Ⓝ"], start: vlgN(8, 0), jump: 1, intro: "Captain Nemo's terms; dinner; the library and the salon",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(12, -1.4), ry: Math.PI, persona: VLG_NEM, greet: "Professor, you are welcome at my table." },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgN(-22, 3), ry: -Math.PI / 2, persona: VLG_CON + " He is in heaven in Nemo's museum.", greet: "Master! Shells! Shells from every sea, classified!" }],
steps: [
vRead(),
vTalk("Captain Nemo", "Captain Nemo sets his terms at his own dinner table. Sit and listen.", vC("Ⓝ The terms", "'You may be free on board; but there may be times when I shall confine you to your cabins. You will accept that.' 'We accept.' " + Q("replied the commander, quickly, \"I am not what you call a civilised man!") + " I have done with society entirely, for reasons which I alone have the right of appreciating. I do not therefore obey its laws.' And you may never leave.", "▶ 'Never?'"), { room: "nautilus" }),
vPuzzle("🍽️ Dinner from the sea", "Every dish on the Nautilus comes from the sea. The meat on your plate looks like beef. What is it?", ["Fillet of turtle", "Beef from the land", "Fillet of shark"], 0, ["", "Nemo eats nothing from the land.", "Close, but no."], { yes: "✓ " + Q("\"This, which you believe to be meat, Professor, is nothing else than fillet of turtle.") + " The ragout is dolphins' liver; the cream is from whale's milk, sweetened with sugar from the great fucus of the North Sea." }),
vTalk("Captain Nemo", "Ask Captain Nemo about the sea.", vC("🌊 The sea is everything", Q("The sea is everything.") + " It covers seven-tenths of the globe. Its breath is pure and healthy. In it man is never lonely, for he feels life stirring on all sides. " + Q("The sea does not belong to despots.") + " 'Ah! sir, live, live in the bosom of the waters! There only is independence!'", "▶ Go on"), { room: "nautilus" }),
vSpot("The library of the Nautilus", "He shows you the library: twelve thousand volumes.", { room: "nautilus" }),
vNote("📚 Your own book", "'" + Q("You will find amongst the books which are my favourite study the work which you have published on `the depths of the sea.' I have often read it.") + "' Here, at the bottom of the sea, the professor's own book is on Nemo's shelf.", "▶ Into the salon"),
vSpot("The great salon's windows", "Into the great salon: the museum, the paintings, and the windows.", { room: "nautilus" }),
vTalk("Conseil", "Conseil has found the cases of shells. He is in heaven.", vC("🐚 The museum", "Shells of every sea, coral, pearls in their cases: nothing like it in all the museums of Europe. Conseil classifies them aloud, branch, class, order, and is very happy.", "▶ Hold some"), { room: "nautilus" }),
vGather("shell", { room: "nautilus", lx: -15, lz: 3 }, 3, "A shell from Nemo's cases", "Nemo lets you hold three of his shells, from three oceans. They are on the cases by the windows.", { room: "nautilus", spread: 2.5, each: "A shell from the far side of the world." }),
vSpot("Nemo's organ", "And in the corner, an organ. Listen.", { room: "nautilus" })
] });
VLG_CH.push({ t: "All by Electricity", tune: "toccata", keep: ["vlg_volt", "A spark of Nemo's electricity", "⚡"], start: vlgC(4, -4), jump: 1, intro: "Captain Nemo's room, and what drives the Nautilus",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgC(6, -6), ry: 0, persona: VLG_NEM + " He is showing Aronnax his instruments and explaining the electricity of the Nautilus.", greet: "These, Professor, are the instruments required for the navigation of the Nautilus." }],
steps: [
vRead(),
vTalk("Captain Nemo", "Captain Nemo shows you his own room: as plain as a monk's. Listen.", vC("🛏️ Nemo's room", "An iron bed, a work-table, a few things for washing. 'My room,' he says. Over the bed, a door, and on the walls, the instruments.", "▶ The instruments"), { room: "vlg_cabins" }),
vSpot("The instruments in Captain Nemo's room", "Look at the instruments on the wall.", { room: "vlg_cabins" }),
vPuzzle("🧭 Which one?", "The Nautilus goes down a hundred fathoms or more. Which of the instruments tells Nemo how deep she is?", ["The barometer", "The manometer, by the pressure of the water", "The chronometer"], 1, ["The barometer is for the weather.", "", "The chronometer tells the time, and the longitude."], { yes: "✓ The manometer. The deeper she goes, the harder the sea presses." }),
vPuzzle("🧭 And this one?", "With the sextant he takes the height of the sun at noon. What does that tell him?", ["How deep he is", "How far north or south he is: his latitude", "How fast he is going"], 1, ["", "", ""], { yes: "✓ The latitude. The chronometer, set to Paris time, gives the longitude. Between them, his place on the map." }),
vTalk("Captain Nemo", "Ask him what drives her.", vC("⚡ Electricity", "'" + Q("This agent is electricity.\"") + "' It lights her, warms her, drives her screw. 'But, Captain, how do you make so much of it?' " + Q("So it is this sodium that I extract from the sea-water, and of which I compose my ingredients.") + " " + Q("I owe all to the ocean; it produces electricity, and electricity gives heat, light, motion, and, in a word, life to the Nautilus.\"") + "", "▶ Go on"), { room: "vlg_cabins" }),
vPuzzle("🧂 Out of the sea", "Sea-water is full of salt: chloride of sodium. What does Nemo take out of it to make his batteries?", ["Sodium", "Gold", "Iron"], 0, ["", "There is gold in the sea, but far too little.", "There is no iron worth having in sea water."], { yes: "✓ Sodium. He mixes it with mercury for his elements; and he burns coal from the bottom of the sea to separate it. (You will see where.)" }),
vSpot("The engine room", "Go through to the engine room and see the dynamos.", { room: "nautilus" }),
vSpot("The galley's still", "On the way back, the galley: even the drinking water is made from the sea.", { room: "vlg_cabins" })
] });
VLG_CH.push({ t: "Some Figures", tune: "toccata", keep: ["vlg_plan", "Nemo's figures for the Nautilus", "📐"], start: vlgN(-10, 0), jump: 1, intro: "How she is built, how she dives, how she is steered",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(-8, 1.6), ry: -Math.PI / 2, persona: VLG_NEM + " He is explaining the plans and figures of the Nautilus with pride.", greet: "Here, Professor, are the dimensions of the boat you are in." }],
steps: [
vRead(),
vTalk("Captain Nemo", "Nemo spreads the plans of the Nautilus on the salon table. Listen to the figures.", vC("📐 The figures", "'" + Q("The length of this cylinder, from stem to stern, is exactly 232 feet, and its maximum breadth is twenty-six feet.") + " She is built of two hulls, one inside the other, joined by T-shaped irons, as strong as a solid block.'", "▶ 'And how does she dive?'"), { room: "nautilus" }),
vPuzzle("⚓ How does she dive?", "The Nautilus floats with a tenth of her out of the water. How does Nemo make her sink?", ["He fills tanks in her bottom with sea-water, and she grows heavier", "He hangs anchors off her sides", "He lets the air out of the salon"], 0, ["", "Anchors would hold her in one place.", "Then he'd suffocate."], { yes: "✓ " + Q("Now, if I have made reservoirs of a size equal to this tenth, or capable of holding 150 tons, and if I fill them with water, the boat, weighing then 1,507 tons, will be completely immersed.") }),
vPuzzle("⚓ And to come up?", "She is at the bottom. How does Nemo bring her up?", ["He pumps the water out of the tanks", "He throws away the furniture", "He waits for a whale to push her"], 0, ["", "", ""], { yes: "✓ " + Q("When I wish to rise to the level of the sea, I only let off the water, and empty all the reservoirs if I want the Nautilus to emerge from the tenth part of her total capacity.\"") }),
vTalk("Captain Nemo", "'But who built her? In secret?' Ask him.", vC("🏝️ Built in pieces", "'Each separate portion was brought from different parts of the globe: the keel forged at Creusot, the shaft at Penn and Co., London, the iron plates at Laird's of Liverpool, the screw at Scott's of Glasgow... each ordered under a different name.' He put them together himself, with his men, on a desert island in the middle of the ocean, and then burned every trace of the yard.", "▶ Up to the platform"), { room: "nautilus" }),
vSpot("The stair down to the cabins", "Down to the cabins, then up the iron stair to the platform.", { room: "nautilus" }),
vSpot("The iron stair to the platform", "Up the iron stair to the platform.", { room: "vlg_cabins" }),
vHold(vlgD(-14, 0), 10, "Stand at the forward end of the platform by the lantern's cage, in the sun and the wind. She is on the surface, the open Pacific all round.", { room: "vlg_deck" }),
vNote("🧭 The pilot's cage", "Just aft of the lantern, a little cage with thick lens-glass windows: the steersman stands in it and sees through the sea by the light of the lantern. 'Professor,' says Nemo, 'we are at 137° 15' west. It is the 8th of November, at noon. Our voyage under the sea begins.'", "▶ Below")
] });
var VLG_FOREST = { x: 360, z: 1060 }, VLG_TORRES = { x: 1600, z: 800 }, VLG_CEM = { x: 950, z: 1750 };
var VLG_CREW = "A seaman of the Nautilus, 1868: silent, loyal to Captain Nemo, speaking only the crew's own language.";
VLG_CH.push({ t: "The Black River", tune: "hebrides", keep: ["vlg_current", "A camphor leaf from the Black River", "🍃"], start: vlgN(-10, 0), jump: 1, intro: "The great current of the Pacific, through the salon windows",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(-6, -2), ry: -Math.PI / 2, persona: VLG_NEM + " He is showing Aronnax the great currents of the sea on a planisphere.", greet: "Look, Professor: the rivers of the sea." },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgN(-12, 3), ry: Math.PI, persona: VLG_CON + " He is at the salon window, classifying every fish that goes by; Ned Land names them.", greet: "Master! A sunfish. Class of bony fish, order of plectognaths..." },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgN(-9, 3.2), ry: Math.PI, persona: VLG_NED + " He knows the fish by sight and by taste, though not their Latin names.", greet: "I don't know its family, but I know it's good to eat!" }],
steps: [
vRead(),
vTalk("Captain Nemo", "Captain Nemo has the great map of the oceans on the salon table. He shows you the currents.", vC("🗺️ The rivers of the sea", Q("Science has decided on the globe the direction of five principal currents: one in the North Atlantic, a second in the South, a third in the North Pacific, a fourth in the South, and a fifth in the Southern Indian Ocean.") + " And here, in the North Pacific, the Kuro-Scivo of the Japanese: the Black River.", "▶ Go on"), { room: "nautilus" }),
vPuzzle("🌊 The Black River", "The Kuro-Scivo is warmed in the Gulf of Bengal by the tropical sun, crosses past Malacca and the coast of Asia, and runs up into the North Pacific. Why do sailors know it at once?", ["By its colour and its warmth", "By its smell", "By the noise it makes"], 0, ["", "", ""], { yes: "✓ " + Q("They are special currents known by their temperature and their colour.") + " Dark blue, warm: a river through the sea." }),
vSpot("The great salon's windows", "The iron shutters of the salon slide back. The sea, lit by the lantern. Stand at the windows.", { room: "nautilus" }),
vTalk("Conseil", "Conseil and Ned are at the window: Conseil classifies, Ned names. Listen.", vC("🐟 Two kinds of science", "Ned: 'A triggerfish!' Conseil: 'Family of the balistes, order of the plectognaths.' Ned: 'Good to eat, too.' Between them, says the professor, they make one perfect naturalist.", "▶ Help Conseil"), { room: "nautilus" }),
vPuzzle("🐋 Conseil's question", "Conseil is classifying everything that passes the window. One of these is not a fish at all. Which?", ["The shark", "The sunfish", "The dolphin"], 2, ["The shark is a fish (a cartilaginous one).", "The sunfish is a fish.", ""], { yes: "✓ The dolphin is a mammal: it breathes air and feeds its young on milk, like a whale. Conseil is very pleased with you." }),
vSailStep("The Nautilus runs down the Black River: watch from the windows (she carries you).", [{ x: 1250, z: 320, y: -8 }, { x: 1700, z: 700, y: -10, say: "🌊 The warm dark current carries her along at her fastest; trunks of camphor-trees drift by overhead." }, { x: 1000, z: 1000, y: -14 }, { x: VLG_FOREST.x + 120, z: VLG_FOREST.z - 60, y: -14, say: "🌊 Slowing now. Under you, a dark mass of growing things: a forest, at the bottom of the sea." }], "🌊 <b>The Black River.</b> Down the great current of the Pacific."),
vHold(vlgN(-10, 4), 8, "Back in the salon, the shutters still open. Watch the sea go by.", { room: "nautilus" })
] });
VLG_CH.push({ t: "A Note of Invitation", tune: "toccata", keep: ["vlg_invite", "Captain Nemo's note of invitation", "✉️"], start: vlgN(-10, 0), intro: "A hunt, in a forest, under the sea",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(-8, -2), ry: -Math.PI / 2, persona: VLG_NEM + " He has invited Aronnax to hunt in his submarine forest of Crespo, on foot, in the diving dress.", greet: "You will come hunting with me, Professor?" },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgN(14, 1), ry: Math.PI, persona: VLG_NED + " He thought the hunt was on land, and refuses to walk under the sea in a copper helmet.", greet: "Hunting under the water? With my head in a copper pot? Not me." },
{ key: "diver1", name: "A seaman of the Nautilus", role: "crew", at: vlgN(48, -2), ry: 0, persona: VLG_CREW, greet: "(He hands you the helmet without a word.)" }],
steps: [
vRead(),
vFind("parchment", { room: "nautilus", lx: -12, lz: 1 }, "Captain Nemo's note", "A note is waiting for you on the salon table. Read it.", { room: "nautilus" }),
vNote("✉️ The note", Q("Captain Nemo invites Professor Aronnax to a hunting-party, which will take place to-morrow morning in the forests of the Island of Crespo.") + " 'In the forests of the Island of Crespo!' But Nemo has said he never sets foot on land...", "▶ Ask him"),
vTalk("Captain Nemo", "Ask Captain Nemo how a man can hunt in a forest under the sea.", vC("🌿 My forests", "'" + Q("\"Sir, when I proposed to you to hunt in my submarine forest of Crespo, you evidently thought me mad.") + " These forests are under the sea, and you will walk in them without getting wet. You will carry your air on your back, in a reservoir of iron, at forty atmospheres; your head in a copper sphere, with thick glasses to see through.'", "▶ 'And the light?'"), { room: "nautilus" }),
vPuzzle("💡 The lamp", "Down there no sun reaches. What light does Nemo carry, safe in the water, with no fire and no air to burn?", ["A Ruhmkorff lamp: an electric coil, a spiral tube of glass, light without fire", "An oil lantern", "A torch of pitch"], 0, ["", "An oil flame needs air, and the sea puts it out.", "No flame burns under the sea."], { yes: "✓ " + Q("With the Ruhmkorff lamp hanging from my belt, and the gun in my hand, I was ready to set out.") }),
vPuzzle("🔫 The gun", "And the gun? Gunpowder will not burn under water. Nemo's gun fires little glass balls by compressed air. What is in the glass balls?", ["Poison", "Electricity, a charge that kills any animal they touch", "Nothing, they are blanks"], 1, ["Nemo does not use poison.", "", "A hunter does not carry blanks."], { yes: "✓ Little Leyden jars: one touch and the animal falls, however big. " + Q("A box of projectiles in a groove in the thickness of the butt end contained about twenty of these electric balls, which, by means of a spring, were forced into the barrel of the gun.") }),
vTalk("Ned Land", "Ned thought it was a hunt on land. Ask him if he's coming.", vC("😤 Ned", "'In a copper pot? Under the water? I'll stay aboard and sharpen my harpoon, thank you.' Conseil, of course, will follow his master anywhere.", "▶ To the diving chamber"), { room: "nautilus" }),
vTalk("A seaman of the Nautilus", "In the diving chamber, a seaman helps you into the dress. Go to him.", vC("🤿 The diving dress", "Trousers and jacket of india-rubber, all one piece; boots with heavy leaden soles; the air reservoir buckled to your back, the Rouquayrol apparatus; the copper helmet screwed down on your collar. " + Q("As soon as it was in position, the Rouquayrol apparatus on our backs began to act; and, for my part, I could breathe with ease.") + " The water rushes into the chamber. The outer door opens.", "▶ Out onto the sea bed"), { room: "nautilus" })
] });
VLG_CH.push({ t: "A Walk on the Bottom of the Sea", tune: "hebrides", keep: ["vlg_sand", "Sand from the bottom of the Pacific", "⏳"], dive: { x: VLG_FOREST.x + 110, z: VLG_FOREST.z - 130, ry: Math.PI * 0.8, sub: [VLG_FOREST.x + 120, VLG_FOREST.z - 140, -10, 0.4], msg: "🤿 <b>On the bottom of the sea.</b> Fine sand underfoot; the light green and soft; the Nautilus hanging over you like a cloud." },
intro: "Thirty feet down, on foot",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo_dive", at: { x: VLG_FOREST.x + 100, z: VLG_FOREST.z - 118 }, ry: Math.PI * 0.8, persona: VLG_NEM + " He is walking the sea bed in his diving dress; he cannot speak through the helmet, only sign.", greet: "(He points ahead, to the dark mass of the forest.)" },
{ key: "conseil", name: "Conseil", role: "dive", at: { x: VLG_FOREST.x + 114, z: VLG_FOREST.z - 122 }, ry: Math.PI * 0.8, persona: VLG_CON + " He is in the diving dress, and cannot speak, only make signs.", greet: "(He waves a gloved hand, very pleased.)" }],
steps: [
vRead(),
vNote("🌊 Light under the sea", Q("At this depth I could still see the rays of the sun, though feebly; to their intense brilliancy had succeeded a reddish twilight, the lowest state between day and night; but we could still see well enough; it was not necessary to resort to the Ruhmkorff apparatus as yet.") + " No sound at all: only the air hissing in your helmet.", "▶ Walk"),
vTalk("Captain Nemo", "Captain Nemo leads the way. Walk up to him: he points the way to the forest.", vC("👉 Nemo signs", "He cannot speak in the helmet. He points: north-west, to a dark line along the bottom, a quarter of a league off. The forest of Crespo.", "▶ Follow")),
vGather("shell", { x: VLG_FOREST.x + 80, z: VLG_FOREST.z - 95 }, 4, "A shell on the sea bed", "Shells lie everywhere on the sand. Pick up four for Conseil's collection as you walk.", { spread: 9, each: "Into the bag at your belt." }),
vGather("coral", { x: VLG_FOREST.x + 40, z: VLG_FOREST.z - 60 }, 3, "A sprig of coral", "Here the sand gives way to rocks and coral, red and white. Gather three sprigs.", { spread: 8, each: "A branch of coral, alive and stiff." }),
vPuzzle("🌈 The colours", "Thirty feet down, the reds are already going grey, but blues and greens are as bright as ever. Why?", ["The sea swallows red light first; blue goes deepest", "The fish eat the red", "Your helmet glass is green"], 0, ["", "", ""], { yes: "✓ Water soaks up the red end of sunlight first; deeper still, only blue is left. Your lamp brings the reds back." }),
vGo({ x: VLG_FOREST.x + 10, z: VLG_FOREST.z - 25 }, "Walk on with Conseil to the edge of the forest of Crespo.", { r: 12 }),
vHold({ x: VLG_FOREST.x + 10, z: VLG_FOREST.z - 25 }, 8, "Stand at the edge of the forest and look in: tall stems going straight up into the green.")
] });
VLG_CH.push({ t: "A Submarine Forest", tune: "hebrides", keep: ["vlg_otter", "A tuft of sea-otter fur", "🦦"], dive: { x: VLG_FOREST.x, z: VLG_FOREST.z, ry: Math.PI, sub: [VLG_FOREST.x + 120, VLG_FOREST.z - 140, -10, 0.4] }, intro: "The forest of Crespo, and its dangers",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo_dive", at: { x: VLG_FOREST.x - 10, z: VLG_FOREST.z + 6 }, ry: Math.PI, persona: VLG_NEM + " He is hunting in his submarine forest, in the diving dress, with the air-gun.", greet: "(He raises his gun and signs for silence.)" },
{ key: "conseil", name: "Conseil", role: "dive", at: { x: VLG_FOREST.x + 6, z: VLG_FOREST.z + 4 }, ry: Math.PI, persona: VLG_CON, greet: "(He signs: he is tired.)" },
{ key: "hunter", name: "A seaman of the Nautilus", role: "divegun", at: { x: VLG_FOREST.x - 4, z: VLG_FOREST.z - 6 }, ry: Math.PI, persona: VLG_CREW, greet: "(He holds up the sea-otter he has shot.)" }],
steps: [
vRead(),
vGo({ x: VLG_FOREST.x - 30, z: VLG_FOREST.z + 30 }, "Walk into the forest of Crespo, among the tall stems.", { r: 14 }),
vPuzzle("🌿 Straight up", "Every plant here grows dead straight up, stiff as a pole: not one droops or bends. Why?", ["The sea holds them up, as the air could never hold up a tree's branches", "They are made of stone", "Nemo's crew prop them up"], 0, ["", "They are alive.", ""], { yes: "✓ " + Q("The fuci and llianas grew in rigid perpendicular lines, due to the density of the element which had produced them.") + " " + Q("Truly it was the region of perpendicularity!") }),
vNote("🐟 Fish like birds", "And the strangest thing: the plants have no roots, they only grip the rock; and among their branches, fish fly like birds. Conseil cannot tell the animals from the plants: here the plants look like animals and the animals like plants.", "▶ Rest"),
vHold({ x: VLG_FOREST.x - 30, z: VLG_FOREST.z + 40 }, 12, "Nemo signs for a halt. Lie down on the sand with Conseil and rest; the air hisses in your helmet.", { r: 10 }),
vAim("Wake! A huge sea-spider is watching you, ready to spring. Face it and strike with the butt of your gun.", function (f) {
var x = VLG_FOREST.x - 24, z = VLG_FOREST.z + 34;
var sp = vlgBeast("crab", 2.6, x, z, vrnLand(x, z) + 0.4, 3) || new THREE.Group();
vlgAim({ targets: [{ g: sp, r: 2.5 }], label: "🔫 Strike it", range: 20, tol: 0.4, tone: 140, msg: "🦀 " + Q("A few steps off, a monstrous sea-spider, about thirty-eight inches high, was watching me with squinting eyes, ready to spring upon me.") + " Face it and strike!",
done: function () { f.aim = 1; if (sp.parent)
sp.parent.remove(sp); setStatus("🦀 Nemo's man is beside you: one blow of his gun-butt and the spider scuttles off into the dark, its legs kicking."); } });
}, { r: 30 }),
vTalk("A seaman of the Nautilus", "The hunt: Nemo's man has shot a sea-otter with the electric gun. Go and see.", vC("🦦 The sea-otter", "A beautiful sea-otter, the only quadruped that lives in the sea, five feet long, its fur brown above and silver below: worth two thousand francs in the furriers of China. Nemo's man slings it over his shoulder.", "▶ Back to the Nautilus")),
vNote("🦈 The sharks", "On the way back, Nemo throws you flat on the sand: two great dark shapes pass over you, lit by phosphorescent eyes. Sharks, the terrible sort, with jaws that could crunch a man. They pass on without seeing you, for they see badly. Then the Nautilus, and the iron door, and home.", "▶ Aboard", { done: function () { vAboard("🌊 Back aboard; off with the diving dress. The salon.")(function () { }); } }),
vHold(vlgN(-10, 1), 6, "In the salon, out of the diving dress at last. Rest a moment.", { room: "nautilus" })
] });
VLG_CH.push({ t: "Four Thousand Leagues under the Pacific", tune: "moon", keep: ["vlg_log", "A page of the Nautilus's log", "📓"], start: vlgN(-10, 0), jump: 1, intro: "Across the Pacific; a ship that has just gone down",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(-8, -2), ry: -Math.PI / 2, persona: VLG_NEM, greet: "We are crossing the Pacific, Professor." },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgN(-12, 3), ry: Math.PI, persona: VLG_CON, greet: "Master, the islands go by like pages." }],
steps: [
vRead(),
vSpot("The great salon's windows", "Days pass. At the salon windows, the Pacific goes by, deep and dark.", { room: "nautilus" }),
vPuzzle("📏 How deep?", "Nemo has sounded the Pacific here with a weighted line. " + Q("As to the mean depth of this part of the Pacific, I tell you it is only 4,000 yards.\"") + " About how many metres is 4,000 yards?", ["About 360", "About 3,660", "About 36,600"], 1, ["A yard is nearly a metre: that is far too little.", "", "That would be four times deeper than Everest is high."], { yes: "✓ About 3,660 metres: more than two miles of water under the keel." }),
vNote("⚓ A wreck", vlgA("One morning, close by the window, a ship on the bottom, her masts broken, sunk only hours before. " + Q("This skeleton of what it had once been was a sad spectacle as it lay lost under the waves, but sadder still was the sight of the bridge, where some corpses, bound with ropes, were still lying.") + " On her stern: " + Q("\"The Florida, Sunderland.\"") + "", "One morning, close by the window, a ship on the bottom, her masts broken, sunk only hours before; her people had tied themselves to her before she went down. On her stern: " + Q("\"The Florida, Sunderland.\"") + " Nobody speaks for a long while."), "▶ Go on"),
vTalk("Conseil", "Conseil keeps the log of the islands they pass. Ask him where they are.", vC("🏝️ The islands", "Clipperton, the Marquesas, the Low Archipelago, Tahiti far off; then the Fijis, and now the New Hebrides behind them. 'The Nautilus,' says Conseil, 'has made four thousand leagues since we came aboard.'", "▶ Go on"), { room: "nautilus" }),
vFind("notebook", { room: "nautilus", lx: -30, lz: 1 }, "The log of the Nautilus", "The ship's log lies open in the library. Read the day's entry.", { room: "nautilus" }),
vPuzzle("🧮 Four thousand leagues", "A league here is 4 kilometres. How far have they come since the professor came aboard?", ["About 1,600 km", "About 16,000 km", "About 160,000 km"], 1, ["", "", " "], { yes: "✓ About sixteen thousand kilometres, across the widest ocean in the world. And they are not half way." }),
vTalk("Captain Nemo", "Ask Nemo where he is going next.", vC("🧭 Next", "'To the place where the two frigates of La Pérouse were lost. You know the story, Professor? Then you shall see the end of it.'", "▶ Vanikoro"), { room: "nautilus" })
] });
VLG_CH.push({ t: "Vanikoro", tune: "funeral", keep: ["vlg_perouse", "A La Pérouse button from the wreck", "🔘"], dive: { x: VLG_VANI.x - 30, z: VLG_VANI.z + 30, ry: -Math.PI * 0.75, sub: [VLG_VANI.x - 50, VLG_VANI.z + 40, -6, 0.8] }, intro: "Where La Pérouse was lost",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo_dive", at: { x: VLG_VANI.x - 6, z: VLG_VANI.z + 14 }, ry: Math.PI, persona: VLG_NEM + " He shows Aronnax the wrecks of La Pérouse's ships at Vanikoro.", greet: "(He points at the coral-covered cannon.)" },
{ key: "conseil", name: "Conseil", role: "dive", at: { x: VLG_VANI.x - 14, z: VLG_VANI.z + 18 }, ry: Math.PI, persona: VLG_CON, greet: "(He signs: cannon! anchors!)" }],
steps: [
vRead(),
vNote("🏝️ Vanikoro", Q("It was the name of the islands on which La Perouse had been lost!") + " " + Q("La Perouse, and his second, Captain de Langle, were sent by Louis XVI, in 1785, on a voyage of circumnavigation.") + " They never came home. For forty years nobody knew what became of them.", "▶ Down to the wrecks"),
vGo({ x: VLG_VANI.x, z: VLG_VANI.z + 12 }, "Walk over the bottom to the wrecks under the coral.", { r: 10 }),
vSpot("The wrecks of Vanikoro", "Look at the wrecks: the ribs of a hull, cannon, anchors, a bell.", {}),
vGather("stone", { x: VLG_VANI.x, z: VLG_VANI.z }, 3, "A coral-crusted relic", "Three things lie in the coral: a ball, a buckle, a ship's button. Pick them up.", { spread: 12, each: "Coral has grown right over it." }),
vTalk("Captain Nemo", "Captain Nemo is by the bell. Go to him.", vC("🔔 The bell", "He rubs the coral from the bell with his glove: under it, bronze. Back aboard, he tells the whole story: the English captain Dillon found the first relics in 1827, a silver sword-hilt, a bell; Dumont d'Urville found the wrecks themselves in 1828 and set up a monument on the shore.", "▶ Go on")),
vPuzzle("⚓ Who found them?", "Forty years after the frigates vanished, who first found the place where they were lost?", ["Captain Dillon, an English trader, in 1827", "Captain Cook, in 1770", "Napoleon, in 1805"], 0, ["", "Cook was dead before La Pérouse ever sailed.", "Napoleon never sailed the Pacific."], { yes: "✓ Peter Dillon found relics in 1827; Dumont d'Urville found the wrecks a year later. And Nemo has something more." }),
vNote("🌊 Back aboard", "Back through the iron door, out of the diving dress. Nemo asks you to his room: he has something to show you.", "▶ To his room", { done: function () { vrnDive(false, true); vrnSubHome(); vToIn("vlg_cabins", 4, -5, 0, Math.PI)(function () { }); } }),
vGo(vlgC(5, -6), "Captain Nemo's room.", { room: "vlg_cabins", r: 5 }),
vNote("📜 The tin box", "He opens a tin box, stamped with the arms of France, corroded by the sea: inside, papers, yellow but readable. The instructions of the Minister of Marine to La Pérouse, with notes in the margin in the hand of King Louis XVI. 'Ah, a fine death for a sailor!' says Nemo. 'A coral tomb is a quiet tomb. Heaven grant that I and my companions find no other.'", "▶ Close the box")
] });
VLG_CH.push({ t: "Torres Straits", tune: "hebrides", scene: ["isle"], keep: ["vlg_moon", "A full moon's tide table", "🌕"], start: vlgD(-4, 0), jump: 1, intro: "The most dangerous strait in the world; aground",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgD(-12, 0.6), ry: Math.PI / 2, persona: VLG_NEM + " The Nautilus is aground on a coral reef in Torres Straits; he is perfectly calm and says the tide of the full moon will float her.", greet: "An accident? No, Professor: an incident." },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(8, -0.6), ry: -Math.PI / 2, persona: VLG_NED + " The Nautilus is aground near the Island of Gilboa: he wants to go ashore, eat fresh food and hunt.", greet: "Land! Real land, with trees! Ask him to let us go ashore." }],
steps: [
vRead(),
vNote("🪸 The strait", Q("The Torres Straits are nearly thirty-four leagues wide; but they are obstructed by an innumerable quantity of islands, islets, breakers, and rocks, that make its navigation almost impracticable; so that Captain Nemo took all needful precautions to cross them.") + " The Nautilus goes through on the surface, between the reefs. Then a shock: she stops, leaning a little. Aground.", "▶ Up on deck"),
vHold(vlgD(-4, 0), 8, "Stand on the platform. The coral heads break the surface all round; two miles off, the green island.", { room: "vlg_deck" }),
vTalk("Captain Nemo", "Captain Nemo comes up, perfectly calm. Ask him.", vC("🌕 The tide", "'" + Q("\"The tides are not strong in the Pacific: you are right there, Professor; but in Torres Straits one finds still a difference of a yard and a half between the level of high and low seas.") + " To-day is the 4th of January, and in five days the moon will be full. That tide will lift the Nautilus off.' And he goes below, as if nothing had happened.", "▶ Five days"), { room: "vlg_deck" }),
vPuzzle("🌕 Why the full moon?", "Why will the tide at the full moon be higher than the others?", ["At full and new moon the Sun and the Moon pull the sea in the same line, and the tides are biggest", "The moon is closer then", "The sea is warmer then"], 0, ["", "It is the same distance, nearly.", "Warmth does not raise tides."], { yes: "✓ Spring tides, at full and new moon: Sun, Earth and Moon in a line, both pulling together." }),
vTalk("Ned Land", "Ned is staring at the island like a hungry man. Talk to him.", vC("🍖 Ned", "'Five days stuck on a reef, with land two miles off? Land, with trees and animals, and fruit! Ask him, Professor. Ask him to let us go ashore and hunt.'", "▶ Ask Nemo"), { room: "vlg_deck" }),
vTalk("Captain Nemo", "Ask Nemo if you may go ashore.", vC("🚣 The dinghy", "To everyone's surprise he says yes, at once, and offers the dinghy. 'But be careful,' he says, 'it is not always safe ashore.' The island, the professor reads on the chart, is Gilboa.", "▶ Get the dinghy ready"), { room: "vlg_deck" }),
vSpot("The dinghy", "Go to the dinghy in her recess on the platform, and row ashore to Gilboa.", { room: "vlg_deck" })
] });
VLG_CH.push({ t: "A Few Days on Land", tune: "morning", scene: ["isle"], keep: ["vlg_paradise", "A feather of the bird of paradise", "🪶"], start: vlgD(0, -80, 1), intro: "Gilboa: fruit, a fire, and Ned in heaven",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(-18, -128, 1), ry: 0, persona: VLG_NED + " Ashore at last on the Island of Gilboa, he is gathering fruit, shooting pigeons, and dreaming of a real dinner.", greet: "Bread-fruit! Do you know what a bread-fruit pie is, Professor?" },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgD(22, -128, 1), ry: 0, persona: VLG_CON + " Ashore on Gilboa, he is delighted to classify real birds and plants.", greet: "Master! A bird of paradise! It is drunk on nutmeg!" }],
steps: [
vRead(),
vTalk("Ned Land", "Ned has found the bread-fruit trees. Go to him.", vC("🍞 Bread-fruit", Q("he said, \"I shall die if I do not taste a little of this bread-fruit pie.\"") + " He knows how to cook them: on the coals, until the rind blackens and the inside turns white and soft, like new bread.", "▶ Pick some"), { room: "vlg_deck" }),
vGather("seed", vlgD(-22, -140, 1), 5, "A bread-fruit", "Gather five bread-fruits under the great tree.", { room: "vlg_deck", spread: 6, each: "Heavy, green, warm from the sun." }),
vGather("seed", vlgD(26, -136, 1), 4, "A bunch of bananas", "Then the bananas on the far side of the clearing: four bunches.", { room: "vlg_deck", spread: 6, each: "Into Conseil's basket." }),
vGather("egg", vlgD(-36, -162, 1), 3, "A coconut", "And coconuts, fallen under the palms: three of them.", { room: "vlg_deck", spread: 7, each: "Ned cracks it; you drink the milk." }),
vNote("🔥 Dinner on land", Q("He discovered a coco-tree, beat down some of the fruit, broke them, and we drunk the milk and ate the nut with a satisfaction that protested against the ordinary food on the Nautilus.") + " Ned roasts the bread-fruit on the coals. " + Q("He brought down a white pigeon and a wood-pigeon, which, cleverly plucked and suspended from a skewer, was roasted before a red fire of dead wood.") + "", "▶ Go on"),
vPuzzle("🌰 Why so good?", "The pigeons of Gilboa taste wonderful. Why?", ["They eat nutmeg, and it flavours them", "They are fed by the islanders", "They are cooked in sea-water"], 0, ["", "", ""], { yes: "✓ " + Q("The nutmeg, with which they are in the habit of stuffing their crops, flavours their flesh and renders it delicious eating.") }),
vTalk("Conseil", "Conseil is shouting. He has caught something.", vC("🪶 The bird of paradise", "A bird of paradise, its long golden plumes trailing: Conseil has caught it with his hands. It had eaten so many nutmegs that it was drunk and could not fly. Conseil will take it back to the Nautilus for the professor's collection.", "▶ Look"), { room: "vlg_deck" }),
vFind("feather", vlgD(24, -132, 1), "A golden plume", "One of its plumes has fallen in the grass. Pick it up.", { room: "vlg_deck" }),
vNote("🦘 Venison", "The second day Ned has his wish: a family of kangaroos, bounding in the long grass, and a wild boar. " + Q("All these pigeons are only side-dishes and trifles; and until I have killed an animal with cutlets I shall not be content.\"") + " He is content now.", "▶ Back to the beach")
] });
VLG_CH.push({ t: "Captain Nemo's Thunderbolt", tune: "toccata", scene: ["isle"], keep: ["vlg_cable", "A link of the charged rail", "⚡"], start: vlgD(0, -82, 1), intro: "The islanders come; Nemo plays the organ",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(-4, -86, 1), ry: 0, persona: VLG_NED + " On the beach of Gilboa, stones are suddenly falling round him.", greet: "Stones don't fall from the sky! To the boat!" },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgD(4, -86, 1), ry: 0, persona: VLG_CON, greet: "Master, there are many of them, and they are not friendly." },
{ key: "isl1", name: "An islander of Papua", role: "islandbow", sex: "m", look: { skin: 0x4A2E1E, hair: 0x141010 }, at: vlgD(-30, -120, 1), ry: 0, persona: "A warrior of the islands of Papua, 1868, defending his island against strangers who came in a strange iron boat. Proud, wary, speaks his own language.", greet: "(He shouts a warning in his own language and raises his bow.)" },
{ key: "isl2", name: "An islander of Gilboa", role: "islander", sex: "m", look: { skin: 0x4A2E1E, hair: 0x141010 }, at: vlgD(18, -118, 1), ry: 0, persona: "A man of the Island of Gilboa, 1868, curious and fearful about the iron boat on the reef.", greet: "(He looks at you, then at the iron boat, and steps back.)" },
{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(-3, -1.4), ry: Math.PI, persona: VLG_NEM + " Islanders surround the stranded Nautilus; he plays the organ, perfectly calm, sure they cannot harm her.", greet: "Islanders? You are astonished, Professor, at finding men on an island?" }],
steps: [
vRead(),
vNote("🪨 Stones", Q("\"Stones do not fall from the sky,\"") + " says Conseil, as a stone knocks the fruit from his hand. On the edge of the forest, men with bows and slings: the people of the island, who did not ask for visitors. " + Q("Stones and arrows fell thickly.") + "", "▶ To the boat!"),
vTalk("An islander of Papua", "Face the men at the forest's edge, a moment: this is their island.", vC("🏹 Their island", "They are the people of these islands; they did not ask for an iron boat on their reef, nor strangers in their forest. They shout a warning and raise their bows. The three of you back away to the beach.", "▶ Back to the dinghy"), { room: "vlg_deck" }),
vSpot("The dinghy, drawn up on the beach", "Run for the dinghy on the beach and row for the Nautilus.", { room: "vlg_deck" }),
vSpot("The hatch", "Down the hatch into the Nautilus.", { room: "vlg_deck" }),
vTalk("Captain Nemo", "Captain Nemo is at his organ, playing. Tell him.", vC("🎹 The organ", Q("Captain Nemo was there, bending over his organ, and plunged in a musical ecstasy.") + " 'Islanders? " + Q("replied Captain Nemo, placing his fingers on the organ stops, \"when all the natives of Papua are assembled on this shore, the Nautilus will have nothing to fear from their attacks.\"") + "", "▶ 'But the hatch is open!'"), { room: "nautilus" }),
vPuzzle("⚡ The thunderbolt", "In the morning the canoes come; men climb onto the platform; the first one to touch the hand-rail of the stair leaps back with a cry. What has Nemo done?", ["He has charged the rail with electricity: it gives a hard shock, enough to drive them off", "He has greased the rail", "He has set a trap"], 0, ["", "", ""], { yes: "✓ " + Q("It was no rail; but a metallic cable charged with electricity from the deck communicating with the platform.") + " " + Q("It might truly be said that between his assailants and himself he had stretched a network of electricity which none could pass with impunity.") }),
vNote("🌕 The tide", "The islanders, frightened, go back to the shore. And at twenty minutes to three, on the 9th of January, exactly as Nemo said, the full-moon tide comes in; the Nautilus shivers, slides off the coral, and floats. 'We are off,' he says, and closes the hatch.", "▶ Go on", { done: function () { vlgScene([]); } }),
vHold(vlgN(-10, 0), 8, "In the salon, feel her lift, and move, and go on.", { room: "nautilus" })
] });
VLG_CH.push({ t: "\"Aegri Somnia\"", tune: "moon", keep: ["vlg_sleep", "A sleeping-draught's cup", "☕"], start: vlgC(-40, -4), jump: 1, intro: "Locked in; a sleep that is not natural",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgC(-43, -7), ry: 0.6, persona: VLG_NED + " Locked in the cell again on Nemo's orders, he falls into a heavy sleep after dinner.", greet: "Locked up again, like children..." },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgC(-37, -7), ry: -0.6, persona: VLG_CON, greet: "Master, I am so sleepy..." },
{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgC(-40, -3), ry: Math.PI, persona: VLG_NEM + " Something has happened in the night that he will not explain; one of his men is badly hurt. He asks Aronnax, a doctor, to see him.", greet: "Professor, are you a doctor?" }],
steps: [
vRead(),
vNote("🔒 Shut in", "One morning, on the platform, Nemo sees something through his glass, far off, and grows grave. 'Gentlemen, I must ask you to keep to your cabin.' The three of you are taken to the cell where you first woke, and the door is bolted.", "▶ Dinner"),
vFind("ticket", vlgC(-40, -6), "A cup on the dinner tray", "Dinner is on the table. Drink your cup.", { room: "vlg_cabins" }),
vNote("💤 Sleep", Q("Ned Land was soon asleep, and what astonished me was that Conseil went off into a heavy slumber.") + " " + Q("I tried to resist sleep.") + " The professor understands too late: there was something in the cups. " + Q("I could not raise them; a morbid sleep, full of hallucinations, bereft me of my being.") + "", "▶ Sleep"),
vHold(vlgC(-41, -6), 14, "Sleep, in the cell, as the Nautilus goes about some business you will never see.", { room: "vlg_cabins" }),
vTalk("Captain Nemo", "Morning. You wake in your own cabin; the door is open. Captain Nemo is waiting, his face tired and troubled. Speak with him.", vC("🩺 A wounded man", "'Professor, are you a doctor?' 'Yes, I studied medicine before I went to the Museum.' 'Then will you come and see one of my men?' He will not say what happened in the night.", "▶ Go with him"), { room: "vlg_cabins" }),
vGo(vlgC(20, 5), "Go with Nemo to the crew's quarters.", { room: "vlg_cabins", r: 5 }),
vNote("🩺 The sailor", vlgA("A young man lies in a hammock, his head bandaged: he has been struck by something heavy, and the wound is past all help. The professor tells Nemo the truth: he will not live till morning. Nemo's eyes fill with tears. The professor had not thought him able to weep.", "A young sailor lies in a hammock, badly hurt in the night. The professor can do nothing for him, and tells Nemo so, gently. Nemo's eyes fill with tears. The professor had not thought him able to weep."), "▶ Go on"),
vSpot("The crew's quarters", "Stand a moment in the crew's quarters, where the sailor lies.", { room: "vlg_cabins" })
] });
VLG_CH.push({ t: "The Coral Kingdom", tune: "funeral", keep: ["vlg_cross", "A twig from the coral cross", "✝️"], dive: { x: VLG_CEM.x + 60, z: VLG_CEM.z - 70, ry: Math.PI * 0.75, sub: [VLG_CEM.x + 80, VLG_CEM.z - 90, -14, 0.5] }, intro: "The coral cemetery",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo_dive", at: { x: VLG_CEM.x + 4, z: VLG_CEM.z - 6 }, ry: Math.PI * 0.8, persona: VLG_NEM + " He is burying his sailor in the coral cemetery, in silence.", greet: "(He kneels, and does not move.)" },
{ key: "d1", name: "A seaman of the Nautilus", role: "dive", at: { x: VLG_CEM.x - 6, z: VLG_CEM.z - 4 }, ry: Math.PI * 0.8, persona: VLG_CREW, greet: "(He stands with bowed head.)" },
{ key: "d2", name: "A seaman with a pick", role: "divepick", at: { x: VLG_CEM.x + 10, z: VLG_CEM.z + 2 }, ry: -Math.PI * 0.6, persona: VLG_CREW, greet: "(He is digging in the coral.)" },
{ key: "d3", name: "A seaman with a lamp", role: "dive", at: { x: VLG_CEM.x - 2, z: VLG_CEM.z + 10 }, ry: Math.PI, persona: VLG_CREW, greet: "(He holds his lamp over the grave.)" },
{ key: "conseil", name: "Conseil", role: "dive", at: { x: VLG_CEM.x + 16, z: VLG_CEM.z - 12 }, ry: Math.PI * 0.8, persona: VLG_CON, greet: "(He stands very still.)" }],
steps: [
vRead(),
vNote("🪸 The coral kingdom", "In the morning Nemo asks if you will come for a walk under the sea. Out of the door, a dozen of his men behind him, carrying something long between them. " + Q("It was the coral kingdom.") + " Trees of coral, white and red, their branches lit by the lamps.", "▶ Walk"),
vGo({ x: VLG_CEM.x + 30, z: VLG_CEM.z - 30 }, "Walk with them through the forest of coral.", { r: 12 }),
vGather("coral", { x: VLG_CEM.x + 40, z: VLG_CEM.z - 40 }, 3, "A sprig of red coral", "Coral of every colour; the professor gathers three sprigs as he walks.", { spread: 8, each: "Precious red coral." }),
vGo({ x: VLG_CEM.x + 12, z: VLG_CEM.z - 12 }, "Into the glade in the middle of the coral forest.", { r: 8 }),
vNote("✝️ The cemetery", Q("In the midst of the glade, on a pedestal of rocks roughly piled up, stood a cross of coral that extended its long arms that one might have thought were made of petrified blood.") + " " + Q("This glade was a cemetery, this hole a tomb, this oblong object the body of the man who had died in the night!") + "", "▶ Stand with them"),
vHold({ x: VLG_CEM.x + 6, z: VLG_CEM.z - 8 }, 16, "Stand in silence with Captain Nemo and his men while they bury their companion under the coral.", { r: 6 }),
vTalk("Captain Nemo", "When it is done, Nemo stands. Go to him.", vC("✝️ Our peaceful cemetery", "Back aboard he says: 'There, is our peaceful cemetery, some hundred feet below the surface of the waves. Our dead sleep quietly there, out of the reach of sharks.' 'Yes, Captain, and of men.' 'And of men,' he says." + "", "▶ Back aboard")),
vNote("🌊 Back aboard", "Slowly, in silence, back through the coral to the Nautilus.", "▶ Aboard", { done: function () { vAboard()(function () { }); } }),
vHold(vlgN(-10, 1), 8, "In the salon, out of the diving dress. Nobody speaks.", { room: "nautilus" })
] });
var VLG_PEARL = { x: -600, z: 1100 }, VLG_VIGO = { x: -900, z: 2700 }, VLG_ATL = { x: 700, z: 2700 };
VLG_CH.push({ t: "The Indian Ocean", tune: "moon", scene: [], keep: ["vlg_argonaut", "An argonaut's paper-thin shell", "🐚"], start: vlgD(-6, 0), jump: 1, intro: "Part Two: the clearest sea in the world; a sea of milk",
cast: [{ key: "conseil", name: "Conseil", role: "conseil", at: vlgD(-10, 1), ry: Math.PI / 2, persona: VLG_CON, greet: "Master, the sea has turned to milk!" },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(6, -1), ry: -Math.PI / 2, persona: VLG_NED + " He is starting to think seriously of escape.", greet: "Seven months we've been aboard. I'll not grow old here." }],
steps: [
vRead(),
vNote("🌊 Part Two", Q("We were furrowing the waters of the Indian Ocean, a vast liquid plain, with a surface of 1,200,000,000 of acres, and whose waters are so clear and transparent that any one leaning over them would turn giddy.") + " Since the cemetery, the professor watches Nemo differently: what wrong did the land do him, that he hates it so?", "▶ Up on deck"),
vHold(vlgD(-12, 0), 10, "Lean over the rail of the platform and look down into the clear Indian Ocean.", { room: "vlg_deck" }),
vNote("⛵ The argonauts", Q("It was a shoal of argonauts travelling along on the surface of the ocean.") + " Hundreds of them, little paper-shelled octopuses, each lifting two arms like a sail to the wind: a fleet of tiny boats.", "▶ Catch one"),
vFind("shell", vlgD(-15, 1.6), "An argonaut's empty shell", "An empty argonaut shell, thin as paper, has washed up on the platform. Pick it up gently.", { room: "vlg_deck" }),
vTalk("Conseil", "Evening. Conseil calls you to the rail.", vC("🥛 A sea of milk", Q("About seven o'clock in the evening, the Nautilus, half-immersed, was sailing in a sea of milk.") + " " + Q("\"It is called a milk sea,\"") + " says the professor.", "▶ 'Why white?'"), { room: "vlg_deck" }),
vPuzzle("🥛 Why white?", "What turns the sea white as milk for forty miles?", ["Milk from whales", "Countless tiny glowing creatures, too small to see one by one", "Chalk washed down by rivers"], 1, ["", "", " "], { yes: "✓ Myriads of tiny luminous animals, so many the sea looks like milk. " + Q("You will not be able, for, if I am not mistaken, ships have floated on these milk seas for more than forty miles.\"") }),
vTalk("Ned Land", "Ned waits till Conseil has gone below. He has something to say.", vC("🗝️ Ned", "'Seven months. I'm not one to live like a fish in a tin. The first chance, Professor, the first land we come near that is ours, I'm going. And you'll come too, I hope.' The professor does not say no.", "▶ Go on"), { room: "vlg_deck" })
] });
VLG_CH.push({ t: "A Novel Proposal of Captain Nemo's", tune: "hebrides", keep: ["vlg_dagger", "Nemo's diving-dagger sheath", "🗡️"], start: vlgN(-10, 0), jump: 1, intro: "Ceylon, and the pearl-fishery",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(-8, -2), ry: -Math.PI / 2, persona: VLG_NEM + " He proposes to show Aronnax the pearl bank of Ceylon, and asks, a little mockingly, if he is afraid of sharks.", greet: "Professor, are you afraid of sharks?" },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgN(-14, 3), ry: Math.PI, persona: VLG_NED, greet: "Pearls! Now there's something I'd like to fill a bag with." },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgN(-12, 3.4), ry: Math.PI, persona: VLG_CON, greet: "Sharks, master? Order of the selacians. I would not miss them." }],
steps: [
vRead(),
vTalk("Captain Nemo", "Captain Nemo has a proposal.", vC("🦪 The pearl-fishery", Q("On taking the bearings, I knew that we were nearing the island of Ceylon, the pearl which hangs from the lobe of the Indian Peninsula.") + " 'The fishermen have not come yet, but I will show you the bank. And, Professor... " + Q("Aronnax you are not afraid of sharks?\"") + "", "▶ 'Sharks!'"), { room: "nautilus" }),
vTalk("Conseil", "Ask Conseil and Ned if they will come.", vC("🦈 Conseil and Ned", "Conseil: 'Where master goes, I go.' Ned: 'Sharks? I've harpooned more than one. I'll bring my harpoon.' The professor's mouth is dry; he says, of course, he is not afraid.", "▶ Go on"), { room: "nautilus" }),
vPuzzle("🦪 How is a pearl made?", "Ned asks: what is a pearl? Conseil looks at the professor.", ["A drop of dew the oyster swallowed", "A grain of sand or a parasite the oyster coats with layer on layer of nacre, its own mother-of-pearl", "A stone from the sea floor"], 1, ["That is a pretty old story, and not true.", "", "No."], { yes: "✓ The oyster covers whatever troubles it, year after year, with the same shining nacre that lines its shell. " + Q("There, under the dark waters, stretched the pintadine bank, an inexhaustible field of pearls, the length of which is more than twenty miles.") }),
vPuzzle("🧮 Ned's arithmetic", "Ned has heard a pearl may be worth a fortune. A fishery brings up, in a good season, millions of oysters; in every thousand, perhaps one good pearl. In a million oysters, how many good pearls?", ["About ten", "About a thousand", "About a million"], 1, ["", "", " "], { yes: "✓ A thousand, from a million oysters. 'Then I'd want a lot of oysters,' says Ned." }),
vNote("🗡️ No guns", "'And our guns?' asks the professor. 'No guns. A dagger,' says Nemo. " + Q("Do not mountaineers attack the bear with a dagger in their hand, and is not steel surer than lead?") + "", "▶ Go on"),
vFind("stone", { room: "nautilus", lx: 48, lz: -1 }, "A diving-dagger in its sheath", "In the diving chamber, your dagger is laid out with the dress. Take it.", { room: "nautilus" }),
vHold(vlgN(-10, 1), 8, "Night falls off Ceylon. Try to sleep: tomorrow, at four in the morning, the pearls.", { room: "nautilus" })
] });
VLG_CH.push({ t: "A Pearl of Ten Millions", tune: "hebrides", keep: ["vlg_pearls", "A pearl from the fisherman's bag", "⚪"], dive: { x: VLG_PEARL.x + 60, z: VLG_PEARL.z - 60, ry: -Math.PI * 0.75, sub: [VLG_PEARL.x + 100, VLG_PEARL.z - 100, -4, 0.8] }, intro: "The pearl bank of Manaar; the grotto; the shark",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo_dive", at: { x: VLG_PEARL.x + 46, z: VLG_PEARL.z - 48 }, ry: -Math.PI * 0.75, persona: VLG_NEM + " On the pearl bank in his diving dress, dagger in hand.", greet: "(He signs: follow.)" },
{ key: "ned", name: "Ned Land", role: "dive", at: { x: VLG_PEARL.x + 52, z: VLG_PEARL.z - 44 }, ry: -Math.PI * 0.75, persona: VLG_NED + " In the diving dress, with his harpoon.", greet: "(He shakes his harpoon, and fills his net with oysters.)" },
{ key: "diver", name: "The pearl diver of Ceylon", role: "diver", at: { x: VLG_PEARL.x + 8, z: VLG_PEARL.z + 8 }, ry: 0, persona: "A poor Indian pearl diver of Ceylon, 1868, diving alone before the season with a stone between his feet and holding his breath. Brave, tired, poor.", greet: "(He comes down on his rope, fills his bag, and goes up again to breathe.)" }],
steps: [
vRead(),
vNote("🦪 The bank", Q("At about seven o'clock we found ourselves at last surveying the oyster-banks on which the pearl-oysters are reproduced by millions.") + " Ned fills his net with the finest.", "▶ Follow Nemo"),
vGather("shell", { x: VLG_PEARL.x + 30, z: VLG_PEARL.z - 20 }, 5, "A pearl oyster", "Gather five oysters off the bank as you go.", { spread: 10, each: "Ned grins through his glass." }),
vSpot("The great oyster in the grotto", "Nemo leads you into a grotto in the rocks. Look at what is in it.", {}),
vNote("🦪 A pearl of ten millions", Q("The shells were a little open; the Captain came near and put his dagger between to prevent them from closing; then with his hand he raised the membrane with its fringed edges, which formed a cloak for the creature.") + " " + Q("There, between the folded plaits, I saw a loose pearl, whose size equalled that of a coco-nut.") + " " + Q("In leaving this pearl hidden in the mantle of the tridacne he was allowing it to grow slowly.") + "", "▶ Out of the grotto"),
vTalk("The pearl diver of Ceylon", "A man comes down from above on a rope: a pearl diver, with a stone between his feet. Watch him.", vC("🤿 The diver", Q("It was a man, a living man, an Indian, a fisherman, a poor devil who, I suppose, had come to glean before the harvest.") + " " + Q("A stone held between his feet, cut in the shape of a sugar loaf, whilst a rope fastened him to his boat, helped him to descend more rapidly.") + " Down, fill the bag, up to breathe; again and again.", "▶ Then a shadow")),
vAim("A shark! It is going for the diver. Face it, and strike with Ned's harpoon.", function (f) {
var x = VLG_PEARL.x + 22, z = VLG_PEARL.z + 2, sh = vlgBeast("shark", 2.2, x, z, vrnLand(x, z) + 3, 5) || new THREE.Group();
if (sh.rotation)
sh.rotation.y = Math.PI / 2;
vlgAim({ targets: [{ g: sh, r: 4 }], label: "🔱 Strike the shark", range: 40, tol: 0.4, tone: 120, msg: "🦈 " + vlgA("A great shark, its jaws open, rushing at the diver. Nemo springs at it with his dagger. Face it and strike!", "A great shark is circling the diver. Nemo goes for it. Face it and strike!")(),
done: function () { f.aim = 1; if (sh.parent)
sh.parent.remove(sh); setStatus("🔱 Ned Land's harpoon strikes home; the shark rolls away into the dark. Nemo, unhurt, cuts the diver's rope and carries him up to the boat."); } });
}, {}),
vNote("💰 The bag of pearls", "In the boat they bring the diver round. When he opens his eyes, four copper heads are bending over him; and Nemo puts into his hand a bag of pearls, more than he could gather in a lifetime. Back aboard, the professor asks why. 'That Indian, Professor, is an inhabitant of an oppressed country; and I am still, and to my last breath shall be, one of them!'", "▶ Back aboard", { done: function () { vAboard()(function () { }); } }),
vHold(vlgN(-10, 1), 6, "In the salon, out of the dress. Think about what he said.", { room: "nautilus" })
] });
VLG_CH.push({ t: "The Red Sea", tune: "morning", scene: ["redsea"], keep: ["vlg_sponge", "A sponge of the Red Sea", "🧽"], start: vlgN(-10, 0), jump: 1, intro: "Coral, sponges, and a closed sea",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(-8, -2), ry: -Math.PI / 2, persona: VLG_NEM + " In the Red Sea, he amazes Aronnax by saying he will be in the Mediterranean in two days, though the Suez Canal is not yet open.", greet: "The day after tomorrow, Professor, we shall be in the Mediterranean." },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(6, -1), ry: -Math.PI / 2, persona: VLG_NED, greet: "The Red Sea's a dead end, Professor. He's trapped himself." }],
steps: [
vRead(),
vSpot("The great salon's windows", "Through the salon windows, the coral of the Red Sea.", { room: "nautilus" }),
vNote("🪸 The Red Sea", "Coral in every colour, bushes of it; fields of sponges. " + Q("There, between two waters clear as crystal, through the open panels we were allowed to contemplate the beautiful bushes of brilliant coral and large blocks of rock clothed with a splendid fur of green variety of sites and landscapes along these sandbanks and algae and fuci.") + "", "▶ Go on"),
vGather("coral", { room: "nautilus", lx: -14, lz: -3 }, 3, "A sponge from the Red Sea", "Nemo's men bring sponges up for the museum. Take three, from the table by the window.", { room: "nautilus", spread: 2, each: "Soft and springy." }),
vPuzzle("🧽 Sponges", "Conseil holds up a sponge. 'Plant or animal, master?'", ["Plant", "Animal: a colony of tiny creatures that filter the sea", "Mineral"], 1, ["It looks like one, but no.", "", "It grows, so no."], { yes: "✓ An animal, says the professor, though it has no head, no mouth, no heart." }),
vSpot("The iron stair to the platform", "Up onto the platform.", { room: "vlg_cabins" }),
vTalk("Ned Land", "On the platform, Ned is looking at the yellow shores either side.", vC("🏜️ A closed sea", Q("said Ned Land, \"that the Red Sea is as much closed as the Gulf, as the Isthmus of Suez is not yet cut; and, if it was, a boat as mysterious as ours would not risk itself in a canal cut with sluices.") + "", "▶ Ask Nemo"), { room: "vlg_deck" }),
vTalk("Captain Nemo", "Ask Captain Nemo how he means to get out of the Red Sea.", vC("🌊 Through", "'The day after tomorrow we shall be in the Mediterranean.' 'But the isthmus is not cut!' 'Not over it, Professor. Under it. I have found a passage, which I call the Arabian Tunnel.'", "▶ 'A tunnel?'"), { room: "nautilus" }),
vPuzzle("🐟 How did he find it?", "How could Nemo know there was a passage under the isthmus, before he ever went through?", ["The same kinds of fish live in both seas, which could not be unless the water joins somewhere", "An old map", "He dug it himself"], 0, ["", "", ""], { yes: "✓ He caught fish by Suez, put copper rings on their tails, and let them go; and later caught ringed fish off the coast of Syria. There had to be a way through." })
] });
VLG_CH.push({ t: "The Arabian Tunnel", tune: "toccata", scene: ["redsea"], keep: ["vlg_ring", "A copper fish-ring", "💍"], start: vlgD(-4, 0), jump: 1, intro: "A dugong; then under the isthmus",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(-10, 1.2), ry: Math.PI / 2, persona: VLG_NED + " Nemo has let him hunt a dugong from the dinghy.", greet: "A dugong! Let me at it." },
{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgD(-15, 0), ry: Math.PI / 2, persona: VLG_NEM + " He takes the wheel himself to go through the Arabian Tunnel.", greet: "It is time, Professor. Come to the pilot's cage." }],
steps: [
vRead(),
vTalk("Ned Land", "On the platform, Ned is shouting: a great animal is rolling at the surface. Go to him.", vC("🦭 The dugong", "'A dugong!' Nemo lets him take the dinghy. " + Q("This dugong which Ned Land was preparing to attack was of colossal dimensions; it was more than seven yards long.") + "", "▶ Into the dinghy with him"), { room: "vlg_deck" }),
vAim("From the platform, help Ned: face the dugong and throw.", function (f) {
var D = VRN_IN.vlg_deck;
vlgAim({ targets: [{ g: D.dugong, r: 4 }], label: "🔱 Throw", range: 80, tol: 0.25, msg: "🦭 The dugong is rolling at the surface. Face it and throw!",
done: function () { f.aim = 1; setStatus("🔱 " + Q("Then, taking a spring, he threw himself upon us.") + " The dugong tips the dinghy half over; Ned's second harpoon goes home. That night, dugong for dinner, which Ned says is better than beef."); } });
}, { room: "vlg_deck" }),
vNote("⛰️ Sinai", Q("I distinctly saw a high mountain, towering between the two gulfs of Ras-Mohammed.") + " Mount Horeb, Sinai, where Moses saw God face to face. Then night. " + Q("\"It will not be long before we gain the entrance of the tunnel.\"") + "", "▶ To the pilot's cage"),
vTalk("Captain Nemo", "Nemo takes the wheel himself. Go with him.", vC("🧭 The pilot's cage", "A little cage, its glass a hand's breadth thick, and the lantern behind throwing its beam ahead. 'Professor, the Nautilus is going under the waves, and will not return to the surface until we have passed through the Arabian Tunnel.'", "▶ Down"), { room: "vlg_deck" }),
vSailStep("Through the Arabian Tunnel (the Nautilus carries you): from the Red Sea to the Mediterranean, under the isthmus.", [{ x: -700, z: 1820, y: -24 }, { x: -700, z: 1960, y: -38, say: "🌊 The black mouth of the tunnel; the lantern lights its walls." }, { x: -700, z: 2060, y: -42, say: "🌊 " + Q("It was the waters of the Red Sea, which the incline of the tunnel precipitated violently towards the Mediterranean.") }, { x: -700, z: 2170, y: -40 }, { x: -700, z: 2320, y: -24, say: "🌊 Out, into open water." }], "🌊 <b>The Arabian Tunnel.</b> She dives; the current takes her."),
vNote("🌊 The Mediterranean", Q("\"The Mediterranean!\"") + " Twenty minutes under the isthmus. 'In the time it takes to say it,' Nemo smiles, 'we have passed from Asia to Africa and from one sea to the other.'", "▶ Go on"),
vPuzzle("📅 1869", "The Suez Canal was being dug while Verne wrote. When did it open, and the Red Sea join the Mediterranean for every ship?", ["November 1869", "1702", "1920"], 0, ["", "", ""], { yes: "✓ 17 November 1869. Nemo's tunnel is Verne's invention; the canal was real, and opened the year before the book." })
] });
VLG_CH.push({ t: "The Grecian Archipelago", tune: "moon", keep: ["vlg_ingot", "The gold for Crete", "🪙"], start: vlgN(-10, 0), jump: 1, intro: "A diver at the window; a chest of gold; a sea that boils",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(-7, 2), ry: -Math.PI / 2, persona: VLG_NEM + " In the Greek islands he sends a chest of gold to a diver, Nicolas, for the Cretans fighting for their freedom; he will not explain.", greet: "A friend of mine, Professor." },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgC(-17, -6), ry: 0, persona: VLG_NED + " He wants to escape at the Greek islands; the Nautilus never comes near enough to shore.", greet: "Greece is close, Professor. If he surfaces at night..." }],
steps: [
vRead(),
vTalk("Ned Land", "Ned is waiting in his cabin. He has a plan for Greece.", vC("🗝️ Ned", "'The islands of Greece, Professor. A boat, a night, and we're free.' 'Ned... I would like to see the Nautilus to the end.' 'And never go home?'", "▶ Go on"), { room: "vlg_cabins" }),
vSpot("The great salon's windows", "Back to the salon windows: the sea by the island of Crete.", { room: "nautilus" }),
vNote("🤿 A man in the sea", Q("In the midst of the waters a man appeared, a diver, carrying at his belt a leathern purse.") + " Not a dead man: a living swimmer, who comes to the very glass and looks in. Nemo makes a sign. " + Q("The diver answered with his hand, mounted immediately to the surface of the water, and did not appear again.") + "", "▶ 'Who was that?'"),
vTalk("Captain Nemo", "Ask Nemo who it was.", vC("🏊 Nicolas", "'Nicolas, of Cape Matapan, called the Fish. Water is his element, he lives more in it than on land, going from one island to another, even as far as Crete.' Nemo goes to a chest in the salon.", "▶ The chest"), { room: "nautilus" }),
vSpot("The chest bound with iron", "Look at the chest in the salon.", { room: "nautilus" }),
vNote("🪙 Gold", Q("They were ingots of gold.") + " " + Q("Where did the Captain gather this gold from?") + " Four men carry the chest up to the platform. In the night the boat goes out with it, and comes back empty. Crete, the professor remembers, has risen against its Turkish masters.", "▶ Then the heat"),
vPuzzle("🌡️ Hot sea", "Next day the salon grows hotter and hotter: the thermometer says the sea outside is 42°C. Then the windows show the water red, and flames. Where are you?", ["Near the volcanic island of Santorin, where new islands are rising out of the sea", "Under the Sun at noon", "Near a steamer's boilers"], 0, ["", "", ""], { yes: "✓ " + Q("\"Near the Island of Santorin, sir,\"") + " says Nemo. A volcano under the sea is building new islands, Aphroessa and Nea Kameni, before your eyes." })
] });
VLG_CH.push({ t: "The Mediterranean in Forty-Eight Hours", tune: "hebrides", keep: ["vlg_gib", "A pebble from the Straits of Gibraltar", "🪨"], start: vlgN(-10, 0), intro: "Too fast to escape",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgN(-14, 3), ry: Math.PI, persona: VLG_NED + " He is furious: the Nautilus races the whole Mediterranean deep under water and never comes near a shore.", greet: "Forty-eight hours, and never once near land!" },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgN(-11, 3.4), ry: Math.PI, persona: VLG_CON, greet: "Master, the fish go by too fast to classify." }],
steps: [
vRead(),
vNote("⏩ Forty-eight hours", Q("I estimated the course which the Nautilus took under the waves of the sea at about six hundred leagues, and it was accomplished in forty-eight hours.") + " Nemo does not like the Mediterranean: too many shores, too many ships.", "▶ Go on"),
vSailStep("The whole Mediterranean, at full speed, deep (the Nautilus carries you).", [{ x: -200, z: 2400, y: -30 }, { x: -1200, z: 2500, y: -36, say: "🌊 Sicily, Malta: past in the night." }, { x: -1500, z: 2300, y: -28, say: "🌊 Wrecks on the bottom, ships of every age." }, { x: -1100, z: 2150, y: -18, say: "🌊 The Straits of Gibraltar: two currents, one in, one out, one over the other." }], "🌊 <b>The Mediterranean.</b> Full speed, deep down."),
vPuzzle("🌊 Two currents", "At Gibraltar there are two currents, one above the other. Why does the surface current run IN from the Atlantic?", ["The hot sun dries the Mediterranean, and it needs more water than its rivers give", "The Moon", "A waterfall at the end"], 0, ["", "", ""], { yes: "✓ The sun dries more off the sea than its rivers bring; the Atlantic pours in on top, and the saltier, heavier water runs out underneath." }),
vTalk("Ned Land", "Ned is pacing the salon. Hear him.", vC("😠 Ned", Q("It may be well understood that Ned Land, to his great disgust, was obliged to renounce his intended flight.") + " 'Next time, Professor. Off the coast of Spain or Portugal. I swear it.'", "▶ Go on"), { room: "nautilus" }),
vGather("stone", { room: "nautilus", lx: -16, lz: -3 }, 2, "A pebble from the strait", "Nemo's men dredged up stones in the strait. Take two from the window-ledge.", { room: "nautilus", spread: 1.5, each: "From the bottom of the Straits of Gibraltar." }),
vHold(vlgN(-10, 2), 8, "Out into the Atlantic. Watch from the window.", { room: "nautilus" })
] });
VLG_CH.push({ t: "Vigo Bay", tune: "toccata", keep: ["vlg_doubloon", "A Spanish doubloon of 1702", "🪙"], dive: { x: VLG_VIGO.x + 70, z: VLG_VIGO.z - 60, ry: -Math.PI * 0.75, sub: [VLG_VIGO.x + 90, VLG_VIGO.z - 80, -20, 0.8] }, intro: "The treasure of the galleons",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo_dive", at: { x: VLG_VIGO.x + 20, z: VLG_VIGO.z - 14 }, ry: -Math.PI * 0.75, persona: VLG_NEM + " He is showing Aronnax the sunken treasure-galleons of Vigo Bay, from which his men take the gold that pays for the Nautilus and for the oppressed.", greet: "(He points at the chests.)" },
{ key: "d1", name: "A seaman with a chest", role: "dive", at: { x: VLG_VIGO.x + 8, z: VLG_VIGO.z + 14 }, ry: 0, persona: VLG_CREW, greet: "(He is carrying gold to the Nautilus.)" },
{ key: "d2", name: "A seaman with a pick", role: "divepick", at: { x: VLG_VIGO.x - 10, z: VLG_VIGO.z + 20 }, ry: 0.5, persona: VLG_CREW, greet: "(He is breaking open a rotten chest.)" }],
steps: [
vRead(),
vNote("🏴 Ned's night", "Ned Land: 'Tonight, Professor, at nine. We are off the coast of Spain; the boat; a few miles; freedom.' The professor waits by the clock with his heart pounding. At nine... the Nautilus stops. And Nemo comes into the salon and opens the shutters.", "▶ Look out"),
vNote("🏴‍☠️ The galleons", "1702: a Spanish fleet, the galleons laden with gold and silver from America, take shelter in Vigo Bay. An English and Dutch fleet comes in after them; rather than give up the treasure, the Spaniards set fire to their own ships and sink them. " + Q("They complained at Madrid, and obtained the consent of the weak-minded Philip that the convoy, without discharging its cargo, should remain sequestered in the roads of Vigo until the enemy had disappeared.") + "", "▶ Out into the bay"),
vGo({ x: VLG_VIGO.x + 20, z: VLG_VIGO.z - 20 }, "Walk among the broken galleons on the bottom of Vigo Bay.", { r: 16 }),
vTalk("Captain Nemo", "Nemo stands among the chests his men are opening. Go to him.", vC("💰 The source", Q("Can you understand now the source of the millions I am worth?\"") + " " + Q("\"Five hundred millions they were,\"") + " " + Q("answered Captain Nemo, \"but they are so no longer.\"") + "", "▶ 'For whom?'")),
vGather("stone", { x: VLG_VIGO.x, z: VLG_VIGO.z + 14 }, 4, "A gold bar from a broken chest", "Help carry the gold to the Nautilus: four bars from the broken chests.", { spread: 10, each: "Heavy, even under water." }),
vPuzzle("💰 For whom?", "The professor says: what a pity, so much gold, when it could have helped so many. Nemo turns on him. Who does Aronnax now understand the gold is for?", ["For Nemo alone", "For the oppressed peoples of the earth, like the Cretans who got the chest", "For the Spanish king"], 1, ["", "", " "], { yes: "✓ " + Q("And I then understood for whom those millions were destined which were forwarded by Captain Nemo when the Nautilus was cruising in the waters of Crete.") }),
vNote("🌊 Back aboard", "Ned, when he hears, groans: he had a walk on the battlefield of Vigo, and missed it. 'Another time,' he says.", "▶ Aboard", { done: function () { vAboard()(function () { }); } }),
vHold(vlgN(-10, 1), 6, "In the salon again.", { room: "nautilus" })
] });
VLG_CH.push({ t: "A Vanished Continent", tune: "moon", keep: ["vlg_chalk", "A piece of the chalk-stone", "🪨"], dive: { x: VLG_ATL.x - 260, z: VLG_ATL.z - 140, ry: -Math.PI * 0.65, sub: [VLG_ATL.x - 280, VLG_ATL.z - 160, -50, 0.8], msg: "🤿 <b>Night, at the bottom of the Atlantic.</b> A red glow far off, behind a mountain." }, intro: "A night walk to Atlantis",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo_dive", at: { x: VLG_ATL.x - 240, z: VLG_ATL.z - 126 }, ry: -Math.PI * 0.65, persona: VLG_NEM + " He leads Aronnax by night, on foot, over the sea bed and up a mountain, to the ruins of Atlantis.", greet: "(He points to the glow, and walks on.)" }],
steps: [
vRead(),
vNote("🌑 A night walk", Q("That night, about eleven o'clock, I received a most unexpected visit from Captain Nemo.") + " " + Q("Would it suit you to see them in the darkness of the night?\"") + " " + Q("We shall have far to walk, and must climb a mountain.") + " No lamps, he says: there will be light enough.", "▶ Walk"),
vGo({ x: VLG_ATL.x - 140, z: VLG_ATL.z - 60 }, "Walk with Nemo towards the red glow, over the dark bottom.", { r: 18 }),
vGo({ x: VLG_ATL.x + 120, z: VLG_ATL.z + 150 }, "Climb the mountain: up through a forest of dead trees turned to stone.", { r: 20 }),
vHold({ x: VLG_ATL.x + 160, z: VLG_ATL.z + 200 }, 10, "From the slope, look down at the volcano and the plain lit by its fire.", { r: 24 }),
vNote("🏛️ A town", Q("There indeed under my eyes, ruined, destroyed, lay a town—its roofs open to the sky, its temples fallen, its arches dislocated, its columns lying on the ground, from which one would still recognise the massive character of Tuscan architecture.") + "", "▶ Down into it"),
vGo({ x: VLG_ATL.x + 10, z: VLG_ATL.z + 20 }, "Go down among the ruins: the temple, the aqueduct, the fallen columns.", { r: 18 }),
vFind("stone", { x: VLG_ATL.x + 18, z: VLG_ATL.z + 22 }, "A piece of chalk-stone", "Nemo picks up a piece of chalk-stone. There is another at your feet; pick it up.", {}),
vNote("✍️ One word", Q("I tried to speak, but Captain Nemo stopped me by a gesture, and, picking up a piece of chalk-stone, advanced to a rock of black basalt, and traced the one word:") + " " + Q("ATLANTIS") + ". " + Q("the Atlantis of Plato, that continent denied by Origen and Humbolt, who placed its disappearance amongst the legendary tales.") + "", "▶ Look"),
vPuzzle("🏛️ Plato", "Who first told of Atlantis, the great island-kingdom beyond the Pillars of Hercules that sank in a single day and night?", ["Plato, the Greek philosopher, about 360 BC", "Homer", "Jules Verne"], 0, ["", "Homer has Scheria, not Atlantis.", "Verne only took them there."], { yes: "✓ Plato, in the Timaeus and the Critias. Nobody has ever found it: it may be only a story, or the memory of a real island lost to a volcano. In the book, for one night, it is here." }),
vHold({ x: VLG_ATL.x + 20, z: VLG_ATL.z + 24 }, 10, "Stand with Nemo by the black rock and look at the lost city in the firelight. " + Q("We remained for an hour at this place, contemplating the vast plains under the brightness of the lava, which was some times wonderfully intense.") + "", { r: 10 }),
vNote("🌊 Back", "The mountain trembles; they go down fast, and see the Nautilus's lantern shining like a star.", "▶ Aboard", { done: function () { vAboard()(function () { }); } })
] });
VLG_CH.push({ t: "The Submarine Coal-Mines", tune: "toccata", keep: ["vlg_coal", "A lump of the sea's coal", "⚫"], start: { room: "vlg_crater" }, jump: 1, intro: "A harbour inside a dead volcano",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: { room: "vlg_crater", lx: -24, lz: 2 }, ry: Math.PI / 2, persona: VLG_NEM + " The Nautilus is in her secret harbour inside an extinct volcano, where his men mine coal to make sodium.", greet: "Welcome to my harbour, Professor. Who could find me here?" },
{ key: "m1", name: "A miner of the Nautilus", role: "divepick", at: { room: "vlg_crater", lx: -88, lz: 24 }, ry: -Math.PI / 2, persona: VLG_CREW + " He is cutting coal in the volcano's seam.", greet: "(He swings his pick at the black seam.)" },
{ key: "m2", name: "A seaman at the furnace", role: "crew", at: { room: "vlg_crater", lx: -62, lz: -24 }, ry: -Math.PI / 2, persona: VLG_CREW + " He tends the sodium furnace.", greet: "(He opens the furnace door; the heat comes out.)" },
{ key: "conseil", name: "Conseil", role: "conseil", at: { room: "vlg_crater", lx: -34, lz: 6 }, ry: Math.PI / 2, persona: VLG_CON, greet: "A volcano, master, but a very well-behaved one." }],
steps: [
vRead(),
vTalk("Captain Nemo", "Captain Nemo meets you on the basalt quay. Where are you?", vC("🌋 The harbour", Q("\"In the very heart of an extinct volcano, the interior of which has been invaded by the sea, after some great convulsion of the earth.") + " " + Q("Who could reach you in the heart of a volcano?") + " The way in is a tunnel under the sea.'", "▶ 'And why here?'"), { room: "vlg_crater" }),
vTalk("Captain Nemo", "Ask him why he comes here.", vC("⛏️ Coal", Q("\"No, sir; but it wants electricity to make it move, and the wherewithal to make the electricity—sodium to feed the elements, coal from which to get the sodium, and a coal-mine to supply the coal.") + "", "▶ Go and see"), { room: "vlg_crater" }),
vSpot("The coal seam", "Walk to the coal seam on the far side of the crater.", { room: "vlg_crater" }),
vGather("stone", { room: "vlg_crater", lx: -84, lz: 20 }, 5, "A lump of coal", "Help the miners: fill the truck with five lumps of coal.", { room: "vlg_crater", spread: 5, each: "Black and shining, from a forest that grew before men." }),
vPuzzle("🌲 Where does the coal come from?", "This coal is under the sea. How did it get there?", ["Forests sank in the far past, were buried, and slowly turned to coal", "Nemo's men brought it", "The volcano made it"], 0, ["", "", ""], { yes: "✓ " + Q("And exactly on this spot the sea covers entire forests embedded during the geological periods, now mineralised and transformed into coal; for me they are an inexhaustible mine.\"") }),
vSpot("The sodium works", "See the furnaces where the coal is burned to make the sodium.", { room: "vlg_crater" }),
vTalk("A seaman at the furnace", "The stoker at the furnace: watch him.", vC("🔥 The smoke", Q("When I burn this combustible for the manufacture of sodium, the smoke, escaping from the crater of the mountain, gives it the appearance of a still-active volcano.\"") + " Ships that pass think it a volcano, and keep away.", "▶ Climb"), { room: "vlg_crater" }),
vGo({ room: "vlg_crater", lx: -60, lz: -115, ly: 34 }, "Climb the path up the inside of the crater with Conseil, to the ledge high above.", { room: "vlg_crater", r: 6 }),
vHold({ room: "vlg_crater", lx: -60, lz: -116, ly: 34 }, 10, "Look down on the lake and the Nautilus, small as a fish, and up at the sky through the crater's mouth.", { room: "vlg_crater" }),
vSpot("The Nautilus, at the basalt quay", "Go back down and aboard. The coal is loaded; she sails.", { room: "vlg_crater" })
] });
VLG_CH.push({ t: "The Sargasso Sea", tune: "gymno", scene: ["sargasso"], keep: ["vlg_weed", "A sprig of sargasso weed", "🌿"], start: vlgD(-4, 0), jump: 1, intro: "A meadow in the middle of the ocean",
cast: [{ key: "conseil", name: "Conseil", role: "conseil", at: vlgD(-10, 1), ry: Math.PI / 2, persona: VLG_CON, greet: "A meadow, master, in the middle of the Atlantic!" }],
steps: [
vRead(),
vHold(vlgD(-12, 0), 10, "Stand on the platform. All round the Nautilus, as far as you can see, the sea is covered with floating weed.", { room: "vlg_deck" }),
vNote("🌿 The Sargasso Sea", Q("Such was the region the Nautilus was now visiting, a perfect meadow, a close carpet of seaweed, fucus, and tropical berries, so thick and so compact that the stem of a vessel could hardly tear its way through it.") + " " + Q("The name Sargasso comes from the Spanish word \"sargazzo\"") + ", the weed itself.", "▶ Go on"),
vPuzzle("🌀 Why here?", "Why does all the floating weed of the Atlantic gather in this one place?", ["The great current goes round it in a circle, and things floating drift to the still middle", "Nemo plants it", "It grows from the bottom"], 0, ["", "", "The sea here is miles deep."], { yes: "✓ " + Q("In the phenomenon we are considering, the Atlantic is the vase, the Gulf Stream the circular current, and the Sargasso Sea the central point at which the floating bodies unite.") + " Like bits of cork in a basin you stir." }),
vGather("wood", vlgD(-16, 1.6), 3, "A clump of sargasso weed", "Gather three clumps of weed caught on the rail.", { room: "vlg_deck", spread: 1.5, each: "Its little floats are like berries." }),
vTalk("Conseil", "Conseil has found creatures living in the weed. Hear him.", vC("🐚 Life in the weed", Q("In the midst of this inextricable mass of plants and sea weed, I noticed some charming pink halcyons and actiniae, with their long tentacles trailing after them, and medusae, green, red, and blue.") + " 'Master, I could stay a month.'", "▶ Go on"), { room: "vlg_deck" }),
vPuzzle("🧭 Columbus", "The weed fooled a famous sailor in 1492, who thought it meant land was near. Who?", ["Christopher Columbus", "Captain Cook", "Magellan"], 0, ["", "", ""], { yes: "✓ Columbus's crews were frightened by it; they sailed through it for days. Land was still far away." }),
vHold(vlgD(-4, 0), 8, "Watch the meadow drift by in the evening light.", { room: "vlg_deck" })
] });
var VLG_POLE = { x: 0, z: 4200 }, VLG_MAEL = { x: 2700, z: 4100 };
VLG_CH.push({ t: "Cachalots and Whales", tune: "hebrides", scene: ["whales"], keep: ["vlg_whale", "A cup of whale's milk", "🥛"], start: vlgD(-4, 0), jump: 1, intro: "Ned's old trade; the cachalots",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(6, -1), ry: -Math.PI / 2, persona: VLG_NED + " A troop of southern whales is in sight; he begs to be allowed to hunt them, and Nemo refuses.", greet: "Whales! Let me have the boat, Professor, just for an hour!" },
{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgD(-12, 0.6), ry: Math.PI / 2, persona: VLG_NEM + " He refuses to let Ned kill whales for nothing, but he attacks the cachalots that prey on them.", greet: "Kill for killing's sake? No, Master Land." }],
steps: [
vRead(),
vHold(vlgD(-6, 0), 8, "On the platform: whales, all round, blowing and rolling in the sun. Watch them.", { room: "vlg_deck" }),
vTalk("Ned Land", "Ned is beside himself. Talk to him.", vC("🐋 Ned's old trade", Q("exclaimed Ned Land, \"if I was on board a whaler, now such a meeting would give me pleasure.") + " " + Q("\"Can a whale-fisher ever forget his old trade, sir?") + "", "▶ Ask Nemo for him"), { room: "vlg_deck" }),
vTalk("Captain Nemo", "Ask Nemo to let Ned hunt.", vC("🚫 No", "'Kill them for nothing? To destroy for destroying's sake? We have no need of whale oil aboard. " + Q("They have plenty of natural enemies—cachalots, swordfish, and sawfish—without you troubling them.") + "' Ned whistles 'Yankee Doodle' between his teeth and turns his back.", "▶ Look!"), { room: "vlg_deck" }),
vPuzzle("🐋 Whale or cachalot?", "A troop of dark shapes is coming at the whales: big square heads, jaws full of teeth. What are they?", ["Cachalots, sperm whales: hunters with teeth", "More southern whales", "Sharks"], 0, ["", "Southern whales have baleen, not teeth.", "They are far bigger than any shark."], { yes: "✓ " + Q("\"Those are cachalots—terrible animals, which I have met in troops of two or three hundred.") }),
vNote("⚔️ The Nautilus attacks", vlgA("'Those are cruel, mischievous creatures,' says Nemo, 'and it is right to destroy them.' The Nautilus dives and charges, her steel spur cutting through them; for an hour the sea is a battle. When it is over, the cachalots are gone, and the whales are safe.", "'Those are cruel, mischievous creatures,' says Nemo, 'and I will drive them off.' The Nautilus dives and charges at them, and in an hour the cachalots are scattered and gone, and the whales are safe."), "▶ Go on"),
vPuzzle("🦷 Teeth or baleen?", "Whales like the southern whale eat by straining tiny animals through plates of baleen. What does the cachalot eat?", ["Krill, like the others", "Squid and fish, even giant squid, which it hunts in the deep with its teeth", "Seaweed"], 1, ["", "", " "], { yes: "✓ Squid, mostly, hunted a mile down. Sperm whales carry scars from the suckers of giant squid." }),
vNote("🥛 Milk", Q("Two of his men mounted its side, and I saw, not without surprise, that they were drawing from its breasts all the milk which they contained, that is to say, about two or three tons.") + " A mother whale, killed by the cachalots. " + Q("The Captain offered me a cup of the milk, which was still warm.") + "", "▶ Drink it"),
vTalk("Ned Land", "Ned has watched it all, saying nothing. Go to him.", vC("🗝️ Ned", "He only says: 'He kills cachalots and won't let me take a whale.' " + Q("From that day I noticed with uneasiness that Ned Land's ill-will towards Captain Nemo increased, and I resolved to watch the Canadian's gestures closely.") + "", "▶ South"), { room: "vlg_deck" })
] });
VLG_CH.push({ t: "The Iceberg", tune: "gymno", scene: ["ice"], keep: ["vlg_ice", "A shard of blue ice", "🧊"], start: vlgD(-4, 0), jump: 1, intro: "South, into the ice",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(6, -1), ry: -Math.PI / 2, persona: VLG_NED + " He has fished in the Arctic and knows icebergs well; he thinks Nemo is mad to go south into the ice.", greet: "He'll never get through. The ice closes like a door." },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgD(-10, 1), ry: Math.PI / 2, persona: VLG_CON, greet: "Master, the colours! Sapphire, emerald!" }],
steps: [
vRead(),
vNote("🧊 Ice", Q("On the 14th of March I saw floating ice in latitude 55 deg., merely pale bits of debris from twenty to twenty-five feet long, forming banks over which the sea curled.") + " Then bigger, and bigger.", "▶ Look"),
vHold(vlgD(-14, 0), 12, "Stand at the front of the platform as the Nautilus threads between the bergs.", { room: "vlg_deck" }),
vPuzzle("☁️ Ice blink", "Long before you see the ice-pack, a bright white glow shows in the sky over it. What is it?", ["Ice blink: light thrown up from the ice onto the cloud", "The aurora", "A lighthouse"], 0, ["", "", ""], { yes: "✓ " + Q("English whalers have given it the name of \"ice blink.\"") + " " + Q("However thick the clouds may be, it is always visible, and announces the presence of an ice pack or bank.") }),
vTalk("Conseil", "Conseil is enchanted by the colours.", vC("💎 Colours", "Blue, green, white, every shade of sapphire and emerald where the light goes through. " + Q("Ned Land, who had fished in the Arctic Seas, was familiar with its icebergs; but Conseil and I admired them for the first time.") + "", "▶ Go on"), { room: "vlg_deck" }),
vFind("lens", vlgD(-16, 1.6), "A shard of blue ice", "A piece of ice has broken onto the platform. Pick it up, quickly, before it melts in your hand.", { room: "vlg_deck" }),
vTalk("Ned Land", "The ice closes ahead: a solid wall. Ned says it's the end. Hear him.", vC("🧱 The wall", "'No ship has ever gone farther. Weddell got to 74°. He'll have to turn back.' Nemo, without a word, takes the Nautilus down, under the ice.", "▶ Under it"), { room: "vlg_deck" }),
vPuzzle("🧊 Under the ice", "How can Nemo hope to go on, where every ship has stopped at the wall of ice?", ["Go under it: an iceberg is only one part above water for several below, and there may be open sea beyond", "Break it with the spur", "Climb over it"], 0, ["", "Not that wall: it is hundreds of feet thick.", ""], { yes: "✓ Under the ice-field, in the dark, south; hoping for open water beyond." })
] });
VLG_CH.push({ t: "The South Pole", tune: "largo", keep: ["vlg_flag", "A thread of Nemo's black banner", "🏴"], start: { x: VLG_POLE.x + 4, z: VLG_POLE.z + 20 }, jump: 1, sub: [VLG_POLE.x - 70, VLG_POLE.z + 20, -0.8, Math.PI / 2], intro: "21 March 1868",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: { x: VLG_POLE.x + 2, z: VLG_POLE.z + 8 }, ry: 0, persona: VLG_NEM + " He has brought the Nautilus to open water at the South Pole and waits for the Sun at noon to prove it.", greet: "If at twelve we can see the sun, Professor..." },
{ key: "conseil", name: "Conseil", role: "conseil", at: { x: VLG_POLE.x + 8, z: VLG_POLE.z + 14 }, ry: 0, persona: VLG_CON, greet: "The Pole, master! Or very nearly." }],
steps: [
vRead(),
vNote("🌊 Open sea", "Under the ice, then up: and the Nautilus comes out in open water, with land ahead: rocks and an island. " + Q("\"Are we at the pole?\"") + " says the professor. Nemo does not know yet. " + Q("But the fog did not lift, and at eleven the sun had not yet shown itself.") + "", "▶ Ashore"),
vTalk("Captain Nemo", "Captain Nemo stands on the island with his sextant. Ask him how he will know.", vC("☀️ At noon", "'" + Q("\"If to-morrow, the 21st of March, the disc of the sun, allowing for refraction, is exactly cut by the northern horizon, it will show that I am at the South Pole.\"") + "' At the equinox the Sun goes round the whole sky along the horizon, at the Pole.", "▶ Wait for noon")),
vPuzzle("🧭 Why the 21st of March?", "Why is the 21st of March just the right day to prove you are at the South Pole?", ["At the equinox, from the Pole, the Sun runs round the horizon exactly, half its disc showing all day", "It is Nemo's birthday", "The ice melts that day"], 0, ["", "", ""], { yes: "✓ At the Pole on the equinox the Sun's centre sits on the horizon. After it, the Pole has six months of night." }),
vHold({ x: VLG_POLE.x + 2, z: VLG_POLE.z + 14 }, 14, "Wait with Nemo on the rocks for noon. " + Q("At a quarter to twelve the sun, then seen only by refraction, looked like a golden disc shedding its last rays upon this deserted continent and seas which never man had yet ploughed.") + "", { r: 12 }),
vSpot("Nemo's black flag at the South Pole", "Noon. The half-disc is exactly cut by the horizon. Go to the black flag Nemo plants.", {}),
vNote("🏴 The flag", Q("Saying which, Captain Nemo unfurled a black banner, bearing an \"N\"") + " in gold. " + Q("\"I, Captain Nemo, on this 21st day of March, 1868, have reached the South Pole on the ninetieth degree; and I take possession of this part of the globe, equal to one-sixth of the known continents.\"") + " Then: " + Q("\"Adieu, sun!") + " Disappear, thou radiant orb!'", "▶ Go on"),
vPuzzle("📅 The truth", "In 1868 nobody had been to the South Pole. When did people really first stand there?", ["14 December 1911: Roald Amundsen and his four companions", "1868", "Never"], 0, ["", "Only in the book.", ""], { yes: "✓ Amundsen, by dog-sled, then Scott a month later. The real Pole is on a high plateau of ice nearly three kilometres up: no sea, no island. Verne could not know." }),
vNote("🌊 North again", "Back to the Nautilus; she dives, to go home under the ice.", "▶ Aboard", { done: function () { vAboard()(function () { }); } })
] });
VLG_CH.push({ t: "Accident or Incident?", tune: "toccata", keep: ["vlg_tilt", "A book thrown from the library shelf", "📕"], start: vlgN(-30, 0), jump: 1, intro: "A mountain of ice turns over",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(-26, -1.6), ry: Math.PI / 2, persona: VLG_NEM + " An iceberg has overturned on the Nautilus; she is boxed in by walls of ice.", greet: "An incident, Professor." }],
steps: [
vRead(),
vNote("💥 The shock", "Three in the morning. A violent shock: the professor is thrown from his bed. The Nautilus leans hard over; the furniture slides; the pictures on the salon wall hang crooked.", "▶ To the library"),
vGather("notebook", { room: "nautilus", lx: -30, lz: 2 }, 3, "A book thrown from the shelves", "The books have fallen in the library. Put three back on the shelves.", { room: "nautilus", spread: 2.5, each: "Back on the shelf, though the shelf is not level." }),
vTalk("Captain Nemo", "Captain Nemo comes in, calm, grave. Ask what has happened.", vC("🧊 An incident", Q("\"An enormous block of ice, a whole mountain, has turned over,\"") + " " + Q("\"When icebergs are undermined at their base by warmer water or reiterated shocks their centre of gravity rises, and the whole thing turns over.") + "", "▶ 'And we?'"), { room: "nautilus" }),
vPuzzle("⚖️ Why did it turn?", "An iceberg melts underneath, in the warmer sea. Why does that make it roll over?", ["The bottom gets lighter than the top: its centre of gravity rises, and it tips", "The wind pushes it", "The Moon pulls it"], 0, ["", "", ""], { yes: "✓ Like a stool getting top-heavy: the weight moves up, and over it goes." }),
vSpot("The great salon's windows", "Look through the salon windows.", { room: "nautilus" }),
vNote("🧱 Walls", Q("Thus around the Nautilus, above and below, was an impenetrable wall of ice.") + " " + Q("We were prisoners to the iceberg.") + "", "▶ Go and see", { done: function () { vToIn("vlg_ice", -30, 6, 0, Math.PI / 2)(function () { }); } }),
vHold({ room: "vlg_ice", lx: -28, lz: 6 }, 10, "In the diving dress, out on the ice under the hull. Look round: ice above, below, on every side.", { room: "vlg_ice" })
] });
VLG_CH.push({ t: "Want of Air", tune: "toccata", keep: ["vlg_pick", "A notch from the ice-pick", "⛏️"], start: { room: "vlg_ice", lx: -30, lz: 6 }, jump: 1, intro: "Two days of air; the walls of ice closing",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo_dive", at: { room: "vlg_ice", lx: -20, lz: 0 }, ry: Math.PI / 2, persona: VLG_NEM + " Trapped under the ice with only two days of air, he directs the crew cutting a trench in the ice floor.", greet: "(He points at the line marked on the ice.)" },
{ key: "ned", name: "Ned Land", role: "divepick", at: { room: "vlg_ice", lx: -10, lz: -8 }, ry: 0, persona: VLG_NED + " He is cutting ice with a pickaxe as hard as any man aboard.", greet: "(He swings his pick without stopping.)" },
{ key: "d1", name: "A seaman of the Nautilus", role: "divepick", at: { room: "vlg_ice", lx: 10, lz: 8 }, ry: Math.PI, persona: VLG_CREW, greet: "(He is cutting the ice.)" }],
steps: [
vRead(),
vNote("💨 Two days", Q("(This puzzling person had the air of a mathematical professor lecturing to his pupils.) \"The first is to be crushed; the second is to die of suffocation.") + " And there is air for two days. " + Q("I am going to run the Nautilus aground on the lower bank, and my men will attack the iceberg on the side that is least thick.\"") + "", "▶ Take a pick"),
vTalk("Ned Land", "Ned is already cutting. Join him.", vC("⛏️ Ned", Q("he continued, \"that, being as handy with the pickaxe as with the harpoon, if I can be useful to the Captain, he can command my services.\"") + "", "▶ Cut")),
vAim("Cut the trench: strike each block of ice on the marked line (face it and press the button).", function (f) {
var I = VRN_IN.vlg_ice;
vlgAim({ targets: I.blocks.map(function (b) { return { g: b.g, r: 2.4 }; }), need: I.blocks.length, label: "⛏️ Strike the ice", range: 9, tol: 0.5, tone: 300,
msg: "⛏️ <b>Cut the trench.</b> Fourteen blocks of ice along the line under the hull. Go to each, face it, strike.", each: function (n) { return "⛏️ " + n + " of " + I.blocks.length + " cut. The air in your reservoir hisses on."; },
onHit: function (T) { T.g.visible = false; }, done: function () { f.aim = 1; setStatus("⛏️ The trench is cut, the whole length of her."); } });
}, { room: "vlg_ice" }),
vNote("🥶 The water freezes", Q("The air had not been renewed for forty-eight hours, and its vivifying qualities were considerably enfeebled.") + " And worse: the walls are closing, the water round the Nautilus is freezing. Nemo has an idea: boiling water.", "▶ The pumps"),
vPuzzle("♨️ Boiling water", "Why will pumping boiling water out of the Nautilus help?", ["It keeps the sea round her from freezing solid", "It melts the whole iceberg", "It warms the crew"], 0, ["", "There's far too much ice for that.", ""], { yes: "✓ The batteries heat sea-water in the coils, and the pumps throw it out boiling all round the hull: the sea stays liquid a little longer." }),
vHold({ room: "vlg_ice", lx: -8, lz: 0 }, 10, "Stand by the hull while the boiling jets pour out, and the thermometer creeps up. Breathe slowly.", { room: "vlg_ice", on: function () { var I = VRN_IN.vlg_ice; if (I && I.jets)
I.jets.forEach(function (j) { j.material.opacity = 0.5; }); } }),
vNote("😮‍💨 The last air", Q("When I returned on board, I was nearly suffocated by the carbonic acid with which the air was filled—ah!") + " Ned and Conseil give the professor the last of the air in their own reservoirs. Then Nemo throws the Nautilus with all her weight on the thinned ice; it cracks; she breaks through, and rushes north under the ice towards the open sea.", "▶ Air!"),
vSpot("The diving hatch of the Nautilus", "Back aboard.", { room: "vlg_ice" })
] });
VLG_CH.push({ t: "From Cape Horn to the Amazon", tune: "morning", scene: [], keep: ["vlg_torpedo", "A shock from the torpedo-fish", "⚡"], start: vlgD(-4, 0), jump: 1, intro: "Air; the Amazon; Conseil and the electric fish",
cast: [{ key: "conseil", name: "Conseil", role: "conseil", at: vlgD(-10, 1), ry: Math.PI / 2, persona: VLG_CON + " He grabbed an electric torpedo-fish with both hands and is still tingling.", greet: "Ah, master, how delightful this oxygen is!" },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(6, -1), ry: -Math.PI / 2, persona: VLG_NED + " He is fishing from the platform and catches everything.", greet: "Fish for dinner, Professor, real fishing!" }],
steps: [
vRead(),
vTalk("Conseil", "Up on the platform, in the open air at last. Conseil is breathing it in.", vC("💨 Air", Q("said Conseil, \"how delightful this oxygen is!") + " Let master breathe at his ease. There is enough for everybody.' " + Q("Ned and Conseil had prolonged my life during the last hours of this long agony.") + "", "▶ Go on"), { room: "vlg_deck" }),
vPuzzle("🌎 The Amazon", Q("But on the 11th of April it rose suddenly, and land appeared at the mouth of the Amazon River, a vast estuary, the embouchure of which is so considerable that it freshens the sea-water for the distance of several leagues.") + " How could you tell, far out at sea, that the Amazon is near?", ["The sea water turns fresh and brown", "You hear it", "The fish are bigger"], 0, ["", "", ""], { yes: "✓ The greatest river in the world pushes fresh water out into the Atlantic for leagues." }),
vGather("seed", vlgD(8, -1.4), 4, "A fish of Ned's catch", "Ned is hauling in fish as fast as he can drop his line. Take four of his catch down to the galley.", { room: "vlg_deck", spread: 1.6, each: "Ned grins." }),
vTalk("Conseil", "Conseil grabbed a flat round fish that Ned caught, and something happened. Ask him.", vC("⚡ The torpedo", Q("But Conseil, not wishing to let the fish go, rushed to it, and, before I could prevent him, had seized it with both hands.") + " He goes stiff, his legs in the air, and cries out: a torpedo, an electric ray, has given him a shock.", "▶ Go on"), { room: "vlg_deck" }),
vPuzzle("⚡ The torpedo-fish", "How does the torpedo-fish give its shock?", ["It has organs like batteries, made of muscle, that make electricity", "It bites", "It has poison spines"], 0, ["", "", ""], { yes: "✓ Electric organs, packed with stacks of cells like a battery's: enough to knock down a man. Conseil, when he can, classifies it." }),
vHold(vlgD(-12, 0), 8, "Look out at the brown water of the Amazon running into the blue.", { room: "vlg_deck" })
] });
VLG_CH.push({ t: "The Poulps", tune: "toccata", scene: ["squid"], keep: ["vlg_beak", "A squid's beak", "🦑"], start: vlgD(-2, 0), jump: 1, intro: "The fight on the platform",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgD(-10, 0.8), ry: Math.PI / 2, persona: VLG_NEM + " Giant squid have stopped the Nautilus's screw; he leads his men up on the platform with hatchets.", greet: "We shall attack them with the hatchet." },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(4, -0.8), ry: -Math.PI / 2, persona: VLG_NED + " He is fighting the squid with his harpoon beside Nemo.", greet: "Let me at them!" },
{ key: "c1", name: "A seaman with a hatchet", role: "crew", at: vlgD(-4, 1), ry: Math.PI / 2, persona: VLG_CREW, greet: "(He grips his hatchet.)" }],
steps: [
vRead(),
vNote("🦑 The rock", Q("I said, \"these are proper caverns for poulps, and I should not be astonished to see some of these monsters.\"") + " " + Q("The rock was a poulp.") + " Huge ones, seven of them, gripping the hull; the Nautilus stops dead.", "▶ Up on deck"),
vTalk("Captain Nemo", "Captain Nemo has the hatchets brought. Go to him.", vC("🪓 Hatchets", "'We shall rise to the surface and fight them.' " + Q("There, about ten men with boarding-hatchets were ready for the attack.") + " " + Q("Conseil and I took two hatchets; Ned Land seized a harpoon.") + "", "▶ Open the hatch"), { room: "vlg_deck" }),
vAim("The arms come over the rail. Face each one and strike with your hatchet.", function (f) {
var D = VRN_IN.vlg_deck;
vlgAim({ targets: D.arms.map(function (a) { return { g: a, r: 2 }; }), need: D.arms.length, label: "🪓 Strike", range: 12, tol: 0.45, tone: 150,
msg: "🦑 <b>Arms over the rail!</b> Six of them. Face each and strike.", each: function (n) { return "🪓 The arm lets go and sinks. " + n + " of 6."; }, onHit: function (T) { T.g.visible = false; },
done: function () { f.aim = 1; setStatus("🦑 The last of them lets go; the squid sink back into the dark."); } });
}, { room: "vlg_deck" }),
vNote("💔 One of the crew", vlgA(Q("The unhappy man, seized by the tentacle and fixed to the suckers, was balanced in the air at the caprice of this enormous trunk.") + " " + Q("These words, spoken in French, startled me!") + " A Frenchman, among Nemo's crew; and before anyone can reach him, he is gone. " + Q("Captain Nemo, covered with blood, nearly exhausted, gazed upon the sea that had swallowed up one of his companions, and great tears gathered in his eyes.") + "", "One of the crew is caught by an arm and carried off before anyone can reach him; as he goes he cries out for help in French. A Frenchman, among Nemo's men. Nemo looks long at the sea that has taken him, and great tears gather in his eyes."), "▶ Go on", { done: function () { var D = VRN_IN.vlg_deck; if (D && D.arms)
D.arms.forEach(function (a) { a.visible = true; }); } }),
vPuzzle("🦑 How big?", "The poulps of the book are huge. Real giant squid (Architeuthis) live in the deep sea of every ocean. About how long do they grow?", ["About 1 metre", "About 12 metres", "About 100 metres"], 1, ["", "", "That is the old stories, like Pontoppidan's."], { yes: "✓ About twelve metres with their long arms. The first photographs of a live one were taken in 2004." }),
vFind("stone", vlgD(2, 1.6), "A squid's beak", "One of the beaks lies on the platform, hard as horn. Pick it up.", { room: "vlg_deck" }),
vHold(vlgD(-10, 0), 8, "Stand with Nemo a moment at the rail.", { room: "vlg_deck", done: function () { vlgScene([]); } })
] });
VLG_CH.push({ t: "The Gulf Stream", tune: "toccata", scene: ["storm"], keep: ["vlg_storm", "A storm-glass's crystals", "⛈️"], start: vlgD(-4, 0), jump: 1, intro: "The great current, and a hurricane",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgD(-14, 0), ry: Math.PI / 2, persona: VLG_NEM + " In the hurricane he stays on the platform, tied by a rope round his waist, watching the storm as if he envied it.", greet: "(He does not hear you over the storm.)" },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgC(-17, -6), ry: 0, persona: VLG_NED + " Off the coast of America, near Long Island, he tells Aronnax he will escape or die, and asks him to speak to Nemo.", greet: "I'll throw myself into the sea before I stay. Speak to him, Professor." }],
steps: [
vRead(),
vNote("🌊 The Gulf Stream", Q("I mean the Gulf Stream.") + " A river in the ocean, warm and blue, running from the Gulf of Mexico up the coast of America and across to Europe. " + Q("The width of the Gulf Stream there is seventy-five miles, and its depth 210 yards.") + "", "▶ Go on"),
vPuzzle("🌡️ Why is Europe warm?", "Western Europe is far warmer in winter than Labrador, at the same latitude. Why?", ["The Gulf Stream carries warm water from the tropics across the Atlantic", "Europe is nearer the Sun", "Volcanoes"], 0, ["", "", ""], { yes: "✓ The great current brings the tropics' warmth north-east, all the way to Norway." }),
vTalk("Ned Land", "Ned is in his cabin. He looks ill. Hear him.", vC("🗝️ Ned", "'We're off New York, Professor. Long Island. I won't stay another month. Speak to him. Ask him if he means to keep us for ever.' The professor goes to Nemo's room. Nemo does not even look up: 'Never.' " + "", "▶ The storm"), { room: "vlg_cabins" }),
vNote("⛈️ The hurricane", Q("Symptoms of a hurricane became manifest.") + " " + Q("The birds disappeared with the exception of the petrels, those friends of the storm.") + " Nemo does not dive. He stays on the surface, and has himself tied to the platform by a rope round his waist.", "▶ Up on deck"),
vHold(vlgD(-8, 0), 14, "Hold on to the rail of the platform with Nemo, in the dark of the storm, the sea heaving.", { room: "vlg_deck" }),
vTalk("Captain Nemo", "Nemo stands tied to the platform, face to the storm. Look at him.", vC("⚡ The storm", Q("I could not bear the brightness of it; while the captain, looking at it, seemed to envy the spirit of the tempest.") + " " + Q("One would have thought that Captain Nemo was courting a death worthy of himself, a death by lightning.") + "", "▶ Below"), { room: "vlg_deck" }),
vSpot("The hatch", "Crawl to the hatch and get below.", { room: "vlg_deck", done: function () { vlgScene([]); } })
] });
VLG_CH.push({ t: "From Latitude 47° 24' to Longitude 17° 28'", tune: "funeral", keep: ["vlg_vengeur", "A splinter of the Vengeur", "⚓"], start: vlgN(-10, 0), jump: 1, intro: "The wreck of a ship of the Republic; a warship coming",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgN(-8, 2), ry: -Math.PI / 2, persona: VLG_NEM + " He has brought the Nautilus to the wreck of the French ship Vengeur, sunk in 1794 rather than surrender, and speaks of it with deep emotion.", greet: "Look, Professor. The Vengeur." },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(6, -1), ry: -Math.PI / 2, persona: VLG_NED + " A warship is in sight. He thinks it may be their rescue.", greet: "A ship of war, Professor, steaming right at us!" }],
steps: [
vRead(),
vSpot("The great salon's windows", "Nemo calls you to the salon windows. A wreck, on the bottom.", { room: "nautilus" }),
vTalk("Captain Nemo", "Ask him what ship it was.", vC("⚓ The Vengeur", Q("In 1794, the French Republic changed its name.") + " This ship, the Vengeur, fought the English fleet till she had lost her three masts; and rather than surrender, " + Q("preferred sinking with its 356 sailors to surrendering; and, nailing its colours to the poop, disappeared under the waves to the cry of `Long live the Republic!'\"") + " He says 'the Avenger' as if it were his own name.", "▶ Go on"), { room: "nautilus" }),
vPuzzle("❓ The Avenger", "Nemo calls the ship 'the Avenger' with strange feeling. What is the professor beginning to understand?", ["That Nemo is not just a scientist, but a man with a great wrong to avenge", "That Nemo is French", "That Nemo built the Vengeur"], 0, ["", "He never says his country.", ""], { yes: "✓ " + Q("It was no common misanthropy which had shut Captain Nemo and his companions within the Nautilus, but a hatred, either monstrous or sublime, which time could never weaken.") + " " + Q("Did this hatred still seek for vengeance?") }),
vGather("wood", { room: "nautilus", lx: -14, lz: -2 }, 2, "A splinter of the Vengeur's timbers", "Nemo's men brought up two splinters of the old ship long ago. They are on the window-ledge.", { room: "nautilus", spread: 1.4, each: "Old oak, black from the sea." }),
vSpot("The iron stair to the platform", "A boom: a gun, far off. Up to the platform.", { room: "vlg_cabins" }),
vTalk("Ned Land", "Ned is on the platform. A ship is coming.", vC("🚢 A warship", Q("\"What is that ship, Ned?\"") + " " + Q("Soon the Canadian informed me that she was a large, armoured, two-decker ram.") + " No flag. She is firing.", "▶ Look"), { room: "vlg_deck", on: function () { vlgScene(["warship"]); } }),
vHold(vlgD(-14, 0), 10, "Watch the ship coming on, smoke pouring from her funnels.", { room: "vlg_deck" })
] });
VLG_CH.push({ t: "A Hecatomb", tune: "funeral", scene: ["warship"], keep: ["vlg_portrait", "The memory of a portrait", "🖼️"], start: vlgD(-4, 0), jump: 1, intro: "The warship; the spur; the portrait",
cast: [{ key: "nemo", name: "Captain Nemo", role: "nemo", at: vlgD(-15, 0), ry: -Math.PI / 2, persona: VLG_NEM + " A warship of the nation that wronged him is firing on the Nautilus. He hoists his black flag and means to sink her. Cold, pale, implacable.", greet: "I am the oppressed, and there is the oppressor!" },
{ key: "ned", name: "Ned Land", role: "ned", at: vlgD(6, -1), ry: -Math.PI / 2, persona: VLG_NED, greet: "Signal them! They'll save us!" }],
steps: [
vRead(),
vTalk("Captain Nemo", "Captain Nemo stands at the front of the platform. Go to him.", vC("🏴 The black flag", Q("And on the fore part of the platform Captain Nemo unfurled a black flag, similar to the one he had placed at the South Pole.") + " 'Professor, go below. I am the law, and I am the judge! I am the oppressed, and there is the oppressor! Through him I have lost all that I loved. Go below.'", "▶ Below"), { room: "vlg_deck" }),
vSpot("The hatch", "Go below, as he says.", { room: "vlg_deck" }),
vNote("🔒 Shut in", Q("We all passed into the library; but the moment I pushed the door opening on to the central staircase, I heard the upper panel close sharply.") + " " + Q("We were again imprisoned, unwilling witnesses of the dreadful drama that was preparing.") + "", "▶ Go on", { done: function () { var J = VRN_IN.nautilus; vrnInBuild(J); vrnMove(J.x - 12, J.z, Math.PI / 2, null, 0); vlgScene([]); } }),
vNote("💥 The spur", vlgA(Q("I felt the penetrating power of the steel spur.") + " The Nautilus goes through the warship like a needle through sailcloth. Through the salon window, the professor sees her sink, her decks crowded, men climbing the rigging as the water rises. " + Q("Then the unfortunate vessel sank more rapidly.") + " Nemo watches it all through the window, to the end.", "The Nautilus drives her steel spur into the warship's side. Through the salon window the professor sees the great ship go down into the deep. Nemo watches it all, to the end, without a word. The professor turns away; he cannot look."), "▶ Go on"),
vSpot("The great salon's windows", "Stand at the window where the warship went down.", { room: "nautilus" }),
vGo(vlgC(10, -6), "Nemo has gone to his room. Follow him down, quietly.", { room: "vlg_cabins", r: 5 }),
vSpot("The portraits on Nemo's wall", "Look at the wall of his room.", { room: "vlg_cabins" }),
vNote("🖼️ A woman and two children", Q("On the end wall beneath his heroes, I saw the portrait of a woman, still young, and two little children.") + " Captain Nemo looks at them a moment, stretches out his arms towards them, and, kneeling, bursts into deep sobs.", "▶ Go out quietly")
] });
VLG_CH.push({ t: "The Last Words of Captain Nemo", tune: "toccata", keep: ["vlg_organ", "A note of Nemo's last music", "🎹"], start: vlgC(-17, -6), jump: 1, intro: "The organ at night; the boat; the Maelstrom",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: vlgC(-19, -7), ry: 0.4, persona: VLG_NED + " Tonight, off the coast of Norway, he will escape in the Nautilus's boat, whatever the weather.", greet: "Tonight, Professor. Twenty miles to the coast. I've the key to the boat." },
{ key: "conseil", name: "Conseil", role: "conseil", at: vlgC(-15, -7), ry: -0.4, persona: VLG_CON, greet: "Master and I are ready." }],
steps: [
vRead(),
vTalk("Ned Land", "Ned has made up his mind. Hear his plan.", vC("🗝️ Tonight", Q("\"The sea is bad, the wind violent, but twenty miles in that light boat of the Nautilus does not frighten me.") + " " + Q("Come to the boat; Conseil and I will wait for you.\"") + "", "▶ Wait for night"), { room: "vlg_cabins" }),
vHold(vlgC(-27, -6), 12, "In your cabin, wait for the hour. The Nautilus is silent.", { room: "vlg_cabins" }),
vNote("🎹 The organ", Q("At that moment I heard the distant strains of the organ, a sad harmony to an undefinable chant, the wail of a soul longing to break these earthly bonds.") + " To reach the boat, the professor must pass through the salon, where Nemo is.", "▶ Through the salon"),
vGo(vlgN(-6, 1), "Go up to the salon, very quietly. Nemo is at the organ in the dark.", { room: "nautilus", r: 5 }),
vNote("🙏 The last words", "Nemo rises from the organ and comes towards the professor, not seeing him, his face wet with tears. And the professor hears him murmur these words, the last he will ever hear from him: " + Q("\"Almighty God!") + " " + Q("enough!") + " " + Q("enough!\"") + "", "▶ To the boat"),
vSpot("The stair down to the cabins", "Down to the passage, quickly.", { room: "nautilus" }),
vSpot("The ladder to the dinghy", "Up the ladder into the boat, where Ned and Conseil are waiting.", { room: "vlg_cabins" }),
vNote("🌀 The Maelstrom", Q("The orifice in the plates of the Nautilus was first closed, and fastened down by means of a false key, with which Ned Land had provided himself; the opening in the boat was also closed.") + " Then voices, below, a word shouted again and again: " + Q("\"The maelstrom!") + "' The great whirlpool off Norway. The bolts give way; the boat is torn loose, flung out like a stone from a sling.", "▶ Hold on"),
vSailStep("The Maelstrom: hold on (the boat is carried round and round).", [{ x: VLG_MAEL.x - 160, z: VLG_MAEL.z - 60, y: 2 }, { x: VLG_MAEL.x - 60, z: VLG_MAEL.z - 130, y: 0, say: "🌀 Round the rim of the whirlpool, faster and faster." }, { x: VLG_MAEL.x + 90, z: VLG_MAEL.z - 90, y: -1 }, { x: VLG_MAEL.x + 110, z: VLG_MAEL.z + 60, y: -3, say: "🌀 The professor's head strikes an iron rib of the boat..." }, { x: VLG_MAEL.x - 30, z: VLG_MAEL.z + 90, y: -5 }], "🌀 <b>The Maelstrom.</b>", { stay: 1 })
] });
VLG_CH.push({ t: "Conclusion", tune: "morning", keep: ["vlg_end", "Twenty thousand leagues under the sea", "📘"], start: { room: "vlg_hut", lx: -10, lz: -3 }, jump: 1, intro: "A fisherman's hut in the Lofoten Isles",
cast: [{ key: "ned", name: "Ned Land", role: "ned", at: { room: "vlg_hut", lx: -6, lz: -1 }, ry: -Math.PI / 2, persona: VLG_NED + " He woke safe in a fisherman's hut in the Lofoten Isles. Free at last, he is glad, and a little sad.", greet: "We're free, Professor. Free! Though I'd not have wished him at the bottom of the Maelstrom." },
{ key: "conseil", name: "Conseil", role: "conseil", at: { room: "vlg_hut", lx: -4, lz: -6 }, ry: -Math.PI / 2, persona: VLG_CON, greet: "Master is awake! Master's two companions are safe and sound." },
{ key: "fisher", name: "A fisherman of the Lofoten Isles", role: "fisher", at: { room: "vlg_hut", lx: 6, lz: -6 }, ry: Math.PI * 0.8, persona: "A Norwegian fisherman of the Lofoten Isles, 1868, who found three half-drowned men in a boat after the Maelstrom and took them in. Kind, plain, speaks little.", greet: "You are lucky men. Nobody comes out of the Maelstrom." }],
steps: [
vRead(),
vNote("🏠 Awake", Q("But when I returned to consciousness, I was lying in a fisherman's hut, on the Loffoden Isles.") + " Ned and Conseil are there, safe and sound, holding his hands.", "▶ Go on"),
vTalk("Conseil", "Conseil is at the bedside.", vC("🙂 Conseil", "'Master is awake. Master's two companions are safe and sound, and so is master. That is all one could ask.'", "▶ Go on"), { room: "vlg_hut" }),
vTalk("A fisherman of the Lofoten Isles", "Thank the fisherman who took you in.", vC("🎣 The fisherman", "'We found your boat on the shore after the tide turned. Three men in it, half dead. Nobody comes out of the Maelstrom.' He will take them over to the mainland when the steamer comes, in a fortnight, for Trondheim, and from there to France.", "▶ Go on"), { room: "vlg_hut" }),
vTalk("Ned Land", "Ned is by the window, looking at the sea.", vC("🌊 Ned", "'Free. And yet... I'd not wish him at the bottom of that.' He says nothing for a while. Then: 'He was a hard man, Professor. But he was a great one.'", "▶ Go on"), { room: "vlg_hut" }),
vSpot("The window over the sea", "Look out of the window at the grey sea.", { room: "vlg_hut" }),
vNote("❓ Does he live?", Q("What I now affirm is, that I have a right to speak of these seas, under which, in less than ten months, I have crossed 20,000 leagues in that submarine tour of the world, which has revealed so many wonders.") + " " + Q("Does Captain Nemo still live?") + " " + Q("I hope so.") + " " + Q("If it be so—if Captain Nemo still inhabits the ocean, his adopted country, may hatred be appeased in that savage heart!") + "", "▶ The last words"),
vPuzzle("📏 Twenty thousand leagues", "The title: twenty thousand leagues under the sea. A league is about 4 kilometres. How far did they travel?", ["About 80,000 km, twice round the Earth", "About 20,000 km", "As deep as twenty thousand leagues"], 0, ["", "That would be one league a kilometre.", "The title is the distance travelled, not the depth (the Earth is only about 1,600 leagues through)."], { yes: "✓ About eighty thousand kilometres: twice round the world, under the sea, in ten months." }),
vNote("📘 Who can find it out?", Q("And to the question asked by Ecclesiastes three thousand years ago, \"That which is far off and exceeding deep, who can find it out?\"") + " two men alone of all now living have the right to give an answer: " + Q("CAPTAIN NEMO AND MYSELF.") + "", "▶ Close the book"),
vSpot("The door of the hut", "Go out of the hut. The sea is calm.", { room: "vlg_hut" })
] });
VBK_BOOKS.leagues.finish = function (S) { return __ZC(485, 21, this, arguments, new.target); };
var VLG_PIER = { x: 745, z: 166, y: 3 };
(function () {
if (typeof vrnHbDock === "function") {
var d0 = vrnHbDock;
vrnHbDock = function (G) { var r = d0.apply(this, arguments); try {
vlgPier(G);
}
catch (e) {
if (window.console)
console.warn("[vlg] pier", e);
} return r; };
}
if (typeof vrnDeepPlaces === "function") {
var p0 = vrnDeepPlaces;
vrnDeepPlaces = function (G) { var r = p0.apply(this, arguments); try {
vlgDeepExtras(G);
}
catch (e) {
if (window.console)
console.warn("[vlg] deep", e);
} return r; };
}
var N = typeof VRN_IN !== "undefined" && VRN_IN.nautilus;
if (N) {
var b0 = N.build;
N.build = function (grp, I) { b0.apply(this, arguments); try {
vlgNautilusMore(grp, I);
}
catch (e) {
if (window.console)
console.warn("[vlg] nautilus", e);
} };
}
if (typeof VBK_DOORS !== "undefined") {
VBK_DOORS.vlg_lincoln = "The Abraham Lincoln, at Brooklyn pier";
VBK_DOORS.vlg_cabins = "The Nautilus, at her mooring";
}
})();
function vlgPier(G) { return __ZC(485, 22, this, arguments, new.target); }
function vlgNautilusMore(grp, I) { return __ZC(485, 23, this, arguments, new.target); }
(function () {
var W = typeof WORLDS !== "undefined" && WORLDS[VRN_KEY];
if (!W)
return;
var t0 = W.tick, l0 = W.leave;
W.tick = function (dt) { var r = t0.apply(this, arguments); try {
vlgTick(dt);
}
catch (e) {
if (window.console)
console.warn("[vlg] tick", e);
} return r; };
W.leave = function () { try {
vlgSailEnd(true);
vlgAimEnd(true);
}
catch (e) { } return l0.apply(this, arguments); };
})();
function vlgTick(dt) { return __ZC(485, 24, this, arguments, new.target); }
(function () {
if (typeof vbkChapterBegin !== "function")
return;
var c0 = vbkChapterBegin;
vbkChapterBegin = function (place) {
var C = VBK_CH[vbkS().ch];
if (VBK_BK === "leagues" && C) {
try {
var D = VRN_IN.vlg_deck;
if (D && !D.built && C.scene && C.scene.length)
vrnInBuild(D);
vlgScene(C.scene || []);
vlgNight(!!C.night);
}
catch (e) {
if (window.console)
console.warn("[vlg] scene", e);
}
}
var r = c0.apply(this, arguments);
if (VBK_BK === "leagues" && C) {
try {
vlgBeastsClear();
vlgDiveScene(C, place);
}
catch (e) {
if (window.console)
console.warn("[vlg] dive", e);
}
}
return r;
};
})();
function vlgNight(on) { var L = VRN_IN.vlg_lincoln; if (on && L && !L.built)
vrnInBuild(L); if (L && L.built && L.night) {
L.night.visible = on;
if (L.night.userData.stars)
L.night.userData.stars.visible = on;
if (L.glow)
L.glow.visible = on;
} }
Object.assign(VBK_LINKS, { nautilus: { vlg_cabins: "The stair down to the cabins", vlg_deck: "The stair down to the cabins" },
vlg_cabins: { vlg_deck: "The iron stair to the platform", "*": "The ladder to the salon" }, vlg_deck: { "*": "The hatch" } });
function vlgDiveScene(C, place) { return __ZC(485, 25, this, arguments, new.target); }
function vlgQuay(G) { return __ZC(485, 26, this, arguments, new.target); }
(function () {
if (typeof vlgPier !== "function")
return;
var f = vlgPier;
vlgPier = function (G) { var r = f.apply(this, arguments); try {
vlgQuay(G);
}
catch (e) {
if (window.console)
console.warn("[vlg] quay", e);
} return r; };
})();
