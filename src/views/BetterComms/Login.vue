<template>
  <div class="container">
    <div class="grid-menu">
      <div class="chat-menu">
        <template v-if="decryptingPrivateKey">
          <p class="message-text-large">
            Your private key is unavailable on this device, would you like to
            decrypt and save it to this device?
          </p>
          <div class="text-small">
            <label class="text-small" for="password">Password</label>
          </div>
          <input
            id="password"
            v-model="privateKeyPassword"
            placeholder="Password"
            class="modal-input"
            type="password"
            @keydown.enter="submitPrivateKey"
          />
          <button @click="submitPrivateKey">Decrypt</button>
          <button @click="skipPrivateKey">Skip</button>
        </template>
        <template v-else>
          <p class="message-text-large">Login to BetterComms</p>
          <div class="text-small">
            <label class="text-small" for="username">Username</label>
          </div>
          <input
            id="username"
            v-model="username"
            placeholder="Username"
            class="modal-input"
            autocomplete="username webauthn"
            autofocus
            @keydown.enter="submit"
          />
          <div class="text-small">
            <label for="password">Password</label>
          </div>
          <input
            id="password"
            v-model="password"
            placeholder="Password"
            class="modal-input"
            type="password"
            @keydown.enter="submit"
          />
          <div class="text-small">
            <label for="password">2FA Code</label>
          </div>
          <input
            id="totp"
            v-model="totp"
            placeholder="2FA Code"
            class="modal-input"
            type="token"
            inputmode="numeric"
            pattern="[0-9]*"
            autocomplete="one-time-code"
            @keydown.enter="submit"
          />
          <div style="display: flex; justify-content: space-between">
            <div class="text-small">
              <router-link class="text-small" to="/reset">
                Forgot Password?
              </router-link>
            </div>
            <div class="text-small">
              <router-link class="text-small" to="/register">
                Register?
              </router-link>
            </div>
          </div>
          <button @click="submit">Enter</button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDataStore } from "@/store"
import axios from "axios"
import { useRoute, useRouter } from "vue-router"
import {
  startAuthentication,
  WebAuthnAbortService
} from "@simplewebauthn/browser"
import { onMounted, onUnmounted, ref } from "vue"
import { decryptPrivateKey, importPublicKey } from "@/helpers/encryption"
import { loadPrivateKey, savePrivateKey } from "@/helpers/indexedDb"
import { LoginData } from "@/types/user"

const store = useDataStore()
const route = useRoute()
const router = useRouter()

const decryptingPrivateKey = ref<LoginData | null>(null)

let username = ""
let password = ""
let totp = ""
let privateKeyPassword = ""
let creating = false

const handleLoginSuccess = async (
  data: LoginData,
  privateKey: CryptoKey | undefined
) => {
  localStorage.setItem("token", data.token)
  store.openWebSocket()
  Object.assign(axios.defaults, {
    headers: { Authorization: data.token }
  })
  store.userData = store.handleUser(data)

  store.userData.publicKey = await importPublicKey(data.publicKey)
  if (privateKey) store.userData.privateKey = privateKey

  const { redirect } = route.query

  router.push(typeof redirect === "string" ? redirect : "/chat")
}

const tryDecryptPrivateKey = async (
  encryptedPrivateKey: string,
  password: string,
  userId: number
) => {
  try {
    const privateKey = await decryptPrivateKey(encryptedPrivateKey, password)
    await savePrivateKey(privateKey, userId)
    return privateKey
  } catch {
    return undefined
  }
}

const submit = () => {
  store.errorFalse()
  axios
    .post<LoginData>("/api/login", {
      password: password.trim(),
      token: totp,
      userAgent: navigator.userAgent,
      username: username.toLowerCase().trim()
    })
    .then(async (res) => {
      let privateKey = await loadPrivateKey(res.data.id)
      if (!privateKey && res.data.savePrivateKey && res.data.privateKey) {
        privateKey = await tryDecryptPrivateKey(
          res.data.privateKey,
          password.trim(),
          res.data.id
        )
      }
      await handleLoginSuccess(res.data, privateKey)
    })
    .catch((e) => {
      store.handleAxiosError(e)
    })
}

axios.get("/api/passkey-challenge").then((challengeResponse) => {
  startAuthentication({
    optionsJSON: challengeResponse.data.options,
    useBrowserAutofill: true
  }).then((result) => {
    axios
      .post<LoginData>("/api/verify-passkey", {
        ...result,
        challengeId: challengeResponse.data.challengeId,
        userAgent: navigator.userAgent
      })
      .then(async (res) => {
        if (res.data.id) {
          const privateKey = await loadPrivateKey(res.data.id)
          if (!privateKey && res.data.savePrivateKey && res.data.privateKey) {
            decryptingPrivateKey.value = res.data
            return
          }
          await handleLoginSuccess(res.data, privateKey)
        }
      })
  })
})

const submitPrivateKey = async () => {
  if (!decryptingPrivateKey.value || creating) return
  creating = true

  const privateKey = await tryDecryptPrivateKey(
    decryptingPrivateKey.value.privateKey,
    privateKeyPassword.trim(),
    decryptingPrivateKey.value.id
  )

  if (!privateKey) {
    creating = false
    store.handleError("Your password is incorrect")
    return
  }

  await handleLoginSuccess(decryptingPrivateKey.value, privateKey)
}

const skipPrivateKey = async () => {
  if (!decryptingPrivateKey.value || creating) return
  await handleLoginSuccess(decryptingPrivateKey.value, undefined)
}

onMounted(() => {
  const usernameInput = document.getElementById("username")
  usernameInput?.focus()
})

onUnmounted(() => {
  WebAuthnAbortService.cancelCeremony()
})
</script>
