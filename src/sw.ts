import { precacheAndRoute } from "workbox-precaching"

declare let self: ServiceWorkerGlobalScope

precacheAndRoute(self.__WB_MANIFEST)

self.addEventListener("push", (event) => {
  if (!event.data) return

  const data = event.data.json()

  event.waitUntil(
    self.registration.showNotification(data.title ?? "BetterComms", {
      badge: "/icons/favicon.png",
      body: data.body ?? "",
      data: {
        url: data.url ?? "/"
      },
      icon: "/icons/favicon.png"
    })
  )
})

self.addEventListener("notificationclick", (event) => {
  event.notification.close()

  const url = event.notification.data?.url ?? "/"

  event.waitUntil(
    self.clients
      .matchAll({
        includeUncontrolled: true,
        type: "window"
      })
      .then((clients) => {
        const existing = clients.find(
          (client) => new URL(client.url).origin === self.location.origin
        )

        if (existing) {
          return existing.navigate(url).then(() => existing.focus())
        }

        return self.clients.openWindow(url)
      })
  )
})
