<template>
  <h2 class="settings-text">Notifications</h2>
  Change your notification settings
  <template v-if="notificationsDenied">
    <div class="settings-spacer" />
    <p style="color: var(--red)">
      Notifications are disabled for this website. Please enable them in your
      browser settings.
    </p>
  </template>
  <div class="settings-spacer" />
  All notifications for this device:
  {{ hasExistingSubscription ? "Enabled" : "Disabled" }}
  <div
    v-if="hasExistingSubscription"
    class="settings-button"
    @click="disableNotifications()"
  >
    Disable Notifications
  </div>
  <div v-else class="settings-button" @click="enableNotifications()">
    Enable Notifications
  </div>
  <div class="settings-spacer" />
  Direct Message Notifications
  <toggle
    :value="store.userData.dmNotifications"
    @switch="toggleProp('dmNotifications')"
  />
  <div class="settings-spacer" />
  Group Notifications
  <toggle
    :value="store.userData.groupNotifications"
    @switch="toggleProp('groupNotifications')"
  />
  <div class="settings-spacer" />
  Global Notifications
  <toggle
    :value="store.userData.globalNotifications"
    @switch="toggleProp('globalNotifications')"
  />
</template>

<script setup lang="ts">
import { toggleProp } from "@/helpers/settings"
import Toggle from "../core/Toggle.vue"

import { useDataStore } from "@/store"
import axios from "axios"
import { onMounted, ref } from "vue"

const VAPID_PUBLIC_KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY

const store = useDataStore()

const notificationsDenied = ref(false)
const hasExistingSubscription = ref(false)

const enableNotifications = async () => {
  const padding = "=".repeat((4 - (VAPID_PUBLIC_KEY.length % 4)) % 4)
  const base64String = (VAPID_PUBLIC_KEY + padding)
    .replace(/-/g, "+")
    .replace(/_/g, "/")

  const key = Uint8Array.from(atob(base64String), (char) => char.charCodeAt(0))

  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    store.handleError("Notifications are not supported in this browser")
    return
  }

  const permission = await Notification.requestPermission()

  if (permission !== "granted") {
    store.handleError("Notification permission denied")
    notificationsDenied.value = true
    return
  }

  const registration = await navigator.serviceWorker.ready

  let subscription
  try {
    subscription = await registration.pushManager.subscribe({
      applicationServerKey: key,
      userVisibleOnly: true
    })
  } catch (e) {
    store.handleAxiosError(e)
    console.error(e)
    return
  }

  try {
    await axios.post("/api/notifications/subscribe", {
      ...subscription.toJSON()
    })
  } catch (e) {
    store.handleAxiosError(e)
  }

  hasExistingSubscription.value = true
}

const disableNotifications = async () => {
  const registration = await navigator.serviceWorker.ready
  const subscription = await registration.pushManager.getSubscription()

  if (subscription) {
    await subscription.unsubscribe()

    try {
      await axios.post("/api/notifications/unsubscribe", {
        ...subscription.toJSON()
      })
    } catch (e) {
      store.handleAxiosError(e)
    }
  }

  hasExistingSubscription.value = false
}

onMounted(async () => {
  notificationsDenied.value = Notification.permission === "denied"

  const registration = await navigator.serviceWorker.ready
  hasExistingSubscription.value =
    !!(await registration.pushManager.getSubscription())
})
</script>
