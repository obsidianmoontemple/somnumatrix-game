/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(542, function () {
"use strict";
return [
function () {
try {
if (typeof WLD !== "undefined" && WLD && WLD.on === "surface" && typeof SF !== "undefined" && SF && SF.k) {
var ti = SF.cfg && SF.cfg.title;
if (ti)
return String(ti).split(",")[0];
if (typeof gxBody === "function") {
var b = gxBody(SF.k);
if (b && b.name)
return b.name;
}
}
var w = typeof WLD !== "undefined" && WLD && WLD.on;
if (!w)
return "";
var nm = { oz: "Oz", neverland: "Neverland", grimm: "the Grimms' Kassel", erebos: "the Underworld", verne: "Verne's worlds", bard: "London", sea: "the pirates' sea", space: "open space", surface: "a far world" }[w];
return nm || String(w);
}
catch (e) {
return "";
}
},
function (el) {
try {
if (!el || !el.isConnected)
return false;
var cs = getComputedStyle(el);
if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity < 0.2)
return false;
var r = el.getBoundingClientRect();
if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth)
return false;
var pts = [[r.left + r.width / 2, r.top + Math.min(r.height / 2, 40)], [r.left + Math.min(14, r.width / 2), r.top + Math.min(14, r.height / 2)]];
for (var i = 0; i < pts.length; i++) {
var x = Math.max(1, Math.min(innerWidth - 2, pts[i][0])), y = Math.max(1, Math.min(innerHeight - 2, pts[i][1]));
var h = document.elementFromPoint(x, y);
if (!h || !(h === el || el.contains(h)))
return false;
}
return true;
}
catch (e) {
return true;
}
},
function (src) {
if (src === "card")
return !!(typeof WLD !== "undefined" && WLD && WLD.card && qtkSeen(WLD.card));
if (src === "line")
return qtkLineSeen();
if (src === "step")
return false;
if (src === "talk") {
var t = document.getElementById("talk");
return !!(t && t.classList.contains("open") && qtkSeen(t));
}
return false;
},
function (who, text, src, title) {
text = String(text || "").replace(/\s+/g, " ").trim();
if (!text || qtkSys(text))
return null;
var now = Date.now(), last = QTK.log[0];
if (last && last.text === text && last.who === (who || "") && now - last.at < 60000)
return last;
var e = { who: who || "", text: text.slice(0, 900), src: src || "", title: title || "", where: qtkWhere(), at: now };
QTK.log.unshift(e);
if (QTK.log.length > QTK_MAX)
QTK.log.length = QTK_MAX;
if (QTK.logEl && QTK.logEl.style.display !== "none")
qtkLogPaint();
try {
var tk = document.getElementById("talk");
if (tk && tk.classList.contains("open")) {
if (tk.classList.contains("qtk-q"))
qtkTabPaint();
else
qtkTabsLight();
}
}
catch (x) { }
return e;
},
function () {
if (document.getElementById("qtk-css"))
return;
var st = document.createElement("style");
st.id = "qtk-css";
st.textContent = "#qtk-cap{position:fixed;left:50%;top:calc(92px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:99000;" +
"width:max-content;max-width:min(640px,calc(100vw - 24px));max-height:34vh;overflow:hidden;box-sizing:border-box;" +
"background:rgba(8,10,20,.93);border:1px solid rgba(242,210,122,.55);border-radius:6px;padding:9px 40px 9px 14px;" +
"font:15px/1.45 var(--sans,system-ui);color:#F2EEE4;text-align:left;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .35s ease}" +
"#qtk-cap.on{opacity:1;visibility:visible}#qtk-cap .w{color:#F2D27A;font-weight:600}#qtk-cap .l{margin:2px 0}" +
"#qtk-cap .lg{position:absolute;right:6px;top:6px;pointer-events:auto;cursor:pointer;border:0;background:rgba(242,210,122,.16);color:#F2D27A;" +
"border-radius:4px;font:14px system-ui;padding:3px 6px}" +
"body.touch #qtk-cap{top:calc(64px + env(safe-area-inset-top,0px));font-size:14px}" +
"#qtk-log{position:fixed;z-index:99010;left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,calc(100vw - 24px));max-height:min(78vh,640px);" +
"display:none;flex-direction:column;background:rgba(10,12,24,.97);border:1px solid #8FB4E8;border-radius:8px;color:#E8ECF4;font:14px/1.5 var(--sans,system-ui);box-sizing:border-box}" +
"#qtk-log .hd{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid rgba(143,180,232,.3);font:600 17px var(--serif,Georgia);color:#FFE7B0}" +
"#qtk-log .hd button,#qtk-log .it button{cursor:pointer;border:1px solid rgba(143,180,232,.5);background:rgba(143,180,232,.1);color:#E8ECF4;border-radius:4px;font:13px system-ui;padding:4px 10px}" +
"#qtk-log .bd{overflow:auto;padding:6px 14px 12px}#qtk-log .it{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.07)}" +
"#qtk-log .it .tx{flex:1}#qtk-log .it .w{color:#F2D27A;font-weight:600}#qtk-log .it .n{opacity:.6;font-size:12px}#qtk-log .it.nar .tx{opacity:.85;font-style:italic}" +
"#qtk-log .none{opacity:.7;padding:14px 0}" +
"#qtk-just{margin:0 0 10px;padding:8px 10px;border:1px solid rgba(242,210,122,.5);border-radius:10px;background:rgba(242,210,122,.08);font:13px/1.45 system-ui,sans-serif;color:#F2EEE4}" +
"#qtk-just .w{color:#F2D27A;font-weight:600}#qtk-just button{margin-top:6px;width:100%;cursor:pointer}" +
"body.qtk-tuck #wld-hud:not(.qtk-peek){display:none!important}#wld-hud.qtk-peek{pointer-events:auto!important;cursor:pointer}" +
"#qtk-where{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:44;display:none;cursor:pointer;" +
"border:1px solid rgba(143,180,232,.55);background:rgba(10,14,30,.72);color:#F0F2F8;border-radius:14px;padding:3px 11px;font:12.5px system-ui,sans-serif;" +
"max-width:44vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}";
document.head.appendChild(st);
},
function () {
if (QTK.el)
return QTK.el;
qtkCss();
var d = document.createElement("div");
d.id = "qtk-cap";
d.setAttribute("role", "status");
d.setAttribute("aria-live", "polite");
d.innerHTML = "<div class='tx'></div><button type='button' class='lg' title='All that was said' aria-label='All that was said'>💬</button>";
d.querySelector(".lg").addEventListener("click", function (ev) { ev.stopPropagation(); qtkOpen(); });
document.body.appendChild(d);
QTK.el = d;
return d;
},
function (lines, src) {
if (!lines || !lines.length)
return;
var now = Date.now(), P = QTK.cur;
QTK.shows = (QTK.shows || []).concat([{ at: now, src: src, t: String(lines[0].text).slice(0, 30) }]).slice(-8);
if (P && now < P.until && P.lines) {
var keep = P.lines.filter(function (l) { return !lines.some(function (n) { return n.text === l.text; }); });
lines = keep.concat(lines).slice(-4);
}
var chars = lines.reduce(function (n, l) { return n + String(l.text).length; }, 0);
QTK.cur = { lines: lines, src: P && now < P.until && P.src !== src && !qtkSrcSeen(P.src) ? P.src : src, at: now, until: now + Math.min(30000, Math.max(6000, 2000 + chars * 70)), run: typeof SVO !== "undefined" ? SVO.run : 0 };
QTK.lastShow = { lines: lines, src: QTK.cur.src, at: now };
qtkCapPaint(lines);
qtkCapTick();
},
function () {
try {
var h = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
if (!h)
return false;
if (h === document.body || h === document.documentElement || h.tagName === "CANVAS")
return false;
return !(h.closest && h.closest("#world,#tfx-say,#wld-prompt,#wld-hud,#qtk-cap,#joy,#touch-ui"));
}
catch (e) {
return false;
}
},
function () {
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
},
function () {
if (QTK.logEl)
return QTK.logEl;
qtkCss();
var d = document.createElement("div");
d.id = "qtk-log";
d.setAttribute("role", "dialog");
d.setAttribute("aria-label", "What was said");
d.innerHTML = "<div class='hd'><span>💬 What was said</span><button type='button' class='x'>Close</button></div><div class='bd'></div>";
d.querySelector(".x").addEventListener("click", function (ev) { ev.stopPropagation(); qtkClose(); });
d.addEventListener("mousedown", function (ev) { ev.stopPropagation(); });
document.body.appendChild(d);
QTK.logEl = d;
return d;
},
function () {
var bd = qtkLogEl().querySelector(".bd");
if (!QTK.log.length) {
bd.innerHTML = "<div class='none'>Nothing has been said in a quest yet. When people in a story speak, their words are kept here, so a menu can never make you miss them.</div>";
return;
}
bd.innerHTML = QTK.log.map(function (e, i) {
return "<div class='it" + (e.who ? "" : " nar") + "'><div class='tx'>" + (e.who ? "<span class='w'>" + qtkEsc(e.who) + ":</span> " : "") + qtkEsc(e.text) +
"<div class='n'>" + qtkEsc((e.where ? e.where + " · " : "") + qtkAgo(e.at)) + "</div></div>" +
"<button type='button' data-i='" + i + "' title='Hear it again' aria-label='Hear it again'>▶</button></div>";
}).join("");
bd.querySelectorAll("button[data-i]").forEach(function (b) { b.addEventListener("click", function (ev) { ev.stopPropagation(); qtkReplay(QTK.log[+b.getAttribute("data-i")]); }); });
},
function (e) {
if (!e || typeof svoSay !== "function" || typeof svoWho !== "function")
return;
try {
var P = svoWho(e.who || "the teller", null), L = [];
if (e.who)
L = [{ who: P, text: e.text }];
else {
var Q = typeof svoQuotes === "function" ? svoQuotes(e.text, null, null) : [];
L = Q.length ? Q : [{ who: svoWho("the teller", null), text: e.text }];
}
QTK.replaying = true;
SVO.last = "";
svoSay(L, null, "again");
}
catch (x) { }
QTK.replaying = false;
},
function () {
var g = document.getElementById("ps-grid");
if (!g)
return;
var old = document.getElementById("qtk-just");
if (old)
old.remove();
var e = QTK.log.slice(0, 6).filter(function (x) { return x.who && x.src !== "step" && QTK.log[0].at - x.at < 3 * 60000; })[0] || QTK.log[0];
if (!e || Date.now() - e.at > 20 * 60000)
return;
qtkCss();
var d = document.createElement("div");
d.id = "qtk-just";
d.innerHTML = "<div style='opacity:.75;font-size:12px'>💬 Just said" + (e.where ? " · " + qtkEsc(e.where) : "") + "</div>" + (e.who ? "<span class='w'>" + qtkEsc(e.who) + ":</span> " : "") +
qtkEsc(e.text.length > 260 ? e.text.slice(0, 257) + "…" : e.text) + "<button type='button'>💬 All that was said (" + QTK.log.length + ")</button>";
d.querySelector("button").addEventListener("click", function (ev) { ev.stopPropagation(); qtkOpen(); });
g.insertBefore(d, g.firstChild);
},
function (t) {
t = String(t || "");
if (/\b(danger \d|guarded|sign in|star log|new star on your map|gold|saved|signal)\b/i.test(t) && !/["“]/.test(t))
return false;
return /["“«]|^[^:]{2,40}:\s|\b(next|step|task|quest|chapter|speak with|talk to|talk with|go to|go back|find|bring|follow|ask|meet|report|deliver|look for)\b/i.test(t);
},
function () {
try {
var el = document.getElementById("tfx-say"), r = el && el.getBoundingClientRect(), x = innerWidth / 2, y = innerHeight - 190;
if (r && r.width > 4) {
x = r.left + r.width / 2;
y = r.top + r.height / 2;
}
var hit = document.elementFromPoint(Math.max(1, Math.min(innerWidth - 2, x)), Math.max(1, Math.min(innerHeight - 2, y)));
if (!hit || hit === document.body || hit === document.documentElement || hit.tagName === "CANVAS" || (el && (hit === el || el.contains(hit))))
return false;
if (hit.closest && hit.closest("#world,#tfx-say,#wld-prompt,#wld-hud"))
return false;
var big = hit, b = big.getBoundingClientRect();
while (big.parentElement && big.parentElement !== document.body && b.width * b.height < innerWidth * innerHeight * 0.08) {
big = big.parentElement;
b = big.getBoundingClientRect();
}
return b.width * b.height >= innerWidth * innerHeight * 0.08;
}
catch (e) {
return false;
}
},
function () {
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
},
function (html) {
if (!qtkStory() || typeof svoOn !== "function" || !svoOn())
return;
var d = document.createElement("div");
d.innerHTML = String(html || "");
var t = d.querySelector("div[style*='17px']") || d.querySelector("b,h1,h2,h3");
if (!t)
return;
var title = t.textContent || "";
t.remove();
var tn = typeof svoName === "function" ? svoName(title) : title;
if (!tn || !svoNameLike(tn) || !svoPerson(tn))
return;
var text = qtkPlain(d.innerHTML);
if (!text || text.length < 12 || text.length > 700 || /["“”«»]/.test(text))
return;
if (QTK_NARR.test(text))
return;
if (!/\b(I|I'm|I've|I'll|I'd|me|my|mine|we|we're|our|us|you|your|you're)\b/.test(text))
return;
if (new RegExp("^" + tn.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(text))
return;
if (d.querySelector("table tr"))
return;
SVO.last = "";
svoSay([{ who: svoWho(tn, typeof svoNearBody === "function" ? svoNearBody() : null), text: text }], null, "card");
},
function (html, src) {
if (!qtkStory() || typeof svoQuotes !== "function")
return;
var title = "", d = document.createElement("div");
d.innerHTML = String(html || "");
if (src === "card") {
var t = d.querySelector("div[style*='17px']") || d.querySelector("b,h1,h2,h3");
if (t) {
title = t.textContent || "";
t.remove();
}
}
var text = qtkPlain(d.innerHTML), tn = svoName(title), dflt = tn && svoNameLike(tn) ? svoWho(tn, null) : null;
var L = svoQuotes(text, dflt, null).filter(function (x) { return x && !qtkSys(x.text); }).map(function (x) { return { who: (x.who && x.who.name) || "", text: x.text }; });
if (!L.length)
return;
if (src !== "line")
L.forEach(function (l) { qtkAdd(l.who, l.text, src); });
qtkShow(L, src);
},
function (html) {
var site = QTK.lead;
if (!site || !site.frLead)
return html;
var p = site.frLead.p, L = qtkLeader(p), P = typeof FR_PEOPLES !== "undefined" && FR_PEOPLES[p];
if (!L || !P)
return html;
var S = typeof frStandGet === "function" ? frStandGet() : {}, done = S._log && S._log["_" + p + "_task"], T = P.task || {}, said = [];
var now = Date.now(), greet = site.talk && site.talk.greet || L.greet;
if (greet && !(QTK.greeted[p] && now - QTK.greeted[p] < 5 * 60000)) {
said.push(greet);
QTK.greeted[p] = now;
}
if (!done && T.say && !(QTK.asked[p] && now - QTK.asked[p] < 5 * 60000)) {
said.push(qtkMine(L.name, T.say));
QTK.asked[p] = now;
}
if (!said.length)
return html;
var add = "<div style='font-size:14px;line-height:1.45;margin:6px 0 4px;font-style:italic'>" + said.map(function (s) { return "“" + qtkEsc(s) + "”"; }).join(" ") + "</div>";
var i = html.indexOf("</table>");
if (i >= 0)
return html.slice(0, i + 8) + add + html.slice(i + 8);
return html + add;
},
function () {
var out = [], w = typeof WLD !== "undefined" && WLD && WLD.on;
if (!w)
return out;
try {
if (typeof qstHere === "function")
qstHere(w).forEach(function (o) { if (o.s && o.s.st === 1 && o.s.h)
out.push({ id: o.E.id, t: o.E.t || "", h: qtkPlain(o.s.h) }); });
}
catch (e) { }
try {
if (typeof gqGet === "function" && typeof gqQ === "function" && (w === "space" || w === "surface" || w === "station")) {
var A = gqGet().act || {};
Object.keys(A).forEach(function (id) { var Q = gqQ(id), st = Q && Q.steps[A[id].i]; if (st && typeof gqStepLine === "function")
out.push({ id: "gq:" + id, t: Q.n, h: qtkPlain(gqStepLine(st)) }); });
}
}
catch (e) { }
return out;
},
function () {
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
},
function (a, b) {
var n = function (x) { return String(x || "").toLowerCase().replace(/^(the|old|young|little)\s+/, "").replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ").trim(); };
a = n(a);
b = n(b);
if (!a || !b)
return false;
if (a === b)
return true;
var A = a.split(" "), B = b.split(" ");
if (A.length > 1 && B.length > 1 && A[0] + " " + A[1] === B[0] + " " + B[1])
return true;
return (a.indexOf(b + " ") === 0 || b.indexOf(a + " ") === 0) && Math.min(A.length, B.length) >= 1 && Math.min(a.length, b.length) >= 4;
},
function () {
if (document.getElementById("qtk-tab-css"))
return;
var st = document.createElement("style");
st.id = "qtk-tab-css";
st.textContent = "#qtk-tabs{display:flex;gap:6px;margin:-4px 0 10px}#qtk-tabs button{cursor:pointer;flex:0 0 auto;border:1px solid var(--line,#3A3A4A);background:transparent;color:var(--dim,#AAA);" +
"font:14px var(--sans,system-ui);padding:5px 12px;border-radius:14px}#qtk-tabs button.on{background:rgba(242,210,122,.14);border-color:rgba(242,210,122,.6);color:#F2D27A}" +
"#qtk-tabs button i{display:inline-block;width:7px;height:7px;border-radius:50%;background:#F2D27A;margin-left:6px;vertical-align:middle}" +
"#qtk-tq{display:none;font-family:var(--serif,Georgia);font-size:15px;line-height:1.6;max-height:44vh;overflow:auto;padding-right:6px}" +
"#talk.qtk-q #qtk-tq{display:block}#talk.qtk-q #t-log,#talk.qtk-q #t-say,#talk.qtk-q #t-send,#talk.qtk-q #t-build{display:none!important}" +
"#qtk-tq h4{font:600 13px var(--sans,system-ui);letter-spacing:.04em;text-transform:uppercase;color:var(--dim,#AAA);margin:12px 0 6px}#qtk-tq h4:first-child{margin-top:0}" +
"#qtk-tq .it{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px}#qtk-tq .it .tx{flex:1}#qtk-tq .w{color:#F2D27A}#qtk-tq .n{opacity:.55;font-size:12px;font-family:var(--sans,system-ui)}" +
"#qtk-tq .step{border-left:3px solid #F2D27A;padding-left:10px}#qtk-tq .it button{cursor:pointer;border:1px solid var(--line,#3A3A4A);background:transparent;color:var(--bone,#EEE);border-radius:4px;padding:2px 8px}" +
"#qtk-tq .none{opacity:.7}";
document.head.appendChild(st);
},
function (quiet) {
var tk = document.getElementById("talk"), head = document.getElementById("t-head");
if (!tk || !head)
return;
var c = typeof talkWith !== "undefined" ? talkWith : null, name = c && c.name || "";
var bar = document.getElementById("qtk-tabs"), pane = document.getElementById("qtk-tq");
if (!c || !qtkTabNeeded(name)) {
if (bar)
bar.style.display = "none";
tk.classList.remove("qtk-q");
return;
}
qtkTabCss();
if (!bar) {
bar = document.createElement("div");
bar.id = "qtk-tabs";
bar.setAttribute("role", "tablist");
bar.innerHTML = "<button type='button' role='tab' data-t='talk'>💬 Talk</button><button type='button' role='tab' data-t='quest'>📜 Quest</button>";
head.parentNode.insertBefore(bar, head.nextSibling);
pane = document.createElement("div");
pane.id = "qtk-tq";
pane.setAttribute("role", "tabpanel");
var lg = document.getElementById("t-log");
lg.parentNode.insertBefore(pane, lg.nextSibling);
bar.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function (ev) { ev.stopPropagation(); qtkTab(b.getAttribute("data-t")); }); });
}
bar.style.display = "flex";
var mine = QTK.log.filter(function (e) { return qtkSame(e.who, name); }), fresh = mine.length && mine[0].at > (QTK.tabSeen[name] || 0);
qtkTab(fresh && !quiet ? "quest" : "talk", quiet);
},
function (t, quiet) {
var tk = document.getElementById("talk"), bar = document.getElementById("qtk-tabs");
if (!tk || !bar)
return;
var q = t === "quest";
tk.classList.toggle("qtk-q", q);
var name = typeof talkWith !== "undefined" && talkWith ? talkWith.name : "";
if (q) {
qtkTabPaint();
QTK.tabSeen[name] = Date.now();
}
else if (!quiet)
setTimeout(function () { var s = document.getElementById("t-say"); if (s && tk.classList.contains("open"))
try {
s.focus();
}
catch (e) { } }, 30);
var mine = QTK.log.filter(function (e) { return qtkSame(e.who, name); }), fresh = !q && mine.length && mine[0].at > (QTK.tabSeen[name] || 0);
bar.querySelectorAll("button").forEach(function (b) {
var on = b.getAttribute("data-t") === t;
b.classList.toggle("on", on);
b.setAttribute("aria-selected", on ? "true" : "false");
if (b.getAttribute("data-t") === "quest")
b.innerHTML = "📜 Quest" + (fresh ? "<i></i>" : "");
});
},
function () {
var pane = document.getElementById("qtk-tq");
if (!pane)
return;
var name = typeof talkWith !== "undefined" && talkWith ? talkWith.name : "", w = qtkWhere(), h = "", items = [];
var steps = qtkStepsNow(), R = qtkPart(name);
if (R.part.length || R.need.length) {
var tp = { who: name, text: (R.part.join(" ") + " " + (R.need.length ? "Here is what I need from you. " + R.need.join(" ") : "")).trim() };
var ti = items.push(tp) - 1;
h += "<h4>" + qtkEsc(name) + "'s part</h4><div class='it step'><div class='tx'>" + (R.part.length ? qtkEsc(R.part.join(" ")) + "<br>" : "") + (R.need.length ? "<span class='w'>What they need:</span> " + R.need.map(qtkEsc).join("<br>") : "") + "</div><button type='button' data-k='" + ti + "' aria-label='Hear it'>▶</button></div>";
}
h += "<h4>Where you are</h4>";
if (steps.length)
steps.forEach(function (o) { var i = items.push({ who: o.t || "Your quest", text: "Next: " + o.h }) - 1; h += "<div class='it step'><div class='tx'>" + (o.t ? "<span class='w'>" + qtkEsc(o.t) + ":</span> " : "") + qtkEsc(o.h) + "</div><button type='button' data-k='" + i + "' aria-label='Hear it'>▶</button></div>"; });
else
h += "<div class='none'>No quest step is waiting here just now.</div>";
var mine = QTK.log.filter(function (e) { return qtkSame(e.who, name); });
var others = QTK.log.filter(function (e) { return !qtkSame(e.who, name) && e.src !== "step" && e.where === w; }).slice(0, 20);
var row = function (e) { var i = items.push(e) - 1; return "<div class='it'><div class='tx'>" + (e.who ? "<span class='w'>" + qtkEsc(e.who) + ":</span> " : "<i>") + qtkEsc(e.text) + (e.who ? "" : "</i>") + "<div class='n'>" + qtkEsc(qtkAgo(e.at)) + "</div></div><button type='button' data-k='" + i + "' aria-label='Hear it again'>▶</button></div>"; };
h += "<h4>What " + qtkEsc(name || "they") + " said</h4>" + (mine.length ? mine.map(row).join("") : "<div class='none'>Nothing yet in this quest.</div>");
if (others.length)
h += "<h4>Said here</h4>" + others.map(row).join("");
pane.innerHTML = h;
pane.querySelectorAll("button[data-k]").forEach(function (b) { b.addEventListener("click", function (ev) { ev.stopPropagation(); var e = items[+b.getAttribute("data-k")]; if (e && !e.where && /^Next:/.test(e.text)) {
try {
var P = svoWho("the guide", null);
P.name = "the guide";
P.sx = P.sx || "f";
P.kind = "gentle";
SVO.last = "";
svoSay([{ who: P, text: e.text }], null, "again");
}
catch (x) { }
}
else
qtkReplay(e); }); });
},
function (name) {
var part = [], need = [];
try {
if (typeof FR_PEOPLES !== "undefined" && typeof FR_TOWN !== "undefined")
Object.keys(FR_PEOPLES).forEach(function (p) {
var P = FR_PEOPLES[p], T = FR_TOWN[P.world], L = T && T.leader;
if (!L || !qtkSame(L.name, name))
return;
var pn = String(P.name || "");
part.push("I am " + L.name + (L.title ? ", " + L.title : "") + (pn ? ", of " + pn : "") + ".");
var S = typeof frStandGet === "function" ? frStandGet() : {}, done = S._log && S._log["_" + p + "_task"];
if (P.task && !done && P.task.say)
need.push(qtkMine(L.name, P.task.say));
if (typeof GX_QUESTS !== "undefined" && GX_QUESTS[p] && typeof gqGet === "function") {
var G = gqGet(), C = GX_QUESTS[p], open = null;
C.q.forEach(function (Q, i) {
var id = p + "_" + i, A = G.act[id];
if (A && Q.steps[A.i])
need.push(Q.n + ": " + qtkMine(L.name, gqStepLine(Q.steps[A.i])) + ".");
else if (!A && !G.done[id] && open === null && (i === 0 || G.done[p + "_" + (i - 1)]))
open = Q;
});
if (open && need.length < 3)
need.push("And when you can: " + qtkMine(L.name, open.say));
}
});
}
catch (e) { }
try {
if (typeof gsGet === "function" && typeof GS_CH !== "undefined") {
var A = gsGet().act, st = A && GS_CH[A.id] && GS_CH[A.id].steps[A.i];
if (st && (st[0] === "scene" || st[0] === "call")) {
var D = typeof GS_SCENES !== "undefined" && GS_SCENES[st[0] === "scene" ? st[3] : st[1]];
if (D && qtkSame(D.who, name) && st[st.length - 1])
need.push(qtkPlain(st[st.length - 1]));
}
}
}
catch (e) { }
try {
var w = typeof WLD !== "undefined" && WLD && WLD.on;
if (w && typeof qstHere === "function")
qstHere(w).forEach(function (o) {
if (!o.s || o.s.st !== 1)
return;
var f = window[o.E.id + "Step"];
if (typeof f !== "function")
return;
var b = f();
if (!b || typeof b.who !== "string" || !qtkSame(b.who, name))
return;
if (o.E.t)
part.push("I am part of " + o.E.t + ".");
if (b.h)
need.push(qtkPlain(b.h));
});
}
catch (e) { }
return { part: part, need: need };
},
function (c) {
if (!c || !c.name)
return;
var R = qtkPart(c.name);
if (!R.part.length && !R.need.length)
return;
try {
if (Array.isArray(c.details)) {
c.details = c.details.filter(function (d) { return !/^In the quest now: /.test(String(d)); });
c.details.push("In the quest now: " + R.part.concat(R.need.length ? ["What I need from the traveller: " + R.need.join(" ")] : []).join(" "));
}
}
catch (e) { }
var key = qtkStepKey(R.need.join("|") || R.part.join("|")), now = Date.now(), was = QTK.partSaid[c.name];
if (was && was.k === key && now - was.at < 5 * 60000)
return;
QTK.partSaid[c.name] = { k: key, at: now };
var text = (R.part.length && !(was && now - was.at < 30 * 60000) ? R.part.join(" ") + " " : "") + (R.need.length ? "Here is what I need from you. " + R.need.join(" ") : "");
text = text.trim();
if (!text)
return;
qtkAdd(c.name, text, "part");
if (typeof svoSay === "function" && typeof svoWho === "function" && typeof svoOn === "function" && svoOn()) {
try {
var body = null;
if (c.ftkSex === "f" || c.ftkSex === "m")
body = { sx: c.ftkSex, kid: c.ftkAge && c.ftkAge < 13 };
var P = svoWho(c.name, body, c.details && c.details[0] || "");
if (typeof FR_TOWN !== "undefined")
Object.keys(FR_TOWN).forEach(function (k) { var L = FR_TOWN[k].leader; if (L && qtkSame(L.name, c.name) && (L.sex === "f" || L.sex === "m"))
P.sx = L.sex; });
var t0 = Date.now(), pend = QTK.partPending = { name: c.name, said: false }, say = function () {
if (pend.said || QTK.partPending !== pend)
return;
pend.said = true;
QTK.partPending = null;
if (typeof talkWith === "undefined" || !talkWith || talkWith.name !== c.name)
return;
SVO.last = "";
svoSay([{ who: P, text: text }], null, "part");
};
pend.say = say;
var go = function () {
if (pend.said || QTK.partPending !== pend)
return;
if (pend.hello)
return;
var busy = false;
try {
busy = speechSynthesis.speaking;
}
catch (e) { }
if (busy && Date.now() - t0 < 20000)
return setTimeout(go, 300);
say();
};
setTimeout(go, 1500);
}
catch (e) { }
}
},
function () {
if (QTK.wb)
return QTK.wb;
qtkCss();
var b = document.createElement("button");
b.type = "button";
b.id = "qtk-where";
b.title = "Where you are (tap to show)";
b.setAttribute("aria-label", "Where you are");
b.addEventListener("click", function (ev) { ev.stopPropagation(); qtkPeek(true); });
["pointerdown", "mousedown", "touchstart"].forEach(function (n) { b.addEventListener(n, function (ev) { ev.stopPropagation(); }, { passive: true }); });
document.body.appendChild(b);
QTK.wb = b;
return b;
},
function (on) {
QTK.peek = on ? Date.now() : 0;
if (on && QTK.wb)
QTK.wb.style.display = "none";
var h = typeof WLD !== "undefined" && WLD && WLD.hud;
if (!h)
return;
if (!h.dataset.qtk) {
h.dataset.qtk = "1";
h.addEventListener("click", function (ev) { if (QTK.peek) {
ev.stopPropagation();
qtkPeek(false);
} });
}
h.classList.toggle("qtk-peek", !!on);
},
function () {
var tuck = !qtkBannerOn(), B = document.body;
if (!B)
return;
if (B.classList.contains("qtk-tuck") !== tuck)
B.classList.toggle("qtk-tuck", tuck);
var h = typeof WLD !== "undefined" && WLD && WLD.hud, has = !!(h && h.style.display !== "none" && h.innerHTML);
if (QTK.peek && (Date.now() - QTK.peek > 12000 || !has || !tuck))
qtkPeek(false);
var want = tuck && has && !QTK.peek && !qtkVR();
if (!want && !QTK.wb)
return;
var b = qtkWhereBtn();
if (b.style.display !== (want ? "block" : "none"))
b.style.display = want ? "block" : "none";
if (want) {
var nm = String(qtkWhere() || "").slice(0, 24), t = "📍" + (nm ? " " + nm : "");
if (b.textContent !== t)
b.textContent = t;
}
}
];
});
