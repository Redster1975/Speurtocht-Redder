/* =====================================
   DE VERDWENEN ZAK VAN SINTERKLAAS
   PREMIUM EDITION v2.0
===================================== */

/* ==========================
   GAME STATE
========================== */

let currentLocation = 0;
let attemptsLeft = GAME_CONFIG.maxAttempts;

let starInterval = null;
let fireworkInterval = null;
let confettiPieces = [];

/* ==========================
   DOM ELEMENTEN
========================== */

const introScreen =
document.getElementById(
"introScreen"
);

const mapScreen =
document.getElementById(
"mapScreen"
);

const finalScreen =
document.getElementById(
"finalScreen"
);

const locationModal =
document.getElementById(
"locationModal"
);

const successModal =
document.getElementById(
"successModal"
);

const errorModal =
document.getElementById(
"errorModal"
);

const treasureContent =
document.getElementById(
"treasureContent"
);

const startBtn =
document.getElementById(
"startBtn"
);

const submitCode =
document.getElementById(
"submitCode"
);

const continueBtn =
document.getElementById(
"continueBtn"
);

const closeError =
document.getElementById(
"closeError"
);

const resetBtn =
document.getElementById(
"resetBtn"
);

const openTreasure =
document.getElementById(
"openTreasure"
);

const codeInput =
document.getElementById(
"codeInput"
);

/* ==========================
   AUDIO
========================== */

const backgroundMusic =
document.getElementById(
"backgroundMusic"
);

const successSound =
document.getElementById(
"successSound"
);

const failSound =
document.getElementById(
"failSound"
);

const horseSound =
document.getElementById(
"horseSound"
);

const fireworkSound =
document.getElementById(
"fireworkSound"
);

/* ==========================
   INITIALISATIE
========================== */

window.addEventListener(
"load",
initGame
);

function initGame(){

loadAudio();

loadProgress();

setupButtons();

createStarsCanvas();

updateCrosses();

drawRoute();

registerServiceWorker();

}

/* ==========================
   AUDIO LADEN
========================== */

function loadAudio(){

if(backgroundMusic){

backgroundMusic.src =
AUDIO.background;

backgroundMusic.volume =
0.3;

}
if(successSound){

successSound.src =
AUDIO.success;

}

if(failSound){

failSound.src =
AUDIO.fail;

}

if(horseSound){

horseSound.src =
AUDIO.horse;

}

if(fireworkSound){

fireworkSound.src =
AUDIO.fireworks;

}

}

/* ==========================
   BUTTON EVENTS
========================== */

function setupButtons(){

startBtn?.addEventListener(
"click",
startAdventure
);

submitCode?.addEventListener(
"click",
checkCode
);

continueBtn?.addEventListener(
"click",
continueAdventure
);

closeError?.addEventListener(
"click",
closeErrorScreen
);

resetBtn?.addEventListener(
"click",
resetGame
);

openTreasure?.addEventListener(
"click",
openTreasureChest
);

}

/* ==========================
   SPEL STARTEN
========================== */

function startAdventure(){

if(backgroundMusic){

backgroundMusic.play()
.catch(()=>{});

}

introScreen.classList.add(
"hidden"
);

mapScreen.classList.remove(
"hidden"
);

openLocation(
currentLocation
);

}

/* ==========================
   LOCATIE OPENEN
========================== */

function openLocation(index){

const location =
LOCATIONS[index];

if(!location){
return;
}

document.getElementById(
"locationTitle"
).innerText =
location.title;

document.getElementById(
"locationImage"
).src =
location.image;

document.getElementById(
"locationStory"
).innerText =
location.story;

document.getElementById(
"remainingAttempts"
).innerText =
`Nog ${attemptsLeft} pogingen`;

codeInput.value = "";

locationModal.classList.remove(
"hidden"
);

}
/* ==========================
   CODE CONTROLEREN
========================== */

function checkCode(){

const enteredCode =
codeInput.value
.trim()
.toUpperCase();

const expectedCode =
LOCATIONS[currentLocation]
.code
.trim()
.toUpperCase();

if(
enteredCode ===
expectedCode
){

handleSuccess();

}else{

handleFail();

}

}

/* ==========================
   GOED ANTWOORD
========================== */

function handleSuccess(){

locationModal.classList.add(
"hidden"
);

if(successSound){

successSound.currentTime = 0;

successSound.play()
.catch(()=>{});

}

/* Eerst locatie verhogen */

currentLocation++;

/* Daarna route tekenen */

drawRoute();

saveProgress();

updateCrosses();

/* Paard animatie */

if(
GAME_CONFIG.enableHorseAnimation
){

runHorseAnimation();

}

successModal.classList.remove(
"hidden"
);

}

/* ==========================
   VERDER
========================== */

function continueAdventure(){

successModal.classList.add(
"hidden"
);

attemptsLeft =
GAME_CONFIG.maxAttempts;

if(
currentLocation >=
LOCATIONS.length
){

launchFinale();

return;

}

openLocation(
currentLocation
);

}

/* ==========================
   FOUT ANTWOORD
========================== */

function handleFail(){

attemptsLeft--;

const location =
LOCATIONS[currentLocation];

if(attemptsLeft > 0){

document.getElementById(
"errorText"
).innerText =
`Verkeerde code.
Nog ${attemptsLeft} pogingen.`;

}else{

document.getElementById(
"errorText"
).innerText =
"Kijk nog eens goed rond en probeer het opnieuw.";

}

document.getElementById(
"hintText"
).innerText =
`Hint: ${location.hint}`;

if(failSound){

failSound.currentTime = 0;

failSound.play()
.catch(()=>{});

}

errorModal.classList.remove(
"hidden"
);

if(attemptsLeft <= 0){

attemptsLeft =
GAME_CONFIG.maxAttempts;

}

}

/* ==========================
   FOUTVENSTER SLUITEN
========================== */

function closeErrorScreen(){

errorModal.classList.add(
"hidden"
);

document.getElementById(
"remainingAttempts"
).innerText =
`Nog ${attemptsLeft} pogingen`;

}

/* ==========================
   OPSLAAN
========================== */

function saveProgress(){

if(
!GAME_CONFIG.enableAutoSave
){
return;
}

const saveData = {

currentLocation:
currentLocation,

savedAt:
Date.now()

};

localStorage.setItem(

GAME_CONFIG.saveKey,

JSON.stringify(
saveData
)

);

}

/* ==========================
   LADEN
========================== */

function loadProgress(){

const saveData =
localStorage.getItem(
GAME_CONFIG.saveKey
);

if(!saveData){
return;
}

try{

const parsed =
JSON.parse(
saveData
);

currentLocation =
parsed.currentLocation || 0;

}
catch(error){

console.error(
"Savegame beschadigd",
error
);

currentLocation = 0;

}

}

/* ==========================
   RESET SPEL
========================== */

function resetGame(){

const confirmed =
confirm(
"Weet je zeker dat je opnieuw wilt beginnen?"
);

if(!confirmed){
return;
}

localStorage.removeItem(
GAME_CONFIG.saveKey
);

currentLocation = 0;

attemptsLeft =
GAME_CONFIG.maxAttempts;

location.reload();

}

/* ==========================
   KRUISEN UPDATEN
========================== */

function updateCrosses(){

for(
let i = 1;
i <= LOCATIONS.length;
i++
){

const cross =
document.getElementById(
`cross${i}`
);

if(!cross){
continue;
}

/*
BELANGRIJKE FIX:
locked verwijderen
*/

cross.classList.remove(
"active",
"completed",
"locked"
);

if(
i < currentLocation + 1
){

cross.classList.add(
"completed"
);

}else{

cross.classList.add(
"locked"
);

}

const label =
cross.querySelector(
"span"
);

if(label){

label.style.display =
"none";

}

}

const activeCross =
document.getElementById(
`cross${currentLocation + 1}`
);

if(activeCross){

activeCross.classList.remove(
"locked"
);

activeCross.classList.add(
"active"
);

const label =
activeCross.querySelector(
"span"
);

if(label){

label.style.display =
"block";

}

}

}
/* ==========================
   ROUTE TEKENEN
========================== */

function drawRoute(){

const route =
document.getElementById(
"routePath"
);

const map =
document.getElementById(
"treasureMap"
);

if(
!route ||
!map
){
return;
}

const width =
map.clientWidth;

const height =
map.clientHeight;

let path = "";

for(
let i = 0;
i < currentLocation;
i++
){

const point =
MAP_POINTS[i];

const x =
(width * point.x) / 100;

const y =
(height * point.y) / 100;

if(i === 0){

path +=
`M ${x} ${y}`;

}else{

path +=
` L ${x} ${y}`;

}

}

route.setAttribute(
"d",
path
);

try{

const length =
route.getTotalLength();

route.style.strokeDasharray =
length;

route.style.strokeDashoffset =
length;

setTimeout(()=>{

route.style.strokeDashoffset =
0;

},100);

}
catch(error){

console.error(
"Route fout:",
error
);

}

}

/* ==========================
   PAARD ANIMATIE
========================== */

function runHorseAnimation(){

if(horseSound){

horseSound.currentTime = 0;

horseSound.play()
.catch(()=>{});

}

const horse =
document.createElement(
"div"
);

horse.innerHTML =
"🐴";

horse.style.position =
"fixed";

horse.style.left =
"-120px";

horse.style.bottom =
"80px";

horse.style.fontSize =
"90px";

horse.style.zIndex =
"9999";

horse.style.pointerEvents =
"none";

document.body.appendChild(
horse
);

horse.animate(

[
{
left:"-120px"
},
{
left:"110%"
}
],

{
duration:3000,
easing:"linear"
}

);

setTimeout(()=>{

horse.remove();

},3000);

}

/* ==========================
   STERRENSTOF
========================== */

function createStarsCanvas(){

if(
!GAME_CONFIG.enableStars
){
return;
}

createFloatingStars();

}

function createFloatingStars(){

if(starInterval){

clearInterval(
starInterval
);

}

starInterval =
setInterval(()=>{

const star =
document.createElement(
"div"
);

star.className =
"star-particle";

star.style.left =
(Math.random() * 100)
+ "vw";

star.style.animationDuration =
(6 + Math.random() * 4)
+ "s";

document.body.appendChild(
star
);

setTimeout(()=>{

star.remove();

},10000);

},
GAME_CONFIG.starSpawnRate
);

}

/* ==========================
   CONFETTI ENGINE
========================== */

function launchConfetti(){

if(
!GAME_CONFIG.enableConfetti
){
return;
}

const canvas =
document.getElementById(
"confettiCanvas"
);

if(!canvas){
return;
}

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

confettiPieces = [];

for(
let i = 0;
i < GAME_CONFIG.confettiAmount;
i++
){

confettiPieces.push({

x:
Math.random() *
canvas.width,

y:
Math.random() *
canvas.height,

size:
Math.random() * 8 + 4,

speed:
Math.random() * 4 + 2,

rotation:
Math.random() * 360,

color:
`hsl(
${Math.random()*360},
100%,
60%
)`

});

}

function animateConfetti(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

confettiPieces.forEach(

piece => {

ctx.save();

ctx.translate(
piece.x,
piece.y
);

ctx.rotate(
piece.rotation *
Math.PI /
180
);

ctx.fillStyle =
piece.color;

ctx.fillRect(

-piece.size/2,
-piece.size/2,

piece.size,
piece.size

);

ctx.restore();

piece.y +=
piece.speed;

piece.rotation +=
3;

if(
piece.y >
canvas.height + 20
){

piece.y = -20;

piece.x =
Math.random() *
canvas.width;

}

}

);

requestAnimationFrame(
animateConfetti
);

}

animateConfetti();

}
/* ==========================
   VUURWERK ENGINE
========================== */

function createFirework(){

const fireworksLayer =
document.getElementById(
"fireworksLayer"
);

if(!fireworksLayer){
return;
}

for(
let i = 0;
i < 40;
i++
){

const particle =
document.createElement(
"div"
);

particle.className =
"firework";

const centerX =
Math.random() *
window.innerWidth;

const centerY =
Math.random() *
(window.innerHeight * 0.6);

particle.style.left =
centerX + "px";

particle.style.top =
centerY + "px";

fireworksLayer.appendChild(
particle
);

const angle =
Math.random() *
Math.PI * 2;

const distance =
50 +
Math.random() * 180;

particle.animate(

[
{
transform:
"translate(0,0) scale(1)",
opacity:1
},

{
transform:
`translate(
${Math.cos(angle)*distance}px,
${Math.sin(angle)*distance}px
)
scale(0.2)`,
opacity:0
}

],

{
duration:1200,
easing:"ease-out"
}

);

setTimeout(()=>{

particle.remove();

},1300);

}

}

/* ==========================
   FINALE
========================== */

function launchFinale(){

mapScreen.classList.add(
"hidden"
);

locationModal.classList.add(
"hidden"
);

successModal.classList.add(
"hidden"
);

errorModal.classList.add(
"hidden"
);

finalScreen.classList.remove(
"hidden"
);

if(
GAME_CONFIG.enableConfetti
){

launchConfetti();

}

if(
GAME_CONFIG.enableFireworks
){

if(fireworkSound){

fireworkSound.currentTime =
0;

fireworkSound.play()
.catch(()=>{});

}

clearInterval(
fireworkInterval
);

fireworkInterval =
setInterval(()=>{

createFirework();

},1500);

setTimeout(()=>{

clearInterval(
fireworkInterval
);

},
GAME_CONFIG.fireworkDuration
);

}

}

/* ==========================
   SCHAT OPENEN
========================== */

function openTreasureChest(){

treasureContent.classList.remove(
"hidden"
);

createFirework();
createFirework();
createFirework();

}

/* ==========================
   RESIZE HANDLER
========================== */

window.addEventListener(
"resize",
handleResize
);

function handleResize(){

const confettiCanvas =
document.getElementById(
"confettiCanvas"
);

if(confettiCanvas){

confettiCanvas.width =
window.innerWidth;

confettiCanvas.height =
window.innerHeight;

}

drawRoute();

}

/* ==========================
   SERVICE WORKER
========================== */

function registerServiceWorker(){

if(
!(
"serviceWorker"
in navigator
)
){
return;
}

navigator.serviceWorker
.register(
"sw.js"
)
.then(()=>{

console.log(
"Service Worker actief"
);

})
.catch(error=>{

console.error(
"Service Worker fout:",
error
);

});

}

/* ==========================
   DEBUG
========================== */

if(
typeof DEBUG !==
"undefined"
){

if(
DEBUG.enabled
){

console.log(
"Debug modus actief"
);

if(
DEBUG.unlockEverything
){

currentLocation =
LOCATIONS.length;

}

}

}

/* ==========================
   GLOBALE FOUTAFHANDELING
========================== */

window.addEventListener(
"error",
(event)=>{

console.error(
"Javascript fout:",
event.error
);

});

window.addEventListener(
"unhandledrejection",
(event)=>{

console.error(
"Promise fout:",
event.reason
);

});
