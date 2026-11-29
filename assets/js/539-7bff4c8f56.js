/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
"use strict";
var TNK = { down: null, card: false, cardDone: false, cardAt: 0, wasFight: false, rmb: false, step: false };
var TNK_KEY = "somnu.turn";
function tnkCfg() {
var c = { keys: "turn", mouse: "hold", swipe: "on" };
try {
var s = JSON.parse(localStorage.getItem(TNK_KEY) || "null");
if (s && typeof s === "object") {
if (s.keys === "strafe")
c.keys = "strafe";
if (s.mouse === "always")
c.mouse = "always";
if (s.swipe === "off")
c.swipe = "off";
}
}
catch (e) { }
return c;
}
function tnkSave(c) { try {
localStorage.setItem(TNK_KEY, JSON.stringify(c));
}
catch (e) { } }
function tnkWalking() { return typeof walkMode !== "undefined" && !!walkMode; }
function tnkInXR() { try {
return !!(typeof renderer !== "undefined" && renderer && renderer.xr && renderer.xr.isPresenting);
}
catch (e) {
return false;
} }
function tnkPc() { return typeof fcrPc === "function" ? fcrPc() : !/Android|iPhone|iPad|Mobile|OculusBrowser|Quest|Pico|Wolvic|\bVR\b/i.test(navigator.userAgent || ""); }
function tnkCv() { return (typeof renderer !== "undefined" && renderer && renderer.domElement) || null; }
function tnkTyping() { var a = document.activeElement; return !!a && a !== document.body && (/INPUT|TEXTAREA|SELECT/.test(a.tagName) || !!a.isContentEditable); }
function tnkFightStep() {
if (tnkFight())
return true;
try {
if (typeof CBT !== "undefined" && CBT && CBT.on && CBT.eng > 0)
return true;
}
catch (e) { }
return false;
}
function tnkStepNow() {
if (tnkCfg().keys !== "turn")
return true;
if (TNK.rmb || TNK.step)
return true;
try {
if (typeof keys !== "undefined" && (keys.AltLeft || keys.AltRight))
return true;
}
catch (e) { }
return tnkFightStep();
}
function tnkTurn(dt, s, jv) { return __ZC(539, 0, this, arguments, new.target); }
function tnkFight() {
try {
var w = typeof WLD !== "undefined" && WLD ? WLD.on : null;
if (w === "battle" || w === "race" || w === "delve" || w === "dmk")
return true;
if (typeof THXO !== "undefined" && THXO && w === THXO.key && !THXO.done)
return true;
if (typeof THXF !== "undefined" && THXF && w === THXF.key && THXF.phase === "night")
return true;
if (typeof MM !== "undefined" && MM && MM.ride && typeof mmArmed === "function" && mmArmed())
return true;
if (typeof WD !== "undefined" && WD && WD.drawn && typeof wdOn === "function" && wdOn())
return true;
}
catch (e) { }
return false;
}
function tnkHold() {
return tnkWalking() && tnkPc() && !tnkInXR() && tnkCfg().mouse === "hold" && !tnkFight();
}
function tnkPressE() {
try {
dispatchEvent(new KeyboardEvent("keydown", { code: "KeyE", key: "e", bubbles: true }));
dispatchEvent(new KeyboardEvent("keyup", { code: "KeyE", key: "e", bubbles: true }));
}
catch (e) { }
try {
if (typeof keys !== "undefined")
keys["KeyE"] = false;
}
catch (e) { }
}
function tnkAct(x, y) { return __ZC(539, 1, this, arguments, new.target); }
function tnkTap(x, y) {
if (!tnkWalking())
return false;
tnkAct(x, y);
return true;
}
function tnkSwipe() { return tnkCfg().swipe !== "off"; }
(function () {
if (typeof document === "undefined")
return;
function wrapLock() {
var cv = tnkCv();
if (!cv || cv.__tnk || !cv.requestPointerLock)
return !!(cv && cv.__tnk);
var rq = cv.requestPointerLock;
cv.requestPointerLock = function () { if (tnkHold())
return Promise.resolve(); return rq.apply(this, arguments); };
cv.__tnk = true;
cv.addEventListener("mousedown", function (e) {
if (!tnkHold() || document.pointerLockElement)
return;
if (e.button !== 0 && e.button !== 2)
return;
TNK.down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, b: e.button, t: e.timeStamp, moved: false };
}, true);
return true;
}
var wt = setInterval(function () { if (wrapLock())
clearInterval(wt); }, 400);
addEventListener("mousemove", function (e) {
var D = TNK.down;
if (!D)
return;
if (!(e.buttons & 2))
TNK.rmb = false;
if (!(e.buttons & 3) || !tnkHold()) {
TNK.down = null;
document.body.classList.remove("tnk-drag");
return;
}
var dx = e.clientX - D.lx, dy = e.clientY - D.ly;
D.lx = e.clientX;
D.ly = e.clientY;
if (!D.moved && Math.hypot(e.clientX - D.x, e.clientY - D.y) > 5) {
D.moved = true;
document.body.classList.add("tnk-drag");
}
if (D.moved) {
yaw -= dx * 0.005;
pitch = Math.max(-1.35, Math.min(1.35, pitch - dy * 0.004));
if (typeof idle !== "undefined")
idle = 0;
}
}, true);
addEventListener("mousedown", function (e) { if (e.button === 2 && tnkWalking() && tnkPc())
TNK.rmb = true; }, true);
addEventListener("mouseup", function (e) { if (e.button === 2)
TNK.rmb = false; }, true);
addEventListener("blur", function () { TNK.rmb = false; TNK.step = false; });
addEventListener("keyup", function (e) { if ((e.code === "AltLeft" || e.code === "AltRight") && tnkWalking() && tnkPc())
e.preventDefault(); }, true);
addEventListener("keydown", function (e) { if ((e.code === "AltLeft" || e.code === "AltRight") && tnkWalking() && tnkPc())
e.preventDefault(); }, true);
addEventListener("mouseup", function (e) {
var D = TNK.down;
TNK.down = null;
document.body.classList.remove("tnk-drag");
if (!D || D.moved || e.button !== D.b || D.b !== 0)
return;
if (e.timeStamp - D.t > 700 || !tnkHold())
return;
var cv = tnkCv();
if (!cv || e.target !== cv)
return;
tnkAct(e.clientX, e.clientY);
}, true);
setInterval(function () {
var f = tnkFight();
if (tnkWalking() && tnkPc() && !tnkInXR() && tnkCfg().mouse === "hold" && !f) {
var cv = tnkCv();
if (cv && document.pointerLockElement === cv) {
if (typeof fcrFree === "function")
fcrFree();
else
try {
document.exitPointerLock();
}
catch (e) { }
}
if (typeof FCR !== "undefined" && FCR)
FCR.want = false;
}
TNK.wasFight = f;
}, 300);
var st = document.createElement("style");
st.textContent = "body.tnk-drag canvas{cursor:grabbing!important}" +
"#tnk-card{display:none;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:70;width:min(470px,92vw);max-height:86vh;overflow:auto;" +
"background:rgba(9,11,16,.96);color:#EDE6D6;border:1px solid #C9A868;border-radius:6px;padding:18px 22px 16px;font:14.5px/1.55 var(--sans,system-ui,sans-serif);box-shadow:0 14px 50px rgba(0,0,0,.6)}" +
"#tnk-card h3{margin:0 0 10px;font:600 19px/1.3 var(--serif,Georgia,serif);color:#E8C66A}#tnk-card p{margin:0 0 9px}#tnk-card b{color:#F3DFA6}" +
"#tnk-card .tnk-s{font-size:12.5px;color:#A8A294;margin-top:12px}#tnk-card .tnk-r{text-align:right;margin-top:12px}#tnk-card .btn{min-width:110px;cursor:pointer}" +
".tnk-set label{display:block}#t-step.on,#pd-step.on{background:rgba(201,168,104,.55)!important}";
document.head.appendChild(st);
function ready() {
try {
var pm = document.getElementById("padmode");
if (pm && !document.getElementById("tnk-keys")) {
var at = pm;
while (at.nextElementSibling && at.nextElementSibling.tagName === "P")
at = at.nextElementSibling;
var box = document.createElement("div");
box.className = "tnk-set";
box.innerHTML =
'<label for="tnk-keys" style="margin-top:14px">A and D, the arrows, the stick and the pad</label>' +
'<select id="tnk-keys"><option value="turn">Turn me left and right</option><option value="strafe">Step sideways (the old way)</option></select>' +
'<label for="tnk-mouse" style="margin-top:14px">The mouse</label>' +
'<select id="tnk-mouse"><option value="hold">Click to use, hold a button and drag to look</option><option value="always">Always turns the view (the old way)</option></select>' +
'<label for="tnk-swipe" style="margin-top:14px">Swipe the screen to look around</label>' +
'<select id="tnk-swipe"><option value="on">On</option><option value="off">Off</option></select>';
at.parentNode.insertBefore(box, at.nextSibling);
var paint = function () { var c = tnkCfg(); document.getElementById("tnk-keys").value = c.keys; document.getElementById("tnk-mouse").value = c.mouse; document.getElementById("tnk-swipe").value = c.swipe; };
paint();
["tnk-keys", "tnk-mouse", "tnk-swipe"].forEach(function (id) {
document.getElementById(id).addEventListener("change", function () {
tnkSave({ keys: document.getElementById("tnk-keys").value, mouse: document.getElementById("tnk-mouse").value, swipe: document.getElementById("tnk-swipe").value });
});
});
if (typeof openPanel === "function") {
var op = openPanel;
openPanel = function () { var r = op.apply(this, arguments); try {
paint();
}
catch (e) { } return r; };
}
}
}
catch (e) { }
try {
var tb = document.getElementById("tbtns"), back = document.getElementById("t-back");
if (tb && !document.getElementById("t-step")) {
var sb = document.createElement("button");
sb.id = "t-step";
sb.type = "button";
sb.setAttribute("aria-label", "Side-step: hold, and the stick steps sideways");
sb.title = "Hold: the stick steps sideways";
sb.innerHTML = "&#x21C6;";
tb.insertBefore(sb, back || null);
var on = function (e) { if (e && e.preventDefault)
e.preventDefault(); TNK.step = true; sb.classList.add("on"); };
var off = function () { TNK.step = false; sb.classList.remove("on"); };
sb.addEventListener("touchstart", on, { passive: false });
sb.addEventListener("pointerdown", on);
["touchend", "touchcancel", "pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { sb.addEventListener(ev, off); });
}
var side = document.getElementById("pdside");
if (side && !document.getElementById("pd-step")) {
var pb = document.createElement("button");
pb.id = "pd-step";
pb.className = "pd";
pb.type = "button";
pb.setAttribute("aria-label", "Side-step: hold, and the arrows step sideways");
pb.innerHTML = "&#x21C6;";
side.appendChild(pb);
var pon = function (e) { if (e && e.preventDefault)
e.preventDefault(); TNK.step = true; pb.classList.add("on"); };
var poff = function () { TNK.step = false; pb.classList.remove("on"); };
pb.addEventListener("touchstart", pon, { passive: false });
pb.addEventListener("pointerdown", pon);
["touchend", "touchcancel", "pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { pb.addEventListener(ev, poff); });
}
}
catch (e) { }
try {
if (typeof PS_SECTIONS !== "undefined")
PS_SECTIONS.forEach(function (s) { if (s.k === "help" && s.ids.indexOf("tnk-help") < 0)
s.ids.push("tnk-help"); });
if (typeof PS_EXTRAS !== "undefined")
PS_EXTRAS.push({ id: "tnk-help", label: "↻ Turning and the mouse", run: function () { setTimeout(tnkCardOpen, 10); } });
}
catch (e) { }
}
if (document.readyState === "loading")
document.addEventListener("DOMContentLoaded", ready);
else
ready();
setInterval(tnkCardTick, 500);
})();
function tnkDev() {
if (tnkInXR() || /OculusBrowser|Quest|Pico|Wolvic/i.test(navigator.userAgent || ""))
return "vr";
if (!tnkPc() || (typeof touchRig !== "undefined" && touchRig && !(typeof matchMedia === "function" && matchMedia("(pointer:fine)").matches)))
return "touch";
return "pc";
}
function tnkCardClose() { var c = document.getElementById("tnk-card"); if (c)
c.style.display = "none"; TNK.card = false; }
function tnkCardOpen() { return __ZC(539, 2, this, arguments, new.target); }
function tnkCardSeen() { try {
return localStorage.getItem("somnu.tnk.card2") === "1";
}
catch (e) {
return true;
} }
function tnkCardTick() {
if (TNK.cardDone)
return;
if (tnkCardSeen()) {
TNK.cardDone = true;
return;
}
if (!tnkWalking() || document.hidden || tnkInXR()) {
TNK.cardAt = 0;
return;
}
var top = null;
try {
top = typeof gpdTopLayer === "function" ? gpdTopLayer() : null;
}
catch (e) { }
if (top || tnkTyping() || (typeof FCR !== "undefined" && FCR && FCR.card)) {
TNK.cardAt = 0;
return;
}
if (!TNK.cardAt) {
TNK.cardAt = Date.now();
return;
}
if (Date.now() - TNK.cardAt < 1500)
return;
TNK.cardDone = true;
tnkCardOpen();
}
addEventListener("keydown", function (e) { if (TNK.card && (e.code === "Escape" || e.code === "Enter")) {
e.preventDefault();
e.stopImmediatePropagation();
tnkCardClose();
} }, true);
function tnkFlying() { return __ZC(539, 3, this, arguments, new.target); }
(function () {
if (typeof voSweep === "function" && typeof VO_KEEP_ALL !== "undefined") {
var sw = voSweep;
voSweep = function (mode) {
var fly = tnkFlying();
if (fly) {
VO_KEEP_ALL["ps-menu"] = 1;
VO_KEEP_ALL["ps-sheet"] = 1;
}
else {
delete VO_KEEP_ALL["ps-menu"];
delete VO_KEEP_ALL["ps-sheet"];
}
var r = sw.apply(this, arguments);
if (fly)
["ps-menu", "ps-sheet"].forEach(function (id) { var el = document.getElementById(id); if (el)
el.classList.remove("vo-tuck"); });
return r;
};
}
if (typeof vrpMenuItems === "function" && typeof voVrItems === "function" && typeof voVrWas === "function") {
var vm = vrpMenuItems;
vrpMenuItems = function () {
if (typeof voMode === "function" && voMode() && tnkFlying()) {
var a = voVrItems().filter(function (it) { return !/Leave VR/.test(it.t); });
return a.concat(voVrWas.apply(this, arguments));
}
return vm.apply(this, arguments);
};
}
})();
