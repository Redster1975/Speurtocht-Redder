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

caches
.match(event.request)

.then(response => {

if(response){

return response;

}

return fetch(
event.request
)

.then(networkResponse => {

if(
event.request.method ===
"GET"
){

const copy =
networkResponse.clone();

caches
.open(CACHE_NAME)

.then(cache => {

if(
event.request.method === "GET" &&
networkResponse.status === 200
){

cache.put(
event.request,
networkResponse.clone()
);

}
   
});

}

return networkResponse;

})

.catch(() => {

return caches.match(
"./index.html"
);

});

})

);

}
);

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
