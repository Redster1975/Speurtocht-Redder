/* =====================================
   DE VERDWENEN ZAK VAN SINTERKLAAS
   SERVICE WORKER
===================================== */

const CACHE_NAME =
"sinterklaas-speurtocht-v2";

const FILES_TO_CACHE = [

"./",
"./index.html",
"./style.css",
"./app.js",
"./config.js",
"./manifest.json",

"./assests/schatkaart.png",
"./assests/huilende-piet.jpg",

"./assests/locatie1.jpg",
"./assests/locatie2.jpg",
"./assests/locatie3.jpg",
"./assests/locatie4.jpg",
"./assests/locatie5.jpg"

];

/* ==========================
   INSTALL
========================== */

self.addEventListener(
"install",
event => {

event.waitUntil(

caches
.open(CACHE_NAME)

.then(cache => {

return cache.addAll(
FILES_TO_CACHE
);

})

);

self.skipWaiting();

}
);

/* ==========================
   ACTIVATE
========================== */

self.addEventListener(
"activate",
event => {

event.waitUntil(

caches.keys()

.then(keys =>

Promise.all(

keys.map(key => {

if(
key !== CACHE_NAME
){

return caches.delete(
key
);

}

})

)

)

);

self.clients.claim();

}
);

/* ==========================
   FETCH
========================== */

self.addEventListener(
"fetch",
event => {

event.respondWith(

caches.match(
event.request
)

.then(cached => {

if(cached){
return cached;
}

return fetch(
event.request
)

.then(response => {

/* alleen succesvolle requests opslaan */

if(
response &&
response.status === 200 &&
response.type === "basic"
){

const responseToCache =
response.clone();

caches.open(
CACHE_NAME
)

.then(cache => {

cache.put(
event.request,
responseToCache
);

});

}

/* originele response teruggeven */

return response;

});

})

);

});

/* ==========================
   UPDATE
========================== */

self.addEventListener(
"message",
event => {

if(

event.data &&
event.data.type ===
"SKIP_WAITING"

){

self.skipWaiting();

}

}
);
