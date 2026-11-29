/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
var RSH = { tex: null, geo: {}, dark: new Map(), mats: {}, n: 0 };
function rshLite() { return typeof LITE !== "undefined" && !!LITE; }
function rshSpineTex() { return __ZC(540, 0, this, arguments, new.target); }
function rshBookGeo(k) { return __ZC(540, 1, this, arguments, new.target); }
function rshGeo(k) { return __ZC(540, 2, this, arguments, new.target); }
function rshMat(k) { return __ZC(540, 3, this, arguments, new.target); }
function rshDark(mat) { return __ZC(540, 4, this, arguments, new.target); }
function rshMerge(list) { return __ZC(540, 5, this, arguments, new.target); }
function rshSet(geo, mat) {
return { geo: geo, mat: mat, m: [], c: [], count: 0, getMatrixAt: function (q, M) { M.fromArray(this.m, q * 16); }, setMatrixAt: function (q, M) { M.toArray(this.m, q * 16); } };
}
var RSH_M = new THREE.Matrix4(), RSH_Q = new THREE.Quaternion(), RSH_E = new THREE.Euler(), RSH_V = new THREE.Vector3(), RSH_S = new THREE.Vector3(), RSH_C = new THREE.Color();
function rshPut(s, x, y, z, sx, sy, sz, rx, ry, rz, col) {
RSH_E.set(rx || 0, ry || 0, rz || 0);
RSH_Q.setFromEuler(RSH_E);
RSH_V.set(x, y, z);
RSH_S.set(sx, sy, sz);
RSH_M.compose(RSH_V, RSH_Q, RSH_S);
RSH_M.toArray(s.m, s.count * 16);
RSH_C.set(col != null ? col : 0xFFFFFF);
s.c.push(RSH_C.r, RSH_C.g, RSH_C.b);
s.count++;
}
function rshDone(s, parent, w, h, d, ctr) { return __ZC(540, 6, this, arguments, new.target); }
var RSH_BIND = [0x6A1E1A, 0x1F3A2A, 0x1E2A44, 0x8A6A44, 0x4A2E1C, 0x1A1816, 0x5A1A2A, 0xA8843A, 0xC8BC9A, 0x4A5A6A, 0x8A2A22, 0x4A4A2A, 0x2A4A5A, 0x7A5A3A, 0x3A2A3A, 0xD8D0B8];
var RSH_ORN = [0xC8A050, 0x2A5A8A, 0xE8E2D4, 0x8A3A2A, 0x3A6A4A, 0xB87A4A];
function rshTint(c, R) { RSH_C.set(c); RSH_C.offsetHSL((R() - 0.5) * 0.03, (R() - 0.5) * 0.1, (R() - 0.5) * 0.08); return RSH_C.getHex(); }
function rshBooksRow(sets, x0, x1, y, c, d, R, lite, back) { return __ZC(540, 7, this, arguments, new.target); }
function rshThingsRow(sets, kind, x0, x1, y, c, d, R, lite, back) { return __ZC(540, 8, this, arguments, new.target); }
function rshCase(g, o) { return __ZC(540, 9, this, arguments, new.target); }
function rshFillRows(g, o) { return __ZC(540, 10, this, arguments, new.target); }
var RSH_B = new THREE.Box3(), RSH_B2 = new THREE.Box3(), RSH_SZ = new THREE.Vector3(), RSH_CT = new THREE.Vector3();
function rshBoxOf(m, out) { m.updateMatrix(); var G = m.geometry; if (!G.boundingBox)
G.computeBoundingBox(); return out.copy(G.boundingBox).applyMatrix4(m.matrix); }
function rshOpen(g, o) { return __ZC(540, 11, this, arguments, new.target); }
function rshWrap(name, kindOf) {
var f = window[name];
if (typeof f !== "function" || f.rshWrapped)
return;
var w = function () { var g = f.apply(this, arguments); try {
var k = kindOf ? kindOf.apply(this, arguments) : { kind: "books" };
if (k)
rshOpen(g && g.isObject3D ? g : null, k);
}
catch (e) {
if (!RSH.e) {
RSH.e = 1;
if (window.console)
console.warn("[real-shelves] " + name, e);
}
} return g; };
w.rshWrapped = 1;
window[name] = w;
}
(function () {
var books = function () { return { kind: "books" }; };
["arwShelves", "dkwShelves", "drwShelves", "gvwShelves", "tmwShelves", "wqwShelves", "davShelf", "vrnShelf", "flBookcase", "llBookcase", "poeBookcase"].forEach(function (n) { rshWrap(n, books); });
rshWrap("stcShelf", function () { return { kind: "goods", keepRows: false }; });
var tale = function (g, x, z, ry, w, h, o) { o = o || {}; return { kind: o.books !== false ? "books" : o.jars ? "jars" : o.loaves ? "loaves" : "sundries", seed: o.seed }; };
rshWrap("ozShelves", tale);
rshWrap("gmmShelves", tale);
rshWrap("swCabinet", function () { return { kind: "china" }; });
rshWrap("hndShelves", function (B, lx, lz, w, jar) { return { kind: jar ? "jars" : "goods" }; });
if (typeof ipShelf === "function") {
var ip = ipShelf;
ipShelf = function (S) {
var n = S && S.children ? S.children.length : 0, r = ip.apply(this, arguments);
try {
if (S && S.children.length > n)
rshOpen(S.children[S.children.length - 1], { kind: "books", keepRows: false });
}
catch (e) {
if (window.console)
console.warn("[real-shelves] ice palace", e);
}
return r;
};
}
if (typeof eduShelf === "function") {
eduShelf = function (B, s, w, x, z, ry, h) {
h = h || 1.9;
var along = Math.abs(Math.sin(ry || 0)) > 0.5, g = new THREE.Group();
g.position.set(x, 0, z);
g.rotation.y = along ? Math.PI / 2 : 0;
B.stat.add(g);
var wood = typeof tlm === "function" ? tlm(typeof EDU_C !== "undefined" ? EDU_C.oakD : 0x7A5A3A) : null;
rshCase(g, { w: w, h: h, d: 0.42, mat: wood, kind: "books", two: true, seed: Math.round(x * 7 + z * 13) });
B.C.solid(x, z, along ? 0.22 : w / 2, along ? w / 2 : 0.22, h);
};
}
if (typeof gwShelves === "function") {
gwShelves = function (F, lx, lz, len, alongX, cols, h) {
h = h || 2;
var g = new THREE.Group(), ry = alongX ? (lz > 0 ? Math.PI : 0) : (lx > 0 ? -Math.PI / 2 : Math.PI / 2);
g.position.set(lx, 0, lz);
g.rotation.y = ry;
F.g.add(g);
rshCase(g, { w: len, h: h, d: 0.45, mat: gwM(0x6A4A2E), kind: "goods", seed: Math.round(lx * 7 + lz * 13) });
F.solid(lx, lz, alongX ? len / 2 : 0.225, alongX ? 0.225 : len / 2);
};
}
})();
function rshDoors(g, n) { return __ZC(540, 12, this, arguments, new.target); }
(function () {
["flCabinet", "llCabinet"].forEach(function (n) { var f = window[n]; if (typeof f !== "function")
return; window[n] = function () { var g = f.apply(this, arguments); try {
rshDoors(g);
}
catch (e) { } return g; }; });
})();
(function () {
if (typeof FURN !== "object" || !FURN)
return;
[["bookshelf", "books"], ["shelfgoods", "goods"]].forEach(function (q) {
var f = FURN[q[0]];
if (typeof f !== "function")
return;
FURN[q[0]] = function () { var g = f.apply(this, arguments); try {
rshOpen(g, { kind: q[1], keepRows: false, seed: RSH.n });
}
catch (e) {
if (!RSH.e2) {
RSH.e2 = 1;
if (window.console)
console.warn("[real-shelves] city " + q[0], e);
}
} return g; };
});
})();
var RSA = { geo: {}, mat: {}, tex: {} };
function rsaMerge(parts) { return __ZC(540, 13, this, arguments, new.target); }
var RSA_M = new THREE.Matrix4(), RSA_Q = new THREE.Quaternion(), RSA_E = new THREE.Euler(), RSA_V = new THREE.Vector3(), RSA_S = new THREE.Vector3();
function rsaAt(x, y, z, rx, ry, rz, sx, sy, sz) { RSA_E.set(rx || 0, ry || 0, rz || 0); RSA_Q.setFromEuler(RSA_E); RSA_V.set(x || 0, y || 0, z || 0); RSA_S.set(sx || 1, sy == null ? (sx || 1) : sy, sz == null ? (sx || 1) : sz); return new THREE.Matrix4().compose(RSA_V, RSA_Q, RSA_S); }
function rsaLathe(pts, seg) { return new THREE.LatheGeometry(pts.map(function (p) { return new THREE.Vector2(p[0], p[1]); }), seg || 16); }
function rsaExtrude(pts, depth, bevel, curve) { return __ZC(540, 14, this, arguments, new.target); }
function rsaCanvas(key, w, h, draw) { if (RSA.tex[key])
return RSA.tex[key]; var c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); var t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return (RSA.tex[key] = t); }
function rsaMat(k) { return __ZC(540, 15, this, arguments, new.target); }
function rsaGeo(k, make) { if (!RSA.geo[k]) {
RSA.geo[k] = make();
RSA.geo[k].userData.shared = true;
} return RSA.geo[k]; }
function rsaMesh(geo, mat, parent, M) { var m = new THREE.Mesh(geo, mat); if (M)
M.decompose(m.position, m.quaternion, m.scale); parent.add(m); return m; }
function rsaWeapon(kind) { return __ZC(540, 16, this, arguments, new.target); }
function rsaPut(parent, kind, M) { var G = rsaWeapon(kind), g = new THREE.Group(); M.decompose(g.position, g.quaternion, g.scale); parent.add(g); for (var k in G)
g.add(new THREE.Mesh(G[k], rsaMat(k))); return g; }
function rsaShieldTex(i) { return __ZC(540, 17, this, arguments, new.target); }
function rsaShield(parent, M, i, round) { return __ZC(540, 18, this, arguments, new.target); }
function rsaWeaponRack(g, o) { return __ZC(540, 19, this, arguments, new.target); }
function rsaArmourGeo() { return __ZC(540, 20, this, arguments, new.target); }
function rsaArmourStand(g, o) { return __ZC(540, 21, this, arguments, new.target); }
function rsaGarmentGeo(kind) { return __ZC(540, 22, this, arguments, new.target); }
function rsaClothesRail(g, o) { return __ZC(540, 23, this, arguments, new.target); }
(function () {
var swap = function (name, make) {
var old = window[name];
if (typeof old !== "function")
return;
window[name] = function () {
var a = arguments, me = this, r;
try {
r = make.apply(me, [old].concat([].slice.call(a)));
}
catch (e) {
if (!RSA.err) {
RSA.err = 1;
if (window.console)
console.warn("[real-arms] " + name, e);
}
r = undefined;
}
return r === undefined ? old.apply(me, a) : r;
};
};
swap("gldRack", function (old, x, y, z, ry, w, what) {
if (what === "shoes" || what === "tongs")
return old(x, y, z, ry, w, what);
var g = gldPiece(x, y, z, ry);
rsaWeaponRack(g, { w: w, seed: Math.round(Math.abs(x * 7 + z * 3)) });
gldSolidIn(g, 0, 0, w / 2, 0.12, 2.2);
return g;
});
swap("gldArmourStand", function (old, x, y, z, ry, col) { var g = gldPiece(x, y, z, ry); rsaArmourStand(g, { col: col }); gldRoundIn(g, 0.35, 1.8); return g; });
swap("gldCostumeRail", function (old, x, y, z, ry, w, seed) {
var g = gldPiece(x, y, z, ry);
rsaClothesRail(g, { w: w, h: 1.8, seed: seed || 1, kinds: ["gown", "coat", "robe", "shirt", "gown", "coat"], cols: [0x8A1A2A, 0x2A3A8A, 0xD8A040, 0x1A5A3A, 0x5A1A5A, 0xE8E0D0, 0x1A1A1A, 0x7A3A1A] });
gldSolidIn(g, 0, 0, w / 2, 0.3, 1.9);
return g;
});
swap("flGownRail", function (old, G, x, z, ry, w, suits) {
var g = flPiece(G, x, z, ry);
rsaClothesRail(g, { w: w, h: 1.85, metal: flGold(), seed: Math.round(Math.abs(x * 5 + z * 11)), kinds: suits ? ["suit", "suit", "coat"] : ["gown", "gown", "gown", "robe"],
cols: suits ? [0x2A2A34, 0x3A3A44, 0x4A4A40, 0x5A5048, 0x22304E] : [0xDCD2C4, 0xD8CCB8, 0xDCC8C2, 0xD2CABA, 0xE8D8E0, 0xC8B8D8, 0x9A2A3A] });
flPS(x, z, w / 2, 0.25, ry, 1.9);
return g;
});
swap("thxDCoats", function (old, x, z, ry, n) {
var g = new THREE.Group();
g.position.set(x, 0, z);
g.rotation.y = ry || 0;
THX.F.add(g);
rsaClothesRail(g, { w: n * 0.4 + 0.2, h: 1.75, pegs: true, kinds: ["labcoat"], cols: [0xF4F6F8, 0xEEF0F2, 0xF8F8F8] });
return g;
});
swap("swCoats", function (old, g0, x, z, ry) { var c = swG(x, 0, z, g0, ry); rsaClothesRail(c, { w: 1.4, h: 1.75, pegs: true, kinds: ["coat", "coat", "shirt"], cols: [0x6A4A3A, 0x3A5A6A, 0x8A3A3A, 0x4A4A3A] }); return c; });
swap("poeArmour", function (old, P, x, z, ry) { var g = poeGrp(P, x, 0, z, ry); rsaArmourStand(g, { spear: true, col: 0x9A9CA4 }); return g; });
swap("ipRack", function (old, S, px, pz, rot, n) {
var M = ipMats(), g = new THREE.Group();
g.position.set(px, IP.F, pz);
g.rotation.y = rot;
S.add(g);
rsaWeaponRack(g, { w: n * 0.9 + 0.6, wood: M.woodD, seed: n * 3 + Math.round(Math.abs(px)) });
return g;
});
swap("ipMannequin", function (old, S, px, pz, rot, o) {
o = o || {};
var M = ipMats(), g = new THREE.Group();
g.position.set(px, IP.F, pz);
g.rotation.y = rot || 0;
S.add(g);
var b = new THREE.Mesh(rsaGeo("ipPlinth", function () { return new THREE.CylinderGeometry(0.5, 0.6, 0.3, 16); }), M.stoneB);
b.position.y = 0.15;
g.add(b);
var a = new THREE.Group();
a.position.y = 0.3;
a.scale.setScalar(1.1);
g.add(a);
rsaArmourStand(a, { mat: o.mat || M.silver });
if (o.trim) {
var t = new THREE.Mesh(rsaGeo("ipTabard", function () { return new THREE.BoxGeometry(0.3, 0.55, 0.02); }), o.trim);
t.position.set(0, 1.42, 0.17);
g.add(t);
}
return g;
});
["flWardrobe", "llWardrobe"].forEach(function (n) { var f = window[n]; if (typeof f !== "function")
return; window[n] = function () { var g = f.apply(this, arguments); try {
rshDoors(g, 2);
}
catch (e) { } return g; }; });
if (typeof FURN === "object" && FURN) {
if (typeof FURN.armourstand === "function") {
var a0 = FURN.armourstand;
FURN.armourstand = function () { try {
var g = new THREE.Group();
rsaArmourStand(g, { spear: true });
return g;
}
catch (e) {
return a0.apply(this, arguments);
} };
}
if (typeof FURN.weaponrack === "function") {
var w0 = FURN.weaponrack;
FURN.weaponrack = function () { try {
var g = new THREE.Group();
rsaWeaponRack(g, { w: 2, seed: (RSA.n = (RSA.n || 0) + 1) });
return g;
}
catch (e) {
return w0.apply(this, arguments);
} };
}
if (typeof FURN.wardrobe === "function") {
var d0 = FURN.wardrobe;
FURN.wardrobe = function () { var g = d0.apply(this, arguments); try {
rshDoors(g, 2);
}
catch (e) { } return g; };
}
}
})();
