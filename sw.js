self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};

  event.waitUntil(
    self.registration.showNotification(
      data.title || "NEXTSTEP 🚀",
      {
        body: data.body || "Zeit für deinen nächsten Schritt!",
        icon: "./icon.png"
      }
    )
  );
});
