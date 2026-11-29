/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
var VFW_Q = [];
function QF(s) { VFW_Q.push(s); return "<i>“" + s + "”</i>"; }
var VFW_CH = [];
var VFW = { t: 0 };
VBK_BOOKS.weeks = { k: "weeks", title: "Five Weeks in a Balloon", icon: "🎈", store: "vweeks", text: "data/verne-weeks/five-weeks.json", ch: VFW_CH, away: 1,
by: "Jules Verne · Five Weeks in a Balloon (1863), the English translation of Project Gutenberg #3526, the whole book",
blurb: "London, January 1862: Dr Samuel Fergusson tells the Royal Geographical Society he will cross Africa from Zanzibar to the Senegal in a balloon, and find the sources of the Nile on the way. His friend Dick Kennedy, the best shot in Scotland, comes to stop him and goes with him; his servant Joe would go to the Moon with him. Five weeks over the lakes, the jungle, the desert and the great rivers, in the Victoria, a balloon that rises and sinks without losing a grain of ballast.",
begin: "Dr Fergusson's map of Africa, in the Geographical Society (the harbour)",
finish: function (S) { vfwFinish(S); } };
function vfwA(adult, young) { return function () { return vlgAdult() ? adult : young; }; }
function vfwOn() { return VBK_BK === "weeks"; }
var VFW_FE = "You are Dr Samuel Fergusson (Ferguson in some translations), of Jules Verne's Five Weeks in a Balloon (1863) (the book only, never any film): about forty, an English doctor, traveller and man of science, son of a naval captain; calm, exact, never boastful, a fatalist who says 'it is my route that follows me'. You have invented a way to rise and sink in a balloon by heating the gas, without losing ballast or gas, and you mean to cross Africa from Zanzibar to the Senegal in the Victoria, linking the explorations of Burton, Speke and Barth. You are kind, brave and brilliant, and love your two companions.";
var VFW_KE = "You are Dick Kennedy, of Jules Verne's Five Weeks in a Balloon (1863) (the book only, never any film): a Scotchman of Leith, open, resolute and headstrong, the finest shot in Scotland, Samuel Fergusson's oldest friend. You came to London to stop his mad balloon voyage, and ended by going with him; you grumble, you worry, you keep the rifles clean and you would die for either of your companions.";
var VFW_JO = "You are Joe, Dr Fergusson's servant, of Jules Verne's Five Weeks in a Balloon (1863) (the book only, never any film): an excellent fellow of perfect good humour and boundless faith in your master, with eyes so sharp you can see the moons of Jupiter, an acrobat's agility and a cook's talents. You'd go with the doctor wherever he pleases, to the Moon itself. You talk a great deal and laugh at danger.";
var VFW_MI = "You are the young French missionary of Jules Verne's Five Weeks in a Balloon (1863) (the book only): a Lazarist priest from Brittany, about thirty, who went alone into the heart of Africa to teach and to help, and was held captive by people who did not want him there. You are near death, gentle, grateful, full of faith, and you speak little and simply.";
var VFW_PF = { key: "fer", name: "Dr Samuel Fergusson", role: "fergusson", persona: VFW_FE, greet: "It is my route that follows me. Shall we look at the map?" };
var VFW_PK = { key: "ken", name: "Dick Kennedy", role: "kennedy", persona: VFW_KE, greet: "Madness, Samuel. Utter madness. When do we start?" };
var VFW_PJ = { key: "joe", name: "Joe", role: "joe", persona: VFW_JO, greet: "Wherever the doctor goes, I go!" };
function vfwCast(base, at, ry, extra) { return Object.assign({}, base, { at: at, ry: ry || 0 }, extra || {}); }
function vfwThree(p, dx, dz, leave) {
var L = [VFW_PF, VFW_PK, VFW_PJ].filter(function (c) { return !leave || leave.indexOf(c.key) < 0; });
return L.map(function (c, i) { var a = i / L.length * Math.PI * 2 + 0.4; return vfwCast(c, vfwAt(p, (dx || 0) + Math.cos(a) * 3.5, (dz || 0) + Math.sin(a) * 3.5), -a + Math.PI / 2); });
}
var VFW_SKIN = [0x5A3A28, 0x6A4430, 0x4A3020, 0x7A5038, 0x3E281C];
function vfwLocal(key, name, at, role, sex, o) { var R = wRand(name.length * 31 + key.length); return Object.assign({ key: key, name: name, at: at, role: role, sex: sex || "m", look: { skin: VFW_SKIN[Math.floor(R() * VFW_SKIN.length)], hair: 0x141414 } }, o || {}); }
var VFW_P = {
zanz: { x: 11270, z: 296, n: "The town of Zanzibar" }, koum: { x: 11330, z: 362, n: "The island of Koumbeni" },
mrima: { x: 10880, z: 340, n: "The Mrima coast" }, uzar: { x: 10600, z: 420, n: "Uzaramo, under the nopal" }, rubeho: { x: 10150, z: 500, n: "The slopes of the Rubeho" },
gum: { x: 9900, z: 350, n: "The forest of gum-trees" }, kazeh: { x: 9600, z: 150, n: "Kazeh" }, moonft: { x: 9300, z: 1150, n: "Below the Mountains of the Moon" },
karag: { x: 9000, z: 600, n: "The Karagwah" }, isle: { x: 8800, z: -60, n: "The island in the great lake" }, benga: { x: 8612, z: -850, n: "The island of Benga, where the Nile leaves the lake" },
tremb: { x: 8420, z: -1500, n: "The trembling mountain" }, battle: { x: 8200, z: -900, n: "The field of battle" }, mission: { x: 7950, z: -700, n: "The village of the missionary" },
volc: { x: 7800, z: -420, n: "The volcano" }, gold: { x: 7700, z: -1100, n: "The gold mountain" }, desert: { x: 7600, z: -2300, n: "The desert" },
well: { x: 7500, z: -2500, n: "The dry well" }, oasis: { x: 7300, z: -2620, n: "The oasis" }, adam: { x: 7300, z: 600, n: "Adamova" }, mendif: { x: 7100, z: -300, n: "Mount Mendif" },
kernak: { x: 7400, z: -1500, n: "Kernak, capital of Loggoum" }, chad: { x: 7330, z: -1720, n: "The shore of Lake Chad" }, biddi: { x: 7050, z: -1950, n: "The island of the Biddiomahs" },
marsh: { x: 6950, z: -1700, n: "The swamp by the lake" }, lari: { x: 7350, z: -2250, n: "Lari" }, sand: { x: 7000, z: -2650, n: "The buried caravan" },
arabs: { x: 6850, z: -2300, n: "The plain of the Arabs" }, aghad: { x: 6900, z: -2850, n: "Near Aghades" }, niger: { x: 6600, z: -900, n: "The Niger at Goa" },
timb: { x: 6450, z: -1220, n: "Timbuktu" }, jenne: { x: 6200, z: -120, n: "Jenne" }, sego: { x: 6100, z: 480, n: "Sego" }, seneg: { x: 5920, z: 300, n: "The approaches of the Senegal" },
talab: { x: 5800, z: 340, n: "The country of the Talabas" }, gouina: { x: 5730, z: 330, n: "The falls of Gouina" }, medina: { x: 5520, z: 420, n: "The French post of Medina" }
};
function vfwAt(k, dx, dz) { var p = VFW_P[k]; return { x: p.x + (dx || 0), z: p.z + (dz || 0) }; }
function vfwIn(key, lx, lz) { return { room: key, lx: lx, lz: lz }; }
function vfwY(x, z) { var I = VFW.isles || []; for (var i = 0; i < I.length; i++)
if (Math.hypot(x - I[i].x, z - I[i].z) < I[i].r)
return I[i].y; return vrnLand(x, z); }
function vfwGoIn(key, lx, lz, yaw, h, msg) {
return { k: "until", h: h, at: null, on: function (f) { f.vgo = 0; setTimeout(function () { var I = VRN_IN[key]; if (!I)
return; vrnInBuild(I); vrnMove(I.x + lx, I.z + lz, yaw || 0, msg || null, 0, { fn: function () { f.vgo = 1; vbkSave(); } }); }, 1200); },
test: function (f) { var I = VRN_IN[key]; return !!f.vgo && !!I && VRN.insideOf === I; }, sim: function (f) { f.vgo = 1; var I = VRN_IN[key]; vrnInBuild(I); vrnMove(I.x + lx, I.z + lz, yaw || 0, null, 0); } };
}
function vfwGoLand(k, dx, dz, yaw, h, msg) {
var p = vfwAt(k, dx, dz);
return { k: "until", h: h, at: null, on: function (f) { f.vgl = 0; setTimeout(function () { vrnMove(p.x, p.z, yaw || 0, msg || null, vfwY(p.x, p.z), { fn: function () { f.vgl = 1; vbkSave(); } }); }, 1200); },
test: function (f) { return !!f.vgl && !VRN.insideOf; }, sim: function (f) { f.vgl = 1; vrnMove(p.x, p.z, yaw || 0, null, vfwY(p.x, p.z)); } };
}
function vfwBalloon() { if (VFW.bal && VFW.bal.parent === VRN.G)
return VFW.bal; var g = vrnBalloonModel(); g.name = "vfw-victoria"; g.userData.keep = 1; VRN.G.add(g); VFW.bal = g; return g; }
function vfwMoor(x, z, up) { return __ZC(490, 0, this, arguments, new.target); }
function vfwFly(h, pts, msg, o) {
o = o || {};
return { k: "until", h: h, at: null, on: function (f) {
f.flown = 0;
setTimeout(function () {
if (f.flown)
return;
var P = pts.map(function (p) { var q = VFW_P[p.at] || p, x = q.x + (p.dx || 0), z = q.z + (p.dz || 0); return { x: x, z: z, y: Math.max(vrnLand(x, z), 0) + (p.up != null ? p.up : 180), say: p.say }; });
var g = vfwBalloon();
g.visible = true;
if (VFW.anchor)
VFW.anchor.visible = false;
vlgSail(P, { msg: msg, boat: g, sink: 1.4, up: 0.55, behind: -0.9, turn: 0, sp: o.sp || 34 }, function () {
var L = P[P.length - 1], land = o.land === false ? null : (o.land || { x: L.x, z: L.z });
if (!land) {
vfwHover(L);
f.flown = 1;
vbkSave();
return;
}
vfwMoor(land.x + 3, land.z + 3, o.moor != null ? o.moor : 6);
vrnMove(land.x, land.z, o.yaw || 0, o.down || null, vfwY(land.x, land.z), { fn: function () { f.flown = 1; vbkSave(); } });
});
}, 500);
},
test: function (f) { return !!f.flown; }, sim: function (f) { if (typeof VLG !== "undefined" && VLG.sail)
vlgSailFinish();
else
f.flown = 1; } };
}
function vfwHover(L) { return __ZC(490, 1, this, arguments, new.target); }
function vfwHoverTick() {
var H = VFW.hover;
if (!H)
return;
if (!VRN.ride || !VRN.ride.vfw) {
VFW.hover = null;
return;
}
if (VRN.moving || (typeof VLG !== "undefined" && VLG.sail))
return;
camera.position.set(VRN.base + H.x, H.y + 0.55, H.z);
if (typeof flyY !== "undefined")
flyY = 0;
var g = VFW.bal;
if (g)
g.position.set(H.x, H.y - 1.4, H.z);
}
(function () { if (typeof vrnMove !== "function")
return; var m0 = vrnMove; vrnMove = function () { if (VFW.hover) {
VFW.hover = null;
if (VRN.ride && VRN.ride.vfw)
VRN.ride = null;
} return m0.apply(this, arguments); }; })();
function vfwDo(fn) { return function (f) { try {
fn(f);
}
catch (e) {
if (window.console)
console.warn("[vfw] do", e);
} }; }
(function () {
if (typeof VBK_WEAR === "undefined")
return;
Object.assign(VBK_WEAR, {
swahili: { cut: "long", coat: 0xF2EEE4, vest: 0xE8E0CC, trou: 0xF2EEE4, tie: null, hat: "cap", hc: 0xF4F0E4 },
arab: { cut: "long", coat: 0xE8DCC4, vest: 0x8A6A4A, trou: 0xE8DCC4, tie: null, hat: "headwrap", hc: 0xF2EEE4 },
afr: { cut: "work", coat: null, vest: 0xC8742A, trou: 0xA8562A, tie: null, hat: null },
afrw: { cut: "sari", coat: 0xC8742A, trim: 0xE8C048, hat: null },
chief: { cut: "long", coat: 0xA8261E, vest: 0xE8C048, trou: 0x6A2A1E, tie: null, hat: "headwrap", hc: 0xE8C048 },
warrior: { cut: "work", coat: null, vest: 0x8A4A2A, trou: 0x6A3A1E, tie: null, hat: null, held: "staff" },
sultan: { cut: "long", coat: 0x2A5A3A, vest: 0xE8C048, trou: 0xF2EEE4, tie: null, hat: "headwrap", hc: 0xF2EEE4 },
tuareg: { cut: "long", coat: 0x1E2A5A, vest: 0x2A3A6A, trou: 0x1E2A5A, tie: null, hat: "headwrap", hc: 0x1E2A5A },
marabout: { cut: "long", coat: 0xF4F0E8, vest: 0xE8DCC4, trou: 0xF4F0E8, tie: null, hat: "headwrap", hc: 0xF4F0E8, held: "book" },
priestfw: { cut: "long", coat: 0x141418, vest: 0x1E1E24, trou: 0x141418, tie: 0xF8F6F0, hat: null },
frenchoff: { cut: "jacket", coat: 0x1E2A5A, vest: 0x1E2A5A, trou: 0xA8261E, tie: null, hat: "cap", hc: 0xA8261E },
consulfw: { cut: "frock", coat: 0xE8E0CC, vest: 0xE8E0CC, trou: 0xE8E0CC, tie: 0x1A1A1A, hat: "pith", hc: 0xF4F0E4 }
});
VBK_ROLE.unshift([/missionary|Lazarist|^Father\b/i, "priestfw"], [/^The (English )?consul/i, "consulfw"], [/French (officer|lieutenant|sergeant)|Dufraisse|Rodamel|Medina/i, "frenchoff"]);
})();
Object.assign(VBK_TUNES, { fwmorning: "assets/neverland/morning-mood.mp3", fwdesert: "assets/oz/over-the-desert.mp3", fwstorm: "assets/oz/storm-at-sea.mp3", fwlargo: "assets/lost-world/largo.mp3",
fwgymno: "assets/erebos/gymnopedie.mp3", fwhymn: "assets/erebos/hymn-to-the-sun.mp3", fwgalop: "assets/erebos/galop.mp3", fwdanube: "assets/grimm/danube.mp3", fwfuneral: "assets/erebos/funeral-march.mp3",
fwmountain: "assets/neverland/mountain-king.mp3", fwhebrides: "assets/verne/hebrides.mp3", fwsailor: "assets/neverland/drunken-sailor.mp3", fwtoccata: "assets/verne/toccata.mp3", fwmoon: "assets/verne/moonlight.mp3" });
function vfwFinish(S) { return __ZC(490, 2, this, arguments, new.target); }
function vfwGoI(key, lx, lz, yaw, h) { return vfwGoIn(key, lx, lz, yaw, h, h); }
function vfwGoL(k, dx, dz, yaw, h) { return vfwGoLand(k, dx, dz, yaw, h, h); }
var VFW_ISLES = [{ x: 8800, z: -60, r: 70, h: 7 }, { x: 7050, z: -1950, r: 52, h: 5 }, { x: 6990, z: -1990, r: 22, h: 3 }, { x: 7110, z: -1990, r: 18, h: 3 }];
(function () {
if (typeof vrnAfrica !== "function")
return;
var a0 = vrnAfrica;
vrnAfrica = function (x, z) {
var h = a0(x, z);
for (var i = 0; i < VFW_ISLES.length; i++) {
var I = VFW_ISLES[i], d = Math.hypot(x - I.x, z - I.z);
if (d < I.r * 1.4) {
var lake = i === 0 ? VRN_AF.lake.y : VRN_AF.chad.y, top = lake + I.h * (1 - Math.pow(Math.min(1, d / (I.r * 1.4)), 2)) - I.h * 0.25 - 0.6 + wFbm(x / 30, z / 30, i + 5, 2) * 1.2;
if (top > h)
h = top;
}
}
return h;
};
if (typeof vrnWaterAt === "function") {
var w0 = vrnWaterAt;
vrnWaterAt = function (x, z) { var w = w0(x, z); if (w != null && x > VRN_AFR.x0 - 200 && vrnLand(x, z) > w + 0.25)
return null; return w; };
}
})();
var VFW_MUD = [0xA8724A, 0xB8845A, 0x9A6A44, 0xC09060];
function vfwMat(c, name, mpt) { return vrnSurf(name || "plaster", c, mpt || 3); }
function vfwHut(G, x, z, r, door, o) { return __ZC(490, 3, this, arguments, new.target); }
function vfwHouse(G, x, z, w, d, h, side, o) { return __ZC(490, 4, this, arguments, new.target); }
function vfwWall(G, x, z, r, h, mat, gates, n) { return __ZC(490, 5, this, arguments, new.target); }
function vfwTree(G, kind, x, z, s) { var y = vfwY(x, z) - 0.1, t = vmnTree(G, kind, x, y, z, s || 1, (x * 0.37 + z * 0.11) % 6); vrnSolid({ x: x, z: z, r: (kind === "baobab" ? 1.6 : 0.5) * (s || 1), h: 20, b: y }); return t; }
function vfwTrees(G, cx, cz, r0, r1, n, kinds, seed, avoid) {
var R = wRand(seed);
for (var i = 0; i < n; i++) {
var a = R() * Math.PI * 2, d = r0 + R() * (r1 - r0), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
if (vrnWaterAt(x, z) != null || (avoid && avoid(x, z)))
continue;
vfwTree(G, kinds[Math.floor(R() * kinds.length)], x, z, 0.7 + R() * 0.7);
}
}
var VFW_LIVES = { swahili: "a townsman of Zanzibar in 1862, a Swahili merchant's family, who has seen the English ship and the great silk bag on Koumbeni",
arab: "an Arab trader of the caravans in 1862, who knows the road from the coast to Kazeh and the great lakes, ivory, cloth and beads",
afr: "a man of the country, at home in his own village in 1862, a farmer and hunter who knows every path and river of this land",
afrw: "a woman of the country, at home in her own village in 1862, who grows the millet and the beans, brews the beer and knows everyone's business",
tuareg: "one of the veiled men of the desert in 1862, who lead the salt caravans across the Sahara and know every well",
chief: "the head of the village in 1862, proud, careful and courteous to strangers who come in peace" };
function vfwFolk(G, seed, x, z, role, o) { return __ZC(490, 6, this, arguments, new.target); }
function vfwCrowd(G, cx, cz, r, n, roles, seed, named) { return __ZC(490, 7, this, arguments, new.target); }
var VFW_BN = 0;
function vfwBeast(G, kind, x, z, s, ry, o) { return __ZC(490, 8, this, arguments, new.target); }
function vfwHippo(G, x, z, y) { return __ZC(490, 9, this, arguments, new.target); }
function vfwCanoe(G, x, z, y, ry) { var g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry || 0; G.add(g); var c = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), vrnSurf("wood", 0x5A3A22, 1, { ds: true })); c.scale.set(0.55, 0.4, 4); g.add(c); return g; }
function vfwFire(G, x, z, big) { return __ZC(490, 10, this, arguments, new.target); }
function vfwPlate(G, key, lines, w, h, x, y, z, ry, bg, fg) { return __ZC(490, 11, this, arguments, new.target); }
function vfwField(G, cx, cz, w, d, seed) { return __ZC(490, 12, this, arguments, new.target); }
var VFW_PB = {};
function vfwPlaceTick() { return __ZC(490, 13, this, arguments, new.target); }
VFW_PB.zanz = function (G, P, F) { return __ZC(490, 14, this, arguments, new.target); };
VFW_PB.koum = function (G, P, F) { return __ZC(490, 15, this, arguments, new.target); };
function vfwVillage(G, F, P, n, r, seed, named, o) { return __ZC(490, 16, this, arguments, new.target); }
VFW_PB.mrima = function (G, P, F) { vfwVillage(G, F, P, 12, 26, 120, [["Kizito", "a fisherman of the Mrima coast who saw the great ball go over his village at dawn", "You fell from the sky? No? Then you came in that thing!"]]); vfwTrees(G, P.x, P.z, 40, 140, VRN.lite ? 10 : 22, ["palm", "baobab", "jungle"], 121); };
VFW_PB.uzar = function (G, P, F) { return __ZC(490, 17, this, arguments, new.target); };
VFW_PB.rubeho = function (G, P, F) { return __ZC(490, 18, this, arguments, new.target); };
VFW_PB.gum = function (G, P, F) { vfwTrees(G, P.x, P.z, 8, 170, VRN.lite ? 30 : 80, ["acacia", "acacia", "jungle", "baobab"], 7000); vfwBeast(F, "stag", P.x + 20, P.z + 10, 1, 0.4, { col: 0x5A6A8A, roam: 20 }); vfwBeast(F, "stag", P.x + 28, P.z + 18, 0.8, 1.4, { col: 0x6A7A9A, roam: 16 }); };
VFW_PB.kazeh = function (G, P, F) { return __ZC(490, 19, this, arguments, new.target); };
VFW_PB.moonft = function (G, P, F) { vfwTrees(G, P.x, P.z, 40, 170, VRN.lite ? 8 : 20, ["acacia", "baobab", "jungle"], 9100); VFW.eleph = vfwBeast(F, "elephant", P.x + 18, P.z - 12, 1.2, 2.2, { roam: 12 }); vfwBeast(F, "elephant", P.x + 70, P.z + 40, 1, 0.6, { roam: 20 }); };
VFW_PB.karag = function (G, P, F) { return __ZC(490, 20, this, arguments, new.target); };
VFW_PB.isle = function (G, P, F) { return __ZC(490, 21, this, arguments, new.target); };
VFW_PB.benga = function (G, P, F) { return __ZC(490, 22, this, arguments, new.target); };
VFW_PB.tremb = function (G, P, F) { return __ZC(490, 23, this, arguments, new.target); };
VFW_PB.battle = function (G, P, F) {
vfwTree(G, "baobab", P.x - 30, P.z - 20, 1.8);
vfwTrees(G, P.x, P.z, 60, 180, VRN.lite ? 10 : 22, ["palm", "jungle", "baobab"], 2100);
for (var i = 0; i < (VRN.lite ? 10 : 20); i++) {
var side = i % 2, R = wRand(2200 + i), x = P.x + (side ? 14 : -14) + R() * 10 - 5, z = P.z + R() * 30 - 15;
vfwFolk(F, 2200 + i, x, z, "warrior", { r: 4 });
}
};
VFW_PB.mission = function (G, P, F) { return __ZC(490, 24, this, arguments, new.target); };
VFW_PB.volc = function (G, P, F) { return __ZC(490, 25, this, arguments, new.target); };
VFW_PB.gold = function (G, P, F) { return __ZC(490, 26, this, arguments, new.target); };
VFW_PB.desert = function (G, P, F) { return __ZC(490, 27, this, arguments, new.target); };
VFW_PB.well = function (G, P, F) { return __ZC(490, 28, this, arguments, new.target); };
VFW_PB.oasis = function (G, P, F) { return __ZC(490, 29, this, arguments, new.target); };
VFW_PB.adam = function (G, P, F) { vfwVillage(G, F, P, 12, 30, 2700, [["A farmer of Adamova", "a farmer of the kingdom of Adamova, whose fields of millet run down to the River Benoue", "The river feeds us all."]]); vfwTrees(G, P.x, P.z, 50, 180, VRN.lite ? 10 : 24, ["jungle", "palm", "baobab"], 2701); };
VFW_PB.mendif = function (G, P, F) { VFW_PB.tremb(G, P, F); vfwTrees(G, P.x, P.z, 40, 140, VRN.lite ? 6 : 12, ["acacia", "jungle"], 2800); };
VFW_PB.kernak = function (G, P, F) { return __ZC(490, 30, this, arguments, new.target); };
VFW_PB.chad = function (G, P, F) { return __ZC(490, 31, this, arguments, new.target); };
VFW_PB.biddi = function (G, P, F) { return __ZC(490, 32, this, arguments, new.target); };
VFW_PB.marsh = function (G, P, F) { VFW_PB.chad(G, P, F); var t = vfwTree(G, "jungle", P.x + 30, P.z - 10, 1.6); for (var i = 0; i < 3; i++)
vfwBeast(F, "snake", P.x + 30 + i * 0.6, P.z - 10, 0.6, i * 2, {}); };
VFW_PB.lari = function (G, P, F) { vfwVillage(G, F, P, 10, 24, 2900, [["A woman of Lari", "a woman of Lari, the village by the lake, who will trade millet for beads", "Beads? Blue ones? Then you may have the millet."]]); };
VFW_PB.sand = function (G, P, F) { return __ZC(490, 33, this, arguments, new.target); };
VFW_PB.arabs = function (G, P, F) { for (var i = 0; i < (VRN.lite ? 5 : 10); i++) {
var R = wRand(3000 + i), x = P.x + R() * 60 - 30, z = P.z + R() * 40 - 20;
vfwBeast(F, "horse", x, z, 1, R() * 6, { col: [0xE8E0D0, 0x3A2A1E, 0x8A5A2A][i % 3], roam: 14 });
vfwFolk(F, 3000 + i, x + 2, z, "tuareg", { r: 6 });
} };
VFW_PB.aghad = function (G, P, F) {
var R = wRand(1871);
for (var i = 0; i < 10; i++) {
var x = P.x + R() * 80 - 40, z = P.z + R() * 60 - 30;
vfwHouse(G, x, z, 7, 6, 3.2, "s", { col: 0xC0A070 });
}
vfwCrowd(F, P.x, P.z, 40, VRN.lite ? 6 : 12, ["tuareg", "arab", "afrw", "tuareg"], 1872);
for (var c = 0; c < 5; c++)
vfwBeast(F, "camel", P.x + 50 + c * 5, P.z + c * 3, 1, 0.6, { roam: 8 });
};
VFW_PB.niger = function (G, P, F) { return __ZC(490, 34, this, arguments, new.target); };
VFW_PB.timb = function (G, P, F) { return __ZC(490, 35, this, arguments, new.target); };
VFW_PB.jenne = function (G, P, F) {
var R = wRand(1874);
for (var i = 0; i < (VRN.lite ? 12 : 22); i++) {
var x = P.x + R() * 120 - 60, z = P.z + R() * 100 - 50;
vfwHouse(G, x, z, 8 + R() * 4, 7 + R() * 3, 4 + R() * 2, ["n", "s", "e", "w"][i % 4], { col: 0xA07A50, crenel: i % 3 === 0 });
}
vfwCrowd(F, P.x, P.z, 50, VRN.lite ? 8 : 16, ["afr", "afrw", "marabout", "arab"], 1875);
};
VFW_PB.sego = function (G, P, F) { VFW_PB.jenne(G, P, F); vfwTrees(G, P.x, P.z, 80, 170, VRN.lite ? 8 : 18, ["baobab", "palm"], 1876); };
VFW_PB.talab = function (G, P, F) { return __ZC(490, 36, this, arguments, new.target); };
function vfwFallTex() { return __ZC(490, 37, this, arguments, new.target); }
VFW_PB.gouina = function (G, P, F) { return __ZC(490, 38, this, arguments, new.target); };
VFW_PB.medina = function (G, P, F) { return __ZC(490, 39, this, arguments, new.target); };
function vfwAfricaTex() { return __ZC(490, 40, this, arguments, new.target); }
(function () {
var S = VRN_IN.society;
if (!S)
return;
var b0 = S.build;
S.build = function (grp, I) { b0.apply(this, arguments); try {
vfwSocietyMap(grp, I);
}
catch (e) {
if (window.console)
console.warn("[vfw] society", e);
} };
})();
function vfwSocietyMap(grp, I) { return __ZC(490, 41, this, arguments, new.target); }
vrnInDef("vfw_house", { name: "Dr Fergusson's house", hw: 14, hd: 11, arrive: [0, 8, Math.PI], out: [0, 0, 0, ""],
say: "📚 <b>Dr Fergusson's study.</b> Maps on every wall, books to the ceiling, a globe, a fire, and the doctor's desk covered in calculations.",
build: function (grp, I) { return __ZC(490, 42, this, arguments, new.target); } });
vrnInDef("vfw_works", { name: "Mitchell's factory in the Borough", hw: 40, hd: 24, arrive: [0, 20, Math.PI], out: [0, 0, 0, ""],
say: "🧵 <b>Mitchell's factory.</b> A great shed of iron and glass. Under it, the Victoria's two balloons of Lyons silk, sewn and coated with gutta percha; the car; the cases of the doctor's apparatus.",
build: function (grp, I) { return __ZC(490, 43, this, arguments, new.target); } });
vrnInDef("vfw_ship", { name: "the Resolute", hw: 60, hd: 30, arrive: [0, 6, Math.PI], out: [0, 0, 0, ""],
say: "⚓ <b>The Resolute.</b> Commander Pennet's screw steamer, under way: the deck, the funnel, the masts, and the sea on every side.",
build: function (grp, I) { return __ZC(490, 44, this, arguments, new.target); } });
(function () { ["vfw_house", "vfw_works", "vfw_ship"].forEach(function (k) { var I = VRN_IN[k]; if (I && VRN_IN.society)
I.out = VRN_IN.society.out; }); })();
VFW_CH.push({ t: "The End of a Much-Applauded Speech", tune: "fwhebrides", keep: ["vfw_card", "Dr Fergusson's card", "🎩"], start: vfwIn("society", 0, 18), jump: 1, intro: "London, the 14th of January, 1862: the Royal Geographical Society",
cast: [{ key: "pres", name: "Sir Francis M——, the President", role: "man", at: vfwIn("society", 0, -16), ry: 0, persona: "You are Sir Francis M——, President of the Royal Geographical Society in Jules Verne's Five Weeks in a Balloon (1863), the book only. Proud of England's explorers, eloquent, fond of applause. You have just announced Dr Fergusson's plan to cross Africa in a balloon.", greet: "England has always marched at the head of nations!" },
vfwCast(VFW_PF, vfwIn("society", 4, -12), Math.PI),
{ key: "fel1", name: "An old explorer of the Society", role: "man", at: vfwIn("society", -8, 4), ry: Math.PI, persona: "You are an old explorer, a Fellow of the Royal Geographical Society in 1862, in Jules Verne's Five Weeks in a Balloon (the book only): you crossed deserts and ice in your youth and doubt very much that anyone can cross Africa in a balloon.", greet: "In a balloon? Pah. Well. We shall see." }],
steps: [
vRead(),
vNote("🗺️ The Society", QF("There was a large audience assembled on the 14th of January, 1862, at the session of the Royal Geographical Society, No.") + " 15 Waterloo Place, London. " + QF("The president, Sir Francis M——, made an important communication to his colleagues, in an address that was frequently interrupted by applause."), "▶ Listen"),
vTalk("Sir Francis M——, the President", "The President is at the desk at the far end of the hall. Go and hear him.", vC("🎙️ The President", QF("England has always marched at the head of nations") + ", he cries; and her new son, Dr Fergusson, means to cross Africa, which " + QF("will complete and link together the notions, as yet disjointed, which the world entertains of African cartology") + " " + QF("and, should it fail, it will, at least, remain on record as one of the most daring conceptions of human genius!"), "▶ Applause!")),
vTalk("An old explorer of the Society", "An old Fellow in the seats is shaking his head. Ask him what he thinks.", vC("🧓 A doubter", QF("Perhaps this incredible proposition of his is only intended to mystify us,") + " he grumbles. Some in the hall say there is no such man as Dr Fergusson at all.", "▶ 'Here he is!'")),
vPuzzle("🎈 Across Africa", "What does Dr Fergusson propose to the Society?", ["To cross Africa from east to west in a balloon", "To sail up the Nile to its source", "To walk across the Sahara"], 0, ["", "Others had tried; he will fly over it.", ""], { yes: "✓ From Zanzibar on the east coast to the Senegal on the west: three thousand five hundred miles over country no European has seen, and the sources of the Nile on the way." }),
vTalk("Dr Samuel Fergusson", "A gentleman of about forty steps up beside the desk, calm in the uproar. Go to him.", vC("🎩 Dr Samuel Fergusson", "He bows to the Society and says one word: " + QF("Excelsior!") + " Higher! His father was a captain in the Navy; he has crossed India, Tibet and Australia; and he is, the book says, a fatalist. " + QF("I do not follow my route;\" he often said, \"it is my route that follows me."), "▶ 'Higher!'")),
vGo(vfwIn("society", -20, -4), "Look at the doctor's map of Africa on the easel by the west wall.", { room: "society", r: 4 }),
vNote("🗺️ The blank", function () { return "The coasts are drawn, the Nile comes down from the north, and the great lakes Burton and Speke found in the east; and between them, nothing. Across the nothing, a dotted line in red: Dr Fergusson's route."; }, "▶ The subscription"),
vPuzzle("💷 The Society's purse", "What does the Society do, before the evening is out?", ["Votes him a subscription to pay for the journey: two thousand five hundred pounds", "Laughs him out of the room", "Asks him to wait ten years"], 0, ["", "", ""], { yes: "✓ " + QF("Ferguson was voted there and then, and it at once attained the handsome amount of two thousand five hundred pounds.") }),
vFind("card", vfwIn("society", 4, -9), "The doctor's card", "The doctor has dropped a card by the desk: Samuel Fergusson, M.D. Keep it for him.", { room: "society" }),
vNote("🥂 Pall Mall", QF("When the session closed, the doctor was escorted to the rooms of the Travellers' Club, in Pall Mall.") + " " + QF("Numerous toasts were offered and quaffed, in the wines of France, to the celebrated travellers who had made their names illustrious by their explorations of African territory."), "▶ The newspapers")
] });
VFW_CH.push({ t: "The Article in the Daily Telegraph", tune: "fwdanube", keep: ["vfw_paper", "The Daily Telegraph of January 15th", "📰"], start: vfwIn("society", 0, 18), intro: "The 15th of January, 1862: all London talks of nothing else",
cast: [{ key: "news", name: "A newsboy", role: "man", at: vfwIn("society", 6, 20), ry: Math.PI, persona: "You are a London newsboy of 1862 in Jules Verne's Five Weeks in a Balloon (the book only), selling the Daily Telegraph in the street outside the Geographical Society; cheeky, quick, and sure the balloon is a hoax.", greet: "Telegraph! Daily Telegraph! Man to fly over Africa! Read all about it!" },
{ key: "bett", name: "A gentleman with a betting-book", role: "man", at: vfwIn("society", -10, 12), ry: 0, persona: "You are a sporting gentleman of London in 1862 in Jules Verne's Five Weeks in a Balloon (the book only), who will bet on anything: whether Dr Fergusson exists, whether he will go, whether he will come back.", greet: "Five to one he never leaves the ground, sir. Care to take it?" }],
steps: [
vRead(),
vTalk("A newsboy", "A newsboy has come in with the morning papers. Buy one from him.", vC("📰 The Daily Telegraph", QF("On the next day, in its number of January 15th, the Daily Telegraph published an article couched in the following terms:") + " " + QF("In other days, to seek the sources of the Nile—fontes Nili quoerere—was regarded as a mad endeavor, a chimera that could not be realized."), "▶ Read on")),
vNote("📰 IN A BALLOON", QF("This intrepid discoverer proposes to traverse all Africa from east to west IN A BALLOON.") + " " + QF("We shall keep our readers informed as to the progress of this enterprise, which has no precedent in the annals of exploration."), "▶ The other papers"),
vPuzzle("🗞️ War of the journals", "What do the scientific journals of Europe make of it?", ["They fight: some call it madness, some a hoax; Petermann of Gotha defends his friend", "They all agree it is a fine idea", "They take no notice"], 0, ["", "", ""], { yes: "✓ " + QF("But Herr Petermann, in his Mittheilungen, published at Gotha, reduced the Geneva journal to the most absolute silence.") }),
vTalk("A gentleman with a betting-book", "A gentleman is taking bets by the door. Ask him what's being wagered.", vC("📒 Bets", QF("Many large bets were made at London and throughout England generally, first, as to the real or supposititious existence of Dr.") + " Fergusson; then whether he would go, and whether he would come back. " + QF("The betting-books were covered with entries of immense sums, as though the Epsom races were at stake."), "▶ 'Not for me'")),
vPuzzle("🎪 Barnum", "Some say the doctor is only a showman. Like whom?", ["Barnum, the American showman", "Wellington", "Nelson"], 0, ["", "", ""], { yes: "✓ " + QF("Ferguson passed for a purely chimerical personage of the Barnum stamp, who, after having gone through the United States, proposed to \"do\" the British Isles.") }),
vGather("parchment", vfwIn("society", -4, 8), 5, "A letter to the doctor", "Letters for Dr Fergusson have come to the Society by every post: offers, cures, warnings, requests to go with him. Pick up five from the chairs.", { room: "society", spread: 6, each: "Another letter: someone wants to go with him." }),
vNote("✉️ The offers", "Everyone wants to go with him, and he will take no one. He has chosen already. He means to take one friend, who does not know it yet, and a servant, who does.", "▶ The doctor's friend")
] });
VFW_CH.push({ t: "The Doctor's Friend", tune: "fwhebrides", keep: ["vfw_flask", "Dick's Scotch flask", "🥃"], start: vfwIn("vfw_house", 0, 6), jump: 1, intro: "Dr Fergusson's house, a few days later",
cast: [vfwCast(VFW_PF, vfwIn("vfw_house", 2, -4.4), 0), vfwCast(VFW_PK, vfwIn("vfw_house", 0, 4), Math.PI)],
steps: [
vRead(),
vfwGoI("vfw_house", 0, 6, Math.PI, "The doctor's house is in Greek Street. A tall Scotchman has just come in from the north, in a fury."),
vNote("🏴 Dick Kennedy", QF("Ferguson had a friend—not another self, indeed, an alter ego, for friendship could not exist between two beings exactly alike.") + " " + QF("Dick Kennedy was a Scotchman, in the full acceptation of the word—open, resolute, and headstrong.") + " " + QF("He lived in the town of Leith, which is near Edinburgh, and, in truth, is a mere suburb of Auld Reekie."), "▶ He's here"),
vTalk("Dick Kennedy", "Kennedy is pacing the study, still in his travelling coat. Ask him why he has come.", vC("🏴 Dick Kennedy", QF("What, my dear boy, you at London, and this the mid-season of the winter shooting?") + " asks the doctor. " + QF("To prevent the greatest piece of folly that ever was conceived."), "▶ 'Sit down, Dick'")),
vTalk("Dr Samuel Fergusson", "The doctor is at his desk among his calculations, smiling. Listen to his answer.", vC("🎩 Dr Fergusson", QF("You're angry at me because I did not acquaint you with my new project.") + " " + QF("But rest assured that I should not have started without writing to you.") + " Why? " + QF("Because it is my intention to take you with me."), "▶ Kennedy explodes")),
vNote("😱 Bedlam!", QF("Ah! really, then, you want them to send us both to Bedlam!"), "▶ The dangers"),
vPuzzle("🪦 The martyrs", "Kennedy reels off the names of the explorers Africa has killed. Why does the doctor say a balloon is safer than walking?", ["No fevers of the swamps, no long marches, no hostile tribes: he passes over them all", "Balloons can't fall", "Africa is not dangerous"], 0, ["", "They can. He has thought of that.", ""], { yes: "✓ " + QF("You will admit that I have taken my precautions in such manner as to be certain that my balloon will not fall; but, should it disappoint me, I should find myself on the ground in the normal conditions imposed upon other explorers.") }),
vGo(vfwIn("vfw_house", 3, -7.6), "The doctor shows Dick the map on the wall. Go and look with them.", { room: "vfw_house", r: 3 }),
vPuzzle("🧭 Steer it?", "Kennedy asks: you've found a way to steer a balloon, then? What does the doctor say?", ["No; but he has found a way to go up and down at will, without losing gas or ballast, and so find the wind that goes his way", "Yes, with oars", "Yes, with sails"], 0, ["", "", ""], { yes: "✓ " + QF("Ah, ha! therein lies my secret, friend Dick.") + " " + QF("In three months, at most, I shall be at Zanzibar, where I will inflate my balloon, and from that point we shall launch ourselves.") }),
vFind("feather", vfwIn("vfw_house", -6, -3), "A grouse feather from Dick's hat", "Dick has flung his hat on a chair; a grouse feather has come loose from the band. Pick it up.", { room: "vfw_house" }),
vNote("🏴 'We' and 'our'", "Dick goes off swearing he will never go. And yet, the book says, he does not go back to Scotland.", "▶ The explorers")
] });
VFW_CH.push({ t: "African Explorations", tune: "fwlargo", keep: ["vfw_compass", "A traveller's pocket compass", "🧭"], start: vfwIn("vfw_house", 2, 0), intro: "The doctor's study: who went before",
cast: [vfwCast(VFW_PF, vfwIn("vfw_house", 3, -6.6), 0), vfwCast(VFW_PK, vfwIn("vfw_house", 0, 0), Math.PI)],
steps: [
vRead(),
vTalk("Dr Samuel Fergusson", "The doctor stands at his map, a pointer in his hand. Ask him who has gone into Africa before him.", vC("🗺️ From the north", QF("Barth in 1849, and of Lieutenants Burton and Speke in 1858.") + " Barth went down from Tripoli across the Sahara to Lake Chad and Timbuktu; others pushed up the Nile from Egypt as far as Gondokoro and beyond.", "▶ And the east?")),
vNote("🧭 Burton and Speke", QF("Finally, in 1857, Lieutenants Burton and Speke, both officers in the Bengal army, were sent by the London Geographical Society to explore the great African lakes, and on the 17th of June they quitted Zanzibar, and plunged directly into the west."), "▶ Speke goes north"),
vNote("🌊 Speke's lake", "Burton fell ill at Kazeh and lay there for months; Speke went on to the north alone, and on the 3rd of August, 1858, saw a great lake: the one he named Victoria. " + QF("He reached Kazeh, on his return, on the 25th of August, and, in company with Burton, again took up the route to Zanzibar, where they arrived in the month of March in the following year."), "▶ The problem"),
vPuzzle("🔗 The gap", "What does the doctor mean to do, that no one has done?", ["Link the explorations of Burton and Speke in the east with those of Barth in the north and west, and find if the Nile comes out of Speke's lake", "Find a new ocean", "Climb the Mountains of the Moon"], 0, ["", "", ""], { yes: "✓ " + QF("The problem, therefore, was how to link the explorations of Burton and Speke with those of Dr.") + " Barth." }),
vPuzzle("🪦 Maizan", "Kennedy has read of the Frenchman Maizan. What became of him?", ["He landed alone opposite Zanzibar in 1845, went inland, and a chief put him to death", "He found the source of the Nile", "He came home rich"], 0, ["", "", ""], { yes: "✓ " + QF("In 1845, Maizan, the French explorer, disembarked, alone, at Bagamayo, directly opposite to Zanzibar, and got as far as Deje-la-Mhora, where the chief caused him to be put to death in the most cruel torment.") }),
vFind("compass", vfwIn("vfw_house", -8, -6), "A traveller's pocket compass", "On the shelf of the doctor's travels: a pocket compass that has been to Tibet and back. Take it; it will go to Africa too.", { room: "vfw_house" }),
vNote("📚 Every name", "The doctor knows every traveller's route by heart, and every grave. Kennedy listens, and says nothing; which, for Kennedy, is a great deal.", "▶ Dick's dreams")
] });
VFW_CH.push({ t: "Kennedy's Dreams", tune: "fwmoon", keep: ["vfw_dividers", "The doctor's dividers", "📐"], start: vfwIn("vfw_house", 0, 2), intro: "Weeks of preparations, and Kennedy's nights",
cast: [vfwCast(VFW_PF, vfwIn("vfw_house", 3.6, -7), 0), vfwCast(VFW_PK, vfwIn("vfw_house", -3, 1), Math.PI / 2)],
steps: [
vRead(),
vNote("😨 Nightmares", QF("In fine, Dick felt that the doctor was slipping through his fingers.") + " He dreams of falling, every night. " + QF("We must add that, during these fearful nightmares, he once or twice fell out of bed."), "▶ 'Suppose we fell?'"),
vTalk("Dick Kennedy", "Kennedy is in the armchair, grey in the face. Ask him what's wrong.", vC("🏴 Kennedy", "A bump on his head from falling out of bed; " + QF("that was at the height of only three feet—not an inch more—and such a bump as this!") + " " + QF("But, still, suppose that we WERE to fall!"), "▶ 'We?'")),
vPuzzle("🗣️ We", "The doctor notices how Dick talks now. What has changed?", ["He has started saying 'we' and 'our': our balloon, our car, our expedition", "He has stopped talking", "He speaks only Gaelic"], 0, ["", "", ""], { yes: "✓ " + QF("'Our' balloon; 'our' car; 'our' expedition.") + " " + QF("'Our' preparations; 'our' discoveries; 'our' ascensions.") }),
vTalk("Dr Samuel Fergusson", "The doctor is at the wall map with a pair of dividers. Go to him.", vC("📐 The map", QF("Listen to me, Dick, and cast your eyes over that map.") + " " + QF("Now, take one of the points of these dividers and let it rest upon that place beyond which the most daring explorers have scarcely gone."), "▶ Take the dividers")),
vGo(vfwIn("vfw_house", 3, -7.6), "Stand at the map with the dividers.", { room: "vfw_house", r: 2.5 }),
vPuzzle("📍 Zanzibar", "Where does the doctor start?", ["Zanzibar, an island off the east coast, about six degrees south of the Equator", "Cairo", "The Cape of Good Hope"], 0, ["", "", ""], { yes: "✓ " + QF("And now look along the coast for the island of Zanzibar, in latitude six degrees south.") + " " + QF("Now, follow the same parallel and arrive at Kazeh.") }),
vPuzzle("🏃 The race", "Why must they go now?", ["Others are on their way into Africa this very year (Speke and Grant from the south, Heuglin from the north), and the doctor means to be first", "Winter is coming", "The balloon will rot"], 0, ["", "", ""], { yes: "✓ " + QF("Don't you know that fresh explorers are advancing toward the centre of Africa?") }),
vFind("compass", vfwIn("vfw_house", 3.6, -7.2), "The dividers", "Put the dividers back on the doctor's desk. Keep the memory of Africa at two points of a compass.", { room: "vfw_house" }),
vNote("🗺️ How easy", QF("And Kennedy thought to himself how easy such a trip was—on the map!"), "▶ Joe")
] });
VFW_CH.push({ t: "A Servant: Match Him!", tune: "fwgalop", keep: ["vfw_halfcrown", "Joe's half-crown", "🪙"], start: vfwIn("vfw_works", 0, 16), jump: 1, intro: "Joe; and the weighing at Mitchell's factory",
cast: [vfwCast(VFW_PJ, vfwIn("vfw_works", -4, 12), Math.PI), vfwCast(VFW_PK, vfwIn("vfw_works", 2, 14), Math.PI), vfwCast(VFW_PF, vfwIn("vfw_works", -21, 6), Math.PI / 2)],
steps: [
vRead(),
vfwGoI("vfw_works", 0, 16, Math.PI, "Mitchell's factory in the Borough, south of the river: under its glass roof, the Victoria."),
vNote("👁️ Joe", QF("Ferguson had a servant who answered with alacrity to the name of Joe.") + " " + QF("He enjoyed, in common with Moestlin, Kepler's professor, the rare faculty of distinguishing the satellites of Jupiter with the naked eye, and of counting fourteen of the stars in the group of Pleiades, the remotest of them being only of the ninth magnitude."), "▶ Meet him"),
vTalk("Joe", "Joe is here already, grinning at the silk. Ask him where they're going.", vC("😄 Joe", QF("It seems that we are to sail for the moon.") + " " + QF("You mean the Mountains of the Moon, which are not quite so far off.") + " " + QF("But, never mind, one trip is just as dangerous as the other!"), "▶ Kennedy tries")),
vTalk("Dick Kennedy", "Kennedy means to talk Joe out of it. Go with him.", vC("🏴 Kennedy and Joe", QF("I don't want to spoil your illusions, my good Joe; but this undertaking of his is nothing more nor less than the act of a madman.") + " Joe only laughs. " + QF("Why, I'd go with him wherever he pleases!"), "▶ The weighing")),
vPuzzle("⚖️ Why weigh them?", "The doctor wants all three weighed. Why?", ["He must know every pound the balloon will carry, to fix its balance", "For a bet", "For a doctor's examination"], 0, ["", "", ""], { yes: "✓ " + QF("It was necessary, by the way, for the doctor to know the weight of his companions, so as to fix the equilibrium of his balloon; so he made Dick get up on the platform of the scales.") }),
vGo(vfwIn("vfw_works", -24, 6), "Go to the great scales at the west end of the shed.", { room: "vfw_works", r: 2.5 }),
vHold(vfwIn("vfw_works", -24, 6), 5, "Stand on the platform of the scales while the beam settles."),
vNote("🏛️ Wellington", QF("He struck the attitude of Wellington where he is made to ape Achilles, at Hyde-Park entrance, and was superb in it, without the shield.") + " That was Joe, on the scales, to the delight of the factory hands; and the doctor gives him a half-crown for it.", "▶ The total"),
vPuzzle("⚖️ The three", "What do the three of them weigh, all together?", ["Not much more than four hundred pounds", "A ton", "Two hundred pounds"], 0, ["", "", ""], { yes: "✓ " + QF("All three of us,\" said he, \"do not weigh much more than four hundred pounds.") }),
vFind("watch", vfwIn("vfw_works", -22.6, 7), "Joe's half-crown", "Joe has dropped his half-crown off the scales. Pick it up for him.", { room: "vfw_works" })
] });
VFW_CH.push({ t: "Geometrical Details", tune: "fwtoccata", keep: ["vfw_silk", "A scrap of Lyons silk", "🧵"], start: vfwIn("vfw_works", 0, 10), intro: "The Victoria, measured and made",
cast: [vfwCast(VFW_PF, vfwIn("vfw_works", -6, 2), Math.PI), { key: "mitch", name: "Mr Mitchell, the balloon maker", role: "clerk", at: vfwIn("vfw_works", 10, -8), ry: Math.PI, persona: "You are Mr Mitchell, owner of the factory in the Borough, London, 1862, in Jules Verne's Five Weeks in a Balloon (the book only), who is making Dr Fergusson's balloon to his exact orders: two balloons one inside the other, of Lyons silk coated with gutta percha. Proud of the work.", greet: "Finest Lyons silk, sir, and every seam doubled." }],
steps: [
vRead(),
vTalk("Dr Samuel Fergusson", "The doctor is under the half-sewn balloon. Ask him how big it must be.", vC("📏 The sums", QF("A weight of four thousand pounds is represented by a displacement of the air amounting to forty-four thousand eight hundred and forty-seven cubic feet; or, in other words, forty-four thousand eight hundred and forty-seven cubic feet of air weigh about four thousand pounds."), "▶ But...")),
vPuzzle("🎈 Half full", "Why does he fill the balloon only half full of gas?", ["Because the gas swells as the balloon goes up into thinner air, and a full balloon would burst", "To save money", "Because the silk is weak"], 0, ["", "", ""], { yes: "✓ " + QF("He thus obtained a spheroid, the capacity of which amounted, in round numbers, to ninety thousand cubic feet.") }),
vPuzzle("🎈🎈 Two in one", "What is special about the Victoria's envelope?", ["It is two balloons, one inside the other", "It is made of paper", "It is made of copper"], 0, ["", "", ""], { yes: "✓ " + QF("The capacity of this interior balloon was only sixty-seven thousand cubic feet: it was to float in the fluid surrounding it.") }),
vTalk("Mr Mitchell, the balloon maker", "Ask Mr Mitchell what the balloons are made of.", vC("🧵 The silk", QF("The balloons were made of a strong but light Lyons silk, coated with gutta percha.") + " " + QF("The silk was doubled, at the upper extremity of the oval, where most of the strain would come."), "▶ The car")),
vSpot("The Victoria's car", "Look into the car, set out on the floor of the shed.", { room: "vfw_works" }),
vNote("🧺 The car", QF("The car, which was of a circular form and fifteen feet in diameter, was made of wicker-work, strengthened with a slight covering of iron, and protected below by a system of elastic springs, to deaden the shock of collision."), "▶ The stores"),
vGather("seed", vfwIn("vfw_works", 22, 8), 6, "A case of stores", "Six cases of stores, to go into the car: tea, coffee, biscuit, salted meat, pemmican, and the water. Check each one.", { room: "vfw_works", spread: 4, each: "Tea, coffee, biscuit, pemmican..." }),
vNote("📦 Everything weighed", QF("He at the same time carefully weighed his stores of provision, which consisted of tea, coffee, biscuit, salted meat, and pemmican, a preparation which comprises many nutritive elements in a small space.") + " " + QF("He also provided himself with three thoroughly tested iron anchors, and a light but strong silk ladder fifty feet in length."), "▶ And the secret?"),
vFind("feather", vfwIn("vfw_works", 10, -12), "A scrap of Lyons silk", "A scrap of the Victoria's silk, cut off on the table. Keep it.", { room: "vfw_works" })
] });
VFW_CH.push({ t: "Joe's Importance", tune: "fwsailor", keep: ["vfw_rifle", "A spent cartridge from Dick's Purdey", "🔫"], start: vfwIn("vfw_ship", 0, 8), jump: 1, intro: "The 16th to the 21st of February, 1862: the Resolute",
cast: [vfwCast(VFW_PF, vfwIn("vfw_ship", -2, -6), Math.PI), vfwCast(VFW_PK, vfwIn("vfw_ship", 3, 4), 0), vfwCast(VFW_PJ, vfwIn("vfw_ship", -3, 12), Math.PI / 2),
{ key: "penn", name: "Commander Pennet of the Resolute", role: "captain", at: vfwIn("vfw_ship", 0, 18), ry: Math.PI, persona: "You are Commander Pennet of the Resolute, a screw steamer of Her Majesty's Navy, in Jules Verne's Five Weeks in a Balloon (1863), the book only: a cheerful, capable naval officer, ordered to carry Dr Fergusson and his balloon to Zanzibar, and a friend of the doctor.", greet: "Welcome aboard the Resolute, gentlemen. Next stop, the Cape." }],
steps: [
vRead(),
vfwGoI("vfw_ship", 0, 8, Math.PI, "The Resolute, at anchor off Greenwich."),
vNote("⚓ The Resolute", QF("On the 16th of February, the Resolute cast anchor near Greenwich.") + " " + QF("The hold of the Resolute was so arranged as to find a stowing-place for the balloon."), "▶ Joe the famous"),
vTalk("Joe", "Joe is on deck, surrounded by admirers. Ask him how it feels.", vC("😄 Joe", QF("Joe hardly knew what he was about, with delight.") + " " + QF("He had as much right as anybody else to speculate upon the admiration and curiosity of his contemporaries.") + " Everyone in London wants to shake his hand.", "▶ Kennedy's guns")),
vTalk("Dick Kennedy", "Kennedy has come aboard after all, with a great deal of luggage. Ask him what is in it.", vC("🔫 Kennedy's arsenal", QF("The latter, all the while swearing that he would not go, went on board with a regular arsenal of hunting weapons, among which were two double-barrelled breech-loading fowling-pieces, and a rifle that had withstood every test, of the make of Purdey, Moore &") + " Dickson, of Edinburgh.", "▶ The captain")),
vTalk("Commander Pennet of the Resolute", "Commander Pennet is at the stern. Report aboard.", vC("⚓ Commander Pennet", "The farewell dinner was last night; the toasts went on till late. " + QF("After having drunk to the \"intrepid Ferguson, the glory of England,\"") + " " + QF("they had to drink to \"the no less courageous Kennedy, his daring companion.\""), "▶ Cast off!")),
vNote("🚢 The 21st", QF("The next morning, February 21st, at three o'clock, the furnaces began to roar; at five, the anchors were weighed, and the Resolute, powerfully driven by her screw, began to plough the water toward the mouth of the Thames."), "▶ The doctor lectures"),
vTalk("Dr Samuel Fergusson", "The officers have gathered round the doctor on deck. Hear what they ask him.", vC("🌪️ Speed", "A young officer asks how fast a balloon can go. " + QF("There are tornadoes that sweep at the rate of more than two hundred and forty miles per hour.") + " " + QF("You see, then, that with such speed as that, we could cross Africa in twelve hours."), "▶ 'Could it stand it?'")),
vPuzzle("🎈 Still air", "The officers say: no balloon could stand such speed. Why is the doctor not worried?", ["A balloon moves with the air around it, so inside it there is no wind at all", "Balloons are made of iron", "He will go slowly"], 0, ["", "", ""], { yes: "✓ " + QF("Yes, a man, too!—for the balloon is always motionless with reference to the air that surrounds it.") }),
vGather("stone", vfwIn("vfw_ship", 2, 6), 4, "A spent cartridge", "Kennedy has been testing his rifle off the stern at bottles. Pick up four spent cartridges before they roll overboard.", { room: "vfw_ship", spread: 3, each: "A brass cartridge case, still warm." }),
vNote("🎯 Splendid shots", QF("said a young midshipman, with envious eyes, \"what splendid shots you'll have!\""), "▶ The Cape")
] });
VFW_CH.push({ t: "They Double the Cape", tune: "fwstorm", keep: ["vfw_star", "The Southern Cross", "✨"], start: vfwIn("vfw_ship", 0, -14), intro: "The 30th of March, 1862: Table Mountain",
cast: [vfwCast(VFW_PJ, vfwIn("vfw_ship", 0, -21), Math.PI), vfwCast(VFW_PF, vfwIn("vfw_ship", -2, 4), 0), vfwCast(VFW_PK, vfwIn("vfw_ship", 2, 5), 0),
{ key: "tar", name: "An old sailor of the Resolute", role: "sailor", at: vfwIn("vfw_ship", 2, -23), ry: Math.PI / 2, persona: "You are an old sailor of the Resolute's forecastle in 1862, in Jules Verne's Five Weeks in a Balloon (the book only), who has heard Joe's tales of the planets every night and half believes them.", greet: "Joe says they'll go to Saturn after Africa. Is it true, sir?" }],
steps: [
vRead(),
vNote("⛰️ Table Mountain", QF("The Resolute plunged along rapidly toward the Cape of Good Hope, the weather continuing fine, although the sea ran heavier.") + " " + QF("On the 30th of March, twenty-seven days after the departure from London, the Table Mountain loomed up on the horizon."), "▶ The forecastle"),
vGo(vfwIn("vfw_ship", 0, -20), "Go forward into the forecastle, where the sailors gather in the evenings.", { room: "vfw_ship", r: 3 }),
vTalk("Joe", "Joe is holding forth to the sailors. Listen.", vC("🪐 Professor Joe", "Joe teaches the sailors cosmography: after Africa, the moon; after the moon, the planets. " + QF("To the moon!\" exclaimed Joe, \"To the moon! pooh! that's too common.") + " Saturn, now: " + QF("the wedding-ring—only no one knows what's become of his wife!"), "▶ 'And then?'")),
vTalk("An old sailor of the Resolute", "An old sailor sits by the lantern, pipe out. Ask him if he believes it.", vC("⚓ The old sailor", QF("Why, your master must be Old Nick himself.") + " And Joe: " + QF("And when we get back from that expedition,") + " " + QF("said the indefatigable narrator, \"they'll decorate us with the Southern Cross that shines up there in the Creator's button-hole.\""), "▶ Up on deck")),
vGo(vfwIn("vfw_ship", 0, 10), "Go back up on deck, under the stars, to where the doctor is talking with the officers.", { room: "vfw_ship", r: 4 }),
vTalk("Dr Samuel Fergusson", "Ask the doctor whether a balloon will ever be steered like a ship.", vC("🧭 Steering", QF("Until now, the effort has been rather to direct the car than the balloon, and that has been one great error.") + " And yet, " + QF("But we must look for another point in the case, and if we cannot manage to guide our balloon, we must, at least, try to keep it in favorable aerial currents."), "▶ The currents")),
vPuzzle("🌬️ The zones", "How does the doctor mean to choose his way, without steering?", ["The winds blow different ways at different heights; he will rise or sink into whichever goes his way", "He will wait for a good wind on the ground", "He will row"], 0, ["", "", ""], { yes: "✓ " + QF("Therefore, these zones having been once determined, the balloon will merely have to be placed in the currents best adapted to its destination.") }),
vHold(vfwIn("vfw_ship", 0, 12), 10, "Stand at the rail and look at the southern sky: the Southern Cross, low over the sea."),
vNote("✨ The Cross", "Four bright stars in a cross, in the Milky Way. Joe has promised it to the whole forecastle.", "▶ The secret")
] });
VFW_CH.push({ t: "Former Experiments", tune: "fwtoccata", keep: ["vfw_platinum", "A platinum tube's cap", "⚗️"], start: vfwIn("vfw_ship", 0, 4), intro: "The Indian Ocean: the doctor tells his secret",
cast: [vfwCast(VFW_PF, vfwIn("vfw_ship", 0, 6.5), Math.PI), vfwCast(VFW_PK, vfwIn("vfw_ship", -3, 4), Math.PI / 2), vfwCast(VFW_PJ, vfwIn("vfw_ship", 3, 5), -Math.PI / 2),
{ key: "penn", name: "Commander Pennet of the Resolute", role: "captain", at: vfwIn("vfw_ship", 2, 2), ry: 0, persona: "You are Commander Pennet of the Resolute, in Jules Verne's Five Weeks in a Balloon (the book only), listening to Dr Fergusson explain how his balloon works.", greet: "Go on, doctor. We're all ears." }],
steps: [
vRead(),
vTalk("Dr Samuel Fergusson", "The doctor stands by the cases of his apparatus, the officers round him. Listen.", vC("⚗️ The secret", QF("The attempt has often been made, gentlemen,\" said the doctor, \"to rise and descend at will, without losing ballast or gas from the balloon.") + " A balloon that throws out ballast to rise and lets out gas to sink soon has neither.", "▶ How?")),
vNote("⚗️ Five cases", "Water in one case; a Bunsen battery to split it into hydrogen and oxygen; the gas in two more; and the two together burnt in a blow-pipe, in a cylinder at the foot of a spiral pipe that runs up into the balloon. " + QF("Both of them run down as far as the car, and lose themselves in an iron receptacle of cylindrical form, which is called the heat-tank."), "▶ Up"),
vPuzzle("🔥 To rise", "How does the Victoria go up?", ["The cylinder heats the hydrogen in the spiral, which rises into the balloon; the gas swells and lifts", "Joe throws out sand", "The wind lifts it"], 0, ["", "Only when he must.", ""], { yes: "✓ " + QF("In order, then, to effect an ascent, I give the gas a temperature superior to the temperature of the surrounding air by means of my cylinder.") }),
vPuzzle("❄️ To sink", "And how does she come down?", ["The doctor turns the flame down; the gas cools and shrinks", "He opens the valve and lets gas out", "He drops an anchor"], 0, ["", "Only in need.", ""], { yes: "✓ " + QF("The descent, of course, is effected by lowering the heat of the cylinder, and letting the temperature abate.") }),
vPuzzle("💧 Nothing lost", "And what does the flame leave behind?", ["Only water vapour, which goes back into the water case", "Smoke and ash", "Nothing at all"], 0, ["", "", ""], { yes: "✓ " + QF("The combustion of the hydrogen and of the oxygen at the point of the cylinder produces solely the vapor or steam of water.") }),
vGo(vfwIn("vfw_ship", -2, 6), "Go and look at the cases of the apparatus, lashed on deck.", { room: "vfw_ship", r: 3 }),
vFind("lens", vfwIn("vfw_ship", -2, 8), "A platinum cap", "The doctor's spare cap for the cone, of platinum, so the flame cannot melt it. He has left it on the case. Give it back to him.", { room: "vfw_ship" }),
vTalk("Commander Pennet of the Resolute", "Ask the captain what he makes of it.", vC("⚓ Pennet", "The captain whistles. " + QF("A calorifere to produce the changes of temperature, and a cylinder to generate the heat, are neither inconvenient nor heavy.") + " Success, he says, looks certain.", "▶ Zanzibar")),
vNote("🌊 The Mozambique Channel", QF("An invariably favorable wind had accelerated the progress of the Resolute toward the place of her destination.") + " " + QF("The navigation of the Mozambique Channel was especially calm and pleasant."), "▶ Land")
] });
VFW_CH.push({ t: "The Arrival at Zanzibar", tune: "fwhymn", keep: ["vfw_clove", "A clove from Zanzibar", "🌿"], start: vfwAt("zanz", -20, 20), jump: 1, intro: "Zanzibar, April 1862",
cast: [vfwCast(VFW_PF, vfwAt("zanz", 36, -1), Math.PI), { key: "cons", name: "The English consul at Zanzibar", role: "consulfw", at: vfwAt("zanz", 40, 0), ry: 0, persona: "You are the English consul at Zanzibar in 1862, in Jules Verne's Five Weeks in a Balloon (the book only): helpful, practical, worried by the townspeople's anger at the balloon, and ready to find the doctor a quiet island to fill it.", greet: "Welcome to Zanzibar, Dr Fergusson. We have been expecting you this month past." },
vfwCast(VFW_PK, vfwAt("koum", -6, 4), 0), vfwCast(VFW_PJ, vfwAt("koum", 4, -4), Math.PI)],
steps: [
vRead(),
vfwGoL("zanz", -20, 20, 0, "Ashore at Zanzibar: white houses with flat roofs, palms, the market by the water."),
vNote("🏝️ Zanzibar", "The island belongs to the Imaum of Muscat. " + QF("It has a large trade in gums, ivory, and, above all, in \"ebony,\"") + " as the slave-dealers call the people they sell: the book's own bitter word. Zanzibar is the door to East Africa.", "▶ The consul"),
vTalk("The English consul at Zanzibar", "The consul's house is on the far side of the town, the English flag over it. Go there.", vC("🇬🇧 The consul", QF("Upon the arrival of the Resolute, the English consul at Zanzibar came on board to offer his services to the doctor, of whose projects the European newspapers had made him aware for a month past.") + " But there is trouble.", "▶ What trouble?")),
vPuzzle("😠 The townspeople", "Why do the people of Zanzibar not want the balloon filled on their island?", ["The rain-makers say the strangers will anger the spirits and stop the rains", "They want to buy it", "It is too big"], 0, ["", "", ""], { yes: "✓ " + QF("But, when about to land the balloon, the consul was informed that the population of the island would oppose their doing so by force.") }),
vTalk("Saïd, a clove merchant", "Ask a merchant in the market what the town is saying.", vC("🌿 The market", "The clove merchant laughs: they say the white men's bag will fly up and frighten the moon. Then he gives you a clove for luck.", "▶ Koumbeni")),
vfwFly("Over the strait to the little island of Koumbeni, where the ship's boats have landed everything.", [{ at: "zanz", dx: -10, dz: 40, up: 10 }, { at: "koum", dx: 0, dz: -20, up: 20, say: "🏝️ Koumbeni: a little island off Zanzibar, quiet and wooded. Nobody will interfere here." }, { at: "koum", dx: 4, dz: 4, up: 8 }], "🚣 By boat to Koumbeni.", { sp: 12, moor: 1.2 }),
vNote("🏝️ The camp", QF("At six o'clock in the morning they left their cabin, and landed on the island of Koumbeni.") + " The cases of iron filings and vitriol are set round the balloon; the gas is made all day.", "▶ The rain-makers"),
vTalk("A rain-maker", "At the edge of the clearing a rain-maker has come with his people and his drums. Go and see.", vC("🥁 The rain-makers", QF("Thereupon the sorceries and incantations commenced; the \"rain-makers,\" who pretend to have control over the clouds, invoked the storms and the \"stone-showers,\" as the blacks call hail, to their aid."), "▶ It fills")),
vHold(vfwAt("koum", 0, 8), 10, "Watch the Victoria fill and swell, and pull at her ropes."),
vTalk("Dick Kennedy", "Kennedy is standing at the car, staring up at the balloon. This is the moment. Ask him.", vC("🏴 Kennedy", QF("Samuel, have you absolutely determined to go?") + " Yes. " + QF("I have done every thing that I could to prevent this expedition, have I not?") + " Yes. " + QF("Well, then, my conscience is clear on that score, and I will go with you."), "▶ Her name")),
vNote("🎈 The Victoria", QF("My friends!\" exclaimed the doctor, standing up between his two companions, and taking off his hat, \"let us give our aerial ship a name that will bring her good luck! let us christen her Victoria!") + " " + QF("Let go all!\" shouted the doctor, and at the word the Victoria shot rapidly up into the sky, while the four carronades on board the Resolute thundered forth a parting salute in her honor."), "▶ Up!")
] });
VFW_CH.push({ t: "Crossing the Strait", tune: "fwmorning", keep: ["vfw_coffee", "Joe's coffee beans", "☕"], start: vfwAt("koum", 4, 4), jump: 1, intro: "The 18th of April, 1862: over the Mrima, the Uzaramo",
cast: [vfwCast(VFW_PF, vfwAt("uzar", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("uzar", -3, 3)), vfwCast(VFW_PJ, vfwAt("uzar", 4, 4), Math.PI)],
steps: [
vRead(),
vfwFly("The Victoria rises over Koumbeni and Zanzibar and out across the strait to the coast of Africa.", [{ at: "koum", up: 6 }, { at: "koum", up: 300, say: "🎈 Up! Zanzibar falls away; the Resolute fires her guns far below." }, { at: "zanz", dx: -300, up: 400, say: QF("At this height a more decided current carried the balloon toward the southwest.") }, { at: "mrima", up: 250, say: "🌴 The coast of the Mrima: green, flat, cut by rivers; villages of round huts." }, { at: "mrima", dx: -140, up: 180 }], "🎈 The ropes are cast off!", { land: false }),
vNote("🌍 Africa below", QF("What a magnificent spectacle was then outspread beneath the gaze of the travellers!") + " Rivers, fields, villages; people running out of their huts to point at the sky.", "▶ Joe talks"),
vNote("☕ Coffee", QF("put in Joe, \"while doing the same as you, I'm going to get you up a cup of coffee that I think you'll have something to say about.\"") + " The secret? " + QF("It is just to mix equal quantities of Mocha, of Bourbon coffee, and of Rio Nunez."), "▶ And cooked how?"),
vPuzzle("🔥 No fire", "Why must Joe never light a fire in the car?", ["Above them is a balloon full of hydrogen: a spark could set it alight", "It is against the law", "It makes smoke"], 0, ["", "", ""], { yes: "✓ " + QF("It's the same as a powder-magazine suspended over our heads.") + " He heats the coffee on the doctor's cylinder instead." }),
vfwFly("West over the Uzaramo, toward the night's halt.", [{ at: "mrima", dx: -140, up: 180 }, { at: "uzar", dx: 300, up: 150, say: "🪦 The Uzaramo: where the Frenchman Maizan was killed, seventeen years ago." }, { at: "uzar", dx: 10, dz: 6, up: 30 }], "🎈 On to the west.", { land: { x: VFW_P.uzar.x, z: VFW_P.uzar.z + 8 }, moor: 8 }),
vTalk("Mzee Hamisi", "An old man has come out from the village to look at the balloon. Speak with him.", vC("🧓 The old man", "He remembers the stranger who came alone, long ago: Maizan. It went badly for him. The doctor leaves a card for the village, as he did on the coast, so travellers after him will know he passed.", "▶ The night")),
vSpot("The nopal", "The Victoria is made fast to a great nopal. Go and look up into it.", {}),
vGather("seed", vfwAt("uzar", -8, 10), 4, "Coffee beans", "Joe has spilled his precious coffee in the long grass under the nopal. Pick up the beans.", { spread: 5, each: "A bean of Mocha. Or Bourbon. Or Rio Nunez." }),
vHold(vfwAt("uzar", 0, 6), 10, "Keep watch under the nopal while the others sleep."),
vNote("🌙 Night under a nopal", "Kennedy has the first watch, the doctor the second, Joe the third. The Victoria rides at her anchor above them, the moon on her silk.", "▶ The fever")
] });
VFW_CH.push({ t: "Change of Weather", tune: "fwgymno", keep: ["vfw_quinine", "The doctor's quinine", "💊"], start: vfwAt("uzar", 0, 6), intro: "The 19th of April: rain, fever, and the Rubeho",
cast: [vfwCast(VFW_PF, vfwAt("rubeho", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("rubeho", -2, 2)), vfwCast(VFW_PJ, vfwAt("rubeho", 3, 4), Math.PI)],
steps: [
vRead(),
vNote("🤒 Fever", QF("However, on Saturday morning, Kennedy, as he awoke, complained of lassitude and feverish chills.") + " " + QF("The sky, covered with clouds, seemed to be laying in supplies for a fresh deluge."), "▶ Up into the sun"),
vPuzzle("💊 The cure", "The doctor has a cure for Dick's fever that costs nothing. What?", ["Go up above the clouds into the pure, dry air and the sun", "Quinine and bed", "Bleeding"], 0, ["", "He has it, but there is better.", ""], { yes: "✓ " + QF("Oh, I can do better than that, friend Dick; for I can give you a febrifuge that won't cost any thing.") + " " + QF("I ask for only ten minutes, in order to dilate the hydrogen.") }),
vfwFly("Up through the rain clouds into the sunshine, then on over the swamps to the mountains of the Rubeho.", [{ at: "uzar", up: 8 }, { at: "uzar", dx: -60, up: 900, say: "☀️ Above the clouds: blue sky, hot sun, a sea of white below. " + QF("Wait a little, now, Dick, and you'll begin to feel the effect of pure air and sunshine.") }, { at: "rubeho", dx: 300, up: 600, say: "⛰️ The basin of Imenge, and the Rubeho rising beyond it: six thousand feet." }, { at: "rubeho", dx: 10, dz: 10, up: 30 }], "🎈 Up, Dick!", { land: { x: VFW_P.rubeho.x, z: VFW_P.rubeho.z + 6 }, moor: 8 }),
vTalk("Dick Kennedy", "Kennedy has colour in his face again. Ask how he feels.", vC("🏴 Kennedy", "Better, he admits. Much better. Joe: " + QF("this is where I'll have to retire to when I get old!"), "▶ The mountain")),
vNote("🏔️ Six thousand feet", "They have crossed the Rubeho, the first range of Africa; Burton and Speke took weeks to drag themselves over it, sick with fever. " + QF("Now, if we had been compelled to go afoot over that drenched soil,") + " " + QF("said he, \"we should still be dragging along in a pestilential mire."), "▶ Halt"),
vGather("stone", vfwAt("rubeho", -10, 12), 5, "A stone of the Rubeho", "The doctor collects stones from every height. Pick up five on the slope for his notes.", { spread: 8, each: "Granite of the Rubeho." }),
vGo(vfwAt("rubeho", 30, -30), "Climb up among the rocks to look out over the country to the west.", { r: 8 }),
vNote("🌄 The west", "Beyond the Rubeho the land falls away to a vast plateau, brown and green, and the road of the caravans to Kazeh.", "▶ Down")
] });
VFW_CH.push({ t: "The Forest of Gum-Trees", tune: "fwmountain", keep: ["vfw_horn", "A horn of the blue antelope", "🦌"], start: vfwAt("gum", 40, 40), jump: 1, intro: "The 20th of April: a hunt, and a fight in the forest",
cast: [vfwCast(VFW_PK, vfwAt("gum", 36, 36), -Math.PI / 2), vfwCast(VFW_PJ, vfwAt("gum", 40, 36), -Math.PI / 2), vfwCast(VFW_PF, vfwAt("gum", 60, 60), 0)],
steps: [
vRead(),
vfwFly("West over the plateau to a forest of gum-trees, where Dick and Joe go down to hunt.", [{ at: "rubeho", up: 30 }, { at: "gum", dx: 200, up: 150, say: "🌳 A great forest: gum-trees, acacias, baobabs." }, { at: "gum", dx: 60, dz: 60, up: 20 }], "🎈 West.", { land: { x: VFW_P.gum.x + 40, z: VFW_P.gum.z + 40 }, moor: 20 }),
vNote("🌳 Into the forest", QF("After half an hour's walking, Dick and Joe plunged into a forest of gum-trees, their eyes alert on all sides, and their fingers on the trigger.") + " " + QF("There was no foreseeing what they might encounter."), "▶ Follow"),
vGo(vfwAt("gum", 20, 14), "Go quietly into the forest with Dick and Joe, toward the clearing.", { r: 8 }),
vPuzzle("🦌 The blue antelope", "Kennedy sees something blue among the trees. What is it?", ["A blue antelope, a very rare kind", "A blue bird", "Joe's coat"], 0, ["", "", ""], { yes: "✓ " + QF("It's a very rare species of the antelope, and I hope to be able to prepare his skin in such a way as to keep it.") + " One shot, and it falls." }),
vTalk("Joe", "Joe is building a fireplace of stones. Ask him what he's up to.", vC("🍖 Steaks", QF("Well, then, you can build a fireplace with a few stones; there's plenty of dry dead-wood, and I can make the hot coals tell in a few minutes.") + " But Joe is worried: " + QF("I was thinking what a figure we'd cut if we couldn't find the balloon again."), "▶ The signal!")),
vGather("wood", vfwAt("gum", 30, 20), 5, "Dead wood", "Gather five armfuls of dead wood for Joe's fire.", { spread: 10, each: "Dry gum-tree wood." }),
vNote("🔫 The signal", "A shot from the balloon: the doctor's rallying signal! Then shouts, and men running. A band of warriors has seen the Victoria and is attacking her, climbing the tree where her anchor holds.", "▶ Run!"),
vGo(vfwAt("gum", 58, 56), "Run back to the balloon with your rifles!", { r: 6 }),
vPuzzle("🎈 Saved", "How do they get away?", ["They climb the ladder, the doctor heats the gas, and the Victoria lifts them clear", "They fight them all", "They hide"], 0, ["", "", ""], { yes: "✓ Joe cuts the anchor rope, and up they go, the warriors' arrows falling short." }),
vfwFly("Away over the Mabunguru, west toward Kazeh.", [{ at: "gum", dx: 60, dz: 60, up: 20 }, { at: "gum", dx: -200, up: 300, say: "🌙 A night aloft, the stars above, the forest black below." }, { at: "kazeh", dx: 300, up: 200, say: "🏘️ Kazeh! The great meeting-place of the caravans." }, { at: "kazeh", dz: 30, up: 30 }], "🎈 Up and away!", { land: { x: VFW_P.kazeh.x + 4, z: VFW_P.kazeh.z + 32 }, moor: 14 })
] });
VFW_CH.push({ t: "Kazeh", tune: "fwhymn", keep: ["vfw_bead", "A blue bead from the market of Kazeh", "📿"], start: vfwAt("kazeh", 4, 32), jump: 1, intro: "Kazeh, where the caravans meet",
cast: [vfwCast(VFW_PF, vfwAt("kazeh", 2, 28), Math.PI), vfwCast(VFW_PK, vfwAt("kazeh", -2, 30), Math.PI), vfwCast(VFW_PJ, vfwAt("kazeh", 6, 30), Math.PI),
{ key: "sult", name: "The Sultan of Kazeh", role: "sultan", at: vfwAt("kazeh", 0, -34), ry: 0, persona: "You are the old sultan, the mwani, of Kazeh in 1862, in Jules Verne's Five Weeks in a Balloon (the book only): ill, proud, surrounded by your household, and hopeful that the strangers from the sky, sons of the Moon, can cure you.", greet: "The sons of the Moon have come to the mwani!" }],
steps: [
vRead(),
vNote("🏘️ Kazeh", QF("Kazeh, an important point in Central Africa, is not a city; in truth, there are no cities in the interior.") + " " + QF("Kazeh is but a collection of six extensive excavations.") + " Tembes, long houses round courts; and in the middle, the market.", "▶ The market"),
vGo(vfwAt("kazeh", 0, 12), "Walk into the market: stalls of cloth, ivory, beads, beer and beans.", { r: 10 }),
vTalk("Snay bin Amir", "An Arab merchant in fine robes is watching you. Greet him.", vC("🕌 The merchant", "He helped Burton and Speke, he says, when they came through on foot. He has never seen anyone come by sky.", "▶ The people come back")),
vNote("🙈 Everyone hides", QF("Men, women, children, merchants and slaves, Arabs and negroes, as suddenly disappeared within the \"tembes\"") + " when the Victoria came down; and now they creep back. " + QF("said the doctor, \"these natives are a little scared at first; but they won't be long in coming back, either through suspicion or through curiosity.\""), "▶ The sorcerer"),
vTalk("A myanga", "A sorcerer with charms and a horn has come forward, crying out. Hear what he says.", vC("🌙 Sons of the Moon", "He tells the crowd the strangers are sons of the Moon, come to cure the sultan. " + QF("You, too, my good Joe—perhaps you're to be a god!") + " " + QF("Well, master, that won't trouble me much."), "▶ To the sultan")),
vGo(vfwAt("kazeh", 0, -30), "Go with the doctor to the royal tembe at the north side of the town.", { r: 6 }),
vTalk("The Sultan of Kazeh", "The old sultan is lying on mats in his court. The doctor kneels by him. Speak to him.", vC("👑 The mwani", "He is very ill, and drunk; the doctor gives him a cordial, and he sits up, much revived. The court cheers. The sons of the Moon have worked their wonder.", "▶ The dance")),
vTalk("Mwana Kheri", "A market woman is laughing at the whole show. Ask her what's funny.", vC("🍺 Mwana Kheri", "She has seen sorcerers come and go. Sons of the Moon, indeed! Here, take a blue bead, for luck, and watch what happens when the real moon comes up.", "▶ The moon rises")),
vFind("seed", vfwAt("kazeh", -6, 14), "A blue bead", "Mwana Kheri's blue bead, dropped in the dust of the market. Pick it up.", {}),
vPuzzle("🌕 Two moons", "Then the real moon rises, red, over Kazeh. What does that mean to the people?", ["That the strangers are no sons of the Moon at all, but impostors: there are two moons in one sky!", "That the gods are pleased", "Nothing"], 0, ["", "", ""], { yes: "✓ The mood turns in a moment. Run!" }),
vGo(vfwAt("kazeh", 4, 32), "Run back to the balloon before the crowd turns on you!", { r: 5 }),
vNote("🎈 Away", QF("Undoubtedly so; these people appear well disposed; the air is calm; there is not a breath of wind, and we have nothing to fear for the balloon?") + " So the doctor had said, an hour ago. Now Joe is swarming up the ladder with half Kazeh after him, and the Victoria lifts.", "▶ A storm")
] });
VFW_CH.push({ t: "Symptoms of a Storm", tune: "fwstorm", keep: ["vfw_spark", "St Elmo's fire", "⚡"], start: vfwAt("kazeh", 4, 32), jump: 1, intro: "The 25th of April: the country of the Moon, and a tempest",
cast: [vfwCast(VFW_PF, vfwAt("moonft", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("moonft", -3, 3)), vfwCast(VFW_PJ, vfwAt("moonft", 4, 4), Math.PI)],
steps: [
vRead(),
vNote("🌙 Gods no longer", QF("said Joe, \"what comes of playing the sons of the moon without her leave!") + " " + QF("But the moral of all this is that honors are fleeting, and we must not take too great a fancy to them."), "▶ The country of the Moon"),
vfwFly("Away from Kazeh, south-west over the green country of the Moon.", [{ at: "kazeh", dz: 30, up: 20 }, { at: "kazeh", dx: -200, dz: 300, up: 400, say: QF("We are now right in the country of the Moon,") }, { at: "moonft", dx: 200, dz: -300, up: 500, say: "🌳 " + QF("It would be hard to find more splendid vegetation.") }], "🎈 Up, away from Kazeh!", { land: false }),
vPuzzle("🌍 The future", "Kennedy asks why such wild country gets all the finest things. What does the doctor answer?", ["That this country may one day be the centre of the world's life, when Europe is worn out", "That it will always be wild", "That he does not know"], 0, ["", "", ""], { yes: "✓ " + QF("The races of the future may repair hither, when Europe shall have become exhausted in the effort to feed her inhabitants.") }),
vNote("⛈️ The storm comes", QF("Silence gradually settled down under the influence of the impending storm: the thickened air actually seemed no longer adapted to the transmission of sound; the atmosphere appeared MUFFLED, and, like a room hung with tapestry, lost all its sonorous reverberation."), "▶ Up or down?"),
vPuzzle("⚡ Hydrogen and lightning", "Why is a storm the worst danger of all for the Victoria?", ["She is full of hydrogen, and a flash of lightning could set her alight", "The rain makes the silk heavy", "The thunder frightens Joe"], 0, ["", "That too.", ""], { yes: "✓ " + QF("We have delayed too long,\" exclaimed the doctor; \"we must now pass through a zone of fire, with our balloon filled as it is with inflammable gas!") }),
vfwFly("Up! Right through the storm to the stars above it.", [{ at: "moonft", dx: 200, dz: -300, up: 500 }, { at: "moonft", dx: 140, dz: -200, up: 900, say: "⛈️ " + QF("The sky is literally on fire, and the crashes of thunder are continuous.") }, { at: "moonft", dx: 80, dz: -120, up: 1400, say: "🌌 " + QF("Below them, the tempest; above them, the starry firmament, tranquil, mute, impassible, with the moon projecting her peaceful rays over these angry clouds.") }, { at: "moonft", dx: 20, dz: -30, up: 300 }], "🎈 Up through the fire!", { land: { x: VFW_P.moonft.x, z: VFW_P.moonft.z }, moor: 10, sp: 30 }),
vNote("✨ St Elmo's fire", "The doctor's face was calm in the flashes; he was watching the fires of St Elmo playing on the net. " + QF("Oh!\" said Joe, \"it gives a little variety to the trip, and I'm not sorry to have seen a storm from a trifling distance up in the air."), "▶ Down"),
vHold(vfwAt("moonft", 0, 0), 8, "Stand on the ground again in the wet grass and get your breath back."),
vNote("🏔️ The Mountains of the Moon", "In the dawn, ahead: mountains, real ones, high and green, with snow at their tops: the Mountains of the Moon, that the ancients said were the cradle of the Nile.", "▶ Morning")
] });
VFW_CH.push({ t: "The Mountains of the Moon", tune: "fwmountain", keep: ["vfw_tusk", "A piece of ivory", "🐘"], start: vfwAt("moonft", 0, 0), intro: "The 26th of April: an ocean of green, and the towing elephant",
cast: [vfwCast(VFW_PF, vfwAt("moonft", -8, 10), 0), vfwCast(VFW_PK, vfwAt("moonft", -12, 6), Math.PI / 2), vfwCast(VFW_PJ, vfwAt("moonft", -4, 14), Math.PI)],
steps: [
vRead(),
vNote("🌅 Morning", QF("About four in the morning, Monday, the sun reappeared in the horizon; the clouds had dispersed, and a cheery breeze refreshed the morning dawn.") + " " + QF("The earth, all redolent with fragrant exhalations, reappeared to the gaze of our travellers."), "▶ The mountains"),
vGo(vfwAt("moonft", -40, -80), "Walk up the slope toward the Mountains of the Moon, to look at them.", { r: 12 }),
vNote("⛰️ No doubt", QF("He pretended that they were born in the latter's fancy; but for us, my friends, there is no further doubt possible.") + " Some had said the Mountains of the Moon were a legend; here they are.", "▶ An ocean of green"),
vGo(vfwAt("moonft", -8, 10), "Back to the balloon: the doctor wants to cast anchor over the great prairie, and Dick wants meat.", { r: 6 }),
vTalk("Dick Kennedy", "Ask Dick about the hunt.", vC("🏴 Kennedy", QF("remarked Kennedy; \"I don't see one tree that we could approach, and I'm afraid that our hunt's over.\"") + " " + QF("Wait, Dick; you could not hunt anyhow in this grass, that grows higher than your head."), "▶ Anchor")),
vfwFly("Low over the grass, the anchor dragging, like a ship.", [{ at: "moonft", dx: -8, dz: 10, up: 8 }, { at: "moonft", dx: 40, dz: -40, up: 12, say: "⚓ " + QF("The anchors plunged into this lake of flowers, and traced a furrow that closed behind them, like the wake of a ship.") }, { at: "moonft", dx: 18, dz: -12, up: 10, say: "💥 A shock! " + QF("No,\" said the doctor, \"it's an elephant's trunk!") }], "🎈 Anchor out!", { land: false, sp: 14 }),
vPuzzle("🐘 Towed", "The anchor has caught in the elephant's tusk. What happens?", ["The elephant runs off with the Victoria in tow, like a team of horses", "The anchor breaks", "The elephant lies down"], 0, ["", "", ""], { yes: "✓ " + QF("This drive, with an elephant for the team, lasted about an hour and a half; yet the animal did not seem in the least fatigued.") }),
vfwFly("Towed at a gallop over the prairie, toward the forest!", [{ at: "moonft", dx: 18, dz: -12, up: 10 }, { at: "moonft", dx: 80, dz: 60, up: 8, say: "🐘 Faster than a horse, the balloon bounding behind." }, { at: "moonft", dx: 140, dz: 110, up: 8, say: "🌳 The forest! If he gets in among the trees, the Victoria is lost." }, { at: "moonft", dx: 150, dz: 120, up: 6 }], "🐘 Hold on!", { land: { x: VFW_P.moonft.x + 150, z: VFW_P.moonft.z + 124 }, moor: 6, sp: 24 }),
vNote("🎯 Kennedy's shots", "Kennedy must stop him before the trees. He fires again and again. " + QF("The elephant uttered a long bellow of terror and agony, then raised himself up for a moment, twirling his trunk in the air, and finally fell with all his weight upon one of his tusks, which he broke off short."), "▶ On the ground"),
vTalk("Joe", "Joe is already off down the anchor rope with his hatchet. Go and see.", vC("🍖 The field-oven", "A hole two feet deep, filled with dry wood, burned down to coals; the meat wrapped in leaves and buried in the embers. " + QF("The trunk and feet of the elephant were declared to be exquisite."), "▶ Dinner")),
vGather("wood", vfwAt("moonft", 140, 110), 5, "Dry wood", "Joe needs dry wood for his oven: the elephants have broken plenty along the edge of the forest.", { spread: 10, each: "Dry branches." }),
vHold(vfwAt("moonft", 150, 120), 10, "Keep the ring of watch-fires going through the night: the hyenas and jackals are out there in the dark."),
vFind("seed", vfwAt("moonft", 146, 118), "A piece of ivory", "A chip of the broken tusk, white in the firelight. Keep it.", {})
] });
VFW_CH.push({ t: "The Karagwah", tune: "fwmorning", keep: ["vfw_flag", "The doctor's English flag", "🇬🇧"], start: vfwAt("moonft", 150, 124), jump: 1, intro: "The 27th of April to the 1st of May: the great lake, and the sources of the Nile",
cast: [vfwCast(VFW_PF, vfwAt("benga", 6, 2), Math.PI), vfwCast(VFW_PK, vfwAt("isle", 0, 0), 0), vfwCast(VFW_PJ, vfwAt("isle", 3, 3), Math.PI)],
steps: [
vRead(),
vfwFly("North-west over the Karagwah, King Rumanika's country, to its capital of round huts.", [{ at: "moonft", dx: 150, dz: 120, up: 6 }, { at: "karag", dx: 200, dz: 300, up: 400, say: "🐄 The Karagwah: green hills, herds of long-horned cattle." }, { at: "karag", dz: 30, up: 60, say: "🏘️ " + QF("A collection of some fifty or more circular huts, covered with a flowering thatch, constituted the capital of the Karagwah country.\"") }], "🎈 On, north.", { land: { x: VFW_P.karag.x + 60, z: VFW_P.karag.z + 40 }, moor: 12 }),
vTalk("A herdsman of the Karagwah", "A herdsman has come to look at the strangers. Speak with him.", vC("🐄 The Karagwah", "His king is Rumanika, a friend to strangers. The great lake? North, two days on foot. The sky-travellers will be there before noon.", "▶ The lake")),
vfwFly("North to the great lake, Speke's Victoria, and out over its water to an island for the night.", [{ at: "karag", dx: 60, dz: 40, up: 12 }, { at: "isle", dx: 300, dz: 400, up: 300, say: "🌊 " + QF("This sheet of water was christened Uyanza Victoria, or Victoria Lake, by Captain Speke.") }, { at: "isle", dx: 30, dz: 40, up: 80, say: "🏝️ " + QF("The islands with which the lake is dotted,\" replied the doctor, \"are nothing, after all, but the tops of submerged hills; but we are lucky to have found a retreat among them, for the shores of the lake are inhabited by ferocious tribes.") }, { at: "isle", dx: 6, dz: 6, up: 10 }], "🎈 To the lake!", { land: { x: VFW_P.isle.x + 4, z: VFW_P.isle.z + 4 }, moor: 8 }),
vTalk("Dick Kennedy", "Kennedy is slapping at mosquitoes. Ask him about the island.", vC("🦟 The island", QF("We could make the tour of it in a jiffy,") + " " + QF("added Kennedy, \"and, excepting these confounded mosquitoes, there's not a living being to be seen on it.\""), "▶ The Equator")),
vTalk("Joe", "Joe has a question for the doctor, and a bottle.", vC("🌐 The Equator", QF("said Joe, \"do you think, doctor, that the equator passes here?\"") + " Very near. " + QF("Well, then, with all respect to you, sir, it seems to me that this is the very time to moisten it."), "▶ A toast")),
vHold(vfwAt("isle", 0, 0), 8, "Sleep on the island while the doctor keeps watch: he cannot sleep, so near the sources of the Nile."),
vfwFly("North across the lake at dawn, to where a river flows out of it.", [{ at: "isle", dx: 6, dz: 6, up: 10 }, { at: "isle", dx: -100, dz: -300, up: 250, say: "🌫️ Fog on the water; then a breeze, and the far shore." }, { at: "benga", dx: 40, dz: 300, up: 150, say: "🌊 A river, leaving the lake to the north, fast: " + QF("They spoke of a river by which Lake Ukereoue discharged its waters toward the north, and this river exists, and we are descending it, and it flows with a speed analogous to our own!") }, { at: "benga", dx: 8, dz: 6, up: 10 }], "🎈 North!", { land: { x: VFW_P.benga.x + 8, z: VFW_P.benga.z + 6 }, moor: 8 }),
vPuzzle("❓ Proof", "Kennedy asks: how can you be sure this is the Nile, the same river they know in Egypt?", ["The travellers from the north left a sign; if they find it, they know", "They taste the water", "They follow it to Egypt"], 0, ["", "", ""], { yes: "✓ " + QF("We shall have certain, irrefutable, convincing, and infallible proof,") }),
vSpot("A rock with letters cut in it", "Search the rocks by the river for the sign the doctor is hoping for.", {}),
vNote("🪨 Andrea Debono", QF("Andrea Debono—the very signature of the traveller who farthest ascended the current of the Nile.") + " The explorations from the north and the south are linked at last: this lake is the source of the Nile.", "▶ The flag"),
vFind("flag", vfwAt("benga", 4, 0), "The English flag", "The doctor brought a flag for this moment. Plant it on the rock of Benga.", {}),
vNote("🇬🇧 The sources of the Nile", QF("Ferguson, in token of success, waved the English flag triumphantly from his car.") + " The question of the ages, settled: " + QF("I am certain that the Nile must here take its rise."), "▶ Down the Nile")
] });
VFW_CH.push({ t: "The Nile", tune: "fwlargo", keep: ["vfw_tremble", "A pebble of the Trembling Mountain", "🏔️"], start: vfwAt("benga", 8, 6), jump: 1, intro: "Down the Nile, and the Trembling Mountain",
cast: [vfwCast(VFW_PF, vfwAt("tremb", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("tremb", -3, 3)), vfwCast(VFW_PJ, vfwAt("tremb", 4, 4), Math.PI)],
steps: [
vRead(),
vfwFly("North along the Nile from its source, past its first cataracts.", [{ at: "benga", dx: 8, dz: 6, up: 10 }, { at: "benga", dx: -80, dz: -300, up: 200, say: "💦 " + QF("Those are the cataracts of Makedo, in the third degree of latitude.") }, { at: "tremb", dx: 100, dz: 300, up: 250, say: "🏞️ " + QF("Oh, if we could only have followed the course of the Nile for a few hours!") }], "🎈 Down the Nile!", { land: false }),
vNote("🧭 The wind turns", QF("No, Dick; and I'm afraid that we shall have some trouble in getting to Gondokoro.") + " The wind is pushing them west, away from the river. " + QF("I am sorry for it; but, at last, we have succeeded in connecting the explorations from the east with those from the north; and we must not complain."), "▶ A mountain"),
vfwFly("Toward the mountain the Arabs say trembles.", [{ at: "tremb", dx: 100, dz: 300, up: 250 }, { at: "tremb", dx: 20, dz: 40, up: 100, say: "⛰️ " + QF("That is Mount Longwek, the Trembling Mountain of the Arabs.") }, { at: "tremb", dx: 6, dz: 6, up: 10 }], "🎈 West.", { land: { x: VFW_P.tremb.x + 6, z: VFW_P.tremb.z + 6 }, moor: 8 }),
vPuzzle("🏔️ Why it trembles", "Why do the Arabs call it the Trembling Mountain?", ["They say it trembles the moment a Muslim sets foot on it", "It has earthquakes", "It is made of sand"], 0, ["", "", ""], { yes: "✓ " + QF("About ten the balloon anchored on the side of the Trembling Mountain, so called, because, in Arab tradition, it is said to tremble the instant that a Mussulman sets foot upon it.") }),
vGather("stone", vfwAt("tremb", -10, 10), 4, "A pebble of the mountain", "Pick up four pebbles from the slope: Joe wants to see if the mountain trembles for an Englishman.", { spread: 8, each: "Not a tremor." }),
vTalk("Joe", "Joe has a thought. Ask him.", vC("😄 Joe's thoughts", "Joe wonders why balloons have not been used for everything already. The doctor tells of the aeronauts before them, and of their accidents. " + QF("A similar accident happened to a French aeronaut, Madame Blanchard."), "▶ Onward")),
vNote("🙏 Onward", QF("We shall not lack the courage, shall we?") + " " + QF("Onward, then, and may we have the help of Heaven!"), "▶ The celestial bottle")
] });
VFW_CH.push({ t: "The Celestial Bottle", tune: "fwgalop", keep: ["vfw_arrow", "The arrow Joe caught", "🏹"], start: vfwAt("tremb", 6, 6), jump: 1, intro: "The 1st of May: fig-palms, mammoth trees, and a battle",
cast: [vfwCast(VFW_PF, vfwAt("battle", -30, 40), Math.PI), vfwCast(VFW_PK, vfwAt("battle", -34, 44), Math.PI), vfwCast(VFW_PJ, vfwAt("battle", -26, 44), Math.PI)],
steps: [
vRead(),
vfwFly("West, low over the villages.", [{ at: "tremb", dx: 6, dz: 6, up: 10 }, { at: "tremb", dx: -100, dz: 300, up: 60, say: "🏘️ A village below. Joe has an empty bottle." }, { at: "battle", dx: 100, dz: -300, up: 40 }], "🎈 West, low.", { land: false, sp: 28 }),
vPuzzle("🍾 The bottle", "Joe throws an empty bottle down to the villagers. What does he hope?", ["That it will land whole, and they will worship it as a gift from the sky", "That it will hit someone", "That they will throw it back"], 0, ["", "", ""], { yes: "✓ " + QF("So saying, he flung out a bottle, which, of course, was broken into a thousand fragments, while the negroes scampered into their round huts, uttering shrill cries.") }),
vNote("🌳 Trees on trees", QF("A little farther on, Kennedy called out: \"Look at that strange tree!") + " " + QF("The upper part is of one kind and the lower part of another!") + " " + QF("said Joe, \"here's a country where the trees grow on top of each other.\""), "▶ Shouts ahead"),
vfwFly("On, toward shouting and drums ahead.", [{ at: "battle", dx: 100, dz: -300, up: 40 }, { at: "battle", dx: 20, dz: -40, up: 60, say: "⚔️ " + QF("Two hostile tribes were fighting furiously, and the air was dotted with volleys of arrows.") }, { at: "battle", dx: -30, dz: 40, up: 8 }], "⚔️ A battle below!", { land: { x: VFW_P.battle.x - 30, z: VFW_P.battle.z + 40 }, moor: 30, sp: 20 }),
vNote("⚔️ The battle", function () { return "Three hundred warriors with spears, bows, battle-axes; and the women in the fight, too. " + vfwA("The book does not look away from it: those who fall have their heads taken as trophies.", "It is a terrible fight.")(); }, "▶ They see the balloon"),
vPuzzle("🏹 Arrows", "When the warriors see the Victoria, what do they do?", ["Pause, then shoot arrows at her; Joe catches one in his hand", "Run away", "Kneel"], 0, ["", "", ""], { yes: "✓ " + QF("As they at last caught sight of the balloon, there was a momentary pause; but their yells redoubled, and some arrows were shot at the Victoria, one of them coming close enough for Joe to catch it with his hand.") }),
vFind("feather", vfwAt("battle", -28, 42), "The arrow Joe caught", "Joe dropped the arrow he caught when the balloon landed. Pick it up.", {}),
vNote("🎯 Kennedy", "A great warrior, the fiercest of them, is at the front, killing. Kennedy can bear it no longer. " + QF("I can hold back no longer,\" and, as he spoke, the huge savage, struck full in the forehead with a rifle-ball, fell headlong to the ground."), "▶ Away"),
vNote("🎈 Up and away", QF("The balloon rose as it expanded; the howlings of the brutal horde, in the delirium of their orgy, pursued them for a few minutes; but, at length, borne away toward the south, they were carried out of sight and hearing of this horrible spectacle of canniba") + "lism.", "▶ Night")
] });
VFW_CH.push({ t: "Strange Sounds", tune: "fwfuneral", keep: ["vfw_bark", "A strip of baobab bark", "🌳"], start: vfwAt("battle", -30, 40), jump: 1, intro: "The night of the 1st of May: a cry in French",
cast: [vfwCast(VFW_PF, vfwAt("mission", 68, 6), -Math.PI / 2), vfwCast(VFW_PK, vfwAt("mission", 72, 12), -Math.PI / 2), vfwCast(VFW_PJ, vfwAt("mission", 73, 8), -Math.PI / 2)],
steps: [
vRead(),
vfwFly("On in the dusk, to a tall tree near a village, to anchor for the night.", [{ at: "battle", dx: -30, dz: 40, up: 30 }, { at: "mission", dx: 300, dz: 100, up: 200, say: "🌙 Dusk; a village behind its palisade, fires inside." }, { at: "mission", dx: 70, dz: 10, up: 30 }], "🎈 South-west.", { land: { x: VFW_P.mission.x + 70, z: VFW_P.mission.z + 8 }, moor: 16 }),
vNote("🌑 The tree", QF("He had made fast to a very tall tree, from which he could distinguish only a confused mass through the gloom.") + " Dick hears something in the dark below.", "▶ Listen"),
vTalk("Dick Kennedy", "Kennedy and Joe mean to climb down the tree to see. Go with them.", vC("🏴 Kennedy", QF("said Kennedy, \"will climb down the tree by the ladder.\"") + " And the doctor: " + QF("Don't use your weapons, excepting at the last extremity!"), "▶ Down the ladder")),
vGo(vfwAt("mission", 70, 10), "Climb down into the fork of the great tree and keep still.", { r: 4 }),
vHold(vfwAt("mission", 70, 10), 10, "Keep very still in the branches and listen."),
vPuzzle("🐍 Something climbing", "Joe hears a rubbing on the bark below. Something is climbing up. What?", ["Warriors from the village, climbing up toward the balloon", "A snake", "The wind"], 0, ["", "Joe fears so. " + QF("I'd prefer the savages, for I have a horror of those snakes."), ""], { yes: "✓ Two shots in the dark; the climbers drop away." }),
vNote("📣 'A moi!'", QF("A human voice had, distinctly, called aloud in the French language—") + " " + QF("Undoubtedly, that supernatural cry, 'A moi! a moi!' comes from a Frenchman in the hands of these barbarians!"), "▶ The doctor answers"),
vTalk("Dr Samuel Fergusson", "The doctor stands up in the car. Hear what he calls.", vC("📣 In French", "He makes a trumpet of his hands. " + QF("Whoever you are, be of good cheer!") + " They will come for him in the morning.", "▶ Morning")),
vGo(vfwAt("mission", 30, 0), "In the first light, creep toward the village palisade and look in.", { r: 6 }),
vNote("✝️ The missionary", "In the middle of the village, tied to a stake, a man in black: a missionary, a priest, nearly dead. The people are dancing round him; tonight they mean to kill him.", "▶ A plan"),
vFind("wood", vfwAt("mission", 70, 12), "Baobab bark", "A strip of bark torn off the tree where Dick and Joe hid. Keep it.", {})
] });
VFW_CH.push({ t: "The Jet of Light", tune: "fwhymn", keep: ["vfw_light", "The jet of light", "💡"], start: vfwAt("mission", 70, 8), intro: "The 2nd of May: the rescue",
cast: [{ key: "miss", name: "The missionary, a Lazarist priest", role: "priestfw", at: vfwAt("mission", 0, -8), ry: Math.PI, persona: VFW_MI, greet: "Thank you... thank you, my brothers." },
vfwCast(VFW_PF, vfwAt("mission", 70, 6), -Math.PI / 2), vfwCast(VFW_PK, vfwAt("mission", 72, 12), -Math.PI / 2), vfwCast(VFW_PJ, vfwAt("mission", 73, 8), -Math.PI / 2)],
steps: [
vRead(),
vPuzzle("💡 The plan", "How can three men in a balloon take a prisoner out of the middle of a village full of warriors, at night?", ["Come down out of the dark over the stake with a dazzling electric light, and lift him up while they're terrified", "Shoot their way in", "Wait till morning"], 0, ["", "", ""], { yes: "✓ The doctor's Bunsen battery can make a light brighter than any lamp on earth." }),
vfwFly("Over the village in the dark, low, then the light!", [{ at: "mission", dx: 70, dz: 8, up: 10 }, { at: "mission", dx: 30, dz: 0, up: 30, say: "🌑 Dark. The fires, the dancing." }, { at: "mission", dx: 2, dz: -8, up: 8, say: "💡 " + QF("Ferguson darted his powerful electric jet toward various points of space, and caused it to rest on a spot from which shouts of terror were heard.") }], "🎈 Quiet now...", { land: { x: VFW_P.mission.x + 2, z: VFW_P.mission.z - 4 }, moor: 4, sp: 14 }),
vNote("☄️ Like a comet", QF("The crowd of blacks, when they saw the balloon over their heads, like a huge comet with a train of dazzling light, were seized with a terror that may be readily imagined."), "▶ Get him!"),
vTalk("The missionary, a Lazarist priest", "Run to the stake and cut the missionary free!", vC("✝️ Saved", QF("he with a sad smile replied in English, \"saved from a cruel death!") + " " + QF("My brethren, I thank you, but my days are numbered, nay, even my hours, and I have but little longer to live."), "▶ Up!")),
vNote("⬆️ A leap", QF("said Joe, \"one of those cursed blacks is hanging to the car!\"") + " A warrior clings on; then lets go, and the water-tank goes with him. " + QF("The balloon, thus suddenly lightened, made a leap of three hundred feet into the air, amid the howlings of the tribe whose prisoner thus escaped them in a blaze of dazzling light."), "▶ The priest"),
vfwFly("Up and away in the dark with the missionary in the car.", [{ at: "mission", dx: 2, dz: -4, up: 10 }, { at: "mission", dx: -200, dz: -100, up: 300, say: "🌌 Darkness again; the howls die away below." }, { at: "volc", dx: 300, dz: -200, up: 400 }], "⬆️ Up!", { land: false }),
vNote("✝️ A Lazarist", QF("I am a priest of the Lazarist mission.") + " " + QF("The missionary was a poor young man from the village of Aradon, in Brittany, in the Morbihan country.") + " He came alone to the tribes of the Nile, to teach and to heal, and they held him captive for months.", "▶ A light ahead"),
vPuzzle("🌋 A great light", "In the evening Joe sees a great light in the west. What is it?", ["A volcano in full eruption", "A city", "A forest fire"], 0, ["", "", ""], { yes: "✓ " + QF("It is, perhaps, only a volcano in full activity,\" said he.") }),
vfwFly("Up to six thousand feet, over the volcano.", [{ at: "volc", dx: 300, dz: -200, up: 400 }, { at: "volc", up: 1800, say: "🌋 " + QF("This obstacle, which could not be turned, had to be crossed, so the cylinder was put to its utmost power, and the balloon rose to the height of six thousand feet, leaving between it and the volcano a space of more than three hundred fathoms.") }, { at: "volc", dx: -300, dz: -300, up: 800, say: "🔴 " + QF("By ten o'clock the volcano could be seen only as a red point on the horizon, and the balloon tranquilly pursued her course in a less elevated zone of the atmosphere.") }], "🌋 Up!", { land: false, sp: 40 }),
vNote("🙏 Who are you?", QF("But you, my friends, I have not seen you yet, excepting in a dream!") + " " + QF("Who are you—that your names may not be forgotten in my dying prayers?"), "▶ Night")
] });
VFW_CH.push({ t: "Joe in a Fit of Rage", tune: "fwfuneral", keep: ["vfw_quartz", "A lump of gold quartz", "🪨"], start: vfwAt("gold", -4, 10), jump: 1, intro: "The 3rd of May: a death, a grave, and gold",
cast: [vfwCast(VFW_PF, vfwAt("gold", -6, 8), 0), vfwCast(VFW_PK, vfwAt("gold", -10, 8), 0), vfwCast(VFW_PJ, vfwAt("gold", 4, 2), Math.PI / 2)],
steps: [
vRead(),
vNote("🌙 The last night", QF("A magnificent night overspread the earth, and the missionary lay quietly asleep in utter exhaustion.") + " " + QF("Poor young fellow—scarcely thirty years of age!") + " " + QF("Heaven has given him a lovely night, Joe—his last on earth, perhaps!"), "▶ He wakes"),
vNote("🙏 On his knees", QF("Place me upon my knees, my brethren, I beseech you!") + " He prays for them, and for the people who tortured him; then he lies back. " + QF("said the doctor, bending over him, \"dead!\""), "▶ Morning"),
vfwFly("In the morning, down into a ravine among rocks, to bury him.", [{ at: "volc", dx: -300, dz: -300, up: 500 }, { at: "gold", dx: 200, dz: 200, up: 200, say: "⛰️ A ravine among white rocks." }, { at: "gold", dx: -4, dz: 12, up: 10 }], "🎈 Down.", { land: { x: VFW_P.gold.x - 4, z: VFW_P.gold.z + 12 }, moor: 10 }),
vGo(vfwAt("gold", -8, 6), "Go with Kennedy and Joe to find a place for the grave among the rocks.", { r: 4 }),
vGather("stone", vfwAt("gold", -14, 4), 6, "A heavy stone", "Bring six stones to cover the grave, so the beasts cannot reach him.", { spread: 8, each: "A heavy white stone, strangely heavy." }),
vSpot("The missionary's grave", "Stand by the grave while the doctor says the prayers.", {}),
vNote("🪨 Strange stones", QF("Do you know, now, in what kind of soil that man of self-denial, that poor one in spirit, has just been buried?") + " " + QF("That priest, who took the oath of perpetual poverty, now reposes in a gold-mine!"), "▶ Gold!"),
vTalk("Joe", "Joe is staring at the rocks, wild-eyed. Go to him.", vC("💰 Joe and the gold", QF("All that is true,\" replied Joe, \"but gold!") + " " + QF("He did so, too, with all his might, and soon had collected more than a thousand pieces of quartz, which contained gold enclosed as though in an extremely hard crystal casket."), "▶ The doctor")),
vPuzzle("⚖️ Ballast", "The doctor smiles, and lets Joe load the car with gold. Why?", ["Because it is heavy, and they can use it as ballast, and throw it out when they must", "Because they will be rich", "Because Joe is too angry"], 0, ["", "", ""], { yes: "✓ A precious ballast. Joe does not yet see what that means: that, sooner or later, it will go overboard." }),
vFind("stone", vfwAt("gold", 2, 0), "A lump of gold quartz", "A lump of white quartz with gold shining in it, left by the grave. Keep one.", {}),
vNote("📍 The bearings", QF("The doctor watched him with a smile; and, while Joe went on, he took the bearings, and found that the missionary's grave lay in twenty-two degrees twenty-three minutes east longitude, and four degrees fifty-five minutes north latitude."), "▶ Away")
] });
VFW_CH.push({ t: "The Wind Dies Away", tune: "fwdesert", keep: ["vfw_pint", "The last pint of water", "💧"], start: vfwAt("gold", -4, 12), intro: "The 4th to the 6th of May: toward the desert, short of water",
cast: [vfwCast(VFW_PF, vfwAt("desert", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("desert", -3, 3)), vfwCast(VFW_PJ, vfwAt("desert", 4, 4), Math.PI)],
steps: [
vRead(),
vfwFly("North, the land drying beneath them.", [{ at: "gold", dx: -4, dz: 12, up: 10 }, { at: "gold", dx: -60, dz: -400, up: 300, say: "🌾 Grass going brown; fewer trees; no rivers." }, { at: "desert", dx: 100, dz: 500, up: 300, say: "🏜️ " + QF("He was thinking, not without secret terror, probably, of the vast solitudes of Sahara—for there whole weeks sometimes pass without the caravans meeting with a single spring of water.") }], "🎈 North.", { land: false, sp: 28 }),
vPuzzle("💧 The tank", "Why are they short of water already?", ["The water-tank went overboard with the warrior who clung to the car", "Joe drank it", "It leaked"], 0, ["", "", ""], { yes: "✓ " + QF("But, the hundred pounds of water that we threw overboard would be very useful to us now; it would be thirteen or fourteen days more of progress secured, or quite enough to carry us over this desert.\"") }),
vPuzzle("🔥 No water, no fire", "Why does no water mean no going up?", ["The cylinder's flame is made from water split into gas: no water, no heat, no rising", "They cannot cook", "The silk dries out"], 0, ["", "", ""], { yes: "✓ " + QF("The doctor might have escaped this intense heat by rising into a higher range, but, in order to do so, he would have had to consume a large quantity of water, a thing that had now become impossible.") }),
vNote("⚖️ Joe's stones", QF("Now don't you think that it's Joe's cargo of stone that is keeping us back?") + " Joe will not hear of it. Not yet.", "▶ The situation"),
vfwFly("The wind dying; they drift, slower and slower.", [{ at: "desert", dx: 100, dz: 500, up: 300 }, { at: "desert", dx: 20, dz: 100, up: 200, say: "😶 No wind. The balloon hangs in the heat." }, { at: "desert", dx: 6, dz: 6, up: 10 }], "🎈 Drifting.", { land: { x: VFW_P.desert.x + 6, z: VFW_P.desert.z + 6 }, moor: 8, sp: 10 }),
vTalk("Dr Samuel Fergusson", "The doctor sits apart, figuring. Ask him how things stand.", vC("📋 Flatly stated", "Eight pints of water. Three and a half days. " + QF("In distance, yes; but in duration, no, should the wind leave us; and it, even now, has a tendency to die away altogether."), "▶ The others answer")),
vTalk("Dick Kennedy", "Ask Kennedy what he thinks.", vC("🏴 Kennedy", QF("responded Kennedy, \"but we must not despair.") + " " + QF("Put us on short allowance, then, doctor,"), "▶ Joe")),
vGather("stone", vfwAt("desert", -10, 10), 4, "A bleached bone", "The sand is strewn with the bones of beasts that died here. Pick up four, to mark the way back to the balloon if a wind of sand comes.", { spread: 12, each: "Bleached white." }),
vNote("🌌 Nights of the Equator", "The night falls clear and cold, stars to the horizon. One night more.", "▶ A little philosophy")
] });
VFW_CH.push({ t: "A Little Philosophy", tune: "fwgymno", keep: ["vfw_mirage", "A glimpse of the Victoria in the mirage", "🪞"], start: vfwAt("desert", 6, 6), intro: "Friday the 9th of May: a cloud, a fog, another balloon, and a well",
cast: [vfwCast(VFW_PF, vfwAt("well", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("well", -3, 3)), vfwCast(VFW_PJ, vfwAt("well", 4, 4), Math.PI)],
steps: [
vRead(),
vNote("🤔 Philosophy", QF("Oh, it is well to philosophize a little, Dick; it does no harm.") + " " + QF("Let us philosophize, then, if you will; we have time enough before us; we are hardly moving; the wind is afraid to blow; it sleeps."), "▶ A cloud"),
vNote("☁️ Clouds in the east", QF("put in Joe; \"I think I see some banks of clouds in the east.\"") + " " + QF("But this is Friday, master, and I'm afraid of Fridays!"), "▶ Up into it"),
vfwFly("Up into the cloud, hoping for its wind.", [{ at: "desert", dx: 6, dz: 6, up: 10 }, { at: "desert", dx: -40, dz: -60, up: 500, say: "🌫️ " + QF("The balloon, completely enveloped in the vapor, gained a little increase of speed, perhaps, and that was all.") }, { at: "desert", dx: -80, dz: -150, up: 520, say: "🎈 " + QF("Another balloon! and other passengers, like ourselves!") }], "🎈 Into the fog!", { land: false, sp: 20 }),
vPuzzle("🎈 Another balloon?", "There is another balloon beside them in the fog, its people waving a flag just as Kennedy does. Who are they?", ["Themselves: it is a mirage of the Victoria in the cloud", "Englishmen", "Frenchmen"], 0, ["", "", ""], { yes: "✓ " + QF("It means,\" said the doctor, laughing, \"that it is you, Dick, yourself, making that signal to yourself; or, in other words, that we see ourselves in the second balloon, which is no other than the Victoria.\"") }),
vNote("🌴 Palms!", QF("At six o'clock the balloon was floating over the palm-trees.") + " " + QF("Palm-trees!\" exclaimed Ferguson; \"why, then there's a spring—a well!\""), "▶ Down"),
vfwFly("Down to the palms and the well.", [{ at: "desert", dx: -80, dz: -150, up: 520 }, { at: "well", dx: 30, dz: 20, up: 60, say: "🌴 A few palms, and a ring of stones: a well." }, { at: "well", dx: 4, dz: 6, up: 10 }], "🎈 Down!", { land: { x: VFW_P.well.x + 4, z: VFW_P.well.z + 6 }, moor: 6 }),
vSpot("The well", "Run to the well!", {}),
vNote("🕳️ Dry", QF("They then hastened to the well, and penetrated to the interior by a flight of steps that was now nothing but dust.") + " Nothing. Sand to the bottom, and the bones of camels.", "▶ The caravan"),
vGather("stone", vfwAt("well", -12, -6), 5, "A trace of the caravan", "Search round the well: a broken water-skin, a strap, camels' bones. A caravan came here and found nothing too. Look at five of its traces.", { spread: 10, each: "A caravan's leavings, long dry." }),
vNote("🌑 Night at the well", "They sleep by the dry well under the dead palms. The water is almost gone.", "▶ 113 degrees")
] });
VFW_CH.push({ t: "One Hundred and Thirteen Degrees", tune: "fwdesert", keep: ["vfw_therm", "The thermometer at 113°", "🌡️"], start: vfwAt("well", 4, 6), intro: "The 10th of May: the cylinder goes out",
cast: [vfwCast(VFW_PF, vfwAt("well", 6, 8), Math.PI), vfwCast(VFW_PK, vfwAt("well", -4, 8), Math.PI / 2), vfwCast(VFW_PJ, vfwAt("well", 2, 12), Math.PI)],
steps: [
vRead(),
vTalk("Dr Samuel Fergusson", "The doctor is at the car, making his last try. Ask him.", vC("🔥 The last try", QF("We must endeavor, just once more, to find an atmospheric current to bear us away from here, and, to that end, must risk our last resources.") + " " + QF("The cylinder can work only six hours longer; and, if in that time we shall not have found either a well or a spring of water, God alone knows what will become of us!\""), "▶ Up")),
vfwFly("Up, searching every height for a wind.", [{ at: "well", dx: 4, dz: 6, up: 10 }, { at: "well", dx: 0, dz: 0, up: 600, say: "😶 Nothing at six hundred feet." }, { at: "well", dx: 10, dz: -10, up: 1200, say: "😶 Nothing at twelve hundred." }, { at: "well", dx: 4, dz: 6, up: 10, say: "🛑 " + QF("At length the feeding-supply of water gave out; the cylinder was extinguished for lack of gas; the Buntzen battery ceased to work, and the balloon, shrinking together, gently descended to the sand, in the very place that the car had hollowed out there.") }], "🎈 Up!", { land: { x: VFW_P.well.x + 4, z: VFW_P.well.z + 6 }, moor: 1, sp: 24 }),
vNote("🌡️ The heat", QF("I'm choking, and the heat is getting worse!") + " " + QF("he added, consulting the thermometer; \"one hundred and forty degrees!\"") + " In the shade of the car.", "▶ Pinned"),
vTalk("Dick Kennedy", "Kennedy is lying in the sand. Go to him.", vC("🏴 Kennedy", QF("for here we are pinned to the ground, like a bird with broken wings.\"") + " " + QF("With this difference, however, my dear Dick, that our wings are unhurt, and I hope that we shall be able to use them again."), "▶ Night")),
vGo(vfwAt("well", -60, -40), "At night the doctor walks out into the desert alone, to think. Go with him a little way.", { r: 10 }),
vHold(vfwAt("well", -60, -40), 12, "Stand in the silence of the desert under the stars, with nothing in any direction but sand."),
vGo(vfwAt("well", 2, 10), "Walk back to the balloon before you lose sight of it.", { r: 5 }),
vTalk("Joe", "Joe is sitting up awake by the car. Ask him how long.", vC("😄 Joe", "Joe will give himself one day more. Then, if nothing comes, he has a plan of his own: he will go off across the sand alone, and leave the others his water.", "▶ 'Don't you dare'"))
] });
VFW_CH.push({ t: "Terrific Heat", tune: "fwfuneral", keep: ["vfw_mane", "A tuft of lion's mane", "🦁"], start: vfwAt("well", 4, 6), intro: "The 11th and 12th of May: the last drops, the simoom, the oasis",
cast: [vfwCast(VFW_PF, vfwAt("oasis", -18, -14), Math.PI / 4), vfwCast(VFW_PK, vfwAt("oasis", -14, -12), Math.PI / 4), vfwCast(VFW_PJ, vfwAt("oasis", -10, -10), Math.PI / 4)],
steps: [
vRead(),
vNote("🏜️ The land of despair", QF("Well might you be called the land of despair!") + " The last drops of water. Kennedy, half mad with thirst, drinks from a flask and spits it out: " + QF("he yelled, in his madness, \"it's nothing but salt water!\""), "▶ Another day"),
vPuzzle("🌪️ A wall of sand", "On the 12th, the doctor sees a great wall of sand coming over the desert toward them. What is it?", ["The simoom, the desert's whirlwind", "An army", "A flood"], 0, ["", "", ""], { yes: "✓ " + QF("The simoom!\" he exclaimed.") + " It could tear the balloon to pieces; it could also carry them out of here." }),
vfwFly("Up and away on the simoom!", [{ at: "well", dx: 4, dz: 6, up: 6 }, { at: "well", dx: -30, dz: -20, up: 80, say: "🌪️ " + QF("The simoom, in fact, came rushing on like a thunderbolt, and a moment later the balloon would have been crushed, torn to atoms, annihilated.") }, { at: "oasis", dx: 80, dz: 30, up: 150, say: "🌴 " + QF("The balloon, which had again lost its momentum, was floating in sight of an oasis, a sort of islet studded with green trees, thrown up upon the surface of this sandy ocean.") }, { at: "oasis", dx: -16, dz: -12, up: 10 }], "🌪️ Hold on!", { land: { x: VFW_P.oasis.x - 20, z: VFW_P.oasis.z - 16 }, moor: 6, sp: 46 }),
vNote("🦁 A roar", QF("The roar of a lion!\" said Joe.") + " " + QF("There, under a palm-tree, stood an enormous black-maned lion, crouching for a spring on his antagonist.") + " And then: " + QF("Another lion!\" exclaimed Joe."), "▶ The water is behind them"),
vPuzzle("🔫 The lives of all", "Kennedy and Joe go in with their guns. What does the doctor tell them?", ["Be careful: the lives of all three depend on each one", "Run if they come", "Shoot at once"], 0, ["", "", ""], { yes: "✓ " + QF("The lives of all depend upon the life of one.") }),
vGo(vfwAt("oasis", 8, 4), "Go in under the palms toward the spring, your gun ready.", { r: 5 }),
vHold(vfwAt("oasis", 8, 4), 6, "Hold steady while Kennedy aims at the lion."),
vNote("💧 The flask", QF("The lioness, with a frightful howl of agony, rolled down the steps, overturning Joe in her fall.") + " " + QF("Joe leaped to his feet, clambered over the body of the dead lioness, and handed up the flask full of sparkling water to his master."), "▶ Drink"),
vSpot("The spring", "Drink at the spring.", {}),
vFind("feather", vfwAt("oasis", 14, 8), "A tuft of lion's mane", "A tuft of the black mane caught on a thorn by the spring. Keep it.", {})
] });
VFW_CH.push({ t: "An Evening of Delight", tune: "fwmorning", keep: ["vfw_date", "A date from the oasis", "🌴"], start: vfwAt("oasis", -12, -8), intro: "The 12th and 13th of May: water, food, and the barometer",
cast: [vfwCast(VFW_PF, vfwAt("oasis", -6, 6), Math.PI / 2), vfwCast(VFW_PK, vfwAt("oasis", -8, 10), Math.PI / 2), vfwCast(VFW_PJ, vfwAt("oasis", -2, 10), -Math.PI / 2)],
steps: [
vRead(),
vNote("🌴 Delight", QF("What a strange succession of annoyances and enjoyments!") + " " + QF("Such abundance as this after such privations; such luxury after such want!"), "▶ Joe cooks"),
vTalk("Joe", "Joe is cooking antelope steaks under the palms. Ask him for one.", vC("🍖 Joe's dinner", "Roasted on the coals, with dates. " + QF("Kennedy, always hoping though that you may never have occasion to do the same for me!") + " says Joe, when Dick thanks him for the water.", "▶ Raw meat?")),
vTalk("Dr Samuel Fergusson", "The doctor is in a story-telling mood. Ask him about raw meat.", vC("📖 James Bruce", "The Scottish traveller Bruce, he says, once ate meat cut from a live cow, as they did in Abyssinia. " + QF("Tell it to us, doctor; we've time enough to hear it,") + " " + QF("said Joe, \"and if the Scotchman found it lie heavy on his stomach, he got no more than he deserved."), "▶ Water first")),
vPuzzle("💧 Water, or food?", "Which can a man go without longer?", ["Food: a man without water dies far sooner than one without food", "Water", "They are the same"], 0, ["", "", ""], { yes: "✓ " + QF("Undoubtedly, and persons deprived of food hold out longer than those deprived of water.") }),
vGather("seed", vfwAt("oasis", 20, -10), 6, "A water-skin filled", "Fill the water-cases at the spring for the rest of the desert: six of them.", { spread: 6, each: "Full, and cold." }),
vHold(vfwAt("oasis", -4, 8), 10, "Camp out under the palms and sleep, with water within reach for the first time in a week."),
vNote("📉 The barometer", "In the morning the barometer falls; then rises again. A storm is coming, and with it, a wind.", "▶ Away"),
vFind("seed", vfwAt("oasis", -10, 14), "A date", "A ripe date fallen from the palms. Take it for the road.", {})
] });
VFW_CH.push({ t: "Signs of Vegetation", tune: "fwmorning", keep: ["vfw_benoue", "A reed from the River Benoue", "🌾"], start: vfwAt("oasis", -12, -8), jump: 1, intro: "The 13th to the 15th of May: out of the desert, Adamova and Mount Mendif",
cast: [vfwCast(VFW_PF, vfwAt("adam", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("adam", -3, 3)), vfwCast(VFW_PJ, vfwAt("adam", 4, 4), Math.PI)],
steps: [
vRead(),
vfwFly("Away from the oasis on the storm's wind, south-west, out of the desert at last.", [{ at: "oasis", dx: -16, dz: -12, up: 8 }, { at: "oasis", dx: -100, dz: 600, up: 400, say: "🌬️ " + QF("From the moment of their departure, the travellers moved with great velocity.") + " " + QF("They longed to leave behind them the desert, which had so nearly been fatal to them.") }, { at: "adam", dx: 100, dz: -800, up: 400, say: "🌳 Green! Trees, grass, rivers again." }, { at: "adam", dx: 30, dz: -60, up: 120 }], "🎈 Away from the sand!", { land: false, sp: 40 }),
vNote("🐪 Camels?", QF("Well, sir, it's just a notion that's got into my head: we might hitch them to the car, and make them tow us along.") + " " + QF("You see that the whole thing is the top-flower of fancy, but has nothing in common with our style of locomotion."), "▶ Adamova"),
vPuzzle("🗺️ Linked", "Over Adamova, what does the doctor say they have done?", ["Linked the routes of Burton and Speke in the east with those of Barth in the west", "Found the Niger", "Reached the sea"], 0, ["", "", ""], { yes: "✓ Barth came south to Adamova and the River Benoue in 1851; now the whole width of Africa is joined, east to west." }),
vfwFly("Down to a village of Adamova by the Benoue.", [{ at: "adam", dx: 30, dz: -60, up: 120 }, { at: "adam", dx: 40, dz: 6, up: 10 }], "🎈 Down.", { land: { x: VFW_P.adam.x + 40, z: VFW_P.adam.z + 6 }, moor: 10, sp: 20 }),
vTalk("A farmer of Adamova", "A farmer has come from his millet to see. Speak with him.", vC("🌾 Adamova", "The River Benoue, he says, flows west to the great river, and the great river goes to the sea. The mountains? The Atlantika; and to the north, Mendif.", "▶ Fresh food")),
vGather("seed", vfwAt("adam", 60, 0), 5, "A head of millet", "He gives you millet for beads: gather five heads from the field's edge.", { spread: 8, each: "Millet, ripe." }),
vfwFly("North to Mount Mendif.", [{ at: "adam", dx: 40, dz: 6, up: 10 }, { at: "mendif", dx: 60, dz: 400, up: 400, say: "⛰️ Mount Mendif ahead, alone on the plain." }, { at: "mendif", dx: 10, dz: 10, up: 12 }], "🎈 North.", { land: { x: VFW_P.mendif.x + 10, z: VFW_P.mendif.z + 10 }, moor: 8 }),
vGo(vfwAt("mendif", 30, -40), "Climb a little way up the rocks of Mendif and look north toward Lake Chad.", { r: 10 }),
vFind("wood", vfwAt("mendif", 8, 12), "A reed of the Benoue", "A reed from the River Benoue, carried in the car. Keep it.", {})
] });
VFW_CH.push({ t: "Mosfeia", tune: "fwgalop", keep: ["vfw_pigeon", "A pigeon's feather", "🕊️"], start: vfwAt("mendif", 10, 10), intro: "The 11th of May: Kernak, capital of Loggoum, and the incendiary pigeons",
cast: [vfwCast(VFW_PF, vfwAt("kernak", 4, 140), Math.PI), vfwCast(VFW_PK, vfwAt("kernak", 0, 142), Math.PI), vfwCast(VFW_PJ, vfwAt("kernak", 8, 142), Math.PI)],
steps: [
vRead(),
vfwFly("North over Mosfeia toward the land of Loggoum.", [{ at: "mendif", dx: 10, dz: 10, up: 12 }, { at: "kernak", dx: 100, dz: 600, up: 300, say: "🗺️ " + QF("My dear fellow, we are now upon the very track of Major Denham.") }, { at: "kernak", dx: 10, dz: 150, up: 60 }], "🎈 North.", { land: { x: VFW_P.kernak.x + 4, z: VFW_P.kernak.z + 140 }, moor: 12 }),
vNote("🪦 Graveyard", QF("Yes, this country is fatal to travellers.") + " Denham, Clapperton, Oudney, Vogel: " + QF("this vast country might well be called the graveyard of European travellers."), "▶ Kernak"),
vPuzzle("🧙 Supernatural", "The people below take the balloon for something supernatural. What does Kennedy wish?", ["That they'd be taken for plain men, to give the people a fair idea of Europeans", "That they'd be taken for gods", "Nothing"], 0, ["", "", ""], { yes: "✓ " + QF("said the Scot, \"in the point of view that affects civilization; it would be better to pass for mere men.") }),
vGo(vfwAt("kernak", 0, 110), "Walk in at the south gate of Kernak's wall.", { r: 8 }),
vTalk("The governor of Kernak", "The governor is on the square in a red robe, shouting at the sky. Go and see.", vC("😠 The governor", "Becalmed above his city, the Victoria hangs there for hours, and the governor and his whole court come out to glare at it and shout.", "▶ They attack")),
vPuzzle("🕊️ Pigeons", "How do the people of Kernak try to bring the Victoria down?", ["They tie burning stuff to pigeons and let them fly at the balloon", "They shoot arrows", "They throw stones"], 0, ["", "", ""], { yes: "✓ The incendiary pigeons: they fly up trailing fire straight at the gas!" }),
vGo(vfwAt("kernak", 4, 140), "Run back out of the gate to the balloon!", { r: 6 }),
vFind("feather", vfwAt("kernak", 6, 144), "A pigeon's feather", "A singed feather that landed by the car before you went up. Keep it.", {}),
vfwFly("Up! Higher than the pigeons can fly!", [{ at: "kernak", dx: 4, dz: 140, up: 10 }, { at: "kernak", dx: 0, dz: 60, up: 120, say: "🔥 Pigeons trailing fire, all round them! Kennedy fires; the doctor turns the flame full on." }, { at: "kernak", dx: -60, dz: -200, up: 800, say: "✓ Out of reach. Far below, the little fires fall back on Kernak." }], "🔥 Up!", { land: false, sp: 30 }),
vNote("🌙 Night", "In the night the wind rises at last, and the Victoria moves away north-west, toward the great lake of the Sudan.", "▶ Lake Chad")
] });
VFW_CH.push({ t: "Departure in the Night-Time", tune: "fwhebrides", keep: ["vfw_lakewater", "A flask of Lake Chad's water", "🫙"], start: vfwAt("kernak", -60, -200), jump: 1, intro: "The 12th of May: the Shari, and Lake Chad",
cast: [vfwCast(VFW_PF, vfwAt("chad", 4, 6), Math.PI), vfwCast(VFW_PK, vfwAt("chad", -4, 4), Math.PI / 2), vfwCast(VFW_PJ, vfwAt("chad", 2, 10), Math.PI)],
steps: [
vRead(),
vNote("🌙 Three o'clock", QF("About three o'clock in the morning, Joe, who was then on watch, at length saw the city move away from beneath his feet.") + " " + QF("The Victoria was once again in motion, and both the doctor and Kennedy awoke."), "▶ North"),
vfwFly("North down the River Shari, to Lake Chad.", [{ at: "kernak", dx: -60, dz: -200, up: 300 }, { at: "chad", dx: 80, dz: 300, up: 300, say: "🏞️ " + QF("It was thus, in the midst of rich and verdant landscapes that our travellers passed over the district of Maffatay, and about nine o'clock in the morning reached the southern shore of Lake Tchad.") }, { at: "chad", dx: 4, dz: 6, up: 30 }], "🎈 North!", { land: { x: VFW_P.chad.x + 4, z: VFW_P.chad.z + 8 }, moor: 8 }),
vTalk("Joe", "Joe is in fine spirits. Ask him how the voyage is going.", vC("😄 Joe", QF("Here we are at the end of twenty-five days in good condition, well fed, and well rested.") + " " + QF("We've had too much rest in fact, for my legs begin to feel rusty, and I wouldn't be vexed a bit to stretch them with a run of thirty miles or so!"), "▶ The lake")),
vPuzzle("🫙 The water", "Is the water of Lake Chad salt, or fresh?", ["Fresh, though it has no outlet to the sea", "Salt, like the sea", "Poisonous"], 0, ["", "Joe hoped not.", ""], { yes: "✓ " + QF("Especially now since we've settled the question as to what kind of water there is in Lake Tchad.") }),
vGather("seed", vfwAt("chad", -8, 0), 4, "A flask of lake water", "Fill four flasks at the water's edge among the reeds.", { spread: 6, each: "Sweet water." }),
vGo(vfwAt("chad", -30, -8), "Something huge is wallowing in the reeds along the shore. Go and look, carefully.", { r: 8 }),
vNote("🦛 The hippopotamus", QF("Kennedy had not been able to resist the temptation of firing at a huge hippopotamus.") + " The ball bounces off his hide; he hardly notices. One bullet thrown away.", "▶ On"),
vNote("🌊 The lake", QF("At its greatest length and breadth, it measures about one hundred and twenty miles.") + " " + QF("It will spice our trip with a little variety to sail over a spacious sheet of water."), "▶ Kouka")
] });
VFW_CH.push({ t: "The Capital of Bornou", tune: "fwstorm", keep: ["vfw_condor", "A condor's feather", "🦅"], start: vfwAt("chad", 4, 8), intro: "The 12th of May: the condors, and Joe",
cast: [],
steps: [
vRead(),
vfwFly("Out over Lake Chad, past Kouka on its shore.", [{ at: "chad", dx: 4, dz: 8, up: 30 }, { at: "chad", dx: -100, dz: -60, up: 200, say: "🏙️ " + QF("Kouka really consists of two distinct towns, separated by the \"Dendal,\" a large boulevard three hundred yards wide, at that hour crowded with horsemen and foot passengers.") }, { at: "biddi", dx: 100, dz: 40, up: 250, say: "🏝️ Islands in the lake: the Biddiomahs', who are pirates, the doctor says." }], "🎈 Over the lake.", { land: false, sp: 28 }),
vNote("🦅 Big birds", QF("Don't you see that flock of big birds making for us?") + " " + QF("They are condors, and of the largest size."), "▶ Shoot?"),
vPuzzle("🦅 Leave them be", "Why does the doctor not want Kennedy to shoot at the birds?", ["Their beaks could tear the silk; shooting will only make them attack", "He likes birds", "They are too far"], 0, ["", "", ""], { yes: "✓ " + QF("That would only be exciting them to attack us!") }),
vfwFly("Up! The condors are attacking!", [{ at: "biddi", dx: 100, dz: 40, up: 250 }, { at: "biddi", dx: 60, dz: 20, up: 500, say: "🦅 " + QF("But the condors mounted with him, apparently determined not to part company.") }, { at: "biddi", dx: 30, dz: 0, up: 300, say: "💥 " + QF("Kennedy severed the head of one from its body with his first shot, and Joe broke the wing of another.") }, { at: "biddi", dx: 10, dz: -10, up: 80, say: "💔 A tearing sound: a condor's beak has ripped the outer balloon. They are falling!" }], "🦅 They're coming!", { land: false, sp: 32 }),
vPuzzle("⚖️ Too heavy", "The Victoria is falling fast toward the lake. They have thrown out everything they can. What does Joe do?", ["Jumps overboard into the lake, to lighten the balloon and save the other two", "Throws out the gold", "Climbs up the net"], 0, ["", "He has, already.", ""], { yes: "✓ " + QF("\"Yes, there is!\" called Joe, and with a wave of the hand he disappeared like a flash, over the edge of the car.") }),
vNote("😱 Joe!", QF("Joe!\" exclaimed the doctor, horror-stricken.") + " The balloon, lighter by Joe, shoots up. Joe is a speck in the lake, swimming toward an island.", "▶ The northern shore"),
vfwFly("Down at last on the northern shore of the lake, a long way from Joe.", [{ at: "biddi", dx: 10, dz: -10, up: 400 }, { at: "lari", dx: 40, dz: 40, up: 150 }, { at: "lari", dx: 60, dz: -20, up: 10 }], "🎈 To the shore.", { land: { x: VFW_P.lari.x + 60, z: VFW_P.lari.z - 20 }, moor: 6 }),
vFind("feather", vfwAt("lari", 62, -16), "A condor's feather", "A long black feather caught in the net. Keep it.", {})
] });
VFW_CH.push({ t: "Conjectures", tune: "fwgymno", keep: ["vfw_net", "A knot from the cut net", "🪢"], start: vfwAt("lari", 60, -20), intro: "The 13th of May: the Victoria made smaller, and the search for Joe",
cast: [vfwCast(VFW_PF, vfwAt("lari", 58, -14), 0), vfwCast(VFW_PK, vfwAt("lari", 62, -12), 0)],
steps: [
vRead(),
vNote("🏝️ An island of land", QF("On the morrow, the 13th of May, our travellers, for the first time, reconnoitred the part of the coast on which they had landed.") + " " + QF("It was a sort of island of solid ground in the midst of an immense marsh."), "▶ Joe"),
vTalk("Dick Kennedy", "Kennedy is staring out over the water. Speak to him.", vC("🏴 Kennedy", QF("He was a skilful lad, and had few equals as a swimmer.") + " " + QF("Oh, he's just the lad to get safely out of the scrape, I repeat.") + " " + QF("I have great confidence in his shrewdness and skill."), "▶ The doctor")),
vTalk("Dr Samuel Fergusson", "The doctor has a plan for the balloon. Ask him.", vC("🎈 One balloon", "The outer balloon is torn beyond mending: they will cut it away, and fly on the inner one. " + QF("That will relieve us of six hundred and fifty pounds, a weight not to be despised—and the end is worth the trouble!") + " " + QF("We shall do everything in the world to find our lost friend again."), "▶ Cut it away")),
vGather("wood", vfwAt("lari", 56, -24), 6, "A cut strip of netting", "Help cut the torn outer balloon away from the inner one: six strips of silk and net to carry off and fold.", { spread: 6, each: "Lyons silk, torn by a condor." }),
vNote("🎈 Smaller", QF("The Victoria was thus diminished in size by one fifth, and this difference was sufficiently noticeable to excite Kennedy's surprise."), "▶ Meat"),
vGo(vfwAt("lari", 10, 10), "Kennedy goes to hunt; go with him toward the village of Lari.", { r: 10 }),
vTalk("A woman of Lari", "A woman of Lari will trade. Speak to her.", vC("📿 Lari", "Blue beads for millet: she drives a good bargain. Has she seen a white man swimming? No; but the islands are full of thieves, she says, and the lake is full of crocodiles.", "▶ Search")),
vfwFly("Search the whole lake for Joe, low over every island.", [{ at: "lari", dx: 60, dz: -20, up: 10 }, { at: "biddi", dx: -60, dz: -40, up: 60, say: "🔍 " + QF("We can see nothing,\" said Kennedy, after two hours of search.") }, { at: "biddi", dx: 80, dz: 60, up: 60, say: "🐊 " + QF("One horrible thought glanced across the minds of both Kennedy and the doctor: caymans swarm in these waters!") }, { at: "lari", dx: 60, dz: -20, up: 10, say: "🌇 " + QF("The doctor made out the town of Lari about five o'clock in the evening.") }], "🔍 Look for Joe!", { land: { x: VFW_P.lari.x + 60, z: VFW_P.lari.z - 20 }, moor: 6, sp: 24 }),
vFind("feather", vfwAt("lari", 54, -20), "A knot from the cut net", "A knot from the outer balloon's net. Keep it.", {})
] });
VFW_CH.push({ t: "The Hurricane", tune: "fwstorm", keep: ["vfw_sand", "Sand from the buried caravan", "⏳"], start: vfwAt("lari", 60, -20), intro: "The 14th of May: blown north, the sand-storm, and back",
cast: [vfwCast(VFW_PF, vfwAt("sand", 30, 10), Math.PI), vfwCast(VFW_PK, vfwAt("sand", 34, 12), Math.PI)],
steps: [
vRead(),
vNote("🌪️ Three in the morning", QF("At three o'clock in the morning the wind was raging.") + " " + QF("It beat down with such violence that the Victoria could not stay near the ground without danger.") + " The anchor will not come free; they cut it.", "▶ North!"),
vfwFly("Blown north, helpless, away from Joe.", [{ at: "lari", dx: 60, dz: -20, up: 10 }, { at: "lari", dx: -100, dz: -300, up: 300, say: "😢 " + QF("And now, he is far from us; and the wind is carrying us still farther away with resistless speed!\"") }, { at: "sand", dx: 80, dz: 80, up: 200, say: "🏕️ " + QF("An Arab encampment, tents of striped stuff, some camels, stretching out their viper-like heads and necks along the sand, gave life to this solitude, but the Victoria sped by like a shooting-star, and in this way traversed a distance of") + " sixty miles." }], "🌪️ The hurricane!", { land: false, sp: 50 }),
vNote("😞 Tempting Providence", QF("said he; \"it does not belong to man to undertake such a journey!\"—and a sigh of grief escaped him as he spoke.") + " " + QF("rejoined Ferguson, \"that my heart does not bleed like your own?"), "▶ A cloud of sand"),
vPuzzle("🏜️ The resolution", "What do they resolve, blown far to the north?", ["To go back south for Joe, whatever it costs", "To go on west", "To give up"], 0, ["", "Never.", ""], { yes: "✓ " + QF("Joe forgot himself for our sake; we will sacrifice ourselves for his!") }),
vfwFly("A sand-storm rises below them.", [{ at: "sand", dx: 80, dz: 80, up: 200 }, { at: "sand", dx: 0, dz: 0, up: 120, say: "⏳ " + QF("Amid this tornado, an entire caravan, disorganized, broken, and overthrown, was disappearing beneath an avalanche of sand.") }, { at: "sand", dx: 30, dz: 10, up: 10 }], "⏳ The sand!", { land: { x: VFW_P.sand.x + 30, z: VFW_P.sand.z + 10 }, moor: 6, sp: 30 }),
vGo(vfwAt("sand", 0, 0), "When the wind drops, walk over to the new hillocks of sand.", { r: 8 }),
vNote("⛰️ A tomb", QF("Ere long the sand had accumulated in compact masses; and there, where so recently stretched a level plain as far as the eye could see, rose now a ridgy line of hillocks, still moving from beneath—the vast tomb of an entire caravan!"), "▶ Nothing to be done"),
vGather("stone", vfwAt("sand", 4, 4), 4, "Something of the caravan", "A strap, a water-skin, a bale's corner, a camel's bell, sticking out of the sand. Pick up four.", { spread: 8, each: "Half buried already." }),
vTalk("Dick Kennedy", "The wind has turned to the south. Kennedy has his rifle loaded. Go to him.", vC("🏴 Kennedy at his post", "A wind from the north: back toward the lake, toward Joe. Kennedy will not leave the side of the car, watching the ground with the glass.", "▶ South!"))
] });
VFW_CH.push({ t: "What Happened to Joe", tune: "fwgalop", keep: ["vfw_amulet", "A Biddiomah charm", "🪬"], start: vfwAt("biddi", -4, 8), jump: 1, intro: "Joe's own story, from the moment he jumped",
cast: [{ key: "bid", name: "The sorcerer of the Biddiomahs", role: "chief", at: vfwAt("biddi", 2, -2), ry: Math.PI, persona: "You are the sorcerer of the Biddiomahs, the people of the islands of Lake Chad, in Jules Verne's Five Weeks in a Balloon (the book only), 1862. A stranger fell out of the sky into the lake and swam to your island: he must be a son of the Moon. You treat him with honour, and watch him closely.", greet: "The son of the Moon has come to us out of the water!" }],
steps: [
vRead(),
vNote("🌊 You are Joe", QF("What had become of Joe, while his master was thus vainly seeking for him?") + " " + QF("When he had dashed headlong into the lake, his first movement on coming to the surface was to raise his eyes and look upward.") + " For this chapter, you are Joe.", "▶ The island"),
vfwGoL("biddi", -4, 8, 0, "You swim the last strokes and drag yourself out onto the island's shore."),
vNote("😄 Joe thinks", QF("thought he, \"that I had that idea to throw myself out into the lake!") + " And the people of the island are coming down to the water: " + QF("In fine, he was surrounded by a tribe of Biddiomahs as black as jet."), "▶ Meet them"),
vTalk("The sorcerer of the Biddiomahs", "The sorcerer is waiting for you, with charms round his neck. Go to him.", vC("🌙 A god again", QF("I foresee that they are going to make a god of me again,") + " " + QF("thought he, \"some son of the moon most likely."), "▶ The feast")),
vTalk("A Biddiomah fisherman", "A fisherman is staring at you. Speak to him.", vC("🐟 The fisherman", "He offers you fish, and millet, and a gourd of beer; and keeps his spear close. The god may eat.", "▶ The night")),
vHold(vfwAt("biddi", 0, 0), 8, "In the evening they lead you to a house hung with charms. Stand at its door and look at what lies round it."),
vNote("🦴 Bones", vfwA(QF("When evening came, the sorcerers of the island took him respectfully by the hand, and conducted him to a sort of house surrounded with talismans; but, as he was entering it, Joe cast an uneasy look at the heaps of human bones that lay ") + " round it.", "The house of charms has heaps of bones round it. Joe does not like the look of it at all."), "▶ The water rises"),
vPuzzle("🌊 The island that sank", "In the night Joe wakes up with water round him. What is happening?", ["The island is a floating mat of reeds, and it is sinking", "It is raining", "The lake is flooding"], 0, ["", "", ""], { yes: "✓ " + QF("Island there was none.") + " " + QF("More than one island, that previously seemed to have the solidity of rock, has been submerged in this way; and the people living along the shores of the mainland have had to pick up the unfortunate survivors of these terrible catastrop") + "hes." }),
vfwGoL("marsh", -20, 10, 0, "You swim through the dark to the shore of the lake."),
vGo(vfwAt("marsh", 30, -8), "Walk along the swampy shore to a tree, to rest.", { r: 6 }),
vNote("🐍 The tree of serpents", "The tree is alive with snakes. Joe slides down again in a hurry. Mosquitoes, ants, hunger; a long tramp through the reeds.", "▶ The Victoria!"),
vNote("🎈 She disappears", "Far off, high up: the Victoria! Joe shouts, waves; she does not see him, and goes away. " + QF("The wind blows from the north, and she should be carried back by it toward the lake."), "▶ The swamp"),
vGo(vfwAt("marsh", -10, 20), "Push on through the swamp toward where the balloon went.", { r: 6 }),
vNote("😱 Sinking", QF("In spite of all his efforts, in spite of his desperate struggles, he felt himself sinking gradually in the swampy ooze, and in a few minutes he was buried to his waist.") + " " + QF("he thought, in agony, \"and what a death!\""), "▶ A last cry"),
vFind("stone", vfwAt("marsh", -8, 18), "A Biddiomah charm", "A charm the sorcerer hung round your neck: it came off in the mud. Take it.", {})
] });
VFW_CH.push({ t: "A Throng of People on the Horizon", tune: "fwgalop", keep: ["vfw_ladder", "A rung of the silk ladder", "🪜"], start: vfwAt("sand", 30, 10), jump: 1, intro: "The 15th of May: the Arabs, and Joe caught up flying",
cast: [],
steps: [
vRead(),
vNote("👁️ Kennedy's glass", QF("If I am not greatly mistaken I can see, off yonder in the distance, a throng of men or animals moving.") + " " + QF("It is impossible to make them out yet, but I observe that they are in violent motion, for they are raising a great cloud of dust."), "▶ Follow"),
vfwFly("South toward the cloud of dust.", [{ at: "sand", dx: 30, dz: 10, up: 10 }, { at: "arabs", dx: 200, dz: -200, up: 150, say: "🐎 " + QF("They are Arabs, galloping at the top of their speed; I can make them out distinctly.") }, { at: "arabs", dx: 60, dz: -40, up: 60, say: "🐎 " + QF("By the efforts they make, and the irregularity of their line, I should fancy that those Arabs are pursuing some one, instead of following.\"") }], "🎈 After them!", { land: false, sp: 32 }),
vPuzzle("🐎 Who?", "Who is the rider out in front, the Arabs hard after him?", ["Joe, on a stolen horse!", "An Arab chief", "A messenger"], 0, ["", "", ""], { yes: "✓ " + QF("Yes! it is he! on horseback, and only a hundred paces in advance of his enemies!") }),
vNote("💥 He falls", QF("His horse, evidently exhausted, had just fallen headlong.") + " " + QF("Joe, who had immediately sprung up after his fall, just as one of the swiftest horsemen rushed upon him, bounded like a panther, avoided his assailant by leaping to one side, jumped up behind him on the crupper, seized the Arab by the ") + "throat, and threw him off.", "▶ The ladder"),
vPuzzle("🪜 How?", "The Arabs are twenty lengths behind him. How does the doctor take Joe up?", ["Comes down low over him and throws out the silk ladder for him to catch at the gallop", "Lands and fights", "Shouts to him to hide"], 0, ["", "", ""], { yes: "✓ " + QF("\"Joe, look out for yourself!\" shouted the doctor in his sonorous, ringing voice, as he flung out the ladder, the lowest ratlines of which tossed up the dust of the road.") }),
vfwFly("Low over the horsemen, the ladder trailing in the dust!", [{ at: "arabs", dx: 60, dz: -40, up: 60 }, { at: "arabs", dx: 10, dz: 0, up: 12, say: "🪜 The ladder in the dust; Joe grabs it!" }, { at: "arabs", dx: -80, dz: 40, up: 200, say: "🎈 " + QF("Joe clung with all his strength to the ladder during the wide oscillations that it had to describe, and then making an indescribable gesture to the Arabs, and climbing with the agility of a monkey, he sprang up to his companions, who r") + "eceived him in their arms." }, { at: "aghad", dx: 300, dz: 400, up: 300 }], "🪜 Now!", { land: false, sp: 30 }),
vNote("😴 Saved", QF("The Arabs uttered a scream of astonishment and rage.") + " Joe is in the car, laughing, filthy, starving; and in a moment, asleep.", "▶ West")
] });
VFW_CH.push({ t: "The Western Route", tune: "fwmorning", keep: ["vfw_horseshoe", "A horseshoe of Joe's horse", "🧲"], start: vfwAt("aghad", 30, 60), jump: 1, intro: "The 16th and 17th of May: Joe's story, and a night near Aghades",
cast: [vfwCast(VFW_PF, vfwAt("aghad", 0, 56), 0), vfwCast(VFW_PK, vfwAt("aghad", -4, 58), Math.PI / 2), vfwCast(VFW_PJ, vfwAt("aghad", 4, 58), -Math.PI / 2)],
steps: [
vRead(),
vNote("😴 Twenty-four hours", QF("The doctor and Kennedy kept watch by turns, and Joe availed himself of the chance to sleep most sturdily for twenty-four hours at a stretch.") + " " + QF("They soon passed the town of Zinder, recognized by its spacious place of execution, in the centre of which stands the \"tree of death.\""), "▶ Joe wakes"),
vfwFly("West over the plains toward Aghades.", [{ at: "aghad", dx: 300, dz: 400, up: 300 }, { at: "aghad", dx: 60, dz: 120, up: 150, say: "🏘️ Aghades ahead: a town of the desert's edge, the caravans' meeting-place." }, { at: "aghad", dx: 30, dz: 60, up: 10 }], "🎈 West.", { land: { x: VFW_P.aghad.x + 30, z: VFW_P.aghad.z + 60 }, moor: 8 }),
vTalk("Joe", "Joe has woken up, hungry. Ask him how he is.", vC("😄 Joe", QF("\"There he is! there's our gallant friend—our preserver!\" exclaimed Kennedy, cordially.—\"How goes it, Joe?\"") + " " + QF("Nothing sets a man up like a little pleasure-trip with a bath in Lake Tchad to start on—eh, doctor?\""), "▶ His story")),
vTalk("Dr Samuel Fergusson", "The doctor takes Joe's hand. Hear what he says.", vC("🎩 The doctor", QF("\"Brave fellow!\" said Ferguson, pressing Joe's hand, \"what terrible anxiety you caused us!\"") + " And Joe will not be thanked: " + QF("The best way to settle it,\" replied Joe, \"is to say nothing more about the matter."), "▶ The end of his tale")),
vPuzzle("🐎 Out of the swamp", "Joe was buried to the waist in the swamp. How did he get out, and get the horse?", ["A troop of Arabs passed; he caught at a rope and was pulled out, then took one of their horses in the night", "He swam", "The doctor found him"], 0, ["", "", ""], { yes: "✓ " + QF("At length Joe, continuing his recital, arrived at the point where, sinking in the swamp, he had uttered a last cry of despair.") + " " + QF("My noble, gallant Joe!\" said the doctor, with great feeling.") }),
vGo(vfwAt("aghad", 0, 0), "Walk into Aghades, among the houses of the desert's edge.", { r: 12 }),
vGather("seed", vfwAt("aghad", 10, -10), 4, "Dates for the road", "Buy dates in the market for the rest of the way: four bunches.", { spread: 10, each: "Sweet, from the oases of the north." }),
vNote("🗺️ Timbuktu", "The wind is good for the west: Timbuktu. " + QF("\"Certainly,\" said Joe; \"nobody nowadays can think of making the trip to Africa without going to see Timbuctoo.\""), "▶ The night"),
vHold(vfwAt("aghad", 30, 60), 8, "A night near Aghades: keep the watch by the car, the camels groaning in the dark."),
vFind("stone", vfwAt("aghad", 32, 62), "A horseshoe", "Joe's Arab horse threw a shoe; he kept it. He gives it to you.", {})
] });
VFW_CH.push({ t: "A Rapid Passage", tune: "fwhebrides", keep: ["vfw_niger", "A pebble of the Niger", "🏞️"], start: vfwAt("aghad", 30, 60), intro: "The 18th of May: caravans, rain, and the Niger",
cast: [vfwCast(VFW_PF, vfwAt("niger", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("niger", -3, 3)), vfwCast(VFW_PJ, vfwAt("niger", 4, 4), Math.PI)],
steps: [
vRead(),
vTalk("Dr Samuel Fergusson", "The doctor is worried about the balloon. Ask him why.", vC("🎈 The life-boat", QF("The second balloon is like the life-boat to a ship; in case of wreck we could always take to it and escape.\"") + " " + QF("We have a tendency to sink, and, in order to keep our elevation, I am compelled to give greater dilation to the hydrogen."), "▶ Hurry")),
vfwFly("South-west fast, over the caravans and through the rains.", [{ at: "aghad", dx: 30, dz: 60, up: 10 }, { at: "aghad", dx: -100, dz: 400, up: 300, say: "🐪 " + QF("remarked Joe, pointing to a long file of animals and men winding across the open desert, \"we shall arrive there sooner than that caravan.\"") }, { at: "niger", dx: 200, dz: -600, up: 300, say: "🌧️ Rain, rain, and more rain." }, { at: "niger", dx: 6, dz: 6, up: 10, say: "🏞️ " + QF("At noon the Victoria was passing over a petty town, a mere assemblage of miserable huts, which once was Goa, a great capital.") }], "🎈 Fast!", { land: { x: VFW_P.niger.x + 6, z: VFW_P.niger.z + 6 }, moor: 8, sp: 44 }),
vNote("🏞️ The Niger", QF("It was there,\" said the doctor, \"that Barth crossed the Niger, on his return from Timbuctoo.") + " " + QF("Thus, in its course of twenty-five hundred miles, the Niger has scattered along its banks the most important cities of Africa.\""), "▶ Its explorers"),
vTalk("A Songhai fisherman", "A fisherman is pulling up his canoe. Speak to him.", vC("🛶 The river", "He knows the river from Timbuktu to Say; the sea, he has never seen. White men? One came down the river in a big boat, long ago, and the river took him.", "▶ Mungo Park")),
vPuzzle("🛶 Mungo Park", "Who was the white man in the big boat, the doctor says?", ["Mungo Park, the Scotsman, drowned at Boussa in 1806", "Barth", "Livingstone"], 0, ["", "", ""], { yes: "✓ " + QF("Then came the illustrious Mungo Park, the friend of Sir Walter Scott, and, like him, a Scotchman by birth.") }),
vGather("stone", vfwAt("niger", 30, 10), 4, "A river pebble", "Pick up four pebbles from the Niger's edge for the doctor's collection.", { spread: 8, each: "Smooth, from the great river." }),
vPuzzle("🧭 Caillié", "Which traveller reached Timbuktu disguised as a Muslim, and came back alive to tell of it?", ["René Caillié, the Frenchman, in 1828", "Laing", "Clapperton"], 0, ["", "Laing reached it, and was killed on the way back.", ""], { yes: "✓ " + QF("Ah! had Callie been born in England, he would have been honored as the most intrepid traveller of modern times, as was the case with Mungo Park.") })
] });
VFW_CH.push({ t: "The Country in the Elbow of the Niger", tune: "fwhymn", keep: ["vfw_salt", "A chip of desert salt", "🧂"], start: vfwAt("niger", 6, 6), intro: "The 19th of May: the Hombori Mountains, Kabra, and Timbuktu",
cast: [vfwCast(VFW_PF, vfwAt("timb", -110, 90), 0), vfwCast(VFW_PK, vfwAt("timb", -114, 92), 0), vfwCast(VFW_PJ, vfwAt("timb", -106, 92), 0)],
steps: [
vRead(),
vfwFly("North-west up the Niger, past the ghostly Hombori Mountains.", [{ at: "niger", dx: 6, dz: 6, up: 10 }, { at: "niger", dx: -60, dz: -150, up: 300, say: "🏔️ " + QF("An admirable landscape for the 'Mysteries of Udolpho'!") }, { at: "timb", dx: 200, dz: 200, up: 300, say: "⚓ " + QF("There's Kabra!\" exclaimed the doctor, joyously; \"there is the harbor of Timbuctoo, and the city is not five miles from here!\"") }], "🎈 Up the Niger.", { land: false }),
vNote("🏙️ Timbuktu", QF("In fact, about two o'clock, the Queen of the Desert, mysterious Timbuctoo, which once, like Athens and Rome, had her schools of learned men, and her professorships of philosophy, stretched away before the gaze of our travellers.") + " " + QF("As for the appearance of Timbuctoo, the reader has but to imagine a collection of billiard-balls and thimbles—such is the bird's-eye view!"), "▶ Down"),
vfwFly("Down outside the half-ruined ramparts.", [{ at: "timb", dx: 200, dz: 200, up: 300 }, { at: "timb", dx: -110, dz: 100, up: 20 }], "🎈 Down by the walls.", { land: { x: VFW_P.timb.x - 110, z: VFW_P.timb.z + 96 }, moor: 10, sp: 24 }),
vNote("🧱 Ramparts", QF("It seems to me that I can see half-ruined ramparts,") + " " + QF("But do not look for either palaces or monuments: the sheik is a mere son of traffic, and his royal palace is a counting-house.\""), "▶ Into the city"),
vGo(vfwAt("timb", 0, 0), "Go in through a gap in the ramparts, into the streets of Timbuktu.", { r: 12 }),
vTalk("A marabout of Timbuktu", "A scholar in white robes sits in a doorway with a book. Greet him.", vC("📜 The scholar", "Timbuktu had a hundred schools, he says, and books from all the world of Islam; Barth stayed here a year, nine years ago. " + QF("They were destroyed by the Fouillanes in 1826; the city was one-third larger then, for Timbuctoo, an object generally coveted by all the tribes, since the eleventh century, has belonged in succession to the Touaregs, the Sonrayans, th") + "e Moors, the Fellatahs.", "▶ The market")),
vTalk("A salt trader", "A trader is unloading slabs of salt from his camels. Ask him where it comes from.", vC("🧂 Salt", "Taoudeni, three weeks north across the sand. Here, salt and gold are worth the same, nearly; and the gold comes from the south, from the very country you are going to.", "▶ The counting-house")),
vSpot("The sheik's counting-house", "Look in at the ruler's counting-house.", {}),
vFind("stone", vfwAt("timb", 12, 10), "A chip of salt", "A chip broken off a slab of desert salt. Keep it.", {}),
vNote("🌬️ Whither Heaven wills", "The wind turns south-west. " + QF("said the doctor, \"Heaven may waft us whither it pleases!\"") + " " + QF("said Joe; \"I wouldn't be afraid if it was to go back to Zanzibar by the same road, or to cross the ocean to America.\""), "▶ South")
] });
VFW_CH.push({ t: "Dr Fergusson's Anxieties", tune: "fwdanube", keep: ["vfw_locust", "A grasshopper's wing", "🦗"], start: vfwAt("timb", -110, 96), intro: "The 20th to the 23rd of May: grasshoppers, Jenne, and Sego",
cast: [vfwCast(VFW_PF, vfwAt("sego", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("sego", -3, 3)), vfwCast(VFW_PJ, vfwAt("sego", 4, 4), Math.PI)],
steps: [
vRead(),
vfwFly("South-west along the Niger, over Lake Debo.", [{ at: "timb", dx: -110, dz: 96, up: 20 }, { at: "jenne", dx: 200, dz: -600, up: 300, say: "🌊 " + QF("Unfortunately, it turned still more toward the south, and in a few moments crossed Lake Debo.") }, { at: "jenne", dx: 100, dz: -300, up: 300 }], "🎈 South.", { land: false }),
vPuzzle("🦗 A cloud", "Joe sees a dark cloud coming, and thinks it is rain. What is it?", ["A swarm of grasshoppers, millions of them, that will strip the land", "Rain", "Smoke"], 0, ["", "", ""], { yes: "✓ " + QF("Myriads of grasshoppers, that are going to sweep over this country like a water-spout; and woe to it! for, should these insects alight, it will be laid waste.\"") }),
vfwFly("Through the swarm, to Jenne.", [{ at: "jenne", dx: 100, dz: -300, up: 300, say: "🦗 Grasshoppers rattling on the silk, in the net, in the car, everywhere." }, { at: "jenne", dx: 30, dz: -60, up: 80, say: "🏙️ " + QF("At last the city of Jenne, on a large island, came in sight, with the two towers of its clay-built mosque, and the putrid odor of the millions of swallows' nests accumulated in its walls.") }, { at: "jenne", dx: 6, dz: 70, up: 10 }], "🦗 Through them!", { land: { x: VFW_P.jenne.x + 6, z: VFW_P.jenne.z + 70 }, moor: 8 }),
vGather("feather", vfwAt("jenne", 4, 66), 5, "A grasshopper", "Shake five grasshoppers out of the car's corners.", { spread: 4, each: "A grasshopper, out you go." }),
vGo(vfwAt("jenne", 0, 20), "Walk into Jenne a little way: the doctor wishes they could stay.", { r: 10 }),
vNote("🏙️ Jenne", QF("Jenne is, in fact, quite a commercial city: it supplies all the wants of Timbuctoo.") + " " + QF("said the doctor, \"I should like to alight at this place.") + " But the balloon is sinking, a little every day. " + QF("\"Let us put off the visit until our next trip,\""), "▶ Sego"),
vfwFly("On to Sego, the capital of Bambarra.", [{ at: "jenne", dx: 6, dz: 70, up: 10 }, { at: "sego", dx: 100, dz: -300, up: 200, say: "🌅 " + QF("At four o'clock in the morning the first rays of the sun lighted up Sego, the capital of Bambarra, which could be recognized at once by the four towns that compose it, by its Saracenic mosques, and by the incessant going and coming of ") + "the ferry-boats." }, { at: "sego", dx: 6, dz: 6, up: 10 }], "🎈 Sego.", { land: { x: VFW_P.sego.x + 6, z: VFW_P.sego.z + 6 }, moor: 8 }),
vTalk("Dr Samuel Fergusson", "The doctor is checking the balloon. Ask him how far.", vC("🗺️ Two days", QF("Two more days in this direction, and at this rate of speed, and we'll reach the Senegal River.") + " " + QF("Not altogether; but, if the worst came to the worst, and the balloon were to fail us, we might make our way to the French settlements."), "▶ The wind changes")),
vFind("feather", vfwAt("sego", 10, 8), "A grasshopper's wing", "A wing, left in the car. Keep it.", {})
] });
VFW_CH.push({ t: "The Approaches to Senegal", tune: "fwmountain", keep: ["vfw_awning", "A ring of the awning", "🔩"], start: vfwAt("sego", 6, 6), intro: "The 24th of May: sinking, sinking",
cast: [vfwCast(VFW_PF, vfwAt("seneg", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("seneg", -3, 3)), vfwCast(VFW_PJ, vfwAt("seneg", 4, 4), Math.PI)],
steps: [
vRead(),
vfwFly("West toward the Senegal, the balloon struggling to stay up.", [{ at: "sego", dx: 6, dz: 6, up: 10 }, { at: "sego", dx: -60, dz: -60, up: 150, say: "📉 " + QF("Things went on thus for more than one hundred and twenty miles; they were worn out with ascending and falling again; the balloon, like another rock of Sisyphus, kept continually sinking back toward the ground.") }, { at: "seneg", dx: 40, dz: -20, up: 60 }], "🎈 West.", { land: false, sp: 26 }),
vPuzzle("🎈 Why?", "Kennedy asks: is there a tear in the balloon?", ["No: the gutta percha has softened in the heat, and the gas is leaking through the silk itself", "Yes, a big one", "The condors again"], 0, ["", "", ""], { yes: "✓ " + QF("No, but the gutta percha has evidently softened or melted in the heat, and the hydrogen is escaping through the silk.") }),
vNote("🧺 Throw out!", "Everything not needed goes over the side. " + QF("Well, let us get rid of the awning, for its weight is quite considerable.") + " " + QF("There's something that will gladden the hearts of a whole tribe of blacks,") + " says Joe as the curtains go.", "▶ Al-Hadji"),
vPuzzle("⚔️ Al-Hadji", "Why must they not come down in this country, of all places?", ["It is the country of Al-Hadji, a warlord who has sworn to kill every European", "It is a desert", "It is a swamp"], 0, ["", "", ""], { yes: "✓ " + QF("In 1854 a Marabout of the Senegalese Fouta, Al-Hadji by name, declaring himself to be inspired like Mohammed, stirred up all the tribes to war against the infidels—that is to say, against the Europeans.") }),
vfwFly("Over the forest, as low as the treetops.", [{ at: "seneg", dx: 40, dz: -20, up: 60 }, { at: "seneg", dx: 6, dz: 6, up: 20 }], "🌳 Over the trees.", { land: { x: VFW_P.seneg.x + 6, z: VFW_P.seneg.z + 6 }, moor: 14, sp: 20 }),
vGather("wood", vfwAt("seneg", 8, 4), 5, "Something to throw out", "Joe's manoeuvre: anything heavy that can go. Find five things in the car (Joe's gold is long gone).", { spread: 4, each: "Over the side." }),
vNote("🌳 A halt over a forest", "They anchor over a forest for the night, the balloon hardly holding herself up. The doctor takes his bearings by the stars: twenty-five miles from the Senegal.", "▶ The last sacrifice"),
vFind("stone", vfwAt("seneg", 6, 10), "A ring of the awning", "An iron ring of the awning, fallen as it went. Keep it.", {})
] });
VFW_CH.push({ t: "A Struggle of Generosity", tune: "fwfuneral", keep: ["vfw_ember", "An ember of the burning forest", "🔥"], start: vfwAt("seneg", 6, 6), intro: "The night of the 24th of May: the apparatus goes, and the forest burns",
cast: [vfwCast(VFW_PF, vfwAt("seneg", 3, -3), -Math.PI / 4), vfwCast(VFW_PK, vfwAt("seneg", -3, 3)), vfwCast(VFW_PJ, vfwAt("seneg", 4, 4), Math.PI)],
steps: [
vRead(),
vTalk("Dick Kennedy", "Kennedy has something to say. Listen.", vC("🏴 Kennedy", QF("\"But I don't exactly see how we can do that?\" replied Kennedy, anxious about his fire-arms, \"unless one of us makes up his mind to sacrifice himself for the rest,—that is, to stay behind, and, in my turn, I claim that honor.\"") + " And Joe claims it too.", "▶ The doctor")),
vTalk("Dr Samuel Fergusson", "The doctor will hear none of it.", vC("🎩 The doctor", QF("Your generous rivalry is useless, my brave friends,") + " " + QF("We must get rid of the cylinder-chests, the spiral, and the Buntzen battery.") + " " + QF("Nine hundred pounds make a rather heavy load to carry through the air."), "▶ 'How will you heat the gas?'")),
vPuzzle("🔥 No cylinder", "Without the apparatus, how will the doctor make the balloon rise?", ["He can't: from now on she goes only on the gas she has, and on what they throw out", "With a fire", "With sails"], 0, ["", "", ""], { yes: "✓ " + QF("Dear doctor, you know more about the matter than we do; you are the sole judge of the situation.") + " " + QF("Tell us what we ought to do, and we will do it.") }),
vGather("seed", vfwAt("seneg", 2, 2), 5, "A piece of the apparatus", "Help take the apparatus apart, in the dark: the reservoirs, the tank, the spiral, the battery. Five pieces to drop over the side.", { spread: 4, each: "Heavy. Over it goes." }),
vNote("🌙 Midnight", QF("About midnight this work ended without accident, but at the cost of most severe exertion, and the trio partook of a luncheon of pemmican and cold punch, as the doctor had no more fire to place at Joe's disposal."), "▶ The watches"),
vHold(vfwAt("seneg", 0, 6), 10, "Kennedy's watch: sit by the car in the dark. (He falls asleep at his post.)"),
vNote("🔥 Fire!", QF("An intense glare half-blinded him and heated his cheek—the forest was in flames!") + " " + QF("\"Ah! the savages!\" cried Joe again; \"they have set fire to the forest so as to be the more certain of burning us up.\""), "▶ Up!"),
vfwFly("Up out of the burning forest, on the hot air!", [{ at: "seneg", dx: 6, dz: 6, up: 14 }, { at: "seneg", dx: 0, dz: 0, up: 120, say: "🔥 " + QF("A circle of fire hemmed the Victoria in; the crackling of the dry wood mingled with the hissing and sputtering of the green branches; the clambering vines, the foliage, all the living part of this vegetation, writhed in the destructive") + " flames." }, { at: "talab", dx: 200, dz: 0, up: 200, say: "🌅 " + QF("Frightful yells resounded through the forest, along with the report of fire-arms, while the balloon, caught in a current of air that rose with the dawn of day, was borne to the westward.") }], "🔥 Up!", { land: false, sp: 28 }),
vNote("🌅 Out of range", "Out of range; out of the fire. And the balloon sinking again.", "▶ The Talabas")
] });
VFW_CH.push({ t: "The Talabas", tune: "fwgalop", keep: ["vfw_spray", "Spray of the falls of Gouina", "💦"], start: vfwAt("talab", 60, 0), jump: 1, intro: "The 24th of May: the pursuit, and the Senegal",
cast: [vfwCast(VFW_PF, vfwAt("gouina", 30, 30), -Math.PI / 2), vfwCast(VFW_PK, vfwAt("gouina", 34, 26), -Math.PI / 2), vfwCast(VFW_PJ, vfwAt("gouina", 34, 34), -Math.PI / 2),
{ key: "duf", name: "Lieutenant Dufraisse of the marines", role: "frenchoff", at: vfwAt("gouina", -30, 30), ry: Math.PI / 2, persona: "You are Lieutenant Dufraisse of the French marines, in Jules Verne's Five Weeks in a Balloon (the book only), sent by the Governor of Senegal with an ensign, a sergeant and seven men to the falls of Gouina. You have just seen three men cross the river hanging from a balloon. You are amazed, delighted and very French.", greet: "Mon Dieu! Messieurs! From where have you come?" }],
steps: [
vRead(),
vfwFly("Low over the burnt country of the Talabas.", [{ at: "talab", dx: 200, dz: 0, up: 120 }, { at: "talab", dx: 0, dz: 0, up: 60, say: "🏚️ " + QF("said Ferguson, \"those villages in ruins, those huts burned down—that is their work!") }, { at: "talab", dx: -40, dz: 0, up: 30, say: "🐎 " + QF("\"It is, indeed, they!\" said the doctor; \"the cruel Talabas! the ferocious marabouts of Al-Hadji!") }], "🎈 Low...", { land: false, sp: 18 }),
vNote("🐎 The pursuit", QF("The pursuit of the Talabas continued all morning; and by eleven o'clock the aeronauts had made scarcely fifteen miles to the westward.") + " " + QF("The Talabas checked their horses, and soon a volley of musketry pealed out on the air."), "▶ Lighter!"),
vPuzzle("🧺 The car", "The balloon touches the ground again and again; the riders are two hundred paces off. What is the last thing they can throw away?", ["The car itself: they cling to the net, and Joe cuts the car away", "Their guns", "Joe"], 0, ["", "Not yet.", ""], { yes: "✓ " + QF("They clutched the network, as the doctor directed, and Joe, holding on by one hand, with the other cut the cords that suspended the car; and the latter dropped to the ground just as the balloon was sinking for the last time.") }),
vfwFly("Hanging from the net, over a hill, and there below:", [{ at: "talab", dx: -40, dz: 0, up: 30 }, { at: "gouina", dx: 60, dz: 10, up: 40, say: "🏞️ " + QF("Suddenly, after they had crossed the hill, the doctor exclaimed: \"The river! the river! the Senegal, my friends!\"") }, { at: "gouina", dx: 30, dz: 30, up: 6 }], "🕸️ Hold on to the net!", { land: { x: VFW_P.gouina.x + 30, z: VFW_P.gouina.z + 30 }, moor: 2, sp: 22 }),
vSpot("The falls of Gouina", "Run down to the river's bank and look at it.", {}),
vNote("💦 Gouina", QF("At this point the river sent forth a prolonged roaring; and when Ferguson reached its bank, he recognized the falls of Gouina.") + " " + QF("With a breadth of two thousand feet, the Senegal precipitates itself for a height of one hundred and fifty, with a thundering reverberation."), "▶ How to cross?"),
vPuzzle("🔥 Hot air", "No gas left to speak of, the Talabas coming. How does the doctor make the balloon fly one last time?", ["He lets out the last hydrogen and fills her with hot air from a fire of grass, like the Montgolfiers", "He swims", "He waits"], 0, ["", "", ""], { yes: "✓ " + QF("He then was very careful to expel the last remnant of hydrogen through the valve, after which he heaped up a quantity of grass under the balloon, and set fire to it.") }),
vGather("wood", vfwAt("gouina", 36, 36), 6, "An armful of dry grass", "Heap dry grass under the balloon for the fire, fast: the Talabas are two miles off.", { spread: 8, each: "Dry, it'll burn." }),
vfwFly("Over the Senegal, over the falls, hanging from the net!", [{ at: "gouina", dx: 30, dz: 30, up: 4 }, { at: "gouina", dx: 0, dz: 40, up: 30, say: "💦 " + QF("A swift current caught and swept it along with the most alarming oscillations, while the intrepid doctor and his friends saw the gulf of the cataracts yawning below them.") }, { at: "gouina", dx: -30, dz: 30, up: 4, say: "🇫🇷 " + QF("At once some of the brave Frenchmen rushed into the water and caught the three aeronauts in their arms just as the Victoria fell at the distance of a few fathoms from the left bank of the Senegal.") }], "🔥 Up and over!", { land: { x: VFW_P.gouina.x - 34, z: VFW_P.gouina.z + 32 }, moor: -30, sp: 16 }),
vTalk("Lieutenant Dufraisse of the marines", "A French officer has hold of your arm, laughing. Speak to him.", vC("🇫🇷 Saved", "French marines, sent by the Governor of Senegal. The Victoria, half empty, is swept away: " + QF("The Frenchmen escorted our travellers from the river, while the balloon, half-empty, and borne away by a swift current, sped on, to plunge, like a huge bubble, headlong with the waters of the Senegal, into the cataracts of Gouina."), "▶ Safe")),
vFind("shell", vfwAt("gouina", -26, 34), "Spray of the falls", "A wet stone from the bank, with the spray of Gouina on it. Keep it.", {})
] });
VFW_CH.push({ t: "Conclusion", tune: "fwhebrides", keep: ["vfw_medal", "The Society's golden medal", "🏅"], start: vfwAt("gouina", -30, 30), intro: "The 24th of May to the 25th of June, 1862: Medina, Saint Louis, and London",
cast: [{ key: "duf", name: "Lieutenant Dufraisse of the marines", role: "frenchoff", at: vfwAt("gouina", -30, 26), ry: Math.PI / 2, persona: "You are Lieutenant Dufraisse of the French marines, in Jules Verne's Five Weeks in a Balloon (the book only), who has just seen the three English travellers land at the falls of Gouina, and drawn up a certificate of it.", greet: "Messieurs, you will sign? It is history!" },
vfwCast(VFW_PF, vfwAt("medina", 2, 22), Math.PI), vfwCast(VFW_PK, vfwAt("medina", -2, 24), Math.PI), vfwCast(VFW_PJ, vfwAt("medina", 4, 24), Math.PI),
{ key: "pres", name: "Sir Francis M——, the President", role: "man", at: vfwIn("society", 0, -16), ry: 0, persona: "You are Sir Francis M——, President of the Royal Geographical Society, in Jules Verne's Five Weeks in a Balloon (the book only), 1862, about to give Dr Fergusson the Society's golden medal for the most remarkable exploring expedition of the year.", greet: "Gentlemen: Dr Samuel Fergusson!" },
{ key: "fer2", name: "Dr Fergusson, home", role: "fergusson", at: vfwIn("society", 3, -12), ry: Math.PI, persona: VFW_FE, greet: "It was my route that followed me, gentlemen; all the way." }],
steps: [
vRead(),
vTalk("Lieutenant Dufraisse of the marines", "The lieutenant has a paper for you to sign. Go to him.", vC("📜 The certificate", QF("You would have no objection to signing a certificate of the fact, would you?") + " " + QF("We, the undersigned, do hereby declare that, on the day herein mentioned, we witnessed the arrival of Dr.") + " Fergusson and his two companions, clinging to the net of a balloon. " + QF("Done at the Cataracts of Gouina, on the 24th of May, 1862."), "▶ Sign")),
vGo(vfwAt("medina", 0, 40), "Walk with the soldiers down the river to the French post of Medina.", { r: 12 }),
vNote("🏰 Medina", QF("They had arrived at Senegal on Saturday, the 24th of May, and on the 27th of the same month they reached the post of Medina, situated a little farther to the north, but on the river.") + " A fort of white walls, round towers, the tricolour.", "▶ The sergeant"),
vTalk("A sergeant of the post", "A sergeant shows you round the post. Speak to him.", vC("🇫🇷 The post", "The last post of France on the river. The steamer Basilic will take them down to the sea. " + QF("Thus aided, the doctor and his friends were enabled to embark almost immediately on the small steamer called the Basilic, which ran down to the mouth of the river."), "▶ Saint Louis")),
vTalk("Joe", "Joe is telling the soldiers everything. Listen.", vC("😄 Joe", "Joe has a word for anyone who asks: it was a stupid trip, after all. " + QF("\"That was a stupid trip of ours, after all, and I wouldn't advise any body who is greedy for excitement to undertake it."), "▶ Home")),
vNote("🚢 Home", QF("Two weeks later, on the 10th of June, they arrived at Saint Louis, where the governor gave them a magnificent reception, and they recovered completely from their excitement and fatigue.") + " " + QF("An English frigate was just about to sail, and the three travellers procured passage on board of her.") + " " + QF("On the 25th of June they arrived at Portsmouth, and on the next day at London."), "▶ The Society"),
vfwGoI("society", 0, 18, Math.PI, "London again: the Royal Geographical Society, full to the doors."),
vTalk("Dr Fergusson, home", "The doctor is at the front of the hall again, browner and thinner. Go to him.", vC("🎩 Home", QF("Doctor Ferguson, at a public meeting of the Royal Geographical Society, gave a recital of his journey through the air, and obtained for himself and his companions the golden medal set apart to reward the most remarkable exploring expedition of the year 1862."), "▶ The medal")),
vTalk("Sir Francis M——, the President", "The President has the medal. Go up for it.", vC("🏅 The medal", "The golden medal of the Society: for the three of them, the doctor insists. " + QF("We will not describe the reception they got from the Royal Geographical Society, nor the intense curiosity and consideration of which they became the objects."), "▶ After")),
vNote("🏴 And after", QF("Kennedy set off, at once, for Edinburgh, with his famous rifle, for he was in haste to relieve the anxiety of his faithful old housekeeper.") + " " + QF("The doctor and his devoted Joe remained the same men that we have known them, excepting that one change took place at their own suggestion.") + " They had been master and servant; they are friends.", "▶ The end")
] });
VBK_BOOKS.weeks.away = 1;
function vfwBeastTick(dt) { return __ZC(490, 45, this, arguments, new.target); }
function vfwShowTick() { return __ZC(490, 46, this, arguments, new.target); }
function vfwTick(dt) {
VFW.t += dt;
if (!VFW.rr) {
VFW.rr = 1;
vfwReroute();
}
vfwHoverTick();
VFW.pt = (VFW.pt || 0) + dt;
if (VFW.pt > 0.7) {
VFW.pt = 0;
vfwPlaceTick();
vfwShowTick();
}
vfwBeastTick(dt);
if (VFW.flows)
VFW.flows.forEach(function (f) { f.t.offset.y = (f.t.offset.y + dt * f.sp * 0.35) % 1; });
}
(function () {
var W = typeof WORLDS !== "undefined" && WORLDS[VRN_KEY];
if (!W)
return;
var t0 = W.tick;
W.tick = function (dt) { var r = t0.apply(this, arguments); try {
vfwTick(dt);
}
catch (e) {
if (window.console && !VFW.warned) {
VFW.warned = 1;
console.warn("[vfw] tick", e);
}
} return r; };
})();
function vfwReroute() { return __ZC(490, 47, this, arguments, new.target); }
vfwReroute();
if (typeof setTimeout === "function")
setTimeout(vfwReroute, 0);
