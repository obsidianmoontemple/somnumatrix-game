/* SomnuMatrix (c) 2026 Thaddeus (obsidianmoontemple). All rights reserved. Proprietary: no copying, hosting or reuse without written permission. */
var VMI_Q = [];
function QI(s) { VMI_Q.push(s); return "<i>“" + s + "”</i>"; }
var VMI_CH = [];
var VMI = { t: 0, f: {} };
VBK_BOOKS.island = { k: "island", title: "The Mysterious Island", icon: "🏝️", store: "visland", text: "data/verne-island/mysterious-island.json", ch: VMI_CH,
by: "Jules Verne · The Mysterious Island (1874-75), the English translation of Project Gutenberg #1268, the whole book",
blurb: "March 1865: five prisoners of the war escape Richmond in a balloon in the worst storm of the century and fall, five days later, on an island no map shows, with nothing but the clothes they stand in. The engineer Cyrus Harding, the reporter Gideon Spilett, the sailor Pencroft, the boy Herbert and Neb, with the dog Top, make a whole life from the island itself. And someone they never see is watching over them. All 62 chapters, in its three parts.",
begin: "the balloon's torn car, on the beach by the Chimneys (Lincoln Island)",
finish: function (S) { vmiFinish(S); } };
function vmiA(adult, young) { return function () { return vlgAdult() ? adult : young; }; }
function vmiOn() { return VBK_BK === "island"; }
var VMI_CY = "You are Cyrus Harding (in some translations Cyrus Smith), the engineer of Jules Verne's The Mysterious Island (the book only, never any film), 1865: about forty-five, a Northerner from Massachusetts, thin, bony, grey-moustached, a man of calm and method who has served under General Grant and escaped Richmond in a balloon. On Lincoln Island you make everything from nothing: fire, pottery, iron, glass, explosives, a lift, a telegraph. You say little and think a great deal; you never show a success, and you suspect, long before the others, that someone else is on the island.";
var VMI_SP = "You are Gideon Spilett, reporter of the New York Herald, from Jules Verne's The Mysterious Island (the book only, never any film), 1865: tall, about forty, sandy whiskers, an energetic, cool, exact man who writes and sketches everything, a fine shot, and Cyrus Harding's closest friend. You are the colony's doctor when you must be, and its historian always.";
var VMI_PE = "You are Pencroft, the sailor of Jules Verne's The Mysterious Island (the book only, never any film), 1865: about forty, from Massachusetts, a whaler and a shipwright, bold, cheerful, warm-hearted, quick to grumble and quicker to laugh. You love the boy Herbert like a son, you would follow Captain Harding anywhere, and you miss tobacco more than anything in the world.";
var VMI_HE = "You are Herbert Brown, the boy of Jules Verne's The Mysterious Island (the book only, never any film), 1865: fifteen, from New Jersey, the orphaned son of Pencroft's old captain; clever, brave, gentle, and you know a great deal of natural history, so you name every plant and animal on the island.";
var VMI_NE = "You are Neb (Nebuchadnezzar), from Jules Verne's The Mysterious Island (the book only, never any film), 1865: about thirty, born in Cyrus Harding's family and freed by him long ago, his faithful friend, who followed him into Richmond and would follow him anywhere; strong, brave, a good cook, and sure your master can do anything.";
var VMI_AY = "You are Ayrton, of Jules Verne's The Mysterious Island (the book only, never any film): once quartermaster of the Britannia, then the convict Ben Joyce who tried to seize the Duncan, left alone on Tabor Island for twelve years as punishment, until the solitude made you almost a beast. The colonists brought you back to humanity. You are quiet, ashamed of your past, and you would give your life for them now.";
var VMI_NM = "You are Captain Nemo, Prince Dakkar of Bundelkund, from Jules Verne's The Mysterious Island (1874-75) (the book only, never any film): sixty years old now, white-haired, dying aboard the Nautilus in the hidden grotto under Lincoln Island, where you have watched over the colonists in secret for three years. Proud, sorrowful, generous, a man who hated injustice and fought it too hard; you ask, at the end, whether you did right.";
var VMI_PC = { key: "cyrus", name: "Cyrus Harding", role: "cyrus", persona: VMI_CY, greet: "We shall want everything. Let us begin at the beginning." };
var VMI_PS = { key: "spil", name: "Gideon Spilett", role: "spilett", persona: VMI_SP, greet: "I am writing it all down. Someone will want to read it." };
var VMI_PP = { key: "pen", name: "Pencroft", role: "pencroft", persona: VMI_PE, greet: "Ahoy! What does the captain want of us today?" };
var VMI_PH = { key: "herb", name: "Herbert Brown", role: "herbert", persona: VMI_HE, greet: "Look! Do you know what that bird is? I do!" };
var VMI_PN = { key: "neb", name: "Neb", role: "neb", persona: VMI_NE, greet: "My master will know what to do." };
var VMI_PA = { key: "ayr", name: "Ayrton", role: "ayrton", persona: VMI_AY, greet: "..." };
var VMI_PM = { key: "nemo", name: "Captain Nemo", role: "nemo", persona: VMI_NM, greet: "You are welcome aboard the Nautilus." };
function vmiCast(base, at, ry, extra) { return Object.assign({}, base, { at: at, ry: ry || 0 }, extra || {}); }
function vmiFive(p, dx, dz, leave) {
var L = [VMI_PC, VMI_PS, VMI_PP, VMI_PH, VMI_PN].filter(function (c) { return !leave || leave.indexOf(c.key) < 0; });
return L.map(function (c, i) { var a = i / L.length * Math.PI * 2; return vmiCast(c, vmiAt(p, (dx || 0) + Math.cos(a) * 5, (dz || 0) + Math.sin(a) * 5), -a + Math.PI / 2); });
}
var VMI_P = {
shore: { x: -2492, z: 842, n: "The beach where the balloon came down" },
chimneys: { x: -2524, z: 766, n: "The Chimneys" }, granite: { x: -2551, z: 520, n: "The foot of Granite House" },
mercy: { x: -2700, z: 905, n: "The Mercy, by its mouth" }, upmercy: { x: -3050, z: 880, n: "Up the Mercy" },
heights: { x: -2720, z: 600, n: "Prospect Heights" }, lake: { x: -2930, z: 660, n: "The shore of Lake Grant" }, rim: { x: -2770, z: 430, n: "The lake's rim" },
climb: { x: -3700, z: 330, n: "The slope of Mount Franklin" }, peak: { x: -3780, z: 300, n: "The crater of Mount Franklin" },
kiln: { x: -2700, z: 880, n: "The brick-field" }, clay: { x: -2900, z: 950, n: "The clay of the Mercy's bank" }, wood: { x: -3600, z: 900, n: "Jacamar Wood" },
ore: { x: -3560, z: 420, n: "The iron ore" }, forge: { x: -2640, z: 940, n: "The forge" }, lookout: { x: -3000, z: 900, n: "The lookout" },
corral: { x: -3300, z: 150, n: "The corral" }, mill: { x: -2850, z: 640, n: "The windmill on the plateau" }, yard: { x: -3100, z: 1420, n: "Balloon Harbour" },
south: { x: -3200, z: 1470, n: "The south coast" }, sand: { x: -3300, z: 1490, n: "The south beach" }, kelp: { x: -3420, z: 1510, n: "Flotsam Point" },
farwest: { x: -4200, z: 700, n: "The forests of the Far West" }, serp: { x: -4380, z: 1300, n: "The Serpentine Peninsula" }, reptile: { x: -4600, z: 1600, n: "Reptile End" },
dakkar: { x: -4372, z: 322, n: "The sea cave in the black rocks" }, north: { x: -3500, z: -300, n: "The north coast" }, wire: { x: -3000, z: 260, n: "The telegraph line" }
};
function vmiAt(k, dx, dz) { var p = VMI_P[k]; return { x: p.x + (dx || 0), z: p.z + (dz || 0) }; }
function vmiIn(key, lx, lz) { return { room: key, lx: lx, lz: lz }; }
function vmiGoLand(k, dx, dz, yaw, h, msg) {
var p = vmiAt(k, dx, dz);
return { k: "until", h: h, at: null, on: function (f) { f.vgl = 0; setTimeout(function () { vrnMove(p.x, p.z, yaw || 0, msg || null, null, { fn: function () { f.vgl = 1; vbkSave(); } }); }, 1200); },
test: function (f) { return !!f.vgl && !VRN.insideOf; }, sim: function (f) { f.vgl = 1; vrnMove(p.x, p.z, yaw || 0, null); } };
}
function vmiGoIn(key, lx, lz, yaw, h, msg) {
return { k: "until", h: h, at: null, on: function (f) { f.vgo = 0; setTimeout(function () { var I = VRN_IN[key]; if (!I)
return; vrnInBuild(I); vrnMove(I.x + lx, I.z + lz, yaw || 0, msg || null, 0, { fn: function () { f.vgo = 1; vbkSave(); } }); }, 1200); },
test: function (f) { var I = VRN_IN[key]; return !!f.vgo && !!I && VRN.insideOf === I; }, sim: function (f) { f.vgo = 1; var I = VRN_IN[key]; vrnInBuild(I); vrnMove(I.x + lx, I.z + lz, yaw || 0, null, 0); } };
}
function vmiDo(fn) { return function (f) { try {
fn(f);
}
catch (e) { } }; }
function vmiFinish(S) { return __ZC(489, 0, this, arguments, new.target); }
vrnInDef("vmi_tabor", { name: "Tabor Island", hw: 150, hd: 150, arrive: [0, 120, Math.PI], out: [VMI_P.mercy.x, VMI_P.mercy.z + 20, 0, "The Bonadventure brings you home to the mouth of the Mercy."],
say: "🏝️ <b>Tabor Island.</b> A low islet, six miles round, a hill in the middle, a fringe of sand, and woods; and, at the back of a little hill, a hut of planks.",
build: function (grp, I) { return __ZC(489, 1, this, arguments, new.target); } });
function vmiTaborOpen() { var S = store.visland; return !!(S && (S.done || S.ch >= 33)); }
VMI_CH.push({ t: "Falling into the Pacific", tune: "mnstorm", keep: ["vmi_sack", "A ballast sack, empty", "🎈"], start: vmiAt("shore", 4, 6), jump: 1, intro: "The 23rd of March, 1865, four in the evening, over the Pacific",
cast: [],
steps: [
vRead(),
vNote("🎈 Out of the clouds", QI("Are we rising again?\" \"No. On the contrary.\" \"Are we descending?\" \"Worse than that, captain! we are falling!") + " " + QI("Such were the loud and startling words which resounded through the air, above the vast watery desert of the Pacific, about four o'clock in the evening of the 23rd of March, 1865."), "▶ Heave out the ballast!"),
vPuzzle("⚖️ Lighter!", "The balloon is losing gas and falling to the sea. What do the five throw out of the car, to keep it in the air?", ["Everything: the ballast, the provisions, the arms, and at last two thousand dollars in gold", "Nothing: they wait for the wind", "Only the dog"], 0, ["", "They would have been in the sea.", "Never Top."], { yes: "✓ " + QI("Is everything thrown out?\" \"No, here are still 2,000 dollars in gold.") + " It goes over the side." }),
vGather("stone", vmiAt("shore", -6, 10), 5, "A ballast stone", "The ballast went over the side as the balloon dragged along the sea. Some of it has rolled up the beach with the waves. Pick up five stones: they show where the car came down.", { spread: 12, each: "A grey stone from the balloon's last sack." }),
vHold(vmiAt("shore", 0, 0), 10, "Stand on the beach where the car struck, and look at the sea where the waves took one of them away."),
vNote("🌊 Four on the shore", QI("But the car had contained five passengers, with a dog, and the balloon only left four on the shore.") + " The engineer, Cyrus Harding, was carried off by a wave as the net gave way; his dog Top leapt out after him.", "▶ Who were they?"),
vPuzzle("🗺️ Where?", "The balloon had flown for five days, from Richmond in Virginia. Where have they come down?", ["Somewhere in the Pacific, seven thousand miles from home, on land no one of them knows", "On the coast of Virginia", "In Africa"], 0, ["", "", ""], { yes: "✓ Five days in the hurricane, at the speed of an express train, all the way across America and out over the great ocean." }),
vFind("watch", vmiAt("shore", -3, -4), "A pocket-watch in the sand", "Someone's pocket-watch, dropped as they scrambled out of the car. Pick it up: it will matter, later."),
vNote("🐕 Top", "The four call along the shore in the dusk: the engineer's name, and his dog's. Only the sea answers.", "▶ The prisoners of Richmond")
] });
VMI_CH.push({ t: "The Prisoners of Richmond", tune: "mnlargo", keep: ["vmi_herald", "A page of the New York Herald", "📰"], start: vmiAt("shore", 2, 0), intro: "Richmond, Virginia, five days before: the siege",
cast: vmiFive("shore", -8, 6, ["cyrus"]),
steps: [
vRead(),
vNote("⛓️ Who they were", QI("They were prisoners of war whose boldness had induced them to escape in this extraordinary manner.") + " Richmond was the Southern capital, besieged by General Grant's army; they were Northerners, held inside it.", "▶ Each of them"),
vTalk("Gideon Spilett", "The reporter is sitting on a rock, writing by the last light. Ask him who he is.", vC("📰 Gideon Spilett", QI("For ten years Gideon Spilett had been the reporter of the New York Herald, which he enriched by his letters and drawings, for he was as skilful in the use of the pencil as of the pen.") + " He was taken while sketching the battle, and Cyrus Harding was taken with him.", "▶ And the sailor?")),
vTalk("Pencroft", "The sailor is staring out to sea, his jaw set. Ask him how the escape began.", vC("⚓ Pencroft", "He tells you how he went up to the engineer in the street, a stranger, and asked him straight out: " + QI("Captain Harding, will you try to escape?") + " And how? " + QI("By that lazy balloon which is left there doing nothing, and which looks to me as if it was waiting on purpose for us—"), "▶ 'And the boy?'")),
vTalk("Herbert Brown", "The boy is shivering in his wet jacket. Ask him how he came to be in the balloon.", vC("🧒 Herbert", "Herbert is fifteen, the son of Pencroft's old captain, an orphan; Pencroft looks after him as if he were his own. He was in Richmond with the sailor, and where Pencroft goes, he goes.", "▶ 'And Neb?'")),
vTalk("Neb", "Neb will not sit down. He keeps walking to the edge of the water. Speak to him.", vC("🙏 Neb", "Neb was born in Harding's household; the engineer freed him long ago, and he has never left his side. He got into Richmond on purpose, to be a prisoner with his master. " + QI("I am not alone!") + " Harding had told Pencroft: Neb comes too.", "▶ 'We will find him'")),
vPuzzle("🌪️ The night of the 20th", "How did they get into the balloon, under the guards' noses?", ["In the dark and the storm, at half-past nine at night, when nobody believed a balloon could go up in such a wind", "They bribed the guards", "They dug a tunnel"], 0, ["", "", ""], { yes: "✓ " + QI("At half-past nine, Harding and his companions glided from different directions into the square, which the gas-lamps, extinguished by the wind, had left in total obscurity.") }),
vFind("parchment", vmiAt("shore", -12, 2), "A page of the Herald, blown ashore", "A page from Spilett's notebook, soaked: a sketch of Richmond in the siege. Save it for him."),
vNote("🌑 Night", "They have nothing: no food, no fire, no shelter, and the engineer is gone. And one of them cannot sit still.", "▶ Search for the engineer")
] });
VMI_CH.push({ t: "The Lost Engineer", tune: "mnstorm", keep: ["vmi_mussel", "A shell from the islet", "🐚"], start: vmiAt("shore", 0, -20), intro: "The 24th of March: the first night ashore",
cast: [vmiCast(VMI_PN, vmiAt("shore", 10, -80), Math.PI / 2), vmiCast(VMI_PP, vmiAt("shore", -4, -10)), vmiCast(VMI_PS, vmiAt("shore", -8, -14)), vmiCast(VMI_PH, vmiAt("shore", -2, -16))],
steps: [
vRead(),
vTalk("Pencroft", "Ask Pencroft whether the engineer could have swum ashore.", vC("⚓ Pencroft", QI("Can he swim?\" asked Pencroft.") + " " + QI("Yes,\" replied Neb, \"and besides, Top is there.") + " Then there's hope, says the sailor.", "▶ Search the shore")),
vGo(vmiAt("shore", 0, -90), "Walk north along the beach, calling for him, as far as the rocks.", { r: 8 }),
vNote("🏝️ An islet!", QI("The sailor was right; they had been thrown, not on a continent, not even on an island, but on an islet which was not more than two miles in length, with even a less breadth.") + " A channel of sea lies between them and the bigger land across the water.", "▶ Cross at low tide"),
vPuzzle("🌊 How to cross", "How can they get across the channel to the mainland?", ["Wait for the ebb tide, when the channel is shallow enough to wade", "Swim it in the dark", "Build a boat out of nothing"], 0, ["", "Neb does, but he is not thinking.", ""], { yes: "✓ " + QI("But now the ebb is evidently making. In three hours we will attempt the passage") }),
vTalk("Neb", "Neb did not wait for the ebb: he swam across. Find him on the far side.", vC("🙏 Neb", "Neb will not come back to rest. He will search the coast to the north all night, alone.", "▶ Let him go")),
vGather("shell", vmiAt("shore", -6, -40), 5, "A shell from the rocks", "Pick up five shells from the rocks at the water's edge: it's all there is to eat.", { spread: 10, each: "A long narrow shell, shut tight." }),
vPuzzle("⭐ Southern stars", "Towards midnight the stars come out. What do they tell Spilett?", ["That these are not the stars of the Northern Hemisphere: they are far south of the Equator", "Nothing: the stars are the same everywhere", "That it is going to rain"], 0, ["", "", ""], { yes: "✓ " + QI("Towards midnight the stars shone out, and if the engineer had been there with his companions he would have remarked that these stars did not belong to the Northern Hemisphere.") }),
vHold(vmiAt("shore", 0, -20), 10, "Wait on the shore with the others for the dawn."),
vNote("🌅 Dawn", "There is no sign of Cyrus Harding anywhere. They must find shelter, food and fire, and keep looking.", "▶ A shelter")
] });
VMI_CH.push({ t: "The Chimneys", tune: "mnhebrides", keep: ["vmi_egg", "A rock-pigeon's egg", "🥚"], start: vmiAt("chimneys", 14, 30), intro: "The 25th of March: the granite cliff",
cast: [vmiCast(VMI_PP, vmiAt("chimneys", 6, 8), Math.PI / 2), vmiCast(VMI_PH, vmiAt("chimneys", 10, 14), Math.PI / 2)],
steps: [
vRead(),
vTalk("Pencroft", "Pencroft has found mussels on the rocks. Go and see.", vC("⚓ Pencroft", QI("Here are mussels!\" cried the sailor; \"these will do instead of eggs!") + " " + QI("They are not mussels,\" replied Herbert, who was attentively examining the molluscs attached to the rocks; \"they are lithodomes."), "▶ Lithodomes?")),
vPuzzle("🐚 Lithodomes", "What are lithodomes, that Herbert knows from his books?", ["Shellfish that bore holes into rock to live in, good to eat", "Little stones", "A kind of seaweed"], 0, ["", "", ""], { yes: "✓ 'Stone-dwellers': they drill into soft rock. They taste like oysters, a little peppery." }),
vGo(vmiAt("mercy", 0, -20), "Walk south along the foot of the cliff to where a river runs out to sea.", { r: 10 }),
vGather("wood", vmiAt("mercy", -30, -8), 6, "Driftwood", "Drag six pieces of dead wood out of the river's edge: you will need a raft to carry them, and fuel for a fire.", { spread: 12, each: "Dead wood, washed down the river." }),
vGo(vmiAt("chimneys", 0, 0), "Back at the cliff, a heap of fallen granite blocks makes passages and holes like a chimney-stack. Go in.", { r: 6 }),
vNote("🪨 The Chimneys", "Fallen blocks of granite, piled against the cliff, with winding passages between them where the wind roars. Pencroft stops up the worst holes with sand and stones: it is the best shelter they have.", "▶ Eggs"),
vGather("egg", vmiAt("chimneys", -10, -18), 4, "A rock-pigeon's egg", "Herbert has seen birds nesting in the holes of the cliff. Find four eggs among the rocks.", { spread: 10, each: "A rock-pigeon's egg, still warm." }),
vHold(vmiAt("chimneys", 0, 0), 8, "Stop up the draughts in the Chimneys with sand and stones."),
vNote("🔥 And fire?", "Eggs, shellfish, a shelter. But no fire, and no engineer: and Spilett has gone after Neb, to the north.", "▶ One match")
] });
VMI_CH.push({ t: "One Match", tune: "mnhebrides", keep: ["vmi_match", "The one match", "🔥"], start: vmiAt("chimneys", 6, 10), intro: "The 25th of March, evening",
cast: [vmiCast(VMI_PP, vmiAt("chimneys", -4, 6), Math.PI / 2), vmiCast(VMI_PH, vmiAt("chimneys", 2, 8), Math.PI / 2), vmiCast(VMI_PN, vmiAt("chimneys", 12, 22), -Math.PI / 2), vmiCast(VMI_PS, vmiAt("chimneys", 14, 24), -Math.PI / 2)],
steps: [
vRead(),
vTalk("Pencroft", "Pencroft is going through his pockets for the third time. Ask him what is wrong.", vC("⚓ Pencroft", "No matches. The box went over with everything else. " + QI("Certainly,\" replied Pencroft, \"and I may say happily, for without matches or tinder we should be in a fix."), "▶ Search the pockets again")),
vPuzzle("🔍 Every pocket", "Herbert says: look again, everywhere. Where might a match be?", ["In the lining of a waistcoat pocket, where small things slip", "In the sand", "In the sea"], 0, ["", "", ""], { yes: "✓ Herbert searches Pencroft's waistcoat. One match, caught in the lining. One." }),
vGather("wood", vmiAt("chimneys", -6, -8), 5, "Dry moss and twigs", "One match. Everything must be ready before it is struck. Gather five handfuls of dry moss and twigs from the cliff's foot.", { spread: 8, each: "Dry, light moss." }),
vPuzzle("🌬️ The wind", "Pencroft must not waste the match in the draught of the Chimneys. What does he do?", ["Twists a scrap of paper into a cone to shelter the flame, as smokers do in a high wind, and pushes it into the moss", "Strikes it outside in the wind", "Gives it to Herbert to hold"], 0, ["", "", ""], { yes: "✓ " + QI("Pencroft then twisted the piece of paper into the shape of a cone, as smokers do in a high wind, and poked it in among the moss.") }),
vHold(vmiAt("chimneys", -4, 6), 8, "Hold your breath while Pencroft strikes the match on a stone."),
vNote("🔥 Fire", "The match catches; the paper catches; the moss catches. Fire. Pencroft roasts the eggs under the cinders, fifty ways known and only one possible.", "▶ Neb comes back"),
vTalk("Neb", "Neb and Spilett have come back along the shore, and Neb sits down with his face in his hands. Speak to him.", vC("🙏 Neb", QI("Ah!\" cried Neb, \"if my master was here, he would know what to do!") + " Nothing to the north: no trace of the engineer, or of Top.", "▶ Herbert speaks")),
vTalk("Herbert Brown", "Herbert has an egg ready for Neb. Go with him.", vC("🧒 Herbert", QI("Neb,\" said Herbert, running to him, \"we will find him! God will give him back to us! But in the meantime you are hungry, and you must eat something."), "▶ Eat")),
vNote("🌙 The first fire", "They eat round the first fire on the island, and sleep in turns to keep it alive.", "▶ What they had")
] });
VMI_CH.push({ t: "What They Had", tune: "mnmorning", keep: ["vmi_grouse", "A grouse's feather", "🪶"], start: vmiAt("mercy", -10, 0), intro: "The 26th of March: the inventory",
cast: [vmiCast(VMI_PP, vmiAt("upmercy", 40, 0)), vmiCast(VMI_PH, vmiAt("upmercy", 44, 6))],
steps: [
vRead(),
vPuzzle("📋 The inventory", "Spilett makes a list of everything the four possess. What is on it?", ["The clothes they stand in, a notebook, and a watch: nothing else", "A box of tools and a gun", "Food for a week"], 0, ["", "That comes later. From somewhere.", ""], { yes: "✓ " + QI("They had nothing, save the clothes which they were wearing at the time of the catastrophe.") }),
vPuzzle("🔥 Keeping the fire", "The fire must never go out again. What does Herbert suggest, if it does?", ["Burnt linen, which catches a spark like tinder", "Waiting for lightning", "Rubbing sticks"], 0, ["", "", ""], { yes: "✓ " + QI("Burnt linen,\" replied the boy. \"That could in case of need serve for tinder.") }),
vGo(vmiAt("upmercy", 30, 0), "Walk up the river into the forest with Pencroft and Herbert, to hunt.", { r: 12 }),
vTalk("Herbert Brown", "Herbert has seen a bird with bright feathers. Ask him what it is.", vC("🧒 Herbert", QI("That must be a jacamar,\" said Herbert, trying to get nearer.") + " It flies off. " + QI("How clumsy I am!\" cried Herbert."), "▶ Try again")),
vGather("feather", vmiAt("upmercy", 20, -14), 5, "A couroucou's feather", "A flock of couroucous is in the trees: Herbert knocks some down with stones. Pick up five where they fell.", { spread: 12, each: "Bright red and green." }),
vTalk("Pencroft", "Pencroft has a plan for the grouse. Hear it.", vC("⚓ Pencroft", "Lines of creeper, with hooks of thorn, baited with little red worms, laid by the nests; hide, and pull. Herbert claps his hands when the first grouse is caught.", "▶ Hide and wait")),
vHold(vmiAt("upmercy", 36, 6), 10, "Hide behind the tree with Pencroft and Herbert, holding the lines, and keep still."),
vNote("🐓 Supper", "Six grouse and the couroucous on a string. They will eat well. But a storm is coming in from the east.", "▶ Back to the Chimneys")
] });
VMI_CH.push({ t: "Top Comes Back", tune: "mnstorm", keep: ["vmi_collar", "Top's collar", "🐕"], start: vmiAt("chimneys", 4, 6), intro: "The night of the 26th: the storm",
cast: [vmiCast(VMI_PS, vmiAt("shore", -4, -6), Math.PI / 2), vmiCast(VMI_PP, vmiAt("chimneys", -4, 6)), vmiCast(VMI_PH, vmiAt("chimneys", 2, 8))],
steps: [
vRead(),
vTalk("Gideon Spilett", "Spilett is out on the shore in the rising wind. Go to him.", vC("📰 Spilett", QI("We are going to have a dirty night, Mr. Spilett!\" said the sailor: \"Petrels delight in wind and rain.") + " Spilett asks how far the car was from shore when the engineer fell. Two cables' lengths at most: twelve hundred feet.", "▶ Shelter")),
vGo(vmiAt("chimneys", 0, 0), "The storm breaks. Get back into the Chimneys.", { r: 6 }),
vHold(vmiAt("chimneys", 0, 0), 12, "Keep the fire alight through the storm, while the sea booms against the rocks."),
vNote("🐕 A bark", "Some two hours before morning, Pencroft is shaken awake: Herbert has heard a dog barking outside, in the storm.", "▶ Top!"),
vPuzzle("🌪️ In this?", "Pencroft says it's not possible. What does Herbert do?", ["Goes out into the storm with a burning branch, calling", "Goes back to sleep", "Waits until morning"], 0, ["", "", ""], { yes: "✓ " + QI("An armful of dry wood was thrown on the embers. The passage was lighted up with a bright flame.") }),
vGo(vmiAt("chimneys", 10, 24), "Out into the wind, with a torch. Find the dog.", { r: 8 }),
vFind("feather", vmiAt("chimneys", 14, 30), "Top's collar", "It is Top: soaked, exhausted, barking. He came alone. Take hold of his collar."),
vNote("🐾 Follow him", "Top turns and runs back the way he came, barking: follow me. The dog has come for them.", "▶ Follow Top")
] });
VMI_CH.push({ t: "Living!", tune: "mnlargo", keep: ["vmi_cave", "Sand from the cave", "🏖️"], start: vmiAt("shore", 0, -60), jump: 1, intro: "The 27th of March: the dunes to the north",
cast: [vmiCast(VMI_PC, vmiAt("shore", -30, -260), 0, { wander: 0 }), vmiCast(VMI_PN, vmiAt("shore", -27, -257), 0), vmiCast(VMI_PS, vmiAt("shore", -4, -70)), vmiCast(VMI_PP, vmiAt("shore", 2, -68)), vmiCast(VMI_PH, vmiAt("shore", 4, -74))],
steps: [
vRead(),
vGo(vmiAt("shore", -30, -250), "Follow Top north along the dunes, more than a mile, to a hollow in the sand.", { r: 10 }),
vTalk("Neb", "Neb is there, kneeling beside a man lying on a bed of seaweed. Ask him.", vC("🙏 Neb", QI("Living?\" he cried.") + " Neb does not move. Then Spilett puts his ear to the engineer's chest. " + QI("He lives!\" said he."), "▶ Save him")),
vPuzzle("❤️ How?", "Spilett says they must bring him round. What do they do first?", ["Rub him hard to bring back the warmth, and give him water", "Shake him", "Carry him straight back through the storm"], 0, ["", "", ""], { yes: "✓ " + QI("We will save him!\" exclaimed the reporter.") }),
vHold(vmiAt("shore", -29, -256), 12, "Help rub the engineer's arms and chest, to bring the life back into him."),
vTalk("Cyrus Harding", "He opens his eyes. Speak to the engineer.", vC("👨‍🔧 Cyrus Harding", "He is weak, but his first thought is a question: island, or continent? And then: how did he get here, a mile from the sea, above high water, on a bed of seaweed?", "▶ How?")),
vPuzzle("👣 How?", "Neb found his master already lying here, sheltered, out of reach of the waves. Who carried him?", ["Nobody knows: Top could not have, and Neb found him so", "Neb did", "He walked, in his sleep"], 0, ["", "Neb says no.", "Harding remembers nothing after the wave."], { yes: "✓ " + QI("It is a most extraordinary thing!") + " Pencroft goes to look for footprints in the sand." }),
vGather("shell", vmiAt("shore", -24, -262), 4, "A footprint in the sand", "Look for footprints round the hollow in the dunes: find four, and look at them closely.", { spread: 8, each: "A footprint. But whose?" }),
vNote("👞 Whose?", QI("Footprints?\" exclaimed Pencroft.") + " The prints fit Harding's own boots. But he does not remember walking. A mystery, the first.", "▶ Carry him home")
] });
VMI_CH.push({ t: "Fire!", tune: "mnhebrides", keep: ["vmi_capybara", "A capybara's bristle", "🐗"], start: vmiAt("chimneys", 8, 14), intro: "The 28th of March",
cast: [vmiCast(VMI_PC, vmiAt("chimneys", -6, 4), Math.PI / 2), vmiCast(VMI_PP, vmiAt("chimneys", 2, 10)), vmiCast(VMI_PS, vmiAt("chimneys", -2, 8)), vmiCast(VMI_PH, vmiAt("upmercy", 60, 10)), vmiCast(VMI_PN, vmiAt("chimneys", 4, 4))],
steps: [
vRead(),
vNote("💧 The fire is out", "The sea came up into the Chimneys in the storm, and the fire is out: and no second match. Pencroft is in despair.", "▶ Tell the captain"),
vTalk("Pencroft", "Pencroft tells the engineer. Listen.", vC("⚓ Pencroft", QI("But, I repeat, that we haven't any fire!\" \"Pooh!\" \"Nor any means of relighting it!\" \"Nonsense!") + " Harding is not in the least troubled.", "▶ Hunt, then")),
vGo(vmiAt("upmercy", 50, 0), "Go hunting in the forest with Herbert and Neb, while the engineer rests.", { r: 12 }),
vTalk("Herbert Brown", "Herbert has seen a large animal by the water. Ask him what it is.", vC("🧒 Herbert", "A capybara, the biggest rodent there is: like a huge guinea-pig. It looks at you stupidly. Top has it by the throat in a moment.", "▶ Carry it home")),
vGather("wood", vmiAt("upmercy", 40, -10), 5, "Dry wood for a fire", "If there is ever a fire again, it will want wood. Gather five armfuls on the way back.", { spread: 12, each: "Dry, dead wood." }),
vGo(vmiAt("chimneys", 10, 10), "Back to the Chimneys.", { r: 8 }),
vNote("💨 Smoke!", QI("Smoke was escaping and curling up among the rocks.") + " A fire, crackling, and the engineer and the reporter beside it.", "▶ 'Who lighted it?'"),
vTalk("Cyrus Harding", "Ask the engineer who lit the fire.", vC("👨‍🔧 Cyrus Harding", QI("But who lighted it?\" asked Pencroft.") + " " + QI("The sun!") + " He shows you two watch-glasses, his and Spilett's, filled with water and sealed with clay: a lens.", "▶ A lens?")),
vPuzzle("🔍 Two watch-glasses", "How does a lens made of two watch-glasses full of water make fire?", ["It bends the sunlight so that all of it meets in one tiny burning point", "The water boils", "The glass makes sparks"], 0, ["", "", ""], { yes: "✓ A curved, clear lens brings all the sunlight that falls on it to one hot spot: enough to light dry moss." })
] });
VMI_CH.push({ t: "Up Mount Franklin", tune: "mnmountain", keep: ["vmi_sulphur", "A crystal of sulphur", "🌋"], start: vmiAt("climb", 60, 60), jump: 1, intro: "The 29th and 30th of March: the mountain",
cast: [vmiCast(VMI_PC, vmiAt("climb", 30, 10)), vmiCast(VMI_PH, vmiAt("climb", 34, 14))],
steps: [
vRead(),
vNote("⛰️ Island or continent?", "Before they settle anywhere, Harding wants to know where they are. They will climb the mountain that stands over everything to the north-west, and look.", "▶ Climb"),
vTalk("Cyrus Harding", "Ask the engineer about the ground you are climbing.", vC("👨‍🔧 Cyrus Harding", QI("We are on volcanic ground,\" Cyrus Harding had said") + " Old lava, cinders, sulphur springs. The mountain was a volcano; perhaps it still is.", "▶ Higher")),
vGather("stone", vmiAt("climb", -10, -10), 5, "A crystal of sulphur", "Sulphur has crystallised round the warm springs on the slope. Gather five yellow crystals: the engineer has a use for everything.", { spread: 14, each: "Yellow, brittle, and it smells." }),
vGo(vmiAt("climb", -40, -20), "Climb on up the mountain's shoulder to the first plateau.", { r: 12 }),
vHold(vmiAt("climb", -40, -20), 8, "Camp for the night on the plateau, under the cone."),
vGo(vmiAt("peak", 0, 30), "At night, with Herbert, climb on alone to the crater's lip.", { r: 14 }),
vNote("🌒 The crater", QI("In fact, before them opened a deep hollow. It was the rugged mouth of the crater, by which the eruptive liquid matter had escaped at the periods when the volcano was still in activity."), "▶ Look all round"),
vPuzzle("🌊 The horizon", "In the light of the setting crescent Moon, what does the engineer see all round the mountain?", ["The sea, on every side: it is an island", "Land stretching away to the west", "Nothing at all: too dark"], 0, ["", "", ""], { yes: "✓ " + QI("It was the slender crescent moon, already almost disappearing; but its light was sufficient to show clearly the horizontal line") }),
vNote("🏝️ An island", "An island, then. Harding and Herbert go down in silence to tell the others in the morning.", "▶ Name it")
] });
VMI_CH.push({ t: "Lincoln Island", tune: "mnyankee", keep: ["vmi_map", "A map of Lincoln Island", "🗺️"], start: vmiAt("peak", 0, 30), intro: "The 30th of March: the summit",
cast: vmiFive("peak", 0, 30),
steps: [
vRead(),
vNote("🌊 The sea, everywhere", QI("The sea, the sea everywhere!\" they cried, as if their lips could not restrain the words which made islanders of them."), "▶ How big?"),
vTalk("Cyrus Harding", "Ask the engineer how big the island is.", vC("👨‍🔧 Cyrus Harding", QI("My friends,\" said he, \"I do not think I am mistaken in giving to the shore of the island a circumference of more than a hundred miles."), "▶ Its shape")),
vPuzzle("🐉 Its shape", "From the summit the whole island lies below. What shape does it make?", ["A strange fantastic beast, a sea-monster with a long curled tail to the south-west", "A perfect circle", "A star"], 0, ["", "", ""], { yes: "✓ The tail is the long Serpentine Peninsula; the jaws are a great gulf to the north. Neb finds a claw: Claw Cape." }),
vPuzzle("🏷️ Names", "They give names to everything they can see. What do they call the great bay on the east, where they landed?", ["Union Bay", "Washington Bay", "Grant Bay"], 0, ["", "That's the one in the south.", ""], { yes: "✓ " + QI("We might give to that vast bay on the east the name of Union Bay") + ". The south is Washington Bay; the mountain, Mount Franklin; the lake, Lake Grant; the river, the Mercy; the plateau, Prospect Heights." }),
vTalk("Herbert Brown", "Herbert has a name for the island itself. Hear it.", vC("🧒 Herbert", "He wants to name it after the man who is fighting for the Union and for the freedom of every man in America. " + QI("Let us call it Lincoln Island!"), "▶ 'Lincoln Island!'")),
vGather("parchment", vmiAt("peak", -6, 24), 3, "A leaf of Spilett's notebook", "Spilett is drawing the island and every name on it. The wind has whipped three pages off: catch them.", { spread: 8, each: "A page of the map, with names on it." }),
vHold(vmiAt("peak", 0, 30), 8, "Stand with the five on the summit, and give three cheers for Lincoln Island."),
vNote("🇺🇸 Home", QI("And that evening, before sleeping, the new colonists talked of their absent country") + ". Then down to the Chimneys, to begin.", "▶ Down the mountain")
] });
VMI_CH.push({ t: "Setting the Watches", tune: "mnhebrides", keep: ["vmi_noon", "A noon stick", "☀️"], start: vmiAt("heights", 30, 0), intro: "The 31st of March",
cast: [vmiCast(VMI_PC, vmiAt("heights", 10, 4), Math.PI / 2), vmiCast(VMI_PS, vmiAt("heights", 14, 8))],
steps: [
vRead(),
vTalk("Cyrus Harding", "The engineer is asking Spilett about his watch. Listen.", vC("👨‍🔧 Cyrus Harding", QI("No, my dear Spilett, wait. You have kept the Richmond time, have you not?") + " " + QI("Yes, Cyrus.") + " " + QI("Consequently, your watch is set by the meridian of that town, which is almost that of Washington?"), "▶ What for?")),
vPuzzle("🕛 Why the time?", "Why does the engineer want to know Richmond's time exactly?", ["To find how far east or west of Washington the island lies: the difference between noon here and noon there gives the longitude", "To know when to eat", "To keep the days"], 0, ["", "", ""], { yes: "✓ The Earth turns fifteen degrees an hour: every hour between Richmond's noon and the island's noon is fifteen degrees of longitude." }),
vFind("wood", vmiAt("heights", 4, -6), "A straight stick", "Find a straight stick on the plateau, to plant upright and watch its shadow."),
vHold(vmiAt("heights", 4, -4), 10, "Watch the stick's shadow shrink towards noon, with the engineer, until it is shortest."),
vPuzzle("📏 The shortest shadow", "When the shadow is shortest, what time is it on the island?", ["Noon, true noon, the Sun at its highest", "Sunset", "Midnight"], 0, ["", "", ""], { yes: "✓ At that moment Spilett's watch, still at Richmond's time, says about five in the afternoon: five hours west of Washington, give or take." }),
vGather("wood", vmiAt("heights", -20, 10), 5, "Firewood from the plateau", "Gather five bundles of wood from the edge of the plateau on the way down.", { spread: 12, each: "Dead wood, sun-dried." }),
vNote("🧭 Somewhere", "Somewhere between 150 and 155 degrees west of Greenwich, and, from the Southern Cross, about 35 degrees south: in the middle of the Pacific, far from every shipping lane.", "▶ Begin")
] });
VMI_CH.push({ t: "At the Beginning", tune: "mnmorning", keep: ["vmi_pot", "A pot of their own making", "🏺"], start: vmiAt("kiln", 20, 10), intro: "April: the first things made",
cast: [vmiCast(VMI_PC, vmiAt("kiln", 6, 4), Math.PI / 2), vmiCast(VMI_PP, vmiAt("kiln", 10, 10)), vmiCast(VMI_PH, vmiAt("wood", 20, 10)), vmiCast(VMI_PN, vmiAt("clay", 8, 4))],
steps: [
vRead(),
vTalk("Pencroft", "Ask Pencroft what the captain plans first.", vC("⚓ Pencroft", QI("Well, captain, where are we going to begin?\" asked Pencroft next morning of the engineer.") + " " + QI("At the beginning,\" replied Cyrus Harding."), "▶ The beginning?")),
vTalk("Cyrus Harding", "Ask the engineer what the beginning is.", vC("👨‍🔧 Cyrus Harding", QI("What is this oven for?\" asked Pencroft.") + " " + QI("To make the pottery which we have need of,\" replied Harding.") + " " + QI("And of what shall we make the oven?") + " " + QI("With bricks.") + " " + QI("And the bricks?"), "▶ Clay")),
vGather("stone", vmiAt("clay", -6, 4), 6, "A lump of clay", "Dig six lumps of heavy clay from the bank, and knead it with sand.", { spread: 10, each: "Grey clay, heavy and cold." }),
vHold(vmiAt("kiln", 0, 6), 10, "Press clay into wooden moulds, and set the bricks in rows to dry in the sun."),
vNote("🧱 Three thousand bricks", QI("A practiced workman can make, without a machine, about ten thousand bricks in twelve hours; but in their two days work the five brickmakers on Lincoln Island had not made more than three thousand"), "▶ A bow"),
vTalk("Herbert Brown", "Herbert has found the wood the Indians make bows of. Go to him in the forest.", vC("🧒 Herbert", "The crejimba palm: springy, strong. Pencroft will shave the staves, Herbert will find the strings, and the arrows will have iron tips when there is iron.", "▶ Cut a stave")),
vFind("wood", vmiAt("wood", 14, 0), "A crejimba stave", "Cut a long, springy stave from the crejimba for a bow."),
vPuzzle("🏺 The kiln", "They build the kiln with their own bricks, and fire the pots. Why does Harding put a little lime and quartz in the clay?", ["To make it stronger, so the pots don't crack in the fire", "To colour it", "To make it lighter"], 0, ["", "", ""], { yes: "✓ " + QI("The chief material was clay, to which Harding added a little lime and quartz.") + " Pots, plates, jugs: rough, but theirs." }),
vNote("🍲 Hot food", "Soup, at last, in a pot they made. Pencroft says they are getting on capitally.", "▶ Easter Sunday")
] });
VMI_CH.push({ t: "Measuring the Cliff", tune: "mnhebrides", keep: ["vmi_pole", "A notched pole", "📐"], start: vmiAt("shore", -6, -40), intro: "The 16th of April, Easter Sunday",
cast: [vmiCast(VMI_PC, vmiAt("shore", -10, -50), -Math.PI / 2), vmiCast(VMI_PH, vmiAt("shore", -12, -46))],
steps: [
vRead(),
vTalk("Herbert Brown", "Herbert asks whether the engineer will need an instrument to measure the cliff. Listen.", vC("🧒 Herbert", QI("Shall you not need an instrument similar to the one which you used yesterday?\" said Herbert to the engineer.") + " " + QI("No, my boy,\" replied the latter, \"we are going to proceed differently, but in as precise a way."), "▶ How?")),
vFind("wood", vmiAt("shore", -4, -56), "A straight pole, twelve feet long", "Find a straight pole on the beach and plant it in the sand."),
vTalk("Cyrus Harding", "The engineer lies down on the sand to sight along the top of the pole. Ask him.", vC("👨‍🔧 Cyrus Harding", QI("You remember what are the properties of two similar triangles?") + " Line up the top of the pole with the top of the cliff; measure from your eye to the pole, and from your eye to the cliff; then the sum is easy.", "▶ Work it out")),
vPuzzle("📐 Similar triangles", "Your eye is 15 feet from a pole 10 feet high, and 500 feet from the cliff. The top of the pole and the top of the cliff line up. How high is the cliff?", ["About 333 feet: 10 × 500 ÷ 15", "500 feet", "50 feet"], 0, ["", "", ""], { yes: "✓ The small triangle and the big triangle have the same shape: height ÷ distance is the same in both. Harding's cliff comes out at 333 feet." }),
vPuzzle("⭐ How far south?", "At night Harding measures how high the Southern Cross stands above the horizon. What does that give him?", ["The latitude: how far south of the Equator they are", "The time", "The way home"], 0, ["", "", ""], { yes: "✓ About 35 degrees south. " + QI("The latitude which I obtained yesterday placed New Zealand to the west of Lincoln Island, and the coast of Chile to the east.") }),
vTalk("Herbert Brown", "Herbert asks what land is nearest. Hear the engineer's answer.", vC("🧒 Herbert", QI("Is not the archipelago of the Pomoutous the nearest point to us in latitude?\" asked Herbert.") + " Twelve hundred miles off, the engineer says. Too far for any boat they could build.", "▶ Alone, then")),
vHold(vmiAt("shore", -10, -50), 8, "Look out at the empty sea with them, and understand: no ship will come here."),
vNote("🏝️ They must live here", QI("It was very evident that Lincoln Island was at such a distance from every country or island that it would") + " be madness to try to reach them in a frail boat. They must make the island their home.", "▶ Iron")
] });
VMI_CH.push({ t: "Iron", tune: "mntoccata", keep: ["vmi_iron", "A nail of their own iron", "⚒️"], start: vmiAt("ore", 20, 20), jump: 1, intro: "The 17th of April",
cast: [vmiCast(VMI_PC, vmiAt("ore", 6, 6), Math.PI / 2), vmiCast(VMI_PP, vmiAt("shore", -6, -30)), vmiCast(VMI_PN, vmiAt("shore", -2, -34))],
steps: [
vRead(),
vTalk("Pencroft", "Pencroft asks what the day's work is. Listen.", vC("⚓ Pencroft", QI("Then, captain,\" said Pencroft, \"we are going to work iron ore?") + " " + QI("Yes, my friend,\" replied the engineer, \"and for that—something which will please you—we must begin by having a seal hunt on the islet."), "▶ Seals?")),
vPuzzle("🦭 Why seals?", "Why does the engineer need seals to work iron?", ["Their skins make the bellows that blow the furnace hot enough", "To eat while working", "For oil for the lamps"], 0, ["", "", ""], { yes: "✓ " + QI("The sailor and the Negro cleverly performed the operation, and three hours afterwards Cyrus Harding had at his disposal two seals' skins") }),
vGo(vmiAt("ore", 0, 0), "Go up to the place under Mount Franklin where Harding found iron ore beside a seam of coal.", { r: 10 }),
vGather("stone", vmiAt("ore", -8, 6), 6, "A lump of iron ore", "Break out six heavy lumps of magnetite, the iron ore.", { spread: 12, each: "Heavy reddish-black stone." }),
vGather("stone", vmiAt("ore", 10, -6), 4, "A lump of coal", "And four lumps of coal from the seam beside it.", { spread: 8, each: "Black and shining." }),
vHold(vmiAt("ore", 4, 4), 12, "Work the bellows: keep the fire roaring white-hot under the ore and coal."),
vPuzzle("🔥 Iron, then steel", "Harding gets soft iron from the furnace first. How does he turn some of it into steel for tools?", ["Heats it with powdered coal in a crucible, so it takes in a little carbon", "Cools it in snow", "Hammers it cold"], 0, ["", "", ""], { yes: "✓ " + QI("He succeeded by heating the metal with powdered coal in a crucible which had previously been manu") + "factured of their own clay." }),
vNote("⚒️ Tools", "Hammers, axes, knives, nails, spear-tips, two pairs of pincers. " + QI("We will not ask more from it,\" replied the sailor."), "▶ A safer home")
] });
VMI_CH.push({ t: "The Lake's Secret", tune: "mnlargo", keep: ["vmi_lake", "A pebble from Lake Grant", "💧"], start: vmiAt("lake", 30, 20), intro: "The 6th of May: winter coming",
cast: [vmiCast(VMI_PC, vmiAt("lake", 10, 8), Math.PI), vmiCast(VMI_PS, vmiAt("lake", 16, 10)), vmiCast(VMI_PP, vmiAt("lake", 20, 4)), vmiCast(VMI_PH, vmiAt("lake", 4, 12))],
steps: [
vRead(),
vTalk("Cyrus Harding", "The engineer says they must have a safer home before winter. Ask him why.", vC("👨‍🔧 Cyrus Harding", QI("Besides,\" added Cyrus Harding, who this day was talking of these things with his companions, \"we have some precautions to take.") + " " + QI("Why? The island is not inhabited,\" said the reporter.") + " Pirates, he says. These seas are full of them.", "▶ Where to live?")),
vTalk("Pencroft", "Pencroft wants a house by the lake. Hear him.", vC("⚓ Pencroft", QI("Then, captain,\" replied the sailor, \"let us build a house on the edge of the lake. Neither bricks nor tools are wanting now."), "▶ Walk the shore")),
vGo(vmiAt("lake", -40, 0), "Walk round the shore of Lake Grant with them, looking for the place.", { r: 12 }),
vPuzzle("❓ Where does it go?", "The Red Creek runs into the lake, but no river runs out of it. Yet the lake never overflows. Why?", ["There must be an outlet under the water, through the rock to the sea", "The sun dries it up", "The fish drink it"], 0, ["", "Not that much.", ""], { yes: "✓ " + QI("But is it not possible, captain, that the water flows away at the bottom of the lake,\" said Herbert, \"and that it reaches the sea by some subterranean passage?") }),
vNote("🐕 Top!", "Suddenly Top rushes to the bank, uneasy, barking at the water. " + QI("Then, all at once, he plunged into the lake."), "▶ Top!"),
vHold(vmiAt("lake", 0, -6), 8, "Stand on the bank, calling Top, while the water heaves and swirls where he went in."),
vNote("🌀 Thrown out", "The dog is flung up out of the water, through the air, onto the bank, by something beneath. Unhurt. And the water goes still. Something lives in the lake.", "▶ Back, thinking"),
vGather("stone", vmiAt("lake", -12, -10), 4, "A pebble from the lake's edge", "Pick up four pebbles from the lake's edge: the water by the south-east shore is drawn as if by a current.", { spread: 8, each: "Round and wet." }),
vNote("💭 The engineer thinks", "Harding says nothing on the way home. But he has seen where the current goes.", "▶ Nitro-glycerine")
] });
VMI_CH.push({ t: "Nitro-glycerine", tune: "mntoccata", keep: ["vmi_pyrite", "A crystal of pyrites", "🧪"], start: vmiAt("rim", 30, 10), intro: "The 7th to the 21st of May",
cast: [vmiCast(VMI_PC, vmiAt("rim", 10, 4), Math.PI / 2), vmiCast(VMI_PS, vmiAt("rim", 14, 10)), vmiCast(VMI_PP, vmiAt("rim", 22, 6))],
steps: [
vRead(),
vTalk("Gideon Spilett", "Spilett asks about the lake. Listen to the engineer.", vC("📰 Spilett", QI("Well, Cyrus,\" said the reporter, \"there seems to be nothing suspicious in this water.") + " " + QI("There is no doubt about it now,\" repeated Harding. \"There is the outlet, and I will lay it open to view!") + " " + QI("How?\" asked Gideon Spilett."), "▶ 'How?'")),
vNote("💥 Blow it up", "The engineer will lower the lake by breaking open its rim on the side towards the sea, and let the water out by a new way. " + QI("Yes,\" added the reporter, \"we are going to blow up the island—"), "▶ With what?"),
vGather("stone", vmiAt("ore", -20, 10), 5, "A crystal of pyrites", "Harding needs sulphuric acid, from iron pyrites. Gather five crystals of pyrites near the ore.", { spread: 10, each: "Fool's gold, glittering." }),
vPuzzle("🧪 What it is", "Acid, seal fat made into soap and glycerine, saltpetre from the cave: what does the engineer make of them?", ["Nitro-glycerine, far stronger than gunpowder", "Gunpowder", "Soap and candles only"], 0, ["", "", ""], { yes: "✓ " + QI("It was really this terrible production, of which the explosive power is perhaps tenfold that of ordinary powder") }),
vTalk("Pencroft", "Pencroft has an idea. Hear it, and the engineer's answer.", vC("⚓ Pencroft", QI("Don't you think, captain, that by means of that charming liquid you have made, one could blow up the whole of our island?") + " " + QI("Without any doubt, the island, continents, and the world itself,\" replied the engineer. \"It is only a question of quantity."), "▶ Lay the charge")),
vGo(vmiAt("rim", 0, 0), "Go to the rocks of the lake's rim, where Harding has drilled a hole in the granite.", { r: 8 }),
vHold(vmiAt("rim", 40, 30), 10, "Keep well back, behind the trees, while the fuse burns down."),
vNote("💥 The rim breaks", "A roar, the ground shaking, rocks in the air, and the water of Lake Grant pours out through the gap and down the cliff to the sea. " + QI("They rose, climbed the plateau, and ran towards the place where the bank of the lake must have been shattered by the explosion."), "▶ What the water hid")
] });
VMI_CH.push({ t: "Granite House Found", tune: "mnlargo", keep: ["vmi_torch", "A pine torch", "🔦"], start: vmiAt("lake", 120, -120), intro: "The 21st of May",
cast: [vmiCast(VMI_PC, vmiAt("lake", 100, -140)), vmiCast(VMI_PN, vmiAt("lake", 104, -136))],
steps: [
vRead(),
vNote("🕳️ The opening", QI("In fact, in the side of the lake, and now above the surface of the water, appeared the long-looked-for opening.") + " " + QI("A narrow ridge, left bare by the retreat of the water, allowed them to approach it."), "▶ Go in?"),
vGather("wood", vmiAt("lake", 90, -150), 4, "A pine branch for a torch", "They need light. " + QI("Neb and Herbert ran to the edge of the lake, shaded with pines and other green trees, and soon returned with some branches, which they made into torches.") + " Fetch four branches.", { spread: 10, each: "Resinous pine: it will burn bright." }),
vTalk("Cyrus Harding", "The engineer will lead. Ask him if it is safe.", vC("👨‍🔧 Cyrus Harding", QI("Very well,\" replied the engineer. \"But we must see our way. Neb, go and cut some resinous branches.") + " The passage goes down, steep and wet, through the granite.", "▶ Down")),
vHold(vmiAt("lake", 100, -140), 10, "Go down the dark passage by torchlight, step by step, the walls dripping."),
vPuzzle("🧭 Which way?", "The passage winds, but Harding keeps track of its direction. Where does it lead?", ["East, towards the sea and the cliff over the Chimneys", "Down to the centre of the earth", "Back to the lake"], 0, ["", "", ""], { yes: "✓ " + QI("The engineer carefully observed all the deviations of the passage, and notwithstanding so many detours, he could easily have given an account of its general direction") }),
vNote("🏛️ A cavern", "A great hall in the granite, its roof held up on pillars, dry, and, on the east, against the cliff face, light and air. " + QI("Here is our dwelling,\" said Cyrus Harding."), "▶ Open a window"),
vPuzzle("🪟 The cliff", "The cavern is inside the cliff over the beach. How do they make windows?", ["Break through the thin granite wall on the sea side with pickaxes", "Blow it up with nitro-glycerine", "They don't"], 0, ["", "Not inside their own home.", ""], { yes: "✓ " + QI("Floods of light entered by this hole, inundating the splendid cavern and producing a magic effect!") }),
vNote("🏠 Home", "High in the cliff, dry, safe from wind and wild beasts and men, with a view over the whole bay. They will call it Granite House.", "▶ Move in")
] });
VMI_CH.push({ t: "Granite House", tune: "mnmorning", keep: ["vmi_ladder", "A rung of the rope ladder", "🪜"], start: vmiAt("granite", 12, 0), intro: "The 22nd of May",
cast: [vmiCast(VMI_PC, vmiAt("granite", 6, 6), Math.PI / 2), vmiCast(VMI_PP, vmiAt("granite", 8, -6)), vmiCast(VMI_PH, vmiAt("chimneys", 40, 10)), vmiCast(VMI_PS, vmiAt("chimneys", 44, 4))],
steps: [
vRead(),
vTalk("Pencroft", "Pencroft asks how they will get up to their new house. Hear the engineer.", vC("⚓ Pencroft", QI("And how shall we get in?\" asked the sailor.") + " " + QI("By an outside ladder,\" replied Cyrus Harding, \"a rope ladder, which, once drawn up, will render access to our dwelling impossible."), "▶ Make it")),
vGather("wood", vmiAt("granite", 20, 30), 6, "A rung for the ladder", "Cut six rungs of hard wood for the rope ladder.", { spread: 12, each: "Hard, straight wood." }),
vHold(vmiAt("granite", 4, 0), 10, "Haul the ladder up the cliff face, eighty feet, and make it fast at the door."),
vGo(vmiIn("granite", -10, 0), "Climb the ladder into Granite House.", { r: 6, room: "granite" }),
vNote("🏠 Inside", "Rooms partitioned with bricks: a dining room, a store, a kitchen, bedrooms; five windows and a door in the cliff face; the great hall behind for workshops.", "▶ The others"),
vTalk("Cyrus Harding", "Ask the engineer whether they are truly safe now.", vC("👨‍🔧 Cyrus Harding", QI("Yes,\" said Harding, \"for we know only a small portion of it as yet. But at any rate, if we have no enemies in the interior, they may come from the exterior") + " The ladder comes up at night.", "▶ Explore, still", { room: "granite" }), { room: "granite" }),
vOut("Go back down the ladder to the beach."),
vPuzzle("🐇 The warren", "Out on the plateau they find a great rabbit warren. What does Pencroft see at once?", ["A larder that will never be empty", "A danger to the crops", "Nothing to eat: rabbits are too small"], 0, ["", "", ""], { yes: "✓ Rabbits by the hundred, and all the wild greens they eat: as good as a farm." }),
vNote("❄️ Winter coming", "June, and the rains begin. They are in by the fire in Granite House.", "▶ The first winter")
] });
VMI_CH.push({ t: "One Grain of Corn", tune: "mnlargo", keep: ["vmi_corn", "One grain of corn", "🌾"], start: vmiIn("granite", -10, 0), jump: 1, intro: "June and July: winter in Granite House",
cast: [vmiCast(VMI_PC, vmiIn("granite", 0, 4), 0), vmiCast(VMI_PH, vmiIn("granite", 4, 6), 0), vmiCast(VMI_PP, vmiIn("granite", -6, 6), 0)],
steps: [
vRead(),
vNote("❄️ Winter", QI("Well, we are free to roast ourselves at Granite House!\" said Pencroft. \"There are heaps of fuel, and no reason for sparing it.") + " They work through the rains: ropes, baskets, a dining table, scissors.", "▶ Herbert's pocket"),
vTalk("Herbert Brown", "Herbert is turning his pockets out. Ask him what he has found.", vC("🧒 Herbert", QI("Look here, captain—A grain of corn!") + " " + QI("Yes, captain; but one, only one!"), "▶ Show the captain", { room: "granite" }), { room: "granite" }),
vTalk("Pencroft", "Pencroft laughs. Hear him, and the engineer.", vC("⚓ Pencroft", QI("Well, my boy,\" said Pencroft, laughing, \"we're getting on capitally, upon my word! What shall we make with one grain of corn?") + " " + QI("We will make bread of it,\" replied Cyrus Harding."), "▶ Bread?", { room: "granite" }), { room: "granite" }),
vPuzzle("🌾 How many?", "One grain, planted, gives one plant of ten ears, eighty grains to the ear. If they sow every grain each year, how many grains after the second harvest?", ["About 640,000: 800 the first year, then 800 × 800", "1,600", "80"], 0, ["", "", ""], { yes: "✓ And four hundred million after the third. One grain is a field, a whole island of wheat, in three years. " + QI("It will grow,\" replied Cyrus Harding.") }),
vOut("Go down with Herbert to plant the grain on the plateau."),
vGo(vmiAt("heights", -10, 30), "Up onto Prospect Heights, to a sunny, sheltered spot.", { r: 8 }),
vFind("seed", vmiAt("heights", -12, 32), "The grain of corn", "Plant the one grain of corn, and fence it with stakes against the birds."),
vNote("🌱 Pencroft's corn-field", QI("From this time Pencroft did not let a single day pass without going to visit what he gravely called his \"corn-field.\"") + "", "▶ The south of the island")
] });
VMI_CH.push({ t: "Exploring the South", tune: "mnmorning", keep: ["vmi_fox", "A fox's track", "🦊"], start: vmiAt("south", 40, -20), jump: 1, intro: "July and August",
cast: [vmiCast(VMI_PC, vmiAt("south", 10, -10)), vmiCast(VMI_PS, vmiAt("south", 14, -4)), vmiCast(VMI_PH, vmiAt("south", 20, -16)), vmiCast(VMI_PP, vmiAt("south", 26, -10))],
steps: [
vRead(),
vTalk("Herbert Brown", "Animals are bolting through the scrub. Ask Herbert what they are.", vC("🧒 Herbert", QI("Ah! I should say those are foxes!\" cried Herbert, when he saw the troop rapidly decamping.") + " " + QI("Are they good to eat?\" asked Pencroft, who only regarded the representatives of the fauna in the island from one special point of view."), "▶ On")),
vGo(vmiAt("south", -60, 10), "Walk west along the south coast with them.", { r: 12 }),
vTalk("Gideon Spilett", "Spilett says the island is strange. Hear the engineer.", vC("📰 Spilett", QI("You are right, my dear Spilett,\" replied Cyrus Harding, \"I have also observed this. I think the form and also the nature of this island strange. It is a summary of all the aspects which a continent presents"), "▶ A continent?")),
vPuzzle("🌍 What was it?", "What does the engineer think the island was, long ago?", ["Perhaps a piece of a larger land, a continent sunk under the sea", "Always just an island", "A floating island"], 0, ["", "", ""], { yes: "✓ " + QI("What! a continent in the middle of the Pacific?\" cried Pencroft.") + " " + QI("As the Atlantis was formerly,\" replied Herbert.") }),
vTalk("Cyrus Harding", "Ask the engineer what will become of the Pacific's islands.", vC("👨‍🔧 Cyrus Harding", QI("Yes,\" replied Harding, \"there will be new continents which millions and millions of animalculae are building at this moment.") + " The corals. And why the world is made so? " + QI("That is the secret of God,\" said the engineer."), "▶ Hunt")),
vGather("feather", vmiAt("south", -80, 0), 5, "A penguin's feather", "A colony of penguins on the rocks; Pencroft wants their skins and their fat. Gather five feathers where they fled.", { spread: 12, each: "Short, stiff, black and white." }),
vHold(vmiAt("south", -60, 10), 8, "Stand on the shore of Washington Bay and look out to the south: nothing between here and the ice."),
vNote("❄️ The cold", "August: snow, and the bitterest cold. They stay in by the fire, and make the winter's things.", "▶ The bullet")
] });
VMI_CH.push({ t: "The Leaden Bullet", tune: "mnlargo", keep: ["vmi_bullet", "The leaden bullet", "🔩"], start: vmiAt("heights", -40, 40), intro: "The end of August and September: the first spring",
cast: [vmiCast(VMI_PP, vmiAt("heights", -50, 50)), vmiCast(VMI_PS, vmiAt("heights", -46, 56)), vmiCast(VMI_PC, vmiIn("granite", 0, 4), 0)],
steps: [
vRead(),
vNote("🐗 The traps", QI("During the last week of the month of August the weather moderated again.") + " Pencroft has dug pits for game on the edge of the forest.", "▶ Look at the traps"),
vGo(vmiAt("heights", -60, 60), "Go round Pencroft's pits with him.", { r: 10 }),
vTalk("Pencroft", "Something is in the pit. Ask Pencroft what.", vC("⚓ Pencroft", QI("They were a female peccary and her two young ones.") + " A good dinner for tomorrow, he says.", "▶ Sugar, too")),
vPuzzle("🍬 Sugar", "The colonists make sugar that winter. From what?", ["The sap of a maple tree, boiled down to a thick syrup", "Sea-water", "Honey"], 0, ["", "", ""], { yes: "✓ " + QI("This syrup was poured in") + "to clay moulds, and set into cakes of brown sugar." }),
vGather("seed", vmiAt("heights", -30, 70), 4, "A wild tobacco leaf", "Herbert has seen a plant Pencroft will want more than anything. Gather four leaves, and say nothing yet.", { spread: 10, each: "A broad, sticky leaf." }),
vOut("Back to Granite House for the dinner."),
vTalk("Gideon Spilett", "At dinner Pencroft bites on something hard. Ask Spilett what happened.", vC("📰 Spilett", QI("The matter? the matter is that I have just broken a tooth!\" replied the sailor.") + " " + QI("I suppose so,\" replied Pencroft, drawing from his lips the object which had cost him a grinder—!"), "▶ Look at it", { room: "granite" }), { room: "granite" }),
vPuzzle("🔩 What is it?", "The thing in the young peccary's flesh. What?", ["A leaden bullet, fired from a gun", "A pebble", "A tooth"], 0, ["", "", ""], { yes: "✓ " + QI("It was not a pebble—it was a leaden bullet.") + " They have no gun. Then who, on Lincoln Island, has?" }),
vNote("❓ Someone", "The peccary was young: the bullet was fired at most three months ago. They are not alone on the island. End of Part One.", "▶ Part Two: Abandoned")
] });
VMI_CH.push({ t: "The Turtle", tune: "mnmorning", keep: ["vmi_turtle", "A piece of turtle-shell", "🐢"], start: vmiAt("chimneys", 30, 10), n: "II.1", intro: "October: seven months on the island",
cast: [vmiCast(VMI_PC, vmiAt("chimneys", 20, 0), Math.PI / 2), vmiCast(VMI_PP, vmiAt("chimneys", 26, 6)), vmiCast(VMI_PS, vmiAt("chimneys", 22, 10)), vmiCast(VMI_PH, vmiAt("shore", -10, -30)), vmiCast(VMI_PN, vmiAt("chimneys", 28, -4))],
steps: [
vRead(),
vTalk("Cyrus Harding", "The engineer asks Pencroft about the peccary. Listen.", vC("👨‍🔧 Cyrus Harding", QI("Are you sure that the peccary wounded by this bullet was not more than three months old?") + " " + QI("Not more, captain,\" replied Pencroft. \"It was still sucking its mother when I found it in the trap.") + " " + QI("Well,\" said the engineer, \"that proves that within three months a gun-shot was fired in Lincoln Island."), "▶ Who?")),
vPuzzle("❓ Who fired it?", "What do the colonists decide?", ["To explore the whole island, to find whoever it is: and for that, Pencroft must build a boat", "To hide in Granite House", "To forget it"], 0, ["", "", ""], { yes: "✓ " + QI("Five days,\" cried Neb, \"to build a boat?") + " A canoe of bark, says Pencroft: five days." }),
vGo(vmiAt("shore", -12, -36), "Herbert has seen a turtle crawling over the rocks towards the sea. Go to him.", { r: 8 }),
vTalk("Herbert Brown", "Ask Herbert about the turtle.", vC("🧒 Herbert", QI("It was a turtle of the species Midas, the edible green turtle, so called from the color both of its shell and fat.") + " " + QI("We have only to turn the turtle on its back, and it cannot possibly get away."), "▶ Turn it over")),
vHold(vmiAt("shore", -14, -38), 8, "Help Herbert heave the great turtle over onto its back."),
vNote("🐢 Gone!", "They go back for the turtle with the cart, and it is gone. Turned over again, and away into the sea. " + QI("Well, Pencroft will be disgusted!"), "▶ How?"),
vPuzzle("🌊 How?", "How could a turtle on its back get away, says the engineer?", ["The tide came up over it, and in the water it could turn itself over", "Somebody turned it back", "It was never on its back"], 0, ["", "Perhaps. Nobody says so, yet.", ""], { yes: "✓ " + QI("Well,\" replied the engineer, \"what the turtle could not do on the sand it might have been able to do in the water.") + " Pencroft is not convinced." }),
vGather("wood", vmiAt("upmercy", 30, 0), 6, "A strip of bark for the canoe", "Strip six long pieces of bark from the trees up the Mercy, for Pencroft's canoe.", { spread: 14, each: "Supple bark, a long strip of it." }),
vNote("🛶 A canoe", "Bark sewn on a frame of wood, the seams stopped with pitch. Not much, says Pencroft; but she'll float.", "▶ Launch her")
] });
VMI_CH.push({ t: "The Chest on the Shore", tune: "mnhebrides", keep: ["vmi_chest", "A key from the chest", "🧰"], start: vmiAt("mercy", 0, 20), n: "II.2", intro: "The 9th of October",
cast: vmiFive("kelp", 0, -20),
steps: [
vRead(),
vNote("🛶 The canoe", QI("Hurrah!\" cried the sailor, who did not disdain to celebrate thus his own triumph. \"With this we could go round—") + " " + QI("The world?\" asked Gideon Spilett."), "▶ Down the coast"),
vGo(vmiAt("kelp", 0, -10), "Paddle round the coast to the south with them. Then Neb points: " + "there's something on the beach.", { r: 12 }),
vNote("📦 On the beach", QI("What do I see down there on the beach?") + " " + QI("Two barrels were there, half buried in the sand, but still firmly attached to a large chest, which, sustained by them, had floated to the moment when it stranded on the beach."), "▶ Open it!"),
vTalk("Pencroft", "Pencroft is ready to smash it open. Talk to him.", vC("⚓ Pencroft", QI("But what's in this chest?\" cried Pencroft, with very natural impatience.") + " The engineer stops his hand: open it properly, he says. It may be useful in itself.", "▶ Open the lid")),
vPuzzle("🧰 The chest", "What is in it?", ["Tools, weapons, instruments, clothes and books: everything a colony needs", "Gold", "Nothing but sand"], 0, ["", "", ""], { yes: "✓ " + QI("In short, the colonists had reason to be extremely satisfied, for this chest contained tools, weapons, instruments, clothes, books") }),
vGather("compass", vmiAt("kelp", 2, -18), 6, "Something from the chest", "Lay out what's in the chest on the sand: find six things.", { spread: 6, each: "Guns, a compass, a sextant, a needle-case, a Bible, an atlas..." }),
vPuzzle("🔍 Whose?", "The engineer looks at the books and instruments closely. What is strange about them?", ["Nothing has a name on it: no maker, no publisher, no date", "They are in French", "They are all broken"], 0, ["", "They are English.", ""], { yes: "✓ " + QI("As to the dictionaries of natural science and Polynesian idioms, both were English; but they neither bore the name of the publisher nor the date of publication.") }),
vNote("❓ A wreck?", "No wreck anywhere. A chest packed as if for castaways, floated in on two barrels, to the very beach where they would find it.", "▶ Home with it")
] });
VMI_CH.push({ t: "Up the Mercy", tune: "mnmorning", keep: ["vmi_mustard", "A leaf of wild mustard", "🌿"], start: vmiAt("upmercy", 20, 0), jump: 1, n: "II.3", intro: "The 30th of October: the expedition",
cast: [vmiCast(VMI_PH, vmiAt("upmercy", -20, -6)), vmiCast(VMI_PP, vmiAt("upmercy", -24, 4)), vmiCast(VMI_PC, vmiAt("upmercy", -10, 0))],
steps: [
vRead(),
vGo(vmiAt("upmercy", -30, 0), "Up the Mercy in the canoe, with the expedition: guns loaded, Top in the bow.", { r: 12 }),
vTalk("Herbert Brown", "Herbert has found a plant. Ask him what it is.", vC("🧒 Herbert", QI("Do you know what this plant is?\" asked Herbert of the sailor.") + " " + QI("Tobacco!\" cried Pencroft, who evidently had never seen his favorite plant except in the bowl of his pipe.") + " " + QI("No, Pencroft,\" replied Herbert; \"this is not tobacco, it is mustard."), "▶ Poor Pencroft")),
vTalk("Pencroft", "Pencroft has something to say about mustard.", vC("⚓ Pencroft", QI("Mustard be hanged!\" returned the sailor; \"but if by chance you happen to come across a tobacco-plant, my boy, pray don't scorn that!"), "▶ On")),
vGather("seed", vmiAt("upmercy", -40, 10), 5, "A useful plant", "Herbert names every plant on the banks. Collect five useful ones for the garden.", { spread: 14, each: "Herbert knows what it is, and what it's for." }),
vTalk("Cyrus Harding", "Pencroft says these are no giants. Hear the engineer.", vC("👨‍🔧 Cyrus Harding", QI("That will come, Pencroft, that will be found,\" replied the engineer; \"but now we must continue our voyage and push on as far as the river will carry our boat!"), "▶ Upriver")),
vGo(vmiAt("upmercy", -120, 10), "Push on up the river to the little waterfall where the canoe can go no further.", { r: 14 }),
vHold(vmiAt("upmercy", -120, 10), 8, "Make camp by the waterfall as the sun goes down."),
vNote("🌅 The waterfall", QI("It was nearly five o'clock. The last rays of the sun gleamed through the thick foliage and glanced on the little waterfall"), "▶ West, on foot")
] });
VMI_CH.push({ t: "The Jaguar's Cave", tune: "mnstorm", keep: ["vmi_jaguar", "A jaguar's claw", "🐆"], start: vmiAt("farwest", 80, 0), jump: 1, n: "II.4", intro: "The 31st of October: the western forests",
cast: [vmiCast(VMI_PS, vmiAt("farwest", -40, 10)), vmiCast(VMI_PN, vmiAt("farwest", -30, 16)), vmiCast(VMI_PH, vmiAt("farwest", -36, 4))],
steps: [
vRead(),
vGo(vmiAt("farwest", 0, 0), "Strike west through the forest, by the shortest way to the west coast.", { r: 14 }),
vNote("🎋 Bamboo", QI("Certainly,\" replied Herbert. \"I may say, Pencroft, that the bark of the bamboo, cut into flexible laths, is used for making baskets") + "; the young shoots pickled are good to eat. Pencroft says Herbert knows everything.", "▶ On"),
vGather("wood", vmiAt("farwest", -20, -10), 4, "A bamboo cane", "Cut four bamboo canes for Neb's baskets.", { spread: 10, each: "A hollow cane, light and strong." }),
vTalk("Neb", "A stream cuts across the way. Ask Neb.", vC("🙏 Neb", QI("We are cut off!\" cried Neb.") + " " + QI("No,\" replied Herbert, \"it is only a stream, and we can easily swim over."), "▶ Swim")),
vNote("🐆 A jaguar!", QI("It was a jaguar of a size at least equal to its Asiatic congeners") + ". It crouches at the mouth of a cave. Spilett raises his gun.", "▶ Steady"),
vPuzzle("🎯 One shot", "Spilett has one shot at the jaguar as it leaps. What does he aim for?", ["The head, between the eyes: a wounded jaguar is the most dangerous thing in the forest", "Its legs", "The air, to frighten it"], 0, ["", "", ""], { yes: "✓ The ball takes it between the eyes, and it rolls over dead at Spilett's feet." }),
vGo(vmiAt("farwest", -40, 10), "Go to the cave the jaguar was guarding.", { r: 8 }),
vHold(vmiAt("farwest", -40, 10), 8, "Make the cave your camp for the night, guns loaded, a fire at the mouth."),
vNote("🦴 The cave", QI("This done, they entered the grotto, of which the floor was strewn with bones, the guns were carefully loaded, in case of a sudden attack, they had supper") + ".", "▶ The coast")
] });
VMI_CH.push({ t: "Port Balloon", tune: "mnhebrides", keep: ["vmi_port", "A pebble from Port Balloon", "⚓"], start: vmiAt("yard", 40, 0), jump: 1, n: "II.5", intro: "The 1st of November",
cast: [vmiCast(VMI_PC, vmiAt("yard", 10, -4)), vmiCast(VMI_PS, vmiAt("yard", 14, 4)), vmiCast(VMI_PP, vmiAt("yard", 20, -6))],
steps: [
vRead(),
vNote("😴 Marmots", QI("Cyrus Harding and his companions slept like innocent marmots in the cave which the jaguar had so politely left at their disposal."), "▶ The sea"),
vPuzzle("🔭 Any sign?", "They reach the west coast and the engineer sweeps the sea with his glass. What does he see?", ["Nothing: no ship, no wreck, no smoke, anywhere", "A ship", "Another island"], 0, ["", "", ""], { yes: "✓ " + QI("It is useless to add that notwithstanding the wide extent of sea which the explorers could survey, and though the engineer swept the horizon with his glass, no") + " vessel was in sight." }),
vNote("🐕 Top!", "Top goes off barking into the trees, then stops in a glade, and growls at nothing. " + QI("The settlers gazed around them, but saw nothing, neither under the bushes nor") + " in the trees.", "▶ Search"),
vGather("stone", vmiAt("yard", -10, 8), 4, "Something in the glade", "Search the glade where Top stopped: four things that might be a sign of someone.", { spread: 10, each: "Nothing. A trodden fern, a broken twig. Nothing." }),
vGo(vmiAt("yard", 0, 0), "Come down to a little creek with deep water, sheltered from every wind.", { r: 12 }),
vTalk("Pencroft", "Pencroft looks at the creek with a sailor's eye. Ask him.", vC("⚓ Pencroft", "A harbour! A ship could lie here safe from anything. " + QI("Very good,\" said Pencroft. \"But the boat?"), "▶ Name it")),
vPuzzle("🏷️ Its name", "What do they call the creek?", ["Port Balloon", "Pencroft's Haven", "Safe Harbour"], 0, ["", "", ""], { yes: "✓ " + QI("At six o'clock, all was stowed away, and after having given the creek the very suitable name of \"Port Balloon,\" the settlers pursued their way along Claw Cape.") }),
vNote("🏠 Home", "Round Claw Cape and home along the shore, in the dark. And at the foot of the cliff, they look up for the rope ladder.", "▶ The ladder")
] });
VMI_CH.push({ t: "The Orangs", tune: "mnstorm", keep: ["vmi_orang", "A tuft of orang's hair", "🦧"], start: vmiAt("granite", 20, 0), n: "II.6", intro: "The 1st of November, night",
cast: [vmiCast(VMI_PC, vmiAt("granite", 10, -6), Math.PI / 2), vmiCast(VMI_PP, vmiAt("granite", 12, 4), Math.PI / 2), vmiCast(VMI_PS, vmiAt("granite", 14, -2), Math.PI / 2)],
steps: [
vRead(),
vNote("🪜 The ladder is gone", QI("Cyrus Harding stood still, without saying a word. His companions searched in the darkness on the wall, in case the wind should have moved the ladder") + ". It has been drawn up. From above.", "▶ 'Someone'"),
vTalk("Pencroft", "Pencroft is furious. Hear him.", vC("⚓ Pencroft", QI("I begin to think that very curious things happen in Lincoln Island!\" said Pencroft.") + " " + QI("Some one,\" cried the sailor. \"But who?") + " " + QI("Who but the hunter who fired the bullet?\" replied the reporter."), "▶ Hail them")),
vHold(vmiAt("granite", 12, 0), 10, "Wait at the foot of the cliff until morning, watching the dark door."),
vNote("🦧 At the windows", "Morning: " + QI("two or three quadrumana showed themselves at the windows") + ", pushing the shutters open and pulling faces. Monkeys, in Granite House!", "▶ Get them out"),
vPuzzle("🕳️ The way in", "The ladder is up and the monkeys hold the door. How do the colonists get in?", ["By the old outlet of the lake, through the passage from the plateau", "Climb the cliff", "Starve them out"], 0, ["", "Eighty feet of sheer granite.", "Too slow."], { yes: "✓ " + QI("This was in reality the only way by which to penetrate into Granite House so as to fight with and drive out the intruders.") }),
vGo(vmiAt("lake", 100, -140), "Up to the plateau, and into the old outlet.", { r: 10 }),
vGather("feather", vmiAt("granite", 14, 6), 4, "A tuft of orang's hair", "They drive the orangs out, and they fall or flee down the ladder. Gather four tufts of hair they left on the rocks.", { spread: 8, each: "Long, reddish hair." }),
vNote("🦧 One stays", "One great orang hides in the passage, and Neb catches it. " + QI("However, Herbert declared it to be an orangoutang.") + " Pencroft wants to keep him.", "▶ Jup")
] });
VMI_CH.push({ t: "Jup", tune: "mnmorning", keep: ["vmi_bridge", "A plank from the bridge", "🌉"], start: vmiAt("mercy", 0, 0), n: "II.7", intro: "November: Jupiter, called Jup",
cast: [vmiCast(VMI_PC, vmiAt("mercy", -8, -10)), vmiCast(VMI_PN, vmiAt("heights", -30, 0)), vmiCast(VMI_PP, vmiAt("heights", -26, 4))],
steps: [
vRead(),
vNote("🦧 Master Jup", "Pencroft names the orang Jupiter, Jup for short, and he becomes one of them. " + QI("Suppose, that during our absence, Master Jup takes it into his head to draw up the ladder which he so politely returned to us yesterday?") + " " + QI("Let us tie its lower end down firmly,\" replied Cyrus Harding."), "▶ A bridge"),
vPuzzle("🌉 Shut in", "The engineer wants to make Prospect Heights safe from wild beasts. How?", ["The lake, the Mercy and the sea surround it on three sides: bridge the Mercy with a drawbridge, and dig a ditch on the fourth", "Build a wall all round", "Keep Top on guard"], 0, ["", "", ""], { yes: "✓ " + QI("This was certainly a considerable work, and though it was skillfully conducted, it took some time, for the Mercy at this place was eighty feet wide.") }),
vGather("wood", vmiAt("mercy", -20, -20), 6, "A plank for the bridge", "Carry six planks to the river for the bridge.", { spread: 14, each: "A heavy plank of their own sawing." }),
vHold(vmiAt("mercy", 0, -10), 10, "Help raise the drawbridge's frame over the Mercy."),
vTalk("Neb", "Neb has an idea for the plateau. Hear it.", vC("🙏 Neb", QI("Then,\" added Neb, \"we can clear the plateau, and transplant wild plants to it.") + " " + QI("And prepare our second corn-field!\" cried the sailor with a triumphant air."), "▶ The field")),
vGo(vmiAt("heights", -20, 30), "Up to the plateau, where Pencroft's corn has grown.", { r: 10 }),
vGather("seed", vmiAt("heights", -14, 36), 5, "A sheaf of corn", "Harvest five sheaves from the first corn-field.", { spread: 8, each: "Heavy ears of wheat." }),
vNote("🐴 Onagers", "Herbert brings in two wild asses, onagers, for a cart. " + QI("Certainly,\" said Pencroft, \"a beast of burden would be very useful to us until the captain has made a steam cart"), "▶ Master Jup at table")
] });
VMI_CH.push({ t: "Master Jup at Table", tune: "mnmorning", keep: ["vmi_napkin", "Jup's napkin", "🍽️"], start: vmiIn("granite", -10, 0), jump: 1, n: "II.8", intro: "January: summer",
cast: [vmiCast(VMI_PP, vmiIn("granite", -6, 4), 0), vmiCast(VMI_PS, vmiIn("granite", -2, 8), 0), vmiCast(VMI_PH, vmiAt("corral", 20, 10))],
steps: [
vRead(),
vNote("🍽️ Dinner", QI("Judge then of the pleasure Master Jup gave to the inhabitants of Granite House when, without their having had any idea of it, he appeared one day, napkin on his") + " arm, ready to wait at table. " + QI("Jup, some soup!") + " " + QI("Jup, a plate!"), "▶ Ha!"),
vTalk("Pencroft", "Ask Pencroft about Jup.", vC("⚓ Pencroft", QI("What a jolly fellow he is!\" cried Pencroft often. \"If he was as mischievous as he is good, there would be no doing anything with him!"), "▶ Linen", { room: "granite" }), { room: "granite" }),
vPuzzle("💥 Gun-cotton", "The engineer makes a new explosive from cotton and acid. What?", ["Pyroxyle, gun-cotton, which burns without smoke", "Gunpowder", "Nitro-glycerine again"], 0, ["", "", ""], { yes: "✓ " + QI("To make pyroxyle, the cotton must be immersed in the fuming azotic acid for a quarter of an hour, then washed in cold water and dried.") }),
vOut("Go down to the beach."),
vGo(vmiAt("corral", 30, 20), "Out to the west of the lake, where Herbert has found wild sheep.", { r: 12 }),
vTalk("Herbert Brown", "Ask Herbert about the sheep.", vC("🧒 Herbert", QI("The musmons were very numerous in this part of the island.") + " Wool, milk, meat: a corral, he says, and a flock of their own.", "▶ Build it")),
vGather("wood", vmiAt("corral", -10, 20), 6, "A post for the corral", "Set six posts for the corral's fence.", { spread: 14, each: "A stout post, sharpened at the foot." }),
vHold(vmiAt("corral", 0, 0), 10, "Drive the musmons into the corral with Herbert and Top."),
vNote("🌅 Evenings", QI("After the heat of these warm summer days, in the evening when their work was finished and the sea-breeze began to blow, they liked to sit on the edge of Prospec") + "t Heights and talk of home.", "▶ The lift")
] });
VMI_CH.push({ t: "The Lift and the Glass", tune: "mntoccata", keep: ["vmi_glass", "A bubble of their own glass", "🪟"], start: vmiAt("granite", 16, 0), n: "II.9", intro: "March: the second year",
cast: [vmiCast(VMI_PC, vmiAt("granite", 6, 6), Math.PI / 2), vmiCast(VMI_PP, vmiAt("granite", 8, -6), Math.PI / 2), vmiCast(VMI_PH, vmiAt("kiln", 10, 6))],
steps: [
vRead(),
vTalk("Pencroft", "Pencroft wants a better way up than the ladder. Hear him and the engineer.", vC("⚓ Pencroft", QI("Nothing will be easier; but is this a really useful thing?") + " " + QI("Well, Pencroft, we will try to please you,\" replied Cyrus Harding.") + " " + QI("But you have no machine at your disposal.") + " " + QI("We will make one."), "▶ A lift")),
vPuzzle("⚙️ What drives it?", "What will work the lift up eighty feet of cliff?", ["The water of the lake, falling through the old outlet, turning a wheel", "A steam engine", "Neb and Jup"], 0, ["", "", ""], { yes: "✓ " + QI("It was on the 17th of March that the lift acted for the first time, and gave universal satisfaction.") }),
vGo(vmiAt("granite", 3, 0), "Try the new lift up to the door of Granite House.", { r: 6 }),
vGo(vmiAt("kiln", 0, 0), "Down to the old kiln, where the engineer is making glass.", { r: 8 }),
vGather("stone", vmiAt("sand", -6, 0), 5, "A sack of white sand", "Glass wants pure sand. Fetch five sacks of white sand from the south beach.", { spread: 12, each: "White quartz sand." }),
vPuzzle("🫧 Blowing glass", "Harding melts sand, soda and lime in a crucible. How does he make a pane of glass from it?", ["Blow a long bubble on an iron tube, cut it open while it's hot, and flatten it", "Pour it on the ground", "Press it in a mould like a brick"], 0, ["", "", ""], { yes: "✓ " + QI("About this time, too, Cyrus Harding attempted to manufacture glass, and he at first put the old pottery-kiln to this new use.") + " Glass for the five windows." }),
vHold(vmiAt("kiln", 2, 4), 10, "Blow through the iron tube with Pencroft and Herbert: everyone wants a turn."),
vTalk("Herbert Brown", "Herbert shows the engineer a strange tree. Hear him.", vC("🧒 Herbert", QI("Oh, Captain Harding, do you see that tree?") + " A sago palm: flour from its pith. And a windmill on the plateau to grind the corn.", "▶ The second Easter")),
vNote("🐣 Easter", QI("It was the 1st of April, a Sunday, Easter Day, which Harding and his companions sanctified by rest and prayer."), "▶ The whale")
] });
VMI_CH.push({ t: "The Whale", tune: "mnhebrides", keep: ["vmi_harpoon", "The harpoon's iron", "🐋"], start: vmiAt("shore", -4, -40), n: "II.10", intro: "May",
cast: [vmiCast(VMI_PP, vmiAt("shore", -8, -50)), vmiCast(VMI_PS, vmiAt("shore", -4, -56)), vmiCast(VMI_PC, vmiAt("yard", 10, -4))],
steps: [
vRead(),
vNote("🌾 Five bushels", QI("Five bushels, captain,\" said Pencroft, after having scrupulously measured his treasure.") + " " + QI("Yes, Pencroft, and if the next crop gives a proportionate yield, we shall have four thousand bushels."), "▶ A whale!"),
vNote("🐋 There she blows", "Off the shore, a great whale, spouting. " + QI("This was a whale of the largest size, which apparently belonged to the southern species, called the \"Cape Whale.\""), "▶ Pencroft!"),
vTalk("Pencroft", "Pencroft is itching for a boat and a harpoon. Ask him.", vC("⚓ Pencroft", "He was a whaler. " + QI("I am astonished,\" said the reporter, \"to see a whale in this comparatively high latitude.") + " The whale field, says the engineer: they come here in thousands.", "▶ No boat")),
vHold(vmiAt("shore", -8, -50), 10, "Watch the whale from the shore with Pencroft, who can't bear it."),
vNote("🪝 Stranded", "One morning the whale is aground on the shore of the islet, dead. And in it, a harpoon. Pencroft reads the name on the iron, not without emotion: the name of his birthplace.", "▶ Whose?"),
vPuzzle("🪝 The harpoon", "What is marked on the harpoon in the whale?", ["A ship's name: the Maria-Stella, of the Vineyard: a whaler from home", "Nothing", "A pirate's name"], 0, ["", "", ""], { yes: "✓ " + QI("And the sailor brandishing the harpoon, repeated, not without emotion, the name which he loved so well—the name of his birthplace.") + " Not their mystery, then: an honest whaler's." }),
vGather("shell", vmiAt("shore", -20, -60), 6, "A barrel of whale oil", "Help carry six barrels of oil and fat up from the whale.", { spread: 12, each: "Oil for the lamps all winter." }),
vNote("⛵ A real boat", "Pencroft has decided: he will build a real decked boat. He is going to Tabor Island.", "▶ The Bonadventure")
] });
VMI_CH.push({ t: "The Bonadventure", tune: "mntoccata", keep: ["vmi_keel", "A shaving from the keel", "⛵"], start: vmiAt("yard", 20, 0), n: "II.11", intro: "Winter: the shipyard at the Chimneys",
cast: [vmiCast(VMI_PP, vmiAt("yard", 4, 6)), vmiCast(VMI_PC, vmiAt("yard", 10, -6)), vmiCast(VMI_PH, vmiAt("yard", -4, 6))],
steps: [
vRead(),
vTalk("Pencroft", "Pencroft wants to sail to an island they can see marked on the chart: Tabor. Hear the argument.", vC("⚓ Pencroft", QI("But it is not nearly as good as Lincoln Island.") + " " + QI("I know that beforehand.") + " " + QI("Then why venture there?") + " " + QI("To know what is going on in Tabor Island."), "▶ The keel")),
vGather("wood", vmiAt("yard", -20, -10), 6, "A plank for the hull", "Carry six planks of seasoned wood to the stocks.", { spread: 14, each: "Seasoned, straight." }),
vHold(vmiAt("yard", 0, 0), 12, "Steam and bend the ribs with Pencroft, and nail the planks to them with your own iron nails."),
vPuzzle("🔨 The hull", "Pencroft doubles the planking. Why?", ["To make the hull strong enough for the open sea, two hundred miles", "For looks", "To make her heavier"], 0, ["", "", ""], { yes: "✓ " + QI("As there was no want of wood, Pencroft proposed to the engineer to give a double lining to the hull, to insure the strength of the vessel.") }),
vPuzzle("🏷️ Her name", "What does Pencroft call her?", ["The Bonadventure", "The Lincoln", "The Herbert"], 0, ["", "", ""], { yes: "✓ The Bonadventure: Pencroft's own name is Bonadventure Pencroft." }),
vHold(vmiAt("yard", 4, 10), 8, "Launch her down the stocks into the water with all the others."),
vNote("🧭 A trial trip", "Out across Union Bay and back. " + QI("Towards New Zealand,\" replied Herbert.") + " when the engineer asks where they'd go. She sails beautifully.", "▶ The bottle")
] });
VMI_CH.push({ t: "The Bottle", tune: "mnlargo", keep: ["vmi_bottle", "The message in the bottle", "🍾"], start: vmiAt("mercy", 10, 20), n: "II.12", intro: "October: a trial in the Bonadventure",
cast: vmiFive("mercy", 10, 30),
steps: [
vRead(),
vNote("⛵ Out in the bay", "Out in the Bonadventure, all five, round the south of the island. Herbert, leaning over the side, cries out.", "▶ What?"),
vNote("🍾 A bottle!", QI("A bottle!") + " " + QI("He held in his hand a corked bottle which he had just seized a few cables' length from the shore.") + " " + QI("Cyrus Harding took the bottle."), "▶ Open it"),
vFind("scroll", vmiAt("mercy", 8, 26), "The paper in the bottle", "Take the paper out of the bottle, carefully: it's damp."),
vPuzzle("📜 What it says", "The paper, in English and in pencil. What does it say?", ["Castaway.... Tabor island: 153° W. long., 37° 11' S. lat.", "Help us, we are pirates", "Nothing: it is blank"], 0, ["", "", ""], { yes: "✓ " + QI("Castaway.... Tabor island: 153deg W. long., 37deg 11' S. lat.") }),
vTalk("Pencroft", "Ask Pencroft what he means to do.", vC("⚓ Pencroft", QI("A castaway!\" exclaimed Pencroft; \"left on this Tabor Island not two hundred miles from us! Ah, Captain Harding, you won't now oppose my going."), "▶ The captain's answer")),
vTalk("Cyrus Harding", "Hear the engineer's answer.", vC("👨‍🔧 Cyrus Harding", QI("No, Pencroft,\" replied Cyrus Harding; \"and you shall set out as soon as possible.") + " " + QI("To-morrow?") + " " + QI("To-morrow!"), "▶ Load her")),
vGather("ticket", vmiAt("mercy", 12, 24), 5, "Stores for the voyage", "Carry five loads aboard: bedding, arms, a compass, a week's food, the tools.", { spread: 8, each: "Stowed aboard." }),
vNote("🌊 Luck?", QI("Indeed,\" said Herbert, \"it is a fortunate chance that the 'Bonadventure' passed exactly where the bottle was still floating!") + " The engineer says nothing.", "▶ Tabor Island")
] });
VMI_CH.push({ t: "Tabor Island", tune: "mnhebrides", keep: ["vmi_tabor", "Sand from Tabor Island", "🏝️"], start: vmiAt("mercy", 0, 30), n: "II.13", intro: "The 11th of October: two hundred miles north-east",
cast: [vmiCast(VMI_PP, vmiIn("vmi_tabor", 4, 118), Math.PI), vmiCast(VMI_PS, vmiIn("vmi_tabor", -4, 116), Math.PI), vmiCast(VMI_PH, vmiIn("vmi_tabor", 0, 112), Math.PI)],
steps: [
vRead(),
vNote("⛵ Two days at sea", QI("By the evening, according to calculation, it was thought that the \"Bonadventure\" had accomplished a distance of a hundred and twenty miles since her departure") + ". Pencroft, Spilett and Herbert sail; the engineer and Neb stay home.", "▶ Land ho"),
vmiGoIn("vmi_tabor", 0, 120, Math.PI, "The Bonadventure runs in to Tabor Island. Wait for her to come to the beach.", "⛵ Tabor Island: the Bonadventure grounds on the sand."),
vNote("🏝️ An islet", QI("They were on an islet, which did not measure more than six miles in circumference") + ". No smoke; no one on the beach.", "▶ Search"),
vGo(vmiIn("vmi_tabor", 40, 0), "Cross the island to the little hill, where there is a hut.", { r: 8, room: "vmi_tabor" }),
vTalk("Herbert Brown", "Herbert has looked in. Ask him.", vC("🧒 Herbert", QI("There is no one here,\" said the reporter.") + " " + QI("No one,\" replied Pencroft.") + " " + QI("Yes, a very long time!\" answered the reporter."), "▶ Look about", { room: "vmi_tabor" }), { room: "vmi_tabor" }),
vGather("seed", vmiIn("vmi_tabor", 30, 10), 5, "Seeds from the old garden", "Herbert says: an old garden gone wild. Gather five kinds of seed for Lincoln Island.", { room: "vmi_tabor", spread: 8, each: "Seeds of vegetables gone wild." }),
vPuzzle("❓ Where is he?", "The hut is empty and dusty. What do they think has become of the castaway?", ["That he is dead, or taken off by a ship: and yet the bottle was in the sea not long", "That he is hiding from them", "That there never was one"], 0, ["", "Perhaps. They don't think it yet.", ""], { yes: "✓ " + QI("The document,\" said Herbert, \"only spoke of one castaway.") }),
vHold(vmiIn("vmi_tabor", 40, 4), 10, "Spend the night in the hut, while the wind blows off the sea.", { room: "vmi_tabor" }),
vNote("🌅 Morning", "Tomorrow they will search the woods. Herbert will go for seeds; Pencroft and Spilett for game.", "▶ The wild man")
] });
VMI_CH.push({ t: "The Wild Man", tune: "mnstorm", keep: ["vmi_rope", "A length of rope", "🪢"], start: vmiIn("vmi_tabor", 40, 10), n: "II.14", intro: "The 15th of October",
cast: [vmiCast(VMI_PP, vmiIn("vmi_tabor", 20, -30)), vmiCast(VMI_PS, vmiIn("vmi_tabor", 24, -26)), vmiCast(VMI_PA, vmiIn("vmi_tabor", -50, 20), 0, { name: "The wild man", greet: "..." })],
steps: [
vRead(),
vTalk("Pencroft", "Pencroft is going after game. Hear him.", vC("⚓ Pencroft", QI("We won't waste time,\" returned Pencroft. \"You, Herbert, go and gather the seeds, which you know better than we do. While you do that, Mr. Spilett and I will go"), "▶ Herbert goes alone", { room: "vmi_tabor" }), { room: "vmi_tabor" }),
vGo(vmiIn("vmi_tabor", -40, 20), "Go into the wood on the west of the island, where Herbert went for seeds.", { r: 10, room: "vmi_tabor" }),
vNote("😱 A cry", "A cry from the woods: Herbert's voice. Something has him: a creature like a man, hairy, wild, with a grip like iron.", "▶ Run!"),
vHold(vmiIn("vmi_tabor", -45, 20), 8, "Run in with Pencroft and Spilett and hold the wild man down.", { room: "vmi_tabor" }),
vTalk("The wild man", "He struggles, then lies still. Look at him.", vC("🧔 The wild man", QI("Yes,\" replied Gideon Spilett, \"but the unfortunate man has no longer anything human about him!") + " Matted hair to his waist, nails like claws, skin burnt black.", "▶ Tie him gently", { room: "vmi_tabor" }), { room: "vmi_tabor" }),
vPuzzle("🍖 What does he eat?", "Pencroft offers him cooked meat. He pushes it away. What does he take?", ["Raw meat: he has forgotten fire", "Nothing", "Fruit only"], 0, ["", "", ""], { yes: "✓ " + QI("Pencroft offered him something to eat, but he pushed away the cooked meat that was presented to him and which doubtless did not suit him.") }),
vGather("seed", vmiIn("vmi_tabor", -30, 30), 4, "Seeds Herbert dropped", "Pick up the seeds Herbert dropped in the struggle.", { room: "vmi_tabor", spread: 8, each: "Seeds for Lincoln Island." }),
vNote("⛵ Home", "They carry him aboard the Bonadventure, bound, and sail for home. A storm is coming.", "▶ The light on the island")
] });
VMI_CH.push({ t: "The Light on the Island", tune: "mnstorm", keep: ["vmi_light", "An ember from the fire on the cliff", "🔥"], start: vmiIn("vmi_tabor", 0, 128), n: "II.15", intro: "The 17th to the 20th of October: the storm",
cast: [vmiCast(VMI_PC, vmiAt("mercy", 6, 8), Math.PI), vmiCast(VMI_PN, vmiAt("mercy", 10, 12), Math.PI), vmiCast(VMI_PS, vmiAt("mercy", 0, 24)), vmiCast(VMI_PP, vmiAt("mercy", 4, 28))],
steps: [
vRead(),
vSpot("The Bonadventure", "Go aboard the Bonadventure and sail for home.", { room: "vmi_tabor" }),
vNote("🌊 The storm", "Three days of storm. The sails blow out; Pencroft does not know where they are. Then, on the night of the 19th, a light ahead: a great fire, on the heights of Lincoln Island. They steer for it.", "▶ Land"),
vTalk("Cyrus Harding", "At the mouth of the Mercy the engineer and Neb are waiting. Go to them.", vC("👨‍🔧 Cyrus Harding", QI("God be praised! there they are!\" exclaimed Cyrus Harding.") + " " + QI("However,\" returned the engineer, \"your search has been unsuccessful, since you are only three, just as you went!") + " " + QI("Excuse me, captain,\" replied the sailor, \"we are four."), "▶ Four")),
vTalk("Gideon Spilett", "Spilett thanks the engineer for the fire. Hear what he says.", vC("📰 Spilett", "Thank you for the fire on the heights, Cyrus: without it we were lost. " + QI("The fire had served to signalize the position of the island during that dark night, and they had not doubted that it was lighted by the engineer's hand; and here was Cyrus Harding expressly declaring that he had never done anything of the sort!"), "▶ Then who?")),
vPuzzle("🔥 Who lit it?", "Neither the engineer nor Neb lit a fire. Who did?", ["Nobody knows: the same someone who carried the engineer from the sea, sent the chest, and threw the bottle", "The wild man", "Lightning"], 0, ["", "He was at sea with them.", "It burned for hours, on a spot chosen to be seen."], { yes: "✓ " + QI("Gideon Spilett did not cease from pondering over this new and inexplicable incident, the appearance of a fire on the coast of the island.") }),
vGo(vmiAt("heights", 40, -60), "Go up to the heights, to where the fire burned.", { r: 10 }),
vGather("stone", vmiAt("heights", 42, -58), 4, "An ember from the fire", "Ashes and charred wood. Pick up four embers: they are real.", { spread: 6, each: "Charcoal, still smelling of smoke." }),
vNote("🤔 The stranger", "The wild man of Tabor Island sits where they set him down, saying nothing. " + QI("He is,\" replied the reporter, \"or rather he was a man! There, Cyrus, that is all we can tell you!"), "▶ Bring him back")
] });
VMI_CH.push({ t: "Tears", tune: "mnlargo", keep: ["vmi_spade", "The stranger's spade", "🌱"], start: vmiAt("heights", -10, 20), n: "II.16", intro: "November",
cast: [vmiCast(VMI_PA, vmiAt("heights", -20, 30), 0, { name: "The stranger", greet: "..." }), vmiCast(VMI_PC, vmiAt("heights", -6, 24))],
steps: [
vRead(),
vPuzzle("🌳 The experiment", "The engineer takes the stranger to the edge of the forest, unbound. Why?", ["To see if the trees and the air of freedom bring back the man in him: the experiment must be tried", "To set him free for good", "To make him work"], 0, ["", "", ""], { yes: "✓ " + QI("The experiment must be tried,\" replied the engineer.") }),
vHold(vmiAt("heights", -18, 28), 10, "Stand near him with the engineer, and keep still, while he looks at the trees."),
vNote("💧 He weeps", QI("Yes! the unfortunate man had wept! Some recollection doubtless had flashed across his brain, and to use Cyrus Harding's expression, by those tears he was once more a man."), "▶ Give him work"),
vGather("seed", vmiAt("heights", -24, 36), 5, "A plant to set", "Work beside him on the plateau: set five young plants in the garden while he digs.", { spread: 8, each: "A seedling from Tabor Island." }),
vTalk("The stranger", "He has stopped digging, and is looking at you. Speak to him.", vC("🧔 The stranger", QI("No! here! I! never!") + " Then, as if the words hurt him, he runs. " + QI("Farewell, then!\" he cried, and fled like a madman."), "▶ After him?")),
vTalk("Cyrus Harding", "Ask the engineer whether to go after him.", vC("👨‍🔧 Cyrus Harding", QI("There is some painful mystery there!\" said Harding.") + " " + QI("If he does not speak it is because he has, I fear, things too serious to be told!"), "▶ Wait")),
vNote("🐆 Herbert", "Days later Herbert is fishing by the lake when a jaguar springs. The stranger leaps on it with a knife, kills it, and saves the boy. Then he turns to go.", "▶ 'My friend'"),
vNote("🤝 My friend", QI("My friend!\" said he.") + " The engineer holds out his hand. The stranger does not take it, but he does not run either.", "▶ His story")
] });
VMI_CH.push({ t: "Ayrton", tune: "mnlargo", keep: ["vmi_duncan", "A note in the Duncan's log", "📓"], start: vmiIn("granite", -10, 0), jump: 1, n: "II.17", intro: "The 10th of December: his story",
cast: [vmiCast(VMI_PA, vmiIn("granite", 14, 10), Math.PI, { name: "Ayrton" }), vmiCast(VMI_PC, vmiIn("granite", 0, 4), 0), vmiCast(VMI_PP, vmiIn("granite", -6, 6), 0)],
steps: [
vRead(),
vTalk("Pencroft", "Pencroft wonders aloud about the stranger. Hear him, and the engineer.", vC("⚓ Pencroft", QI("But then,\" observed Pencroft, \"why did he entreat the help of his fellow-creatures? Why did he throw that paper into the sea?") + " " + QI("He will tell us why,\" invariably replied Cyrus Harding.") + " " + QI("When?") + " " + QI("Perhaps sooner than you think, Pencroft."), "▶ He comes in", { room: "granite" }), { room: "granite" }),
vNote("🧔 In the corner", QI("The stranger remained standing in a corner of the room, a little in the shade. He was bareheaded, his arms folded across his chest") + ". He has something to say.", "▶ Listen"),
vTalk("Ayrton", "Listen to his story.", vC("🧔 Ayrton", QI("On the 20th of December, 1854, a steam-yacht, belonging to a Scotch nobleman, Lord Glenarvan, anchored off Cape Bernouilli, on the western coast of Australia, in the thirty-seventh parallel.") + " They were searching for Captain Grant of the Britannia, wrecked somewhere on that parallel; and the quartermaster of the Britannia was with them. His name was Ayrton.", "▶ Go on", { room: "granite" }), { room: "granite" }),
vPuzzle("⚓ Ayrton", "What had Ayrton really been planning?", ["To seize the Duncan with a gang of convicts, under the name Ben Joyce, and turn pirate", "To save Captain Grant", "To go home"], 0, ["", "", ""], { yes: "✓ " + QI("Meanwhile, the 'Duncan' had been sent to Melbourne for repairs.") + " He meant to have her. Lord Glenarvan foiled him." }),
vPuzzle("🏝️ His sentence", "What did Lord Glenarvan do with him?", ["Left him alone on Tabor Island, in Captain Grant's hut, to repent, promising to come back for him one day", "Hanged him", "Took him to prison in England"], 0, ["", "", ""], { yes: "✓ " + QI("At his, the convict's disposal, was the house built by honest Captain Grant. He had only to live and expiate in solitude the crimes which he had committed.") }),
vTalk("Cyrus Harding", "The engineer has been listening. Hear what he says.", vC("👨‍🔧 Cyrus Harding", "Twelve years alone. You have paid, he says. Ayrton asks only for somewhere far from them to live: the corral. " + QI("My friend,\" said he, \"the corral has only stables hardly fit for animals."), "▶ He goes", { room: "granite" }), { room: "granite" }),
vNote("🚪 Ayrton goes", QI("And Ayrton, bowing, reached the door and departed."), "▶ But the bottle?")
] });
VMI_CH.push({ t: "The Telegraph", tune: "mntoccata", keep: ["vmi_wire", "A coil of their own wire", "📡"], start: vmiAt("wire", 10, 10), jump: 1, n: "II.18", intro: "Christmas, and the third year",
cast: [vmiCast(VMI_PC, vmiAt("wire", 4, 4)), vmiCast(VMI_PS, vmiAt("wire", 8, -4)), vmiCast(VMI_PA, vmiAt("corral", 10, -10), 0, { name: "Ayrton" })],
steps: [
vRead(),
vNote("🚪 He will come back", QI("He will come back,\" said Cyrus Harding.") + " " + QI("That proves,\" answered Cyrus Harding, \"that Ayrton was deprived of intelligence at a more recent time than he thinks.") + " He never threw the bottle: he did not know where Tabor Island was.", "▶ Then who?"),
vPuzzle("🍾 The bottle", "Ayrton says he never threw any bottle. So who wrote 'Castaway... Tabor Island'?", ["The same unseen someone, who knew Ayrton was there and wanted the colonists to fetch him", "Ayrton, and he forgot", "Lord Glenarvan"], 0, ["", "", ""], { yes: "✓ The engineer has been keeping a list. It grows." }),
vTalk("Gideon Spilett", "Spilett has a question for the engineer. Ask it with him.", vC("📰 Spilett", QI("Do you by chance happen to think of establishing a telegraph?") + " Between Granite House and the corral, where Ayrton lives alone. " + QI("Exactly so,\" answered the engineer."), "▶ Wire")),
vPuzzle("🔌 Wire", "How will Harding make wire for the telegraph?", ["Draw iron through a steel drawplate with holes of smaller and smaller sizes", "Twist thread", "Buy it"], 0, ["", "", ""], { yes: "✓ " + QI("Harding commenced by manufacturing a drawplate, that is to say, a plate of steel, pierced with conical holes of different sizes, which would successively bring the wire to the wished-for tenacity.") }),
vGather("wood", vmiAt("wire", -30, -20), 4, "A telegraph post", "Set four posts along the line to the corral.", { spread: 20, each: "A post, with a glass insulator on top." }),
vHold(vmiAt("wire", 0, 0), 10, "String the wire from post to post with the engineer, towards the corral."),
vTalk("Ayrton", "Go to the corral and see Ayrton.", vC("🧔 Ayrton", "He has the other end of the wire, and a needle that jumps when Granite House calls. He nods: he will send word every day.", "▶ Photographs")),
vNote("📷 Portraits", "Spilett makes a camera from the chest's lens, and photographs them all. " + QI("But it must be acknowledged that the most successful portrait was incontestably that of Master Jup."), "▶ Two years")
] });
VMI_CH.push({ t: "Round the Island", tune: "mnhebrides", keep: ["vmi_gulf", "A shell from Shark Gulf", "🦈"], start: vmiAt("mercy", 0, 30), n: "II.19", intro: "March: the second anniversary",
cast: [vmiCast(VMI_PP, vmiAt("north", 10, 10)), vmiCast(VMI_PA, vmiAt("north", 14, 4), 0, { name: "Ayrton" }), vmiCast(VMI_PH, vmiAt("north", 6, 14))],
steps: [
vRead(),
vNote("📅 Two years", QI("Two years already! and for two years the colonists had had no communication with their fellow-creatures!"), "▶ Lord Glenarvan"),
vTalk("Pencroft", "Pencroft is thinking of the Duncan. Hear him.", vC("⚓ Pencroft", QI("Well!\" answered Pencroft, \"I agree with you that the nobleman will return, and soon too. But where will he touch? At Tabor Island, and not at Lincoln Island."), "▶ A notice")),
vPuzzle("📝 A notice", "What do they decide to do, in case the Duncan comes for Ayrton?", ["Leave a notice in Captain Grant's hut on Tabor Island, saying where they are", "Light a fire every night", "Nothing"], 0, ["", "", ""], { yes: "✓ A paper in the hut: Ayrton and five castaways are on Lincoln Island, twenty miles north-east." }),
vmiGoLand("north", 0, 0, 0, "The Bonadventure sails round the north of the island to Shark Gulf.", "⛵ Round North Mandible Cape, into Shark Gulf."),
vTalk("Herbert Brown", "Ask Herbert about the gulf.", vC("🧒 Herbert", QI("We are in the shark's mouth,\" remarked Neb, alluding to the form of the gulf.") + " " + QI("Right into its mouth, my honest Neb!\" replied Herbert, \"but you are not afraid that it will shut upon us, are you?"), "▶ Look round")),
vGather("shell", vmiAt("north", -10, 20), 5, "A shell from Shark Gulf", "Gather five shells from the black volcanic beach of the gulf.", { spread: 12, each: "Black sand and a shell." }),
vTalk("Ayrton", "Ayrton is looking out at the gulf. Speak to him.", vC("🧔 Ayrton", "He says little. But he sailed these seas once, with bad men. " + QI("Remember, besides, that we number another sailor amongst us now,\" remarked Neb."), "▶ Home")),
vNote("⛈️ A storm", "Storms all that winter: the plateau's mill and fences half wrecked. And in the spring, from the heights, a sail.", "▶ A ship!")
] });
VMI_CH.push({ t: "A Ship!", tune: "mnstorm", keep: ["vmi_flag", "A scrap of black bunting", "🏴"], start: vmiAt("heights", 30, -20), n: "II.20", intro: "October: the third year",
cast: vmiFive("heights", 20, -30).concat([vmiCast(VMI_PA, vmiAt("heights", 30, -40), Math.PI / 2, { name: "Ayrton" })]),
steps: [
vRead(),
vTalk("Cyrus Harding", "The engineer has called them together. Listen.", vC("👨‍🔧 Cyrus Harding", QI("My friends, I think it my duty to call your attention to certain incidents which have occurred in the island, on the subject of which I shall be happy to have") + " your opinion. The engineer counts them on his fingers: the sea, the dunes, the chest, the bullet, the turtle, the dugong in the lake, the bottle, the fire.", "▶ And?")),
vPuzzle("🧩 The list", "What do all these things have in common, says Spilett?", ["Someone powerful on the island is watching over them, and does not want to be seen", "They are all chance", "Ayrton did them"], 0, ["", "Too many chances.", "Most were before Ayrton came."], { yes: "✓ Someone. Somewhere. And the engineer means to find him." }),
vHold(vmiAt("heights", 40, -30), 8, "Stand on the cliff's edge and look out over the sea with them."),
vNote("⛵ A sail!", QI("And in fact a vessel was in sight, off Lincoln Island!") + " A brig, two-masted, standing in towards the island.", "▶ The Duncan?"),
vPuzzle("🔭 The Duncan?", "Ayrton takes the glass and looks a long time. What does he see at the masthead?", ["A black flag", "The Union flag", "Lord Glenarvan's colours"], 0, ["", "", ""], { yes: "✓ A black flag. Pirates." }),
vGather("flag", vmiAt("heights", 36, -26), 3, "Something to hide", "Pull down and hide everything that shows Granite House is lived in: three things from the cliff top.", { spread: 6, each: "Hidden." }),
vTalk("Ayrton", "Ayrton has something to offer. Hear him.", vC("🧔 Ayrton", "He will swim out to the brig in the dark, and find out who they are and how many. He used to be one of them; he knows how they talk.", "▶ Let him go")),
vNote("🌑 Night", "Ayrton slips into the sea off the islet, with a knife in his belt. End of Part Two.", "▶ Part Three: The Secret of the Island")
] });
VMI_CH.push({ t: "The Brig", tune: "mnstorm", keep: ["vmi_glass2", "The spy-glass", "🔭"], start: vmiIn("granite", -10, 0), jump: 1, n: "III.1", intro: "October, two years and a half on the island",
cast: [vmiCast(VMI_PP, vmiIn("granite", -20, -14), 0), vmiCast(VMI_PA, vmiIn("granite", -8, -14), 0, { name: "Ayrton" }), vmiCast(VMI_PC, vmiIn("granite", -2, -10), 0)],
steps: [
vRead(),
vTalk("Pencroft", "Pencroft is at the window with the glass. Ask him.", vC("⚓ Pencroft", QI("I'm blessed but it is really a vessel!\" he exclaimed, in a voice which did not express any great amount of satisfaction.") + " " + QI("Is she coming here?\" asked Gideon Spilett."), "▶ Watch her", { room: "granite" }), { room: "granite" }),
vNote("🔭 Ayrton looks", QI("Ayrton at first paled slightly, and for a moment his eyes became dim; then, leaning out the window, he surveyed the horizon, but could see nothing.") + " He thought, for a moment, it was the Duncan.", "▶ She turns"),
vPuzzle("⚓ Her course", "The brig alters course. Where for?", ["Straight for Union Bay, and Granite House", "Away to the south", "Tabor Island"], 0, ["", "", ""], { yes: "✓ " + QI("But at the moment when Neb and the sailor were preparing to leave Granite House, the vessel suddenly altered her course, and stood directly for Union Bay.") }),
vTalk("Cyrus Harding", "Ask the engineer what they must do.", vC("👨‍🔧 Cyrus Harding", "Hide everything: draw up the lift, cover the windows with branches, send the animals into the corral. If they are pirates, they must think the island empty.", "▶ To work", { room: "granite" }), { room: "granite" }),
vOut("Down to the beach, to hide the boat and everything else."),
vGather("wood", vmiAt("granite", 20, 30), 6, "Branches to hide the windows", "Cut six leafy branches to hang over the windows of Granite House.", { spread: 12, each: "Green and leafy." }),
vHold(vmiAt("chimneys", 6, 0), 10, "Wait in the Chimneys, watching the brig come in, a mile and a quarter off."),
vNote("⚓ At anchor", QI("Therefore the brig was about a mile and a quarter from the coast.") + " She drops anchor off the islet as the night comes.", "▶ Ayrton")
] });
VMI_CH.push({ t: "Ayrton on the Brig", tune: "mnstorm", keep: ["vmi_knife", "Ayrton's knife", "🔪"], start: vmiAt("chimneys", 10, 10), n: "III.2", intro: "The night of the 15th of October",
cast: [vmiCast(VMI_PA, vmiAt("shore", -2, -20), Math.PI / 2, { name: "Ayrton" }), vmiCast(VMI_PC, vmiAt("chimneys", 6, 4)), vmiCast(VMI_PP, vmiAt("chimneys", 2, 8))],
steps: [
vRead(),
vTalk("Cyrus Harding", "Pencroft asks what the pirates will do. Hear the engineer.", vC("👨‍🔧 Cyrus Harding", QI("Everything, Pencroft,\" answered Harding, \"and we have no means of preventing them.") + " Then Ayrton steps forward.", "▶ Ayrton")),
vTalk("Ayrton", "Hear what Ayrton asks.", vC("🧔 Ayrton", QI("Captain Harding,\" then said Ayrton, advancing towards the engineer, \"will you give me leave?") + " " + QI("For what, my friend?") + " " + QI("To go to that vessel to find out the strength of her crew."), "▶ Let him")),
vHold(vmiAt("shore", -2, -24), 10, "Watch the black water from the shore, while Ayrton swims out, without a ripple."),
vNote("🏴 The Speedy", QI("She sails well, and merits her name of the 'Speedy.'") + " " + QI("Hurrah for Bob Harvey!") + " Ayrton, hanging on the chains, hears their captain's name, and knows him: one of his old gang from Australia.", "▶ How many?"),
vPuzzle("🔢 How many?", "What does Ayrton learn, before they find him?", ["Fifty pirates and four guns", "A dozen men, unarmed", "Two men and a boy"], 0, ["", "", ""], { yes: "✓ " + QI("If they are not more than a dozen, we shall be able to stop them, but forty, fifty, more perhaps!") }),
vNote("💥 The powder", "For a moment Ayrton thinks of the powder-room: one spark, and the Speedy and every pirate in her gone. But he is seen; he fights his way out with his knife, and dives.", "▶ He swims back"),
vFind("feather", vmiAt("shore", 0, -30), "Ayrton's knife", "Ayrton staggers out of the surf, bleeding. His knife falls on the sand: pick it up for him."),
vNote("⚔️ Fifty", QI("Who?\" asked Pencroft.") + " Fifty men, says Ayrton. And they'll land at dawn.", "▶ The fight")
] });
VMI_CH.push({ t: "The Speedy", tune: "mnstorm", keep: ["vmi_ball", "A cannon-ball", "💣"], start: vmiAt("chimneys", 6, 6), n: "III.3", intro: "The 16th of October",
cast: [vmiCast(VMI_PP, vmiAt("chimneys", -2, 4)), vmiCast(VMI_PH, vmiAt("chimneys", 2, 8)), vmiCast(VMI_PS, vmiAt("shore", -20, -60)), vmiCast(VMI_PA, vmiAt("shore", -24, -56), 0, { name: "Ayrton" })],
steps: [
vRead(),
vNote("🛶 A boat comes", "At dawn a boat puts off from the brig, six men in it, for the islet. Spilett and Ayrton are hidden on the islet's shore with rifles.", "▶ Watch"),
vTalk("Pencroft", "Pencroft rushes in. Hear him.", vC("⚓ Pencroft", QI("Hallo,\" exclaimed Pencroft as he rushed into the Chimneys, \"hallo, captain! What do you think of it, now?") + " " + QI("No doubt,\" replied Herbert; \"but what can two rifles do against the brig's guns?"), "▶ Hold on")),
vHold(vmiAt("chimneys", 0, 0), 10, "Keep down in the Chimneys while the rifles crack out on the islet and the boat pulls back."),
vNote("⛵ The brig comes in", QI("Soon the \"Speedy\" reached the point of the islet; she rounded it with ease; the mainsail was braced up, and the brig hugging the wind, stood across the mouth of") + " the Mercy, her guns run out.", "▶ The guns"),
vPuzzle("💣 Into the channel", "The brig stands into the channel between the islet and the shore, close to Granite House. What will her guns do?", ["Batter Granite House and the Chimneys at short range: the colonists cannot answer", "Nothing: she can't reach them", "Sink herself"], 0, ["", "", ""], { yes: "✓ " + QI("But suppose she does come there?\" said Harding.") + " There is no answer to that." }),
vGather("stone", vmiAt("chimneys", -4, -6), 4, "A splinter of granite", "Balls are striking the cliff above the Chimneys. Gather four splinters of rock as you take cover.", { spread: 8, each: "Granite, smashed by a cannon-ball." }),
vHold(vmiAt("chimneys", -2, 0), 10, "Lie flat behind the rocks while the Speedy's broadside thunders against the cliff."),
vNote("🌊 Then", "And then the sea under the brig rises in a column, and the Speedy is lifted out of the water.", "▶ What happened?")
] });
VMI_CH.push({ t: "She Has Blown Up!", tune: "mnlargo", keep: ["vmi_spar", "A spar of the Speedy", "🪵"], start: vmiAt("shore", -4, -10), n: "III.4", intro: "The 16th of October, noon",
cast: vmiFive("shore", -6, -20).concat([vmiCast(VMI_PA, vmiAt("shore", -14, -30), 0, { name: "Ayrton" })]),
steps: [
vRead(),
vNote("💥 Gone", QI("She has blown up!\" cried Herbert.") + " " + QI("But what has happened?\" asked Gideon Spilett, quite stunned by this unexpected catastrophe."), "▶ Ayrton's powder?"),
vTalk("Pencroft", "Pencroft thinks Ayrton did it. Hear Ayrton's answer.", vC("⚓ Pencroft", "Ayrton shakes his head: he never reached the powder. " + QI("But what you are no longer, brave Ayrton!\" returned the sailor warmly."), "▶ A rock?")),
vPuzzle("🪨 A rock?", "Did the brig strike a rock in the channel?", ["No: Pencroft knows the channel, and there is no rock in it", "Yes", "She was rotten"], 0, ["", "", ""], { yes: "✓ " + QI("We shall soon see,\" rejoined the sailor, \"but I would wager my head there are no rocks in the channel.") }),
vGo(vmiAt("shore", -10, -60), "At low tide the wreck is high and dry on the islet's shore. Go out to her.", { r: 10 }),
vGather("compass", vmiAt("shore", -12, -66), 6, "Something from the Speedy's hold", "The hold is full: arms, powder, tools, food, cloth. Bring out six things.", { spread: 10, each: "From the pirates' plunder." }),
vNote("🔍 The hull", QI("Partitions and stanchions were smashed, as if some tremendous shell had") + " burst under the keel. The hull is blown in from below.", "▶ From below?"),
vHold(vmiAt("shore", -10, -60), 8, "Help carry the guns ashore: four of them, for the defence of Granite House."),
vNote("🌊 The rest", "Bad weather finishes the wreck. But the engineer has one more thing to find.", "▶ The torpedo")
] });
VMI_CH.push({ t: "The Torpedo", tune: "mnlargo", keep: ["vmi_torpedo", "A fragment of iron casing", "⚙️"], start: vmiAt("shore", -4, -40), n: "III.5", intro: "After the wreck",
cast: vmiFive("granite", 14, 0),
steps: [
vRead(),
vFind("stone", vmiAt("shore", -14, -60), "A piece of iron casing", "Search where the brig lay: a fragment of an iron cylinder, burst outward."),
vNote("💣 A torpedo", QI("So, then, all was explained by the submarine explosion of this torpedo.") + " " + QI("Yes! all was explained, everything—except the presence of the torpedo in the waters of the channel!"), "▶ Talk it over"),
vTalk("Pencroft", "The engineer asks each of them what they think. Pencroft first.", vC("⚓ Pencroft", QI("My opinion,\" said Pencroft, \"is that, whoever he may be, he is a brave man, and he has my esteem!") + " " + QI("Be it so,\" answered Harding, \"but that is not an answer, Pencroft."), "▶ Herbert?")),
vTalk("Herbert Brown", "Hear Herbert.", vC("🧒 Herbert", QI("And you, my boy, give us your opinion,\" said the engineer, turning to Herbert.") + " He would give anything to thank him, says Herbert.", "▶ Neb")),
vPuzzle("🧩 Who is he?", "What does the engineer decide?", ["To search the whole island for their protector, as soon as the pirates who escaped are dealt with", "To leave him in peace", "To set a trap"], 0, ["", "", ""], { yes: "✓ Some of the pirates got ashore before the brig blew up. They must be found first." }),
vGo(vmiAt("granite", 10, 10), "Help mount the Speedy's guns in the windows of Granite House.", { r: 8 }),
vNote("🔥 The test shot", QI("A tremendous report was heard, but the piece had held good, and the colonists rushing to the windows, saw the shot graze the rocks of Mandible Cape") + ".", "▶ The pirates")
] });
VMI_CH.push({ t: "The Knot", tune: "mnstorm", keep: ["vmi_knot", "The strange knot", "🪢"], start: vmiAt("mercy", 0, 20), n: "III.6", intro: "November: the corral is silent",
cast: [vmiCast(VMI_PP, vmiAt("mercy", -6, 10)), vmiCast(VMI_PS, vmiAt("mercy", -2, 14)), vmiCast(VMI_PC, vmiAt("corral", 40, 40))],
steps: [
vRead(),
vNote("📡 No answer", QI("But up to ten in the evening, there were no signs of Ayrton. It was, therefore, judged best to send a fresh despatch, requiring an immediate reply.") + " Nothing.", "▶ The boat"),
vTalk("Pencroft", "Pencroft is looking at the Bonadventure's mooring. Ask him.", vC("⚓ Pencroft", QI("Hallo,\" he cried, \"this is queer!") + " " + QI("What is the matter, Pencroft?\" asked the reporter.") + " " + QI("The matter is, that it was not I who made this knot!"), "▶ The pirates have been here")),
vPuzzle("🪢 The knot", "Pencroft knows his own knots. What does a strange one tell them?", ["The pirates have used the Bonadventure, and brought her back: they are on the island, near", "Ayrton went sailing", "The wind tied it"], 0, ["", "", ""], { yes: "✓ The pirates. And Ayrton has not answered." }),
vGo(vmiAt("corral", 60, 60), "Go to the corral by the road through the forest, guns ready, all of you.", { r: 12 }),
vNote("🌲 The road", QI("The wood was thick on each side of the road and might easily have concealed the convicts, who owing to their weapons would have been really formidable."), "▶ Carefully"),
vGather("stone", vmiAt("corral", 50, 50), 4, "A sign on the road", "Look for signs on the road: four.", { spread: 12, each: "A boot-print. Not Ayrton's." }),
vHold(vmiAt("corral", 45, 45), 10, "Wait twenty paces behind the engineer, ready to fire, while he goes ahead to the gate."),
vNote("🚪 The gate", QI("And the engineer advanced, while his companions, keeping watch about twenty paces behind him, were ready to fire at a moment's notice.") + " The corral is empty. Ayrton is gone.", "▶ Herbert")
] });
VMI_CH.push({ t: "Herbert Shot", tune: "mnlargo", keep: ["vmi_note", "Neb's note on Top's collar", "✉️"], start: vmiAt("corral", 30, 30), n: "III.7", intro: "The 29th of November",
cast: [vmiCast(VMI_PP, vmiAt("corral", 20, 20)), vmiCast(VMI_PS, vmiAt("corral", 14, 16)), vmiCast(VMI_PH, vmiAt("corral", 10, 10), 0, { wander: 0 })],
steps: [
vRead(),
vNote("💥 A shot", "A shot from the trees. Herbert falls. " + QI("They have killed him!\" he cried. \"My boy! They have killed him!") + " Pencroft throws down his gun and runs to him.", "▶ To him"),
vTalk("Gideon Spilett", "Spilett is kneeling by the boy. Ask him.", vC("📰 Spilett", QI("He lives,\" said he, \"but he must be carried—") + " " + QI("To Granite House? that is impossible!\" replied the engineer.") + " " + QI("Into the corral, then!\" said Pencroft."), "▶ Carry him")),
vHold(vmiAt("corral", 4, 4), 10, "Carry Herbert into the corral's house, gently, with Pencroft."),
vPuzzle("🩹 The wound", "Spilett is no surgeon. What does he do first?", ["Washes the wound with cold water, and lets nature do the rest: no knives", "Cuts for the ball", "Gives him rum"], 0, ["", "He has no instruments, and the ball went through.", ""], { yes: "✓ " + QI("Cyrus,\" said he, \"I am not a surgeon. I am in terrible perplexity. You must aid me with your advice, your experience!") + " Cold water compresses, as the old surgeons did." }),
vNote("🐕 Top", "They are shut in the corral, and the pirates outside. Granite House must be told. Top will go: a note on his collar.", "▶ Write it"),
vFind("parchment", vmiAt("corral", 2, 6), "Spilett's note", "Spilett tears a leaf from his notebook and writes. Take it to fasten to Top's collar."),
vHold(vmiAt("corral", 0, 10), 8, "Watch Top go off through the long grass, low and fast, towards Granite House."),
vNote("✉️ The answer", "An hour later Top is back, with Neb's large writing on his collar: " + QI("No pirates in the neighborhood of Granite House.") + "", "▶ Days at the corral")
] });
VMI_CH.push({ t: "At the Corral", tune: "mnlargo", keep: ["vmi_compress", "A cold compress", "💧"], start: vmiAt("corral", 4, 4), n: "III.8", intro: "December",
cast: [vmiCast(VMI_PH, vmiAt("corral", 0, -26), 0, { wander: 0 }), vmiCast(VMI_PP, vmiAt("corral", 4, -24)), vmiCast(VMI_PC, vmiAt("corral", 8, 8))],
steps: [
vRead(),
vNote("🏚️ Watched", QI("So the convicts were still there, watching the corral, and determined to kill the settlers one after the other."), "▶ Herbert"),
vTalk("Herbert Brown", "Herbert has woken. Talk to him.", vC("🧒 Herbert", QI("I am still very weak, my poor Pencroft!") + " Pencroft talks and talks so the boy won't. " + QI("Well! your strength will return gradually! What's a ball through the chest? Nothing but a joke!"), "▶ Let him sleep")),
vGather("shell", vmiAt("corral", -10, -10), 5, "Water from the stream", "Fetch five bowls of cold water from the stream for the compresses.", { spread: 10, each: "Cold, clear." }),
vTalk("Cyrus Harding", "Ask the engineer what became of Ayrton.", vC("👨‍🔧 Cyrus Harding", "Spilett thinks the pirates killed him. " + QI("Who knows?\" replied the engineer.") + " " + QI("What do you mean?\" asked the reporter."), "▶ He means it")),
vHold(vmiAt("corral", 2, -22), 10, "Sit up with Herbert through the night, changing the compresses."),
vPuzzle("🌡️ Better?", "After a week, Herbert's colour comes back. What do they hope for now?", ["That he will be strong enough to be carried home to Granite House", "That the pirates will leave", "That Ayrton comes back"], 0, ["", "", ""], { yes: "✓ " + QI("The color was returning to his cheeks, and his bright eyes smiled at his nurses.") }),
vNote("⏳ Not yet", "But the pirates are still out there, and they have Ayrton's gun.", "▶ Home")
] });
VMI_CH.push({ t: "Oh, for Granite House!", tune: "mnstorm", keep: ["vmi_cart", "A spoke of the cart", "🛞"], start: vmiAt("corral", 4, 4), n: "III.9", intro: "The 5th of December",
cast: [vmiCast(VMI_PH, vmiAt("corral", 0, -26), 0, { wander: 0 }), vmiCast(VMI_PS, vmiAt("corral", 6, -20)), vmiCast(VMI_PC, vmiAt("corral", 8, 8))],
steps: [
vRead(),
vTalk("Cyrus Harding", "The engineer has been thinking about Ayrton. Hear him.", vC("👨‍🔧 Cyrus Harding", QI("It is that Ayrton was not killed at the corral! That they dragged him away living, since he has resisted. Therefore, perhaps, he is still living!"), "▶ Perhaps")),
vTalk("Herbert Brown", "Herbert is restless. Hear him.", vC("🧒 Herbert", QI("Oh, if we were only at Granite House!") + " He wants to go home. He calls up all his strength.", "▶ Then we go")),
vPuzzle("🛞 How?", "How will they carry Herbert six miles through a forest full of pirates?", ["In the cart, on a bed of moss, with the guns all round it", "On their backs", "Leave him at the corral"], 0, ["", "Too far, too rough.", "Not with the pirates there."], { yes: "✓ The cart, the onagers, and everyone armed." }),
vGather("wood", vmiAt("corral", 20, 10), 5, "Moss for the cart", "Gather five armfuls of soft moss to make Herbert's bed in the cart.", { spread: 12, each: "Soft and dry." }),
vGo(vmiAt("corral", 60, 60), "Set off for Granite House with the cart, guns ready.", { r: 12 }),
vHold(vmiAt("mercy", -20, -20), 10, "Walk beside the cart, watching the trees, all the way to the Mercy."),
vNote("🔥 The plateau", "At the bridge they see smoke: the pirates have been on Prospect Heights, and burned the mill, the stables, the poultry-yard. Neb held Granite House. " + QI("You did well, Neb,\" said Harding, \"but perhaps in not warning us you would have done still better!"), "▶ Home at last")
] });
VMI_CH.push({ t: "The Fever", tune: "mnlargo", keep: ["vmi_bark", "A twist of willow bark", "🌡️"], start: vmiIn("granite", -10, 0), jump: 1, n: "III.10", intro: "December: the saddest days",
cast: [vmiCast(VMI_PH, vmiIn("granite", 10, 10), 0, { wander: 0 }), vmiCast(VMI_PS, vmiIn("granite", 6, 8), 0), vmiCast(VMI_PP, vmiIn("granite", 14, 6), 0)],
steps: [
vRead(),
vNote("😞 Worse", QI("The following days were the saddest of any that the colonists had passed on the island! Herbert's weakness visibly increased.") + " Fever: the marsh fever, the deadly kind.", "▶ What can be done?"),
vTalk("Gideon Spilett", "Ask Spilett what Herbert needs.", vC("📰 Spilett", QI("And in order to cure it,\" said Spilett to Cyrus Harding, \"we need a febrifuge.") + " " + QI("A febrifuge—\" answered the engineer. \"We have neither Peruvian bark, nor sulphate of quinine."), "▶ Then what?", { room: "granite" }), { room: "granite" }),
vOut("Go down: there are willows by the lake. Their bark is bitter, and might help."),
vGather("wood", vmiAt("lake", -20, 10), 5, "Willow bark", "Strip five pieces of willow bark: it is the only thing they have.", { spread: 10, each: "Bitter bark." }),
vPuzzle("🌿 Willow", "Why willow bark, of all things?", ["It holds a bitter drug that brings down fever a little: but it is not quinine", "It tastes nice", "It is a poison"], 0, ["", "", ""], { yes: "✓ The old remedy: it eases the fever, but it cannot cure this one." }),
vGo(vmiIn("granite", 8, 8), "Back up to Granite House with the bark.", { r: 6, room: "granite" }),
vHold(vmiIn("granite", 8, 8), 12, "Sit by Herbert with Pencroft through the night of the 7th. The fits come and go.", { room: "granite" }),
vNote("🕯️ The third fit", "The next day, the 8th, is one long fit. Spilett says: the third will kill him. Pencroft cannot speak. They watch through the night.", "▶ Morning")
] });
VMI_CH.push({ t: "Quinine", tune: "mnmorning", keep: ["vmi_quinine", "The box of quinine", "💊"], start: vmiIn("granite", -10, 0), n: "III.11", intro: "The 9th of December, dawn",
cast: [vmiCast(VMI_PH, vmiIn("granite", 10, 10), 0, { wander: 0 }), vmiCast(VMI_PS, vmiIn("granite", 6, 8), 0), vmiCast(VMI_PP, vmiIn("granite", 14, 6), 0)],
steps: [
vRead(),
vFind("watch", vmiIn("granite", 4, 10), "A small box on the table", "On the table by Herbert's bed, where nothing was in the night: a small box. Pick it up.", { room: "granite" }),
vNote("💊 Quinine", QI("Gideon Spilett took the box and opened it.") + " " + QI("The extreme bitterness of the substance precluded all doubt; it was certainly the precious extract of quinine, that pre-eminent antifebrile."), "▶ Give it him"),
vHold(vmiIn("granite", 8, 8), 10, "Hold Herbert up while Spilett makes him drink the quinine in coffee.", { room: "granite" }),
vNote("🌅 He sleeps", QI("Gideon Spilett threw into it about eighteen grains of quinine, and they succeeded in making Herbert drink the mixture.") + " The third fit never comes.", "▶ Who?"),
vPuzzle("❓ Who?", "Who put the quinine on the table, in the night, in a locked house eighty feet up a cliff?", ["The same protector, who always comes when they need him most", "Neb", "Jup"], 0, ["", "He was asleep.", ""], { yes: "✓ " + QI("The real doctor, however, remained undiscovered.") }),
vTalk("Pencroft", "Pencroft has made up his mind. Hear him.", vC("⚓ Pencroft", QI("We will find him!\" repeated the sailor.") + " As soon as Herbert can walk, they will search every corner of the island.", "▶ Search", { room: "granite" }), { room: "granite" }),
vNote("🗺️ Where?", "They have searched the east and the south. Left: the Far West, the Serpentine Peninsula, and the mountain.", "▶ The search")
] });
VMI_CH.push({ t: "Search for the Pirates", tune: "mnstorm", keep: ["vmi_fern", "A frond of tree-fern", "🌿"], start: vmiAt("serp", 60, -40), jump: 1, n: "III.12", intro: "February: the Far West and the Serpentine Peninsula",
cast: [vmiCast(VMI_PH, vmiAt("serp", 40, -30)), vmiCast(VMI_PP, vmiAt("serp", 44, -24)), vmiCast(VMI_PC, vmiAt("serp", 36, -20))],
steps: [
vRead(),
vNote("🛞 Off they go", QI("Neb placed himself at the onagers' heads. Cyrus Harding, the reporter, and the sailor, walked in front. Top bounded joyfully along.") + " Herbert rides in the cart.", "▶ The peninsula"),
vGo(vmiAt("serp", 0, 0), "Down the Serpentine Peninsula, searching every glade.", { r: 14 }),
vTalk("Herbert Brown", "Herbert has found something new. Ask him.", vC("🧒 Herbert", QI("During the day Herbert discovered several new specimens not before met with in the island, such as the tree-fern") + ". But no sign of anybody.", "▶ On")),
vGather("stone", vmiAt("serp", -30, 20), 5, "A sign of the convicts", "Look for signs of the convicts in the peninsula's forest: five.", { spread: 16, each: "An old fire. A gnawed bone. They've been here." }),
vGo(vmiAt("reptile", 0, 0), "On to Reptile End, the peninsula's tip.", { r: 14 }),
vNote("🏝️ Nothing", QI("And indeed, the next day the extremity of the peninsula was reached, and the whole length of the forest had been traversed; but there was nothing to indicate th") + "at anyone lived there.", "▶ The corral"),
vTalk("Pencroft", "Pencroft wants to go straight at the pirates. Hear him and the engineer.", vC("⚓ Pencroft", QI("Then, captain, straight to the corral!\" cried Pencroft. \"We must finish them off, and till now we have only lost time!") + " " + QI("No, my friends,\" said the engineer, \"wait till night. I will not allow one of you to expose himself in open day."), "▶ At night")),
vNote("🌙 At night", "They creep up to the corral in the dark. A light in the house. A man inside, on the bed.", "▶ Who?")
] });
VMI_CH.push({ t: "The Dead at the Corral", tune: "mnlargo", keep: ["vmi_mark", "Nothing at all: no mark", "❔"], start: vmiAt("corral", 30, 30), n: "III.13", intro: "The night of the 18th of February",
cast: [vmiCast(VMI_PA, vmiAt("corral", 2, -26), 0, { name: "Ayrton", wander: 0 }), vmiCast(VMI_PC, vmiAt("corral", 8, -20)), vmiCast(VMI_PP, vmiAt("corral", 12, -16))],
steps: [
vRead(),
vTalk("Ayrton", "The man on the bed is Ayrton, half starved. Speak to him.", vC("🧔 Ayrton", QI("But, Captain Harding,\" he added, \"since I was imprisoned in that cavern, how is it that I find myself in the corral?") + " " + QI("How is it that the convicts are lying yonder dead, in the middle of the enclosure?\" answered the engineer.") + " " + QI("Dead!\" cried Ayrton, half rising from his bed, notwithstanding his weakness."), "▶ Look")),
vGo(vmiAt("corral", 0, 10), "Go out into the corral, in the first light.", { r: 8 }),
vNote("☠️ Five", QI("There, on the bank, in the position in which they had been stricken by death in its most instantaneous form, lay the corpses of the five convicts!"), "▶ How?"),
vPuzzle("❔ How?", "Spilett examines the dead men. What has killed them?", ["Something nobody can name: a small red mark on each, and no wound", "Bullets", "Fever"], 0, ["", "There are no bullets in them.", ""], { yes: "✓ " + QI("It is there that they have been struck!\" said Cyrus Harding.") + " A mark like a bruise, and death in an instant." }),
vTalk("Ayrton", "Ayrton tells you what happened to him.", vC("🧔 Ayrton", "They took him to a cave in the north-west and tried for weeks to make him join them again. He would not. Then he woke here, in the corral, and doesn't know how.", "▶ Bury them")),
vHold(vmiAt("corral", -20, 20), 10, "Help bury the five convicts in the forest, and say nothing over them."),
vNote("⛵ The Bonadventure", "And then, at Port Balloon, Pencroft's heart breaks: " + QI("Oh, my 'Bonadventure!' my poor 'Bonadventure!'\" cried Pencroft") + ". The pirates smashed her.", "▶ A new ship")
] });
VMI_CH.push({ t: "The New Ship", tune: "mntoccata", keep: ["vmi_rib", "A rib of the new ship", "🛳️"], start: vmiAt("yard", 20, 10), n: "III.14", intro: "March: three years since Richmond",
cast: [vmiCast(VMI_PP, vmiAt("yard", 4, 4)), vmiCast(VMI_PC, vmiAt("yard", 10, -6)), vmiCast(VMI_PH, vmiAt("yard", -4, 6))],
steps: [
vRead(),
vNote("🇺🇸 Three years", QI("Three years had passed away since the escape of the prisoners from Richmond, and how often during those three years had they spoken of their country") + ".", "▶ A ship"),
vTalk("Cyrus Harding", "Ask the engineer about going home.", vC("👨‍🔧 Cyrus Harding", QI("And how many months would be required to build a vessel of from 250 to 300 tons?\" asked Harding.") + " " + QI("Seven or eight months at least,\" replied Pencroft."), "▶ Begin")),
vGather("wood", vmiAt("yard", -20, -10), 6, "A great timber for the keel", "Bring six great timbers to the new stocks.", { spread: 14, each: "Oak, seasoned since last year." }),
vHold(vmiAt("yard", 0, 0), 12, "Lay the keel of the new ship with them: a ship big enough to sail home."),
vTalk("Herbert Brown", "Herbert asks something of the engineer. Hear it.", vC("🧒 Herbert", QI("But then, Captain Harding,\" asked Herbert, \"why does Lincoln Island appear to escape the common law?") + " The island is warmer, stranger, than it should be. The mountain smokes more than it did.", "▶ The mountain")),
vGo(vmiAt("climb", 0, 0), "Climb with the engineer to look at Mount Franklin's crater.", { r: 14 }),
vPuzzle("🌋 Smoke", "What does the engineer see in the crater?", ["The volcano waking: vapour, heat, the rumble of something deep", "Nothing new", "Snow"], 0, ["", "", ""], { yes: "✓ The island's heart is not dead." }),
vNote("🏠 For ever?", "Herbert and Pencroft talk of staying on the island for ever. " + QI("Herbert,\" said the sailor, \"you will never abandon Lincoln Island?") + " " + QI("Never, Pencroft, and especially if you make up your mind to stay there."), "▶ The bell")
] });
VMI_CH.push({ t: "The Bell", tune: "mnstorm", keep: ["vmi_wire2", "The new wire", "🔔"], start: vmiIn("granite", -10, 0), jump: 1, n: "III.15", intro: "The 15th of October, night",
cast: vmiFive("corral", 0, 10).concat([vmiCast(VMI_PA, vmiAt("corral", 10, 16), 0, { name: "Ayrton" })]),
steps: [
vRead(),
vNote("🔔 The bell", QI("Already, long badly concealed yawns gave warning of the hour of rest, and Pencroft was proceeding towards his bed, when the electric bell, placed in the dining-room, suddenly rang."), "▶ Read it"),
vPuzzle("📡 From the corral?", "Everyone is in Granite House: Ayrton too. Who is ringing from the corral?", ["Nobody they know: the message says 'Come to the corral immediately'", "Ayrton", "A storm in the wire"], 0, ["", "He's here.", ""], { yes: "✓ " + QI("What does that mean?\" cried Neb. \"Was it the devil who rang it?") }),
vOut("Go down, out into the storm, and to the corral."),
vGo(vmiAt("corral", 0, 10), "To the corral, through the night and the storm.", { r: 10 }),
vNote("🔌 A new wire", "At the corral, a message: " + QI("Follow the new wire.") + " " + QI("There was no telegraphic communication in any part of the corral between the house and the palisade; but the engineer, running straight to the first post, saw by the light of a flash a new wire hanging from the isolator to the ground."), "▶ Follow it"),
vGo(vmiAt("dakkar", 30, 0), "Follow the new wire through the dark, west, to the black basalt cliffs on the coast.", { r: 12 }),
vNote("🛶 A boat", "At the foot of the cliff, a cave, and a boat waiting in it. " + QI("At last the wire touched the rocks on the beach. The colonists had reached the bottom of the basalt cliff."), "▶ Into the cave"),
vNote("🗣️ The engineer speaks", "Deep inside, the engineer stands up in the boat and calls out. " + QI("Captain Nemo, you asked for us!"), "▶ Captain Nemo")
] });
VMI_CH.push({ t: "Captain Nemo", tune: "mnlargo", keep: ["vmi_nemo", "A pearl from the Nautilus", "🦪"], start: vmiIn("dakkar", -60, 30), jump: 1, n: "III.16", intro: "The night of the 15th of October: the grotto",
cast: [vmiCast(VMI_PM, vmiIn("dakkar", -40, 20), -Math.PI / 2, { wander: 0 }), vmiCast(VMI_PC, vmiIn("dakkar", -52, 26), Math.PI / 2)],
steps: [
vRead(),
vNote("⚓ The Nautilus", "In the grotto, lit by electric light, a long black vessel lies on the still water. Inside, in a great saloon, an old man on a divan.", "▶ Go to him"),
vTalk("Captain Nemo", "Speak to him.", vC("⚓ Captain Nemo", QI("Sir, I have no name.") + " " + QI("Nevertheless, I know you!\" replied Cyrus Harding.") + " " + QI("You know the name I formerly bore, sir?\" he asked."), "▶ 'Captain Nemo'", { room: "dakkar" }), { room: "dakkar" }),
vPuzzle("📕 How?", "How does the engineer know who he is?", ["From the book of Professor Aronnax, who sailed twenty thousand leagues in the Nautilus", "He guessed", "Ayrton told him"], 0, ["", "", ""], { yes: "✓ " + QI("The 'Nautilus'?\" said the captain, with a faint smile.") }),
vTalk("Captain Nemo", "Ask him who he was before.", vC("⚓ Captain Nemo", QI("Captain Nemo was an Indian, the Prince Dakkar, son of a rajah of the then independent territory of Bundelkund.") + " He fought for India's freedom in 1857, and lost his wife and children. Then he went under the sea.", "▶ And here?", { room: "dakkar" }), { room: "dakkar" }),
vPuzzle("🧩 The secret", "Everything strange on the island. Who did it?", ["He did: he carried the engineer from the sea, sent the chest, threw the bottle, lit the fire, laid the torpedo, killed the convicts, brought the quinine", "Ayrton", "The island"], 0, ["", "", ""], { yes: "✓ " + QI("Captain Nemo had saved Cyrus Harding. It was he also who had brought back the dog to the Chimneys, who rescued Top from the waters of the lake") }),
vNote("💔 Dying", QI("After all, what matters now?\" he murmured; \"I am dying!"), "▶ Stay with him")
] });
VMI_CH.push({ t: "His Last Wish", tune: "mnlargo", keep: ["vmi_coffer", "Prince Dakkar's coffer", "💎"], start: vmiIn("dakkar", -60, 30), n: "III.17", intro: "The 16th of October",
cast: [vmiCast(VMI_PM, vmiIn("dakkar", -40, 20), -Math.PI / 2, { wander: 0 }), vmiCast(VMI_PS, vmiIn("dakkar", -48, 30), Math.PI / 2), vmiCast(VMI_PP, vmiIn("dakkar", -50, 14), Math.PI / 2)],
steps: [
vRead(),
vTalk("Pencroft", "Pencroft wants to carry him out into the sun. Hear Spilett.", vC("⚓ Pencroft", QI("We can do nothing,\" said Gideon Spilett.") + " " + QI("But of what is he dying?\" asked Pencroft.") + " " + QI("Life is simply fading out,\" replied the reporter."), "▶ He wakes", { room: "dakkar" }), { room: "dakkar" }),
vTalk("Captain Nemo", "He has a last wish. Hear it.", vC("⚓ Captain Nemo", QI("To-morrow you will take the coffer, you will leave the saloon, of which you will close the door; then you will ascend on to the deck of the 'Nautilus,' and you will lower the mainhatch so as entirely to close the vessel.") + " Then open the cocks, and let the Nautilus sink: his coffin.", "▶ We will", { room: "dakkar" }), { room: "dakkar" }),
vPuzzle("❓ His question", "Nemo asks them one thing before he dies. What?", ["Whether he did right or wrong, in his life", "Where they will go", "For their names"], 0, ["", "", ""], { yes: "✓ The engineer answers: he did wrong, perhaps, in his hatred, but his life was one of greatness; God will judge." }),
vNote("🕯️ The end", "Then, murmuring the words, " + QI("God and my country!") + " he quietly expired.", "▶ His wish"),
vFind("watch", vmiIn("dakkar", -44, 22), "The coffer", "Take the coffer, as he asked. " + QI("That coffer yonder contains diamonds of the value of many millions"), { room: "dakkar" }),
vHold(vmiIn("dakkar", -50, 30), 10, "Close the hatch, open the sea-cocks, and watch the Nautilus sink into the dark water of the grotto.", { room: "dakkar" }),
vNote("⚓ Dakkar Grotto", QI("Cyrus Harding and his companions quitted the \"Nautilus,\" taking with them the only memento left them by their benefactor, the coffer which contained wealth amounting to millions."), "▶ His warning")
] });
VMI_CH.push({ t: "Mount Franklin Wakes", tune: "mnmountain", keep: ["vmi_ash", "Ash from Mount Franklin", "🌋"], start: vmiAt("climb", 40, 40), jump: 1, n: "III.18", intro: "January: the fourth year",
cast: [vmiCast(VMI_PC, vmiAt("climb", 20, 20)), vmiCast(VMI_PA, vmiAt("climb", 26, 16), 0, { name: "Ayrton" }), vmiCast(VMI_PP, vmiAt("climb", 30, 24))],
steps: [
vRead(),
vNote("⚠️ His warning", "Nemo told the engineer before he died: the island will be destroyed. The sea is getting into the volcano's heart through a crack in Dakkar Grotto. When it reaches the fire, the island will burst.", "▶ The mountain"),
vTalk("Pencroft", "Pencroft looks at the smoking summit. Hear him.", vC("⚓ Pencroft", QI("Ah!\" exclaimed Pencroft, \"those are not vapors this time! It seems to me that the giant is not content with breathing; he must smoke!") + " " + QI("The fire is in the chimney,\" observed Gideon Spilett."), "▶ Higher")),
vGather("stone", vmiAt("climb", 0, 0), 5, "Ash from the mountain", "Ash and cinders are falling over the slope. Gather five handfuls to show the others.", { spread: 14, each: "Grey ash, still warm." }),
vGo(vmiAt("climb", -30, -20), "Climb with the engineer and Ayrton as far as you dare.", { r: 12 }),
vTalk("Cyrus Harding", "Ask the engineer what he has seen.", vC("👨‍🔧 Cyrus Harding", QI("The truth is, my friends, we must not conceal from ourselves that an important change is going forward."), "▶ How long?")),
vGo(vmiAt("dakkar", 20, 0), "Go with the engineer and Ayrton down to Dakkar Grotto by boat, to see the crack Nemo spoke of.", { r: 12 }),
vPuzzle("🔥 The wall", "In the grotto, they put their hands on the rock wall. What do they feel?", ["It is hot: the fire is on the other side, and the sea is getting in", "Nothing", "Ice"], 0, ["", "", ""], { yes: "✓ " + QI("This is very singular, Captain Harding,\" said Ayrton.") }),
vNote("⛵ Faster", "They must finish the new ship, fast, before the island goes.", "▶ The eruption")
] });
VMI_CH.push({ t: "The Eruption", tune: "mnstorm", keep: ["vmi_lava", "A piece of cooled lava", "🔥"], start: vmiAt("heights", -40, -60), jump: 1, n: "III.19", intro: "The 8th of January and after",
cast: vmiFive("heights", -30, -40).concat([vmiCast(VMI_PA, vmiAt("heights", -40, -50), 0, { name: "Ayrton" })]),
steps: [
vRead(),
vNote("🌋 Lava", QI("An hour afterwards the boiling lava filled the corral, converting into vapor the water of the little rivulet which ran through it, burning up the house like dry") + " grass.", "▶ It's coming"),
vPuzzle("🧱 The dam", "The lava is coming down towards the plateau and the shipyard. What does the engineer do?", ["Builds a wall of earth and stone to turn the lava into the lake", "Nothing can be done", "Blows up the mountain"], 0, ["", "", ""], { yes: "✓ " + QI("The engineer's thought was at once understood. It might be possible to dam, as it were, the torrent, and thus compel it to pour itself into the lake.") }),
vGather("stone", vmiAt("heights", -50, -70), 6, "Rocks for the dam", "Carry six rocks to the wall across the lava's path.", { spread: 12, each: "Heavy, and you run." }),
vHold(vmiAt("heights", -50, -70), 12, "Work on the dam with all of them, through the heat and the ash."),
vNote("🌊 Into the lake", "The lava pours into Lake Grant and boils it into steam. The plateau is saved, for now. " + QI("Good!\" replied Pencroft, with an attempt at pleasantry. \"The sea will extinguish the volcano, and there will be an end of the matter!"), "▶ The ship"),
vTalk("Cyrus Harding", "The engineer has worked something out. Hear him.", vC("👨‍🔧 Cyrus Harding", QI("Captain Nemo!\" exclaimed the colonists.") + " " + QI("Yes, and it was the last service he desired to render us before his death!") + " His warning gave them time.", "▶ The night of the 8th")),
vNote("💥 The night of the 8th", QI("But during the night of the 8th an enormous column of vapor escaping from the crater rose with frightful explosions to a height of more than three thousand feet") + ".", "▶ The end of the island")
] });
VMI_CH.push({ t: "The Rock", tune: "mnhebrides", keep: ["vmi_rock", "A chip of the last rock", "🪨"], start: vmiIn("vmi_rock", -1, 1), jump: 1, n: "III.20", intro: "March: the rock in the Pacific",
cast: [vmiCast(VMI_PC, vmiIn("vmi_rock", 2.4, -0.8), 2.4), vmiCast(VMI_PS, vmiIn("vmi_rock", -2.6, -1), 0.8), vmiCast(VMI_PP, vmiIn("vmi_rock", 1.2, 1.6), 3.6), vmiCast(VMI_PH, vmiIn("vmi_rock", -1.4, -2), 0), vmiCast(VMI_PN, vmiIn("vmi_rock", 3.2, 1), 4.2, { wander: 0 }), vmiCast(VMI_PA, vmiIn("vmi_rock", 0.2, -1.8), -2.6, { name: "Ayrton", wander: 0 })],
steps: [
vRead(),
vNote("🪨 What is left", QI("An isolated rock, thirty feet in length, twenty in breadth, scarcely ten from the water's edge, such was the only solid point which the waves of the Pacific had") + " not swallowed. The island burst in the night; the six, and Top, were thrown onto this.", "▶ Nine days"),
vHold(vmiIn("vmi_rock", 0, 0), 12, "Nine days on the rock, almost without food or water, watching the sea.", { room: "vmi_rock" }),
vTalk("Neb", "Neb is thinking of the Nautilus. Hear him.", vC("🙏 Neb", QI("Captain Nemo did right to die,\" said Neb.") + " He did not see his island go.", "▶ A sail", { room: "vmi_rock" }), { room: "vmi_rock" }),
vPuzzle("⛵ A ship", "A ship, coming straight for the rock. Ayrton sees her first. What is she?", ["The Duncan, come back for Ayrton", "A pirate", "A whaler"], 0, ["", "", ""], { yes: "✓ " + QI("The 'Duncan'!\" murmured Ayrton—and fell back without sign of life.") }),
vTalk("Ayrton", "Ask Ayrton how the Duncan knew where to look.", vC("🧔 Ayrton", "The notice they left at Tabor Island: Lord Glenarvan's son found it, and came. " + QI("At Lincoln Island!\" exclaimed in a breath Gideon Spilett, Herbert, Neb, and Pencroft, in the highest degree astonished."), "▶ Saved", { room: "vmi_rock" }), { room: "vmi_rock" }),
vNote("🙏 Nemo", QI("My friends,\" said Cyrus Harding, in a voice of the profoundest emotion, \"may the God of mercy have had pity on the soul of Captain Nemo, our benefactor."), "▶ Home"),
vPuzzle("🌽 Home", "What do they do with Captain Nemo's coffer?", ["Buy a great stretch of land in Iowa, and found a colony with all their old names", "Keep it", "Give it to the Navy"], 0, ["", "", ""], { yes: "✓ " + QI("Of the treasures contained in the coffer left by Captain Nemo to the colonists of Lincoln Island, the larger portion was employed in the purchase of a vast territory in the State of Iowa.") }),
vNote("🏝️ For ever", QI("There, to conclude, all were happy, united in the present as they had been in the past; but never could they forget that island upon which they had arrived poor and friendless") + ".", "▶ The end")
] });
var VMI_SC = {};
function vmiOpenCh() { var S = store.visland; return (vmiOn() && S && S.started && !S.done) ? S.ch : -1; }
function vmiSeaX(x, z) { for (var i = 0; i < 60 && vrnLand(x, z) > -2.5; i++)
x += 20; return x; }
function vmiScenesBuild() { return __ZC(489, 2, this, arguments, new.target); }
function vmiScenesShow(force) { return __ZC(489, 3, this, arguments, new.target); }
vrnInDef("vmi_rock", { name: "The rock", hw: 220, hd: 220, arrive: [0, 2, Math.PI], out: [VMI_P.shore.x, VMI_P.shore.z, 0, "The Duncan's boat sets you down: the island is still here, for every dreamer who comes after."],
say: "🪨 <b>The rock.</b> Thirty feet long and twenty broad, ten feet out of the water: all that is left of Lincoln Island. The sea all round, and the sky still grey with ash.",
build: function (grp, I) { return __ZC(489, 4, this, arguments, new.target); } });
(function () {
var W = typeof WORLDS !== "undefined" && WORLDS[VRN_KEY];
if (!W)
return;
var t0 = W.tick;
W.tick = function (dt) { var r = t0.apply(this, arguments); try {
if (VRN.built) {
if (!VMI_SC.built || VMI_SC.G.parent !== VRN.G) {
VMI_SC.built = 0;
vmiScenesBuild();
}
vmiScenesShow();
}
}
catch (e) {
if (window.console && !VMI_SC.warned) {
VMI_SC.warned = 1;
console.warn("[vmi] scenes", e);
}
} return r; };
})();
var VMD = { on: 0, cx: 1e9, cz: 1e9, t: 0 };
function vmdRockGeo(seed, detail) { return __ZC(489, 5, this, arguments, new.target); }
function vmdTuftGeo(n, h, w, seed) { return __ZC(489, 6, this, arguments, new.target); }
function vmdFlowerGeo() { return __ZC(489, 7, this, arguments, new.target); }
function vmdOwn(m) { var c = m.clone(); c.userData = Object.assign({}, m.userData, { vmdOwn: 1 }); return c; }
function vmdBuild() { return __ZC(489, 8, this, arguments, new.target); }
function vmdIsle(x, z) { var T = VMD.tab; if (T)
return Math.hypot(x - T.x, z - T.z) < 146; return x < -2000 && x > -5400 && vrnIslandIn(x, z) > -30; }
function vmdLand(x, z) { var T = VMD.tab; if (!T)
return vrnLand(x, z); var d = Math.hypot(x - T.x, z - T.z); return d < 114 ? 3.5 : d < 150 ? 2 : -1; }
function vmdLay(cx, cz) { return __ZC(489, 9, this, arguments, new.target); }
function vmdTick(dt) { return __ZC(489, 10, this, arguments, new.target); }
function vmdCliff(grp) { return __ZC(489, 11, this, arguments, new.target); }
function vmdChimneys(grp) { return __ZC(489, 12, this, arguments, new.target); }
(function () {
if (typeof vrnIslandBuild !== "function")
return;
var b0 = vrnIslandBuild;
vrnIslandBuild = function (G) { var r = b0.apply(this, arguments); try {
var grp = G.children.filter(function (c) { return c.name === "vrn-island"; }).pop() || G;
vmdCliff(grp);
vmdChimneys(grp);
}
catch (e) {
if (window.console)
console.warn("[vmi] dress", e);
} return r; };
var W = typeof WORLDS !== "undefined" && WORLDS[VRN_KEY];
if (!W)
return;
var t0 = W.tick;
W.tick = function (dt) { var r = t0.apply(this, arguments); try {
vmdTick(dt);
}
catch (e) {
if (window.console && !VMD.warned) {
VMD.warned = 1;
console.warn("[vmi] ground", e);
}
} return r; };
})();
if (typeof VRN_ENV !== "undefined" && VRN_ENV.island)
VRN_ENV.vmirock = Object.assign({}, VRN_ENV.island, { top: 0x5E6670, low: 0xA8AEB2, fog: 0x8E9498, fogD: 0.0009, sun: 0.75, sunCol: 0xE8DCC8, hemi: 0.6, hemiCol: 0xC8CCD0, hemiGround: 0x3A3A3A });
var VMT = { tex: {} };
function vmtLeafTex(kind) { return __ZC(489, 13, this, arguments, new.target); }
function vmtFrondTex() { return __ZC(489, 14, this, arguments, new.target); }
function vmtFrondMat(col) { var c = new THREE.Color(col); c.lerp(new THREE.Color(0xFFFFFF), 0.3); var e = c.clone().multiplyScalar(0.8); return new THREE.MeshLambertMaterial({ color: c, map: vmtFrondTex(), emissive: e, emissiveMap: vmtFrondTex(), alphaTest: 0.42, side: THREE.DoubleSide }); }
function vmtCrownCards(seed, sx, sy, sz, det) { return __ZC(489, 15, this, arguments, new.target); }
(function () {
if (typeof vrnCrownGeo !== "function")
return;
var c0 = vrnCrownGeo;
VMT.c0 = c0;
vrnCrownGeo = function (seed, sx, sy, sz, det) { return VMT.on ? vmtCrownCards(seed, sx, sy, sz, det) : c0.apply(this, arguments); };
if (typeof vrnFrondGeo === "function") {
var f0 = vrnFrondGeo;
vrnFrondGeo = function () { var g = f0.apply(this, arguments); g.userData.frond = 1; return g; };
}
if (typeof vrnTreeKinds !== "function")
return;
var k0 = vrnTreeKinds;
vrnTreeKinds = function () {
var K;
VMT.on = 1;
try {
K = k0.apply(this, arguments);
}
finally {
VMT.on = 0;
}
if (K && VMT.done !== K) {
VMT.done = K;
var leafMats = [];
Object.keys(VRN.mats || {}).forEach(function (k) { if (k.indexOf("leaf") === 0)
leafMats.push(VRN.mats[k]); });
Object.keys(K).forEach(function (kind) {
if (!Array.isArray(K[kind]))
return;
K[kind].forEach(function (part) {
if (!part.g)
return;
if (!part.g.userData.cards) {
if (!VRN.lite && part.g.userData.frond && part.m && leafMats.indexOf(part.m) >= 0)
part.m = vmtFrondMat(part.m.color);
return;
}
var col = part.m && part.m.color ? part.m.color.clone() : new THREE.Color(0x3A7A30);
col.lerp(new THREE.Color(0xFFFFFF), 0.35);
var tk = kind === "pine" ? "needle" : kind === "acacia" || kind === "baobab" ? "small" : "broad";
part.m = new THREE.MeshLambertMaterial({ color: col, map: vmtLeafTex(tk), alphaTest: 0.42, side: THREE.DoubleSide });
});
});
}
return K;
};
})();
function vmtLeafMat(col, kind) { return new THREE.MeshLambertMaterial({ color: col, map: vmtLeafTex(kind || "broad"), alphaTest: 0.42, side: THREE.DoubleSide }); }
VBK_BOOKS.island.away = 1;
var VMI_ISL = [[8, 1], [10, 2], [12, 4], [14, 5], [16, 6], [30, 9], [32, 10], [39, 11], [50, 12]];
function vmiIslN() { var S = store.visland; if (!S || !S.started)
return 0; if (S.done)
return 12; var n = 0; VMI_ISL.forEach(function (r) { if (S.ch > r[0])
n = r[1]; }); return n; }
(function () {
if (typeof vrnIslandBuild === "function") {
var b0 = vrnIslandBuild;
vrnIslandBuild = function (G) { var r = b0.apply(this, arguments); try {
vmiShoreBuild(G);
}
catch (e) {
if (window.console)
console.warn("[vmi] shore", e);
} return r; };
}
if (typeof vrnIslandShow === "function") {
var s0 = vrnIslandShow;
vrnIslandShow = function () {
var d = vrnData(), n0 = d.isl, n = vmiOn() ? vmiIslN() : 0, r;
if (n > (n0 || 0))
d.isl = n;
try {
r = s0.apply(this, arguments);
}
finally {
d.isl = n0;
}
return r;
};
}
})();
function vmiShoreBuild(G) { return __ZC(489, 16, this, arguments, new.target); }
function vmiTick(dt) { return __ZC(489, 17, this, arguments, new.target); }
(function () {
var W = typeof WORLDS !== "undefined" && WORLDS[VRN_KEY];
if (!W)
return;
var t0 = W.tick;
W.tick = function (dt) { var r = t0.apply(this, arguments); try {
vmiTick(dt);
}
catch (e) {
if (window.console && !VMI.warned) {
VMI.warned = 1;
console.warn("[vmi] tick", e);
}
} return r; };
})();
function vmiReroute() { if (typeof BHN_WHOLE === "undefined" || BHN_WHOLE.vn_island)
return; BHN_WHOLE.vn_island = function () { if (typeof vbkOpen === "function") {
if (typeof WLD !== "undefined" && WLD.on !== VRN_KEY && typeof worldGo === "function") {
store.vbookOn = "island";
worldGo(VRN_KEY, { vbk: "island" });
return true;
}
vbkOpen("island");
return true;
} }; }
vmiReroute();
if (typeof setTimeout === "function")
setTimeout(vmiReroute, 0);
function vmgHexMat(col, rep) { var m = vrnSurf("stone", col, rep || 1).clone(); m.userData = {}; if (m.emissive)
m.emissive.setHex(0x0C1A22); return m; }
function vmgGrotto(grp, I) { return __ZC(489, 18, this, arguments, new.target); }
(function () {
var I = typeof VRN_IN !== "undefined" && VRN_IN.dakkar;
if (!I || I.__vmg)
return;
I.__vmg = 1;
var b0 = I.build;
I.arrive = [-46, 0, Math.PI / 2];
I.build = function (grp, I2) { b0.apply(this, arguments); try {
vmgGrotto(grp, I2);
}
catch (e) {
if (window.console)
console.warn("[vmi] grotto", e);
} };
})();
var VWD = { cx: 1e9, cz: 1e9, t: 0 };
function vwdBiome(x, z, y) { return __ZC(489, 19, this, arguments, new.target); }
function vwdBuild() { return __ZC(489, 20, this, arguments, new.target); }
var VWD_COL = {
turf: { g: [0x5A7A34, 0x4A6A2C, 0x6A8A40, 0x7A8A48], f: [0xF4F0E8, 0xF0D040, 0xE890C0, 0x9A7AE0], s: 0x8A8680, m: [0x4A6A34, 0x3E5A2C] },
lava: { g: [0x5A6A42, 0x4E5E3A, 0x66704A], f: [0xF4F0E8, 0xE890C0], s: 0x2E2A28, m: [0x5A6A48, 0x4A5A3A, 0x6A7050] },
snow: { g: [0x8A8A78], f: [], s: 0x3A3634, m: [0xC8CCCC] },
florida: { g: [0x9A9A5A, 0x8A8A4A, 0xA8A060, 0x7A8A48], f: [0xF0D040, 0xF4F0E8, 0xE07A3A], s: 0xC8BCA0, m: [0x8A8A5A] },
volcano: { g: [0x6A7040, 0x5A6038, 0x7A7A48], f: [0xF0D040, 0xF0C830], s: 0x2E2A28, m: [0x4A5A34, 0x5A6A3A] },
savanna: { g: [0xC8A858, 0xB89848, 0xD8B868, 0xA88A40], f: [0xF0D040, 0xE8E0D0], s: 0x9A6A48, m: [0xA89050] },
afhigh: { g: [0x5A7A34, 0x6A8A3C, 0x4A6A2C], f: [0xF0D040, 0xD8402A], s: 0x7A6A5A, m: [0x5A7A3A] },
sahara: { g: [0xB8A060, 0xA89050], f: [], s: 0xB07A50, m: [0xA89058] },
beach: { g: [0x9A9058, 0x8A8A4A, 0xA8A068], f: [], s: 0xB8B0A0, m: [0x9A9058] }
};
function vwdLay(cx, cz) { return __ZC(489, 21, this, arguments, new.target); }
function vwdTick(dt) { return __ZC(489, 22, this, arguments, new.target); }
function vwdTown(D) { return __ZC(489, 23, this, arguments, new.target); }
function vwdColumn(D, x, y, z, seed) { return __ZC(489, 24, this, arguments, new.target); }
function vwdBed(D, x, y, z, r, seed) { return __ZC(489, 25, this, arguments, new.target); }
function vwdKiosk(D, x, y, z, seed) { return __ZC(489, 26, this, arguments, new.target); }
function vwdFountain(D, x, y, z) { return __ZC(489, 27, this, arguments, new.target); }
function vwdStapi(D) { return __ZC(489, 28, this, arguments, new.target); }
(function () {
if (typeof vrnLandCol === "function") {
var lc = vrnLandCol;
vrnLandCol = function (x, z, h, slope, c) {
lc.apply(this, arguments);
var T = VRN_TOWN;
var sd = Math.hypot(x - VRN_STROM.x, z - VRN_STROM.z);
if (sd < VRN_STROM.r + 60 && h > 3.4) {
var f2 = wFbm(x / 30, z / 30, 13, 2), up = vrnS(30, 140, h);
c.setRGB(0.36 - up * 0.2 + f2 * 0.06, 0.34 - up * 0.2 + f2 * 0.06, 0.26 - up * 0.12 + f2 * 0.04);
return;
}
if (h >= 2.2 && h < 3.4 && x > T.x0 - 60 && x < T.x1 + 60 && z > T.z0 - 60 && z < T.z1 + 120 && x < VRN_AFR.x0) {
var f = wFbm(x / 60, z / 60, 5, 2);
c.setRGB(0.36 + f * 0.08, 0.5 + f * 0.1, 0.24);
}
};
}
if (typeof vrnTerrain === "function") {
var tr = vrnTerrain;
vrnTerrain = function (G) {
var r = tr.apply(this, arguments);
try {
(VRN.landTiles || []).forEach(function (t) {
if (!t.g)
return;
if (t.g.name === "vrn-africa")
t.g.material = vrnSurf(t.z < -1400 ? "sand" : "earth", 0xFFFFFF, VRN.lite ? 10 : 7, { vc: true });
else if (Math.hypot(t.x - VRN_STROM.x, t.z - VRN_STROM.z) < 860)
t.g.material = vrnSurf("earth", 0xFFFFFF, VRN.lite ? 10 : 7, { vc: true });
else if (Math.hypot(t.x - VRN_STONE.x, t.z - VRN_STONE.z) < 900)
t.g.material = vrnSurf("sand", 0xFFFFFF, VRN.lite ? 10 : 7, { vc: true });
});
}
catch (e) {
if (window.console)
console.warn("[vmi] land", e);
}
return r;
};
}
if (typeof vrnSwDress === "function") {
var sd = vrnSwDress;
vrnSwDress = function (name, D) { var r = sd.apply(this, arguments); try {
if (name === "vrn-harbour")
vwdTown(D);
else if (name === "vrn-snaef")
vwdStapi(D);
}
catch (e) {
if (window.console)
console.warn("[vmi] town", e);
} return r; };
}
var W = typeof WORLDS !== "undefined" && WORLDS[VRN_KEY];
if (!W)
return;
var t0 = W.tick;
W.tick = function (dt) { var r = t0.apply(this, arguments); try {
vwdTick(dt);
}
catch (e) {
if (window.console && !VWD.warned) {
VWD.warned = 1;
console.warn("[vmi] world ground", e);
}
} return r; };
})();
