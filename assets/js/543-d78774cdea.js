/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
"use strict";
var QTK = { log: [], cur: null, el: null, logEl: null, pend: null, pendAt: 0, tfxCov: false, lastStatus: "", lastStatusAt: 0, greeted: {}, asked: {}, t: null };
var QTK_MAX = 80;
function qtkEsc(s) { return typeof esc === "function" ? esc(s) : String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
function qtkPlain(h) { try {
return typeof svoTextOf === "function" ? svoTextOf(h) : String(h || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
catch (e) {
return String(h || "");
} }
function qtkStory() { try {
return typeof svoStory === "function" && svoStory();
}
catch (e) {
return false;
} }
function qtkSys(t) { try {
return typeof svoSys === "function" && svoSys(t);
}
catch (e) {
return false;
} }
function qtkWhere() { return __ZC(543, 0, this, arguments, new.target); }
function qtkSeen(el) { return __ZC(543, 1, this, arguments, new.target); }
function qtkLineSeen() {
var st = document.getElementById("status"), tb = document.getElementById("tfx-say");
if (tb && tb.classList.contains("on") && qtkSeen(tb))
return true;
return !!(st && qtkPlain(st.innerHTML) && qtkSeen(st));
}
function qtkSrcSeen(src) { return __ZC(543, 2, this, arguments, new.target); }
function qtkVR() { try {
return typeof renderer !== "undefined" && renderer && renderer.xr && renderer.xr.isPresenting;
}
catch (e) {
return false;
} }
function qtkAdd(who, text, src, title) { return __ZC(543, 3, this, arguments, new.target); }
function qtkCss() { return __ZC(543, 4, this, arguments, new.target); }
function qtkCapEl() { return __ZC(543, 5, this, arguments, new.target); }
function qtkShow(lines, src) { return __ZC(543, 6, this, arguments, new.target); }
function qtkCapPaint(lines) {
var tx = qtkCapEl().querySelector(".tx");
tx.innerHTML = lines.slice(0, 4).map(function (l) { return "<div class='l'>" + (l.who ? "<span class='w'>" + qtkEsc(l.who) + ":</span> " : "") + qtkEsc(String(l.text).slice(0, 420)) + "</div>"; }).join("");
}
function qtkMenuUp() { return __ZC(543, 7, this, arguments, new.target); }
function qtkCapTick() {
var C = QTK.cur, el = QTK.el;
if (!el)
return;
var want = false;
try {
var LS = QTK.lastShow, n0 = Date.now();
if (!C && LS && !LS.again && /^(card|line|code|step)$/.test(LS.src) && n0 - LS.at < 25000 && !qtkVR() && !qtkSrcSeen(LS.src) && qtkMenuUp()) {
LS.again = true;
var ch = LS.lines.reduce(function (n, l) { return n + String(l.text).length; }, 0);
C = QTK.cur = { lines: LS.lines, src: LS.src, at: n0 - 400, until: n0 + Math.min(30000, Math.max(8000, 2000 + ch * 70)), run: -1, again: true };
qtkCapPaint(LS.lines);
}
}
catch (e) { }
if (C && !qtkVR()) {
var now = Date.now(), speaking = false;
try {
speaking = typeof SVO !== "undefined" && SVO.run === C.run && typeof speechSynthesis !== "undefined" && speechSynthesis.speaking;
}
catch (e) { }
if (now > C.until && !(speaking && now - C.at < 90000)) {
QTK.cur = null;
}
else if (now - C.at > 350)
want = !qtkSrcSeen(C.src);
}
if (el.classList.contains("on") !== want)
el.classList.toggle("on", want);
}
function qtkAgo(t) { var s = Math.round((Date.now() - t) / 1000); if (s < 60)
return "just now"; var m = Math.round(s / 60); if (m < 60)
return m + " min ago"; var h = Math.round(m / 60); return h + " h ago"; }
function qtkLogEl() { return __ZC(543, 8, this, arguments, new.target); }
function qtkLogPaint() { return __ZC(543, 9, this, arguments, new.target); }
function qtkOpen() { var d = qtkLogEl(); qtkLogPaint(); d.style.display = "flex"; try {
if (typeof psClose === "function")
psClose();
}
catch (e) { } try {
if (document.exitPointerLock)
document.exitPointerLock();
}
catch (e) { } }
function qtkClose() { if (QTK.logEl)
QTK.logEl.style.display = "none"; }
function qtkReplay(e) { return __ZC(543, 10, this, arguments, new.target); }
if (typeof addEventListener === "function")
addEventListener("keydown", function (e) { if (e.key === "Escape" && QTK.logEl && QTK.logEl.style.display !== "none") {
e.stopPropagation();
qtkClose();
} }, true);
function qtkJust() { return __ZC(543, 11, this, arguments, new.target); }
(function () {
if (typeof psPaintSheet === "function") {
var pp = psPaintSheet;
psPaintSheet = function () { var r = pp.apply(this, arguments); try {
qtkJust();
}
catch (e) { } return r; };
}
if (typeof PS_EXTRAS !== "undefined" && PS_EXTRAS && PS_EXTRAS.push)
PS_EXTRAS.push({ id: "qtk-ps", show: function () { return QTK.log.length > 0; }, label: "💬 What was said", run: function () { qtkOpen(); } });
})();
(function () {
if (typeof svoSay !== "function")
return;
var ss = svoSay;
svoSay = function (L, done, src) {
try {
if (!QTK.replaying && src !== "again" && src !== "step" && src !== "part" && L && L.length) {
var lines = L.filter(function (x) { return x && x.text && !qtkSys(x.text); }).map(function (x) { return { who: (x.who && x.who.name) || "", text: String(x.text) }; });
if (lines.length) {
if (src !== "line" && src !== "talk")
lines.forEach(function (l) { qtkAdd(l.who, l.text, src); });
qtkShow(lines, src || "code");
}
}
}
catch (e) { }
try {
var PP = QTK.partPending;
if (src === "talk" && PP && !PP.said && !PP.hello && L && L[0] && L[0].who && qtkSame(L[0].who.name, PP.name)) {
PP.hello = true;
var d0 = done;
done = function () { try {
if (d0)
d0.apply(this, arguments);
}
catch (e) { } setTimeout(PP.say, 250); };
setTimeout(function () { if (!PP.said)
PP.say(); }, 30000);
}
}
catch (e) { }
var r = ss.call(this, L, done, src);
try {
if (QTK.cur)
QTK.cur.run = SVO.run;
}
catch (e) { }
return r;
};
})();
(function () {
if (typeof setStatus !== "function")
return;
var st = setStatus;
setStatus = function (h) {
var cur0 = QTK.cur;
var r = st.apply(this, arguments);
try {
if (h && qtkStory()) {
var t = qtkPlain(h);
if (t && t.length >= 24 && !qtkSys(t) && /[a-z]{3}/.test(t) && !(t === QTK.lastStatus && Date.now() - QTK.lastStatusAt < 60000)) {
QTK.lastStatus = t;
QTK.lastStatusAt = Date.now();
var who = "";
try {
if (QTK.cur && QTK.cur.src === "line" && Date.now() - QTK.cur.at < 200 && QTK.cur.lines.length === 1 && t.indexOf(QTK.cur.lines[0].text) >= 0 && t.length < QTK.cur.lines[0].text.length + 40)
who = QTK.cur.lines[0].who;
}
catch (e) { }
qtkAdd(who, t, "line");
QTK.pend = null;
if (QTK.cur === cur0)
qtkSilent(h, "line");
if (qtkQuesty(t) && qtkLineCovered())
qtkPq(h);
}
}
}
catch (e) { }
return r;
};
})();
function qtkQuesty(t) { return __ZC(543, 12, this, arguments, new.target); }
function qtkPq(h) {
var now = Date.now(), k = qtkStepKey(qtkPlain(h));
QTK.pq = QTK.pq || [];
if (QTK.pq.some(function (p) { return p.k === k; }))
return;
QTK.pq.push({ h: h, k: k, at: now });
if (QTK.pq.length > 4)
QTK.pq.shift();
}
function qtkLineCovered() { return __ZC(543, 13, this, arguments, new.target); }
(function () {
if (typeof tfxSaid !== "function")
return;
var ts = tfxSaid;
tfxSaid = function () {
var A = QTK.again, before = typeof TFX !== "undefined" ? TFX.want : "";
var r = ts.apply(this, arguments);
try {
if (A && Date.now() - A.at < 7000 && TFX.want && TFX.want !== A.h) {
var w = TFX.want;
if (TFX.shown !== A.h)
TFX.want = A.h;
else
TFX.want = "";
if (qtkQuesty(qtkPlain(w)))
qtkPq(w);
}
}
catch (e) { }
return r;
};
})();
function qtkPendTick() {
if (typeof TFX === "undefined" || !TFX)
return;
try {
var now = Date.now();
QTK.pq = QTK.pq || [];
if (TFX.on && TFX.el && TFX.shown && !qtkSeen(TFX.el) && qtkStory() && qtkQuesty(qtkPlain(TFX.shown))) {
qtkPq(TFX.shown);
}
QTK.pq = QTK.pq.filter(function (p) { return now - p.at < 180000; });
QTK.pend = QTK.pq[0] || null;
if (QTK.again && TFX.shown === QTK.again.h && !QTK.again.held) {
QTK.again.held = 1;
var pn = performance.now();
TFX.swapAt = pn + 5000;
TFX.hideAt = Math.max(TFX.hideAt || 0, pn + 6000);
}
if (TFX.shown !== QTK.lastShown) {
QTK.lastShown = TFX.shown;
QTK.shownAt = now;
}
var held = QTK.again && TFX.on && TFX.shown === QTK.again.h && now - QTK.shownAt < 5000;
if (!QTK.pq.length || held || (TFX.on && now - QTK.shownAt < 2500) || typeof tfxWalking !== "function" || !tfxWalking())
return;
var ps = document.getElementById("ps-sheet"), menu = ps && ps.classList.contains("on");
if (menu || (QTK.logEl && QTK.logEl.style.display !== "none"))
return;
var P = QTK.pq.shift(), t = qtkPlain(P.h);
if (TFX.lastSeen)
delete TFX.lastSeen[t];
TFX.want = P.h;
TFX.swapAt = 0;
QTK.again = { h: P.h, at: Date.now() };
QTK.pend = QTK.pq[0] || null;
}
catch (e) { }
}
var QTK_NARR = /^(he|she|they|it|his|her|their|its|the|a|an|you|your|there|this|that|then|when|as|on|in|at|from|after|before|one|some|all|every|each|nothing|no|not|here|now|outside|inside|behind|beyond|through|with|without|by|for|over|under|above|below|between|across|along|while|until|once|later|soon|meanwhile|slowly|quickly|suddenly|at last|first|next)\b/i;
function qtkUnquoted(html) { return __ZC(543, 14, this, arguments, new.target); }
(function () {
if (typeof worldCard !== "function")
return;
var wc = worldCard;
worldCard = function (html, fns) {
var was = typeof SVO !== "undefined" ? SVO.lastT : 0;
try {
if (html && QTK.lead) {
html = qtkLeadHtml(html);
}
}
catch (e) { }
var r = wc.apply(this, [html].concat([].slice.call(arguments, 1)));
try {
if (html && typeof SVO !== "undefined" && SVO.lastT === was)
qtkUnquoted(html);
}
catch (e) { }
try {
if (html && typeof svoOn === "function" && !svoOn())
qtkSilent(html, "card");
}
catch (e) { }
return r;
};
})();
function qtkSilent(html, src) { return __ZC(543, 15, this, arguments, new.target); }
function qtkLeader(p) {
try {
var P = typeof FR_PEOPLES !== "undefined" && FR_PEOPLES[p];
var T = P && typeof FR_TOWN !== "undefined" && FR_TOWN[P.world];
return T && T.leader || null;
}
catch (e) {
return null;
}
}
function qtkMine(name, text) {
text = String(text || "");
if (!name)
return text;
var e = String(name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
return text.replace(new RegExp("\\b(to|for|with|tell|ask|show|find)\\s+" + e + "\\b", "g"), "$1 me");
}
function qtkLeadHtml(html) { return __ZC(543, 16, this, arguments, new.target); }
(function () {
if (typeof frLeaderCard === "function") {
var lc = frLeaderCard;
frLeaderCard = function (site) { QTK.lead = site; try {
return lc.apply(this, arguments);
}
finally {
QTK.lead = null;
} };
}
if (typeof frTaskStart === "function") {
var ts = frTaskStart;
frTaskStart = function (p) {
var r = ts.apply(this, arguments);
try {
var L = qtkLeader(p), T = FR_PEOPLES[p] && FR_PEOPLES[p].task;
if (L && T && T.say && !(QTK.asked[p] && Date.now() - QTK.asked[p] < 60000) && T.k !== "escort" && T.k !== "duel") {
QTK.asked[p] = Date.now();
qtkSayAs(L, qtkMine(L.name, T.say), "line");
}
}
catch (e) { }
return r;
};
}
if (typeof gqStart === "function") {
var gs = gqStart;
gqStart = function (id) {
var was = null;
try {
was = gqGet().act[id];
}
catch (e) { }
var r = gs.apply(this, arguments);
try {
var p = String(id).split("_")[0], Q = gqQ(id), C = GX_QUESTS[p], L = C && FR_TOWN[C.world] && FR_TOWN[C.world].leader;
if (!was && Q && Q.say && L && gqGet().act[id])
qtkSayAs(L, qtkMine(L.name, Q.say), "line");
}
catch (e) { }
return r;
};
}
})();
function qtkSayAs(L, text, src) {
if (typeof svoSay !== "function" || typeof svoWho !== "function")
return;
var P = svoWho(L.name, null);
if (L.sex === "f" || L.sex === "m")
P.sx = L.sex;
qtkAdd(P.name, text, src || "line");
SVO.last = "";
svoSay([{ who: P, text: text }], null, src || "line");
}
QTK.steps = {};
QTK.stepQ = [];
QTK.stepAt = 0;
function qtkStepsOn() { try {
var c = typeof cfg === "function" ? cfg() : {};
return c.qtkSteps !== false;
}
catch (e) {
return true;
} }
function qtkStepKey(t) { return String(t || "").toLowerCase().replace(/\d+(\.\d+)?/g, "#").replace(/[^a-z#]+/g, " ").trim(); }
function qtkStepsNow() { return __ZC(543, 17, this, arguments, new.target); }
function qtkStepTick() {
if (!qtkStory())
return;
var now = Date.now();
if (now - QTK.stepAt < 1000)
return;
QTK.stepAt = now;
qtkStepsNow().forEach(function (o) {
if (!o.h || o.h.length < 4)
return;
var k = qtkStepKey(o.h);
if (QTK.steps[o.id] === k)
return;
QTK.steps[o.id] = k;
QTK.stepQ = QTK.stepQ.filter(function (q) { return q.id !== o.id; });
QTK.stepQ.push({ id: o.id, t: o.t, h: o.h, at: now });
});
if (!QTK.stepQ.length)
return;
var busy = false;
try {
busy = (typeof speechSynthesis !== "undefined" && speechSynthesis.speaking) || (QTK.cur && !QTK.cur.again && now < QTK.cur.until && now - QTK.cur.at < 30000);
}
catch (e) { }
if (busy && now - QTK.stepQ[0].at < 30000)
return;
var q = QTK.stepQ.shift(), h = q.h.length > 320 ? q.h.slice(0, q.h.slice(0, 320).lastIndexOf(".") + 1 || 320) : q.h, text = "Next: " + h.replace(/^next[,:]?\s*/i, "");
var who = (q.t ? q.t : "Your quest");
qtkAdd(who, text, "step");
qtkShow([{ who: who, text: text }], "step");
if (!qtkStepsOn() || typeof svoSay !== "function" || typeof svoOn !== "function" || !svoOn())
return;
try {
var P = svoWho("the guide", null);
P.name = "the guide";
P.sx = P.sx || "f";
P.kind = "gentle";
QTK.stepSaying = true;
SVO.last = "";
svoSay([{ who: P, text: text }], null, "step");
}
catch (e) { }
QTK.stepSaying = false;
}
(function () {
if (typeof openPanel !== "function")
return;
var op = openPanel;
openPanel = function () {
var r = op.apply(this, arguments);
try {
var cb = document.getElementById("qtk-set-on");
if (cb) {
cb.checked = qtkStepsOn();
return r;
}
var anchor = document.getElementById("svo-set");
if (!anchor || !anchor.parentNode)
return r;
var d = document.createElement("label");
d.id = "qtk-set";
d.style.cssText = "display:flex;gap:8px;align-items:center;cursor:pointer;margin:8px 0 0";
d.innerHTML = "<input type='checkbox' id='qtk-set-on'> Quest steps read aloud (what to do next)";
anchor.parentNode.insertBefore(d, anchor.nextSibling);
cb = document.getElementById("qtk-set-on");
cb.checked = qtkStepsOn();
cb.onchange = function () { var c = cfg(); c.qtkSteps = cb.checked; setCfg(c); };
}
catch (e) { }
return r;
};
})();
QTK.tabSeen = {};
function qtkSame(a, b) { return __ZC(543, 18, this, arguments, new.target); }
function qtkTabsLight() { var bar = document.getElementById("qtk-tabs"); if (!bar || bar.style.display === "none") {
qtkTabs(true);
return;
} qtkTab("talk", true); }
function qtkTabCss() { return __ZC(543, 19, this, arguments, new.target); }
function qtkTabNeeded(name) {
if (!qtkStory())
return false;
try {
var R = qtkPart(name);
if (R.part.length || R.need.length)
return true;
}
catch (e) { }
if (qtkStepsNow().length)
return true;
var w = qtkWhere();
return QTK.log.some(function (e) { return qtkSame(e.who, name) || (e.where === w && Date.now() - e.at < 30 * 60000); });
}
function qtkTabs(quiet) { return __ZC(543, 20, this, arguments, new.target); }
function qtkTab(t, quiet) { return __ZC(543, 21, this, arguments, new.target); }
function qtkTabPaint() { return __ZC(543, 22, this, arguments, new.target); }
function qtkPart(name) { return __ZC(543, 23, this, arguments, new.target); }
QTK.partSaid = {};
function qtkPartTold(c) { return __ZC(543, 24, this, arguments, new.target); }
(function () {
if (typeof openTalk === "function") {
var ot = openTalk;
openTalk = function (c) { var r = ot.apply(this, arguments); try {
if (qtkStory())
qtkPartTold(c);
}
catch (e) { } try {
qtkTabs();
}
catch (e) { } return r; };
}
})();
function qtkBannerOn() { try {
return cfg().qtkBanner === true;
}
catch (e) {
return false;
} }
function qtkWhereBtn() { return __ZC(543, 25, this, arguments, new.target); }
function qtkPeek(on) { return __ZC(543, 26, this, arguments, new.target); }
function qtkBannerTick() { return __ZC(543, 27, this, arguments, new.target); }
(function () {
if (typeof openPanel !== "function")
return;
var op = openPanel;
openPanel = function () {
var r = op.apply(this, arguments);
try {
var cb = document.getElementById("qtk-ban-on");
if (cb) {
cb.checked = qtkBannerOn();
return r;
}
var anchor = document.getElementById("qtk-set");
if (!anchor || !anchor.parentNode)
return r;
var d = document.createElement("label");
d.id = "qtk-ban";
d.style.cssText = "display:flex;gap:8px;align-items:center;cursor:pointer;margin:8px 0 0";
d.innerHTML = "<input type='checkbox' id='qtk-ban-on'> Place banner always at the top (off: a small 📍 button shows it)";
anchor.parentNode.insertBefore(d, anchor.nextSibling);
cb = document.getElementById("qtk-ban-on");
cb.checked = qtkBannerOn();
cb.onchange = function () { var c = cfg(); c.qtkBanner = cb.checked; setCfg(c); qtkBannerTick(); };
}
catch (e) { }
return r;
};
})();
(function () {
var go = function () { QTK.t = setInterval(function () { try {
qtkCapTick();
qtkPendTick();
qtkStepTick();
}
catch (e) { } try {
qtkBannerTick();
}
catch (e) { } }, 250); };
if (document.readyState === "loading")
document.addEventListener("DOMContentLoaded", go);
else
go();
})();
