<template>
  <header>
    <div v-if="navbarShown" id="mobile-navbar" class="navbar">
      <router-link class="main" to="/" @click="mobileNav">
        ElectricS01.com
      </router-link>
      <router-link
        to="/comms"
        :class="{ active: active('/comms') }"
        @click="mobileNav"
      >
        BetterComms
      </router-link>
      <router-link
        to="/tonkgame"
        :class="{ active: active('/tonkgame') }"
        @click="mobileNav"
      >
        TonkGame
      </router-link>
      <router-link
        to="/string-processor"
        :class="{ active: active('/string-processor') }"
        @click="mobileNav"
      >
        String Processor
      </router-link>
      <router-link
        to="/calculator"
        class="hidden"
        :class="{ active: active('/calculator') }"
        @click="mobileNav"
      >
        Calculator
      </router-link>
      <router-link
        to="/tetris"
        :class="{ active: active('/tetris') }"
        @click="mobileNav"
      >
        Tetris
      </router-link>
      <router-link
        to="/collider"
        class="hidden"
        :class="{ active: active('/collider') }"
        @click="mobileNav"
      >
        Collider
      </router-link>
      <router-link
        to="/blog"
        :class="{ active: active('/blog') }"
        @click="mobileNav"
      >
        Blog
      </router-link>
      <a href="https://mapit.electrics01.com">Mapit (Demo)</a>
      <router-link
        v-if="store.userData.id"
        class="right"
        to="/account/account"
        @click="mobileNav"
      >
        Account
      </router-link>
      <div class="icon-mobile" @click="mobileNav">☰</div>
    </div>
    <div v-else :class="backgroundShown ? 'navbar' : 'chat-navbar'">
      <router-link
        class="chat-button"
        :class="{ 'responsive-chat': route.path.startsWith('/chat') }"
        to="/comms"
        title="Go to BetterComms home"
      >
        BetterComms
      </router-link>
      <icons
        v-if="active('/chat')"
        size="28"
        icon="chats"
        class="left chat-icon"
        @click="toggleChatBar"
      >
        <title>Show or hide chats</title>
      </icons>
      <router-link
        v-if="store.userData.id"
        class="right chat-icon"
        to="/account/account"
        title="Settings"
      >
        <icons size="28" icon="settings" />
      </router-link>
      <router-link
        v-else
        class="right chat-button"
        to="/login"
        title="Login to BetterComms"
      >
        Login
      </router-link>
      <router-link
        v-if="store.userData.id"
        class="right chat-icon"
        to="/"
        title="Go to ElectricS01.com home"
      >
        <icons size="28" icon="home" />
      </router-link>
      <router-link
        v-else
        class="right chat-button"
        to="/"
        title="Go to ElectricS01.com home"
      >
        Home
      </router-link>
      <router-link
        v-if="store.userData.id === 1"
        class="right chat-icon"
        to="/uploads"
        title="Uploads"
      >
        <icons size="28" icon="image" />
      </router-link>
      <router-link class="right chat-icon" to="/listens" title="Listens">
        <icons size="28" icon="music" />
      </router-link>
      <icons
        v-if="active('/chat')"
        class="right chat-icon"
        size="28"
        icon="notifications"
        @click="
          ;((store.notifications = !store.notifications),
            (store.search = false),
            (store.pins = false))
        "
      >
        <title>Show notifications</title>
      </icons>
      <icons
        v-if="active('/chat') && !store.showFriends"
        class="right chat-icon"
        size="28"
        icon="users"
        @click="toggleSidebar"
      >
        <title>Show users</title>
      </icons>
      <icons
        v-if="active('/chat') && !store.showFriends"
        class="right chat-icon"
        size="28"
        icon="search"
        @click="
          ;((store.search = !store.search),
            (store.notifications = false),
            (store.pins = false))
        "
      >
        <title>Search this chat</title>
      </icons>
      <icons
        v-if="active('/chat') && !store.showFriends"
        class="right chat-icon"
        size="28"
        icon="pin"
        @click="
          ;((store.pins = !store.pins),
            (store.notifications = false),
            (store.search = false))
        "
      >
        <title>View this chat's pins</title>
      </icons>
    </div>
    <transition>
      <p
        v-if="store.error"
        class="error-banner"
        :style="{ cursor: store.errorLink ? 'pointer' : 'default' }"
        @click="handleErrorClick"
      >
        {{ store.error }}
      </p>
    </transition>
  </header>
  <main :class="isDarkMode === true ? 'dark-mode' : 'light-mode'">
    <div class="background-container">
      <img
        v-if="backgroundShown"
        class="background"
        :style="{ opacity: loaded ? 1 : 0 }"
        alt="background"
        src="/src/assets/background.png"
        @load="loaded = true"
      />
      <modal-simple
        :is-active="store.quickSwitcherShown"
        @close="store.quickSwitcherShown = false"
      >
        <div class="switcher-modal">
          <input
            ref="quick-switcher"
            v-model="switcherInput"
            placeholder="Quick switcher"
            class="switcher-input"
            @keydown.enter="activateItem(highlightedIndex)"
            @keydown.down.prevent="moveHighlight(1)"
            @keydown.up.prevent="moveHighlight(-1)"
          />
          <div class="switch-container scroll-bar">
            <div
              v-for="(item, index) in searchedItems"
              :key="index"
              class="switcher-item"
              :class="{ highlighted: index === highlightedIndex }"
              @click="activateItem(index)"
            >
              {{ typeof item === "string" ? item : item[0] }}
            </div>
          </div>
        </div>
      </modal-simple>
      <router-view />
    </div>
  </main>
</template>

<script setup lang="ts">
import Icons from "@/components/core/Icons.vue"
import { useRoute, useRouter } from "vue-router"
import { useDataStore } from "@/store"
import { computed, nextTick, ref, useTemplateRef, watch } from "vue"
import axios from "axios"
import ModalSimple from "@/components/core/ModalSimple.vue"

const route = useRoute()
const router = useRouter()
const store = useDataStore()

const quickSwitcherRef = useTemplateRef("quick-switcher")

const highlightedIndex = ref(0)
const switcherInput = ref()
const isDarkMode = ref(true)
const loaded = ref(false)

let searchedItems = store.switcherItems

const isDarkModeString = localStorage.getItem("isDarkMode")
if (isDarkModeString) {
  isDarkMode.value = isDarkModeString === "true"
} else {
  localStorage.setItem("isDarkMode", "true")
  isDarkMode.value = true
}
if (!isDarkMode.value) {
  document.body.style.backgroundColor = "white"
}

Object.assign(axios.defaults, {
  headers: { Authorization: localStorage.getItem("token") }
})

if (localStorage.getItem("token")) {
  store.getUser()
} else {
  const json = localStorage.getItem("switcherHistory")
  store.userData.switcherHistory = json === null ? [] : JSON.parse(json)
  store.sortSwitcher()
}

const chatBarOpen = localStorage.getItem("chatBarOpen")
if (chatBarOpen !== null) {
  store.chatBarOpen = chatBarOpen === "true"
} else {
  store.chatBarOpen = window.innerWidth > 768
}

const sidebarOpen = localStorage.getItem("sidebarOpen")
if (sidebarOpen !== null) {
  store.sidebarOpen = sidebarOpen === "true"
} else {
  store.sidebarOpen = window.innerWidth > 768
}

const active = (routePattern: string) => route.path.startsWith(routePattern)
const mobileNav = () => {
  const nav = document.getElementById("mobile-navbar")
  if (!nav) return
  if (nav.className === "navbar") {
    nav.className += " responsive"
  } else {
    nav.className = "navbar"
  }
}
const toggleMode = () => {
  const darkMode = localStorage.getItem("isDarkMode")

  if (darkMode !== "true") {
    localStorage.setItem("isDarkMode", "true")
    isDarkMode.value = true
    document.body.style.backgroundColor = "#181a1b"
  } else {
    localStorage.setItem("isDarkMode", "false")
    isDarkMode.value = false
    document.body.style.backgroundColor = "white"
  }
}
const toggleSidebar = () => {
  if (
    !store.sidebarOpen ||
    store.search === true ||
    store.pins === true ||
    store.notifications === true
  ) {
    localStorage.setItem("sidebarOpen", "true")
    store.sidebarOpen = true
    store.search = false
    store.pins = false
    store.notifications = false
  } else {
    localStorage.setItem("sidebarOpen", "false")
    store.sidebarOpen = false
    store.search = false
    store.pins = false
    store.notifications = false
  }
}
const toggleChatBar = () => {
  if (!store.chatBarOpen) {
    localStorage.setItem("chatBarOpen", "true")
    store.chatBarOpen = true
  } else {
    localStorage.setItem("chatBarOpen", "false")
    store.chatBarOpen = false
  }
}
const searchItems = () => {
  if (store.quickSwitcherShown) {
    const lastSearchedItems = searchedItems
    searchedItems = store.switcherItems.filter((item) =>
      typeof item === "string"
        ? item.toLowerCase().includes(switcherInput.value.toLowerCase())
        : item[0].toLowerCase().includes(switcherInput.value.toLowerCase())
    )
    searchedItems.sort((a, b) => {
      const aStartsWithSearch =
        typeof a === "string"
          ? a.toLowerCase().startsWith(switcherInput.value.toLowerCase())
          : a[0].toLowerCase().startsWith(switcherInput.value.toLowerCase())
      const bStartsWithSearch =
        typeof b === "string"
          ? b.toLowerCase().startsWith(switcherInput.value.toLowerCase())
          : b[0].toLowerCase().startsWith(switcherInput.value.toLowerCase())
      if (aStartsWithSearch && !bStartsWithSearch) {
        return -1
      } else if (!aStartsWithSearch && bStartsWithSearch) {
        return 1
      }
      return 0
    })
    if (JSON.stringify(lastSearchedItems) !== JSON.stringify(searchedItems)) {
      highlightedIndex.value = 0
    }
  }
}
const moveHighlight = (step: number) => {
  if (Object.keys(searchedItems).length === 0) return
  if (highlightedIndex.value === -1 && step === -1) {
    highlightedIndex.value = searchedItems.length - 1
  } else if (
    highlightedIndex.value === searchedItems.length - 1 &&
    step === 1
  ) {
    highlightedIndex.value = 0
  } else {
    highlightedIndex.value =
      (highlightedIndex.value + step + searchedItems.length) %
      searchedItems.length
  }
  nextTick(() => {
    const highlightedElement = document.getElementsByClassName("highlighted")
    if (highlightedElement) {
      highlightedElement[0].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest"
      })
    }
  })
}
const activateItem = (id: number) => {
  if (id !== -1 && searchedItems.length && store.quickSwitcherShown) {
    store.quickSwitcherShown = false
    router.push(
      typeof searchedItems[id] === "string"
        ? `/${searchedItems[id]}`
        : `/${searchedItems[id][1]}`
    )
    const existingPage = store.userData.switcherHistory.find((page) => {
      if (typeof page.page === "string") {
        return page.page === searchedItems[id]
      }
      return page.page[1] === searchedItems[id][1]
    })
    if (existingPage) {
      existingPage.searches++
    } else {
      store.userData.switcherHistory.push({
        page:
          typeof searchedItems[id] === "string"
            ? searchedItems[id]
            : [searchedItems[id][0], searchedItems[id][1]],
        searches: 1
      })
    }
    switcherInput.value = ""
    if (store.userData.saveSwitcher) {
      axios
        .post("/api/history", {
          history: store.userData.switcherHistory
        })
        .catch((e) => {
          console.log(e)
        })
    } else {
      localStorage.setItem(
        "switcherHistory",
        JSON.stringify(store.userData.switcherHistory)
      )
    }
    store.sortSwitcher()
  }
}
const keyPressed = async ({ repeat, metaKey, ctrlKey, key }: KeyboardEvent) => {
  if (key === "Escape") {
    store.quickSwitcherShown = false
  }
  if (repeat) return
  if (metaKey || ctrlKey) {
    if (key === "k" || key === "/") {
      store.quickSwitcherShown = !store.quickSwitcherShown
      searchedItems = store.switcherItems
      if (store.quickSwitcherShown) {
        await nextTick()
        quickSwitcherRef.value?.focus()
      }
    } else if (key === ".") {
      toggleMode()
    }
  }
}

const handleErrorClick = () => {
  if (store.errorLink) {
    router.push(store.errorLink)
  }
}

document.addEventListener("keydown", keyPressed)

const navbarShown = computed(
  () =>
    !route.path.startsWith("/chat") &&
    !route.path.startsWith("/user") &&
    !route.path.startsWith("/uploads") &&
    !route.path.startsWith("/listens") &&
    !route.path.startsWith("/login") &&
    !route.path.startsWith("/register") &&
    !route.path.startsWith("/account") &&
    !route.path.startsWith("/reset") &&
    !route.path.startsWith("/verify")
)

const backgroundShown = computed(
  () =>
    !route.path.startsWith("/chat") &&
    !route.path.startsWith("/user") &&
    !route.path.startsWith("/uploads") &&
    !route.path.startsWith("/listens") &&
    !route.path.startsWith("/account")
)

watch(switcherInput, () => {
  searchItems()
})
</script>
