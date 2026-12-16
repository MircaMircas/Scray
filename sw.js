let uploadedProject = null;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "LOAD_SB") {
    uploadedProject = e.data.bytes;
    e.ports[0].postMessage({ ok: true });
  }
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.pathname.endsWith("/virtual-project.sb") && uploadedProject) {
    e.respondWith(
      new Response(uploadedProject, {
        status: 200,
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Length": String(uploadedProject.byteLength),
        },
      })
    );
  }
});
