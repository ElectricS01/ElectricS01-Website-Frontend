<template>
  <modal :is-active="modalOpen" @close="modalOpen = false">
    <div class="settings-modal">
      <p class="settings-text">Submit feedback</p>
      <input
        ref="feedback"
        v-model="feedbackText"
        placeholder="Feedback"
        class="settings-input"
        autocomplete="off"
        @keydown.enter="submitFeedback"
      />
      <div class="settings-button-container">
        <button @click="submitFeedback">Enter</button>
      </div>
      <p class="message-text-medium-gray">
        Your user identification number is recorded for reference
      </p>
    </div>
  </modal>
  <div class="container">
    <div class="grid-menu">
      <div class="settings-menu">
        <div class="settings-sidebar scroll-bar">
          <div @click="changePage('account')">
            <icons size="24" icon="user" />
            Account
          </div>
          <div @click="changePage('privacy')">
            <icons size="24" icon="privacy-lock" />
            Privacy
          </div>
          <div @click="changePage('security')">
            <icons size="24" icon="lock" />
            Security
          </div>
          <div @click="changePage('connections')">
            <icons size="24" icon="connections" />
            Connections
          </div>
          <div @click="changePage('notifications')">
            <icons size="24" icon="notifications" />
            Notifications
          </div>
          <div @click="changePage('appearance')">
            <icons size="24" icon="image" />
            Appearance
          </div>
          <div @click="changePage('profile')">
            <icons size="24" icon="user" />
            Profile
          </div>
          <div v-if="store.userData.admin" @click="changePage('admin')">
            <icons size="24" icon="user" />
            Admin
          </div>
          <div @click="changePage('about')">
            <icons size="24" icon="about" />
            About
          </div>
          <div @click="changePage('changelog')">
            <icons size="24" icon="changelog" />
            Changelog
          </div>
          <div @click="showFeedback">
            <icons size="24" icon="feedback" />
            Feedback?
          </div>
        </div>
        <div class="settings-page scroll-bar-dark">
          <account v-if="page === 'account'"></account>
          <privacy v-else-if="page === 'privacy'" />
          <security v-else-if="page === 'security'" />
          <connections v-else-if="page === 'connections'" />
          <notifications v-else-if="page === 'notifications'" />
          <appearance v-else-if="page === 'appearance'" />
          <profile v-else-if="page === 'profile'" />
          <about v-else-if="page === 'about'" />
          <changelog v-else-if="page === 'changelog'" />
          <admin v-else-if="page === 'admin'" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Changelog from "@/components/account/Changelog.vue"
import Modal from "@/components/core/Modal.vue"
import About from "@/components/account/About.vue"
import Appearance from "@/components/account/Appearance.vue"
import Admin from "@/components/account/Admin.vue"
import Account from "@/components/account/Account.vue"
import Privacy from "@/components/account/Privacy.vue"
import Security from "@/components/account/Security.vue"
import Connections from "@/components/account/Connections.vue"
import Notifications from "@/components/account/Notifications.vue"
import Profile from "@/components/account/Profile.vue"
import Icons from "@/components/core/Icons.vue"

import { useDataStore } from "@/store"
import axios from "axios"
import { useRoute, useRouter } from "vue-router"
import { nextTick, ref, useTemplateRef, watch } from "vue"

const store = useDataStore()
const route = useRoute()
const router = useRouter()

const pages = [
  "account",
  "privacy",
  "security",
  "connections",
  "notifications",
  "appearance",
  "profile",
  "about",
  "changelog",
  "admin"
]

const feedbackRef = useTemplateRef("feedback")

const modalOpen = ref(false)

let page = "account"
let feedbackText = ""

if (typeof route.params.id === "string" && pages.includes(route.params.id)) {
  page = route.params.id
} else {
  if (route.params.id === "feedback") {
    modalOpen.value = true
  }
  router.push("/account/account")
}

const changePage = (newPage: string) => {
  if (pages.includes(page)) {
    page = newPage
    router.push(`/account/${newPage}`)
  } else {
    page = "account"
    router.push("/account/account")
  }
}

const showFeedback = () => {
  modalOpen.value = true
  editFocus()
}

const submitFeedback = () => {
  axios
    .post("/api/feedback", {
      feedback: feedbackText
    })
    .catch((e) => {
      store.handleAxiosError(e)
    })
  modalOpen.value = false
  feedbackText = ""
}

const editFocus = async () => {
  await nextTick()
  feedbackRef.value?.focus()
}

watch(
  () => route.params.id,
  (id) => {
    if (typeof id === "string") changePage(id)
  }
)
</script>
