/* =====================================
   DE VERDWENEN ZAK VAN SINTERKLAAS
   CONFIGURATIE V2.0
===================================== */

/* ==========================
   SPELINSTELLINGEN
========================== */

const GAME_CONFIG = {

    maxAttempts: 3,

    saveKey:
    "verdwenen-zak-savegame",

    appVersion:
    "2.0",

    routeAnimationSpeed:
    3000,

    fireworkDuration:
    30000,

    starSpawnRate:
    300,

    confettiAmount:
    300,

    enableAudio: true,

    enableConfetti: true,

    enableFireworks: true,

    enableStars: true,

    enableHorseAnimation: true,

    enableAutoSave: true

};

/* ==========================
   INTRO TEKST
========================== */

const INTRO_STORY = `

O nee!

De grote zak van Sinterklaas is verdwenen.

Piet heeft overal gezocht maar hij kan hem nergens vinden.

Gelukkig heeft Amerigo overal geheime aanwijzingen achtergelaten.

Anna, Jacky, Ami, Elena, Emily en Morrison. Volg de schatkaart, los de raadsels op en vind de verdwenen zak terug.

`;

/* ==========================
   BRIEF VAN SINTERKLAAS
========================== */

const SINTERKLAAS_LETTER = `

Beste speurneuzen,

Wat hebben jullie fantastisch geholpen!

Dankzij jullie slimme speurwerk is de verdwenen zak weer teruggevonden.

Piet en ik zijn ontzettend trots op jullie.

Daarom hebben jullie deze schat meer dan verdiend.

Geniet van alle cadeautjes, pepernoten en lekkernijen.

Tot de volgende keer!

Hartelijke groet,

Sinterklaas 🎅

`;

/* ==========================
   LOCATIES
========================== */

const LOCATIONS = [

{
    id: 1,

    title:
    "🚤 De Verborgen Stoomboot",

    image:
    "assests/locatie1.jpg",

    code:
    "PEPERNOOT",

    hint:
    "Kijk goed rond bij het schip.",

    story: `
Piet vond vreemde hoefafdrukken
naast een oude boot.

Misschien heeft Amerigo hier een aanwijzing achtergelaten...
`,

    successText: `
Goed gedaan!
De eerste aanwijzing is gevonden.
`
},

{
    id: 2,

    title:
    "🧺 Het Pieten Waslokaal",

    image:
    "assests/locatie2.jpg",

    code:
    "STOOMBOOT",

    hint:
    "Hier stonden vroeger koeien maar nu worden er pietenpakken gewassen.",

    story: `
Een natte Piet zag hier iets glinsteren
tussen alle gewassen pietenpakken.
`,

    successText: `
Fantastisch!
Het spoor gaat verder.
`
},

{
    id: 3,

    title:
    "🪜 De Geheime Trap",

    image:
    "assests/locatie3.jpg",

    code:
    "MIJTER",

    hint:
    "Volg de trap omhoog.",

    story: `
De gouden hoefafdrukken lopen verder omhoog.

Misschien wacht daar een nieuwe aanwijzing.
`,

    successText: `
Amerigo heeft weer goed geholpen!
`
},

{
    id: 4,

    title:
    "🎹 De Magische Piano",

    image:
    "assests/locatie4.jpg",

    code:
    "MARSEPEIN",

    hint:
    "Muziek wijst vaak de juiste weg.",

    story: `
Plotseling klinkt een zacht Sinterklaasliedje.

Zou deze piano weten waar de verdwenen zak is?
`,

    successText: `
Geweldig!
Nog één stap te gaan.
`
},

{
    id: 5,

    title:
    "🐴 De Stal van Amerigo",

    image:
    "assests/locatie5.jpg",

    code:
    "AMERIGO",

    hint:
    "Zoek waar Amerigo vroeger zijn rustplaats had.",

    story: `
Jullie zijn er bijna!

Amerigo bewaakt hier het laatste geheim.

Kunnen jullie de juiste code vinden?
`,

    successText: `
De verdwenen zak is gevonden!
`
}

];

/* ==========================
   SCHATKAART POSITIES
========================== */

const MAP_POINTS = [

{
x: 29,
y: 27
},

{
x: 45,
y: 31
},

{
x: 61,
y: 36
},

{
x: 63,
y: 62
},

{
x: 83,
y: 72
}

];

/* ==========================
   GELUIDSBESTANDEN
========================== */

const AUDIO = {

    success:
    "assests/success.mp3",

    fail:
    "assests/fail.mp3",

    horse:
    "assests/horse.mp3",

    fireworks:
    "assests/fireworks.mp3",

    background:
    "assests/music.mp3"

};

/* ==========================
   SCHATBELONINGEN
========================== */

const TREASURE_REWARDS = [

"🎁 Cadeautjes",
"🍫 Chocoladeletter",
"🍬 Snoepgoed",
"🥕 Wortels voor Amerigo",
"🎄 Verrassing van Sinterklaas"

];

/* ==========================
   CACHE BESTANDEN
========================== */

const CACHE_FILES = [

"index.html",
"style.css",
"app.js",
"config.js",
"manifest.json",

"assests/icon-512.png",
"assests/schatkaart.png",
"assests/huilende-piet.jpg",
"assests/icon-192.png",
"assests/locatie1.jpg",
"assests/locatie2.jpg",
"assests/locatie3.jpg",
"assests/locatie4.jpg",
"assests/locatie5.jpg"

];

/* ==========================
   DEBUG OPTIES
========================== */

const DEBUG = {

    enabled: false,

    unlockEverything: false,

    skipLevels: false

};
