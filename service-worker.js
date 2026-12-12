const CACHE_NAME = "sosank-app-v1";
const ASSETS_TO_CACHE = [
  "index.html",
  "signup.html",
  "signin.html",
  "workers.html",
  "manifest.json"
];

// অ্যাপ ইনস্টল হওয়ার সময় ফাইলগুলো ক্যাশ করা
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// নেটওয়ার্ক থেকে ফাইল লোড করা
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
