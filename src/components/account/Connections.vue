<template>
  <modal :is-active="deleteAppTokenOpen" @close="deleteAppTokenOpen = false">
    <div class="settings-modal">
      <p class="settings-text">Delete {{ appTokenToDelete?.name }}</p>
      <div class="text-small">
        <label for="password">Password</label>
      </div>
      <input
        id="password"
        ref="delete-password"
        v-model="password"
        placeholder="Password"
        class="modal-input"
        autocomplete="off"
        type="password"
        @keydown.enter="deleteAppToken"
      />
      <div class="settings-button-container">
        <button @click="deleteAppTokenOpen = false">Cancel</button>
        <button class="button-red" @click="deleteAppToken">Delete</button>
      </div>
    </div>
  </modal>

  <modal :is-active="copyAppTokenOpen" @close="copyAppTokenOpen = false">
    <div class="settings-modal">
      <p class="settings-text">Copy {{ appTokenToCopy?.name }}</p>
      <p class="message-text-medium-gray" style="margin-bottom: 10px">
        This will copy the app token to your clipboard`
      </p>
      <div class="text-small">
        <label for="password">Password</label>
      </div>
      <input
        id="password"
        ref="copy-password"
        v-model="password"
        placeholder="Password"
        class="modal-input"
        autocomplete="off"
        type="password"
        @keydown.enter="copyAppToken"
      />
      <div class="settings-button-container">
        <button @click="copyAppTokenOpen = false">Cancel</button>
        <button class="button-red" @click="copyAppToken">Copy</button>
      </div>
    </div>
  </modal>

  <modal :is-active="createAppTokenOpen" @close="createAppTokenOpen = false">
    <div class="settings-modal">
      <p class="settings-text">Create AppToken</p>
      <div class="text-small">
        <label for="name">Name</label>
      </div>
      <input
        id="name"
        ref="name"
        v-model="name"
        placeholder="Name"
        class="modal-input"
        autocomplete="off"
        @keydown.enter="createAppToken"
      />
      <div class="settings-button-container">
        <button @click="createAppTokenOpen = false">Cancel</button>
        <button class="button-red" @click="createAppToken">Create</button>
      </div>
    </div>
  </modal>

  <h2 class="settings-text">Connections</h2>
  Add or remove connected applications
  <div class="settings-spacer" />

  AppTokens
  <div class="settings-button" @click="showCreateAppToken">
    Create App Token
  </div>
  <div class="message-text-small">
    App tokens allow you to connect other applications to ElectricS01.com
  </div>

  <div class="grid-sessions">
    <div
      v-for="appToken in appTokens"
      :key="appToken.id"
      class="grid-sessions-item"
    >
      {{ appToken.name }}
      <p class="message-text-small">
        Added: {{ dayjsLong(appToken.createdAt) }} -
        {{ dayjsSince(appToken.createdAt) }}
      </p>
      <p class="bottom-text-small">ID: {{ appToken.id }}</p>
      <div class="button-container">
        <div class="settings-button" @click="showCopyAppToken(appToken)">
          Copy
        </div>
        <div class="settings-button-red" @click="showDeleteAppToken(appToken)">
          Delete
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Modal from "@/components/core/Modal.vue"
import { dayjsLong, dayjsSince } from "@/helpers/dates"
import { useDataStore } from "@/store"
import { AppToken } from "@/types/appToken"
import axios from "axios"
import { nextTick, ref, useTemplateRef } from "vue"

const store = useDataStore()

const deletePasswordInputRef = useTemplateRef("delete-password")
const copyPasswordInputRef = useTemplateRef("copy-password")
const nameInputRef = useTemplateRef("name")

const appTokens = ref<AppToken[]>([])

const createAppTokenOpen = ref(false)
const copyAppTokenOpen = ref(false)
const deleteAppTokenOpen = ref(false)

const appTokenToDelete = ref<AppToken>()
const appTokenToCopy = ref<AppToken>()
const password = ref("")
const name = ref("")

const showCreateAppToken = async () => {
  createAppTokenOpen.value = true
  password.value = ""

  await nextTick()
  nameInputRef.value?.focus()
}

const showCopyAppToken = async (appToken: AppToken) => {
  copyAppTokenOpen.value = true
  appTokenToCopy.value = appToken
  password.value = ""

  await nextTick()
  copyPasswordInputRef.value?.focus()
}
const showDeleteAppToken = async (appToken: AppToken) => {
  deleteAppTokenOpen.value = true
  appTokenToDelete.value = appToken
  password.value = ""

  await nextTick()
  deletePasswordInputRef.value?.focus()
}

const deleteAppToken = async () => {
  try {
    await axios.delete(`/api/tokens/${appTokenToDelete.value?.id}`, {
      data: {
        password: password.value
      }
    })
    deleteAppTokenOpen.value = false
    password.value = ""
    appTokens.value = appTokens.value.filter(
      (s) => s.id !== appTokenToDelete.value?.id
    )
    appTokenToDelete.value = undefined
  } catch (e) {
    store.handleAxiosError(e)
  }
}

const copyAppToken = async () => {
  try {
    const res = await axios.post(`/api/tokens/${appTokenToCopy.value?.id}`, {
      password: password.value
    })
    copyAppTokenOpen.value = false
    password.value = ""
    navigator.clipboard.writeText(res.data.token)
    appTokenToCopy.value = undefined
  } catch (e) {
    store.handleAxiosError(e)
  }
}

const createAppToken = async () => {
  try {
    const res = await axios.post(`/api/tokens/create`, {
      name: name.value
    })
    createAppTokenOpen.value = false
    name.value = ""
    navigator.clipboard.writeText(res.data.token)
    appTokens.value.push(res.data)
  } catch (e) {
    store.handleAxiosError(e)
  }
}

const getAppTokens = async () => {
  if (!localStorage.getItem("token")) return

  try {
    const res = await axios.get("/api/tokens")

    appTokens.value = res.data
  } catch (e) {
    store.handleAxiosError(e)
  }
}

getAppTokens()
</script>
