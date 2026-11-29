/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
__ZD(538, function () {
"use strict";
return [
function (dt, s, jv) {
var out = { s: s, jv: jv };
TNK.stepping = false;
if (tnkStepNow()) {
TNK.stepping = !!(s || (jv && jv.s));
return out;
}
if (s && !tnkTyping()) {
yaw -= s * 2.5 * dt;
out.s = 0;
}
if (jv && !out.s && !s) {
if (jv.gp)
return out;
var vr = typeof VRM !== "undefined" && VRM && jv === VRM.stick;
var sx = jv.s || 0, fx = jv.f || 0, ax = Math.abs(sx);
if (ax > 0.2) {
var rate = vr ? 1.7 : (jv.pad ? 2.3 : 2.6), k = jv.pad ? 1 : Math.min(1, (ax - 0.2) / 0.7);
yaw -= Math.sign(sx) * k * rate * dt;
}
if (Math.abs(fx) < 0.15 && !jv.pad)
out.jv = null;
else if (!fx)
out.jv = null;
else {
var m = jv.pad ? (jv.mag || 0.62) : Math.min(1, Math.abs(fx));
out.jv = { f: fx, s: 0, mag: m, run: jv.pad ? !!jv.run : (jv.run || Math.abs(fx) > 0.92), pad: jv.pad };
}
}
return out;
},
function () {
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
},
function (x, y) {
try {
if (typeof CBT !== "undefined" && CBT.on && typeof cbtCanStrike === "function" && cbtCanStrike() && typeof cbtStrike === "function") {
cbtStrike();
return;
}
}
catch (e) { }
try {
if (typeof cwsCanPick === "function" && cwsCanPick() && typeof cwsPick === "function") {
var cv = tnkCv(), r = cv.getBoundingClientRect();
if (cwsPick((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1, 30))
return;
}
}
catch (e) { }
try {
var hit = typeof objectAt === "function" ? objectAt({ clientX: x, clientY: y }) : null;
var ch = hit && typeof charOf === "function" ? charOf(hit) : null;
if (ch) {
var dx = hit.x - camera.position.x, dz = hit.z - camera.position.z;
if (dx * dx + dz * dz < 12 * 12 && !(typeof talkOpen !== "undefined" && talkOpen) && !(typeof greetOpen !== "undefined" && greetOpen)) {
if (ch.primary === false)
openGreet(ch);
else
openTalk(ch);
return;
}
}
}
catch (e) { }
tnkPressE();
},
function () {
var c = document.getElementById("tnk-card");
if (!c) {
c = document.createElement("div");
c.id = "tnk-card";
c.setAttribute("role", "dialog");
c.setAttribute("aria-label", "New: turning and the mouse");
document.body.appendChild(c);
}
var d = tnkDev(), body;
if (d === "pc")
body =
'<p><b>A</b> and <b>D</b> (and the <b>left and right arrows</b>) now <b>turn you</b>. <b>W</b> and <b>S</b> walk.</p>' +
'<p>The mouse is a pointer now. <b>Click</b> someone or something to use it, just like <b>E</b>.</p>' +
'<p><b>Hold a mouse button and drag</b> to look around.</p>' +
'<p><b>Side-step:</b> hold the <b>right mouse button</b> or <b>Alt</b>, then A or D. In a fight, A and D step sideways by themselves so you can circle and dodge.</p>' +
'<p>In a fight that aims with the mouse, the mouse aims as before.</p>';
else if (d === "vr")
body =
'<p>In the headset, push the <b>left stick left or right</b> to <b>turn</b>. Forward and back still walk.</p>' +
'<p>The <b>trigger</b> uses what you point at, like E. The right stick still turns too.</p>' +
'<p>In a fight the left stick steps sideways so you can circle and dodge; turn with the right stick.</p>' +
'<p>In the Quest browser, the arrow pad\'s left and right arrows turn you.</p>';
else
body =
'<p>Push the <b>stick left or right</b> to <b>turn</b> (and the arrow pad\'s left and right arrows). Push it up to walk.</p>' +
'<p><b>Tap</b> someone or something to use it, like E.</p>' +
'<p><b>Side-step:</b> hold the <b>&#x21C6;</b> button and push the stick sideways. In a fight the stick steps sideways by itself.</p>' +
'<p>Swiping the screen still looks around, or switch it off in Settings.</p>';
c.innerHTML = '<h3>New: turning and side-stepping</h3>' + body +
'<p class="tnk-s">Want the old way? Settings, under On-screen controls. Read this again: Menu, Help and screen, Turning and the mouse.</p>' +
'<div class="tnk-r"><button type="button" class="btn primary" id="tnk-ok" aria-label="Got it, close">Got it</button></div>';
document.getElementById("tnk-ok").addEventListener("click", tnkCardClose);
try {
localStorage.setItem("somnu.tnk.card2", "1");
}
catch (e) { }
try {
localStorage.setItem("somnu.fcr.card", "1");
if (typeof FCR !== "undefined" && FCR)
FCR.cardDone = true;
}
catch (e) { }
c.style.display = "block";
TNK.card = true;
try {
if (typeof GPD !== "undefined" && GPD.on && typeof gpdRing === "function")
gpdRing(document.getElementById("tnk-ok"));
}
catch (e) { }
try {
if (document.pointerLockElement && document.exitPointerLock)
document.exitPointerLock();
}
catch (e) { }
},
function () {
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
},
function () {
try {
if (typeof DRIVE !== "undefined" && DRIVE && DRIVE.on && DRIVE.mode === "fly")
return true;
if (typeof canFly !== "undefined" && canFly && typeof flyY !== "undefined" && typeof camera !== "undefined") {
var P = camera.position, g = (typeof terrainY === "function") ? terrainY(P.x, P.z) : 0;
if (flyY > g + 0.8)
return true;
}
}
catch (e) { }
return false;
}
];
});
