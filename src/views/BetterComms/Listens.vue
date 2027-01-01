<template>
  <modal-simple
    :is-active="selected !== undefined && !store.quickSwitcherShown"
    @close="selected = undefined"
  >
    <img :src="selected" class="message-embed" alt="Embedded image" />
  </modal-simple>
  <div class="container">
    <template v-if="allowed">
      <h1>{{ username ? `${username}'s ` : "" }}Listens</h1>
      <div class="stats">
        <p>Total: {{ listens.length }}</p>
        <p>Today: {{ listensToday.length }}</p>
        <p>Last 7 days: {{ listensLast7.length }}</p>
        <p>Last 28 days: {{ listensLast28.length }}</p>
      </div>
      <p v-if="listens.length === 0">No listens yet</p>
      <div>
        <div
          v-for="listen in allListens"
          :key="listen.id"
          class="listen"
          :class="{ gradient: listen.service === 'Vinyl' }"
        >
          <div class="listen-content">
            <album-art :listen="listen" @picture-clicked="selected = $event" />
            <div class="listen-text">
              <div class="ellipse" :title="listen.title">
                {{ listen.artist }} - {{ listen.title }}
              </div>
              <p class="message-text-medium-gray">
                {{ listen.album }}
              </p>
            </div>
          </div>
          <div class="listen-meta">
            <template v-if="listen.currentlyPlaying !== true">
              <div>{{ dayjsLong(listen.createdAt) }}</div>
              <div>{{ dayjsSince(listen.createdAt) }}</div>
            </template>
            <p v-else style="color: var(--blue)">Listening now</p>
          </div>
        </div>
      </div>
    </template>
    <h2 v-else>You cannot view this user's listens</h2>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue"
import { useDataStore } from "@/store"
import axios from "axios"
import { dayjsLong, dayjsSince } from "@/helpers/dates"
import dayjs from "dayjs"
import isToday from "dayjs/plugin/isToday"
import isSameOrAfter from "dayjs/plugin/isSameOrAfter"
import { Listen } from "@/types/listen"
import { useRoute, useRouter } from "vue-router"
import { useSocketMessage } from "@/helpers/sockets"
import { SocketMessage } from "@/types/sockets"
import ModalSimple from "@/components/core/ModalSimple.vue"
import AlbumArt from "@/components/core/AlbumArt.vue"

dayjs.extend(isSameOrAfter)
dayjs.extend(isToday)

const store = useDataStore()
const router = useRouter()
const route = useRoute()

const currentListen = ref<Listen | undefined>(undefined)
const listens = ref<Listen[]>([])
const selected = ref<string | undefined>(undefined)
const username = ref<string | undefined>(undefined)
const allowed = ref<boolean>(true)

const handleListenChange = (
  id: number,
  songAlbum: string,
  songArtist: string,
  songTitle: string,
  artworkBase64: string,
  artworkMimeType: string
) => {
  if (id !== Number(route.params.userId ?? store.userData.id)) {
    return
  }

  console.log("Start")

  const latest = listens.value[0]

  if (
    latest &&
    latest.title === songTitle &&
    latest.album === songAlbum &&
    latest.artist === songArtist
  ) {
    if (listens.value.length > 1) listens.value[1].currentlyPlaying = false
    listens.value[0].currentlyPlaying = true
    return
  }

  console.log("Middle")

  if (
    currentListen.value &&
    currentListen.value.title === songTitle &&
    currentListen.value.album === songAlbum &&
    currentListen.value.artist === songArtist
  ) {
    if (
      !currentListen.value.song ||
      !currentListen.value.song.artworkBase64 ||
      !currentListen.value.song.artworkMimeType
    ) {
      currentListen.value.song = {
        artworkBase64,
        artworkMimeType
      }
    }

    console.log("Return")

    return
  }

  console.log("End")

  if (listens.value.length) listens.value[0].currentlyPlaying = false
  currentListen.value = {
    album: songAlbum,
    artist: songArtist,
    createdAt: "",
    currentlyPlaying: true,
    id: -1,
    service: "electrics01",
    song: {
      artworkBase64,
      artworkMimeType
    },
    title: songTitle
  }
  console.log("Success")
}

const handleSocketMessage = async (event: MessageEvent) => {
  console.log(event)
  const socketMessage: SocketMessage = JSON.parse(event.data)
  if (socketMessage.newListen) {
    const { title, album, artist } = socketMessage.newListen

    if (
      currentListen.value?.title === title &&
      currentListen.value.album === album &&
      currentListen.value.artist === artist
    ) {
      currentListen.value = undefined
    }

    listens.value.unshift({
      ...socketMessage.newListen,
      currentlyPlaying: true
    })
  } else if (socketMessage.changeUser?.songTitle) {
    handleListenChange(
      socketMessage.changeUser.id,
      socketMessage.changeUser.songAlbum,
      socketMessage.changeUser.songArtist,
      socketMessage.changeUser.songTitle,
      socketMessage.changeUser.artworkBase64,
      socketMessage.changeUser.artworkMimeType
    )
  }
}

if (!localStorage.getItem("token")) {
  void router.replace({ path: "/login", query: { redirect: route.fullPath } })
} else {
  useSocketMessage(() => store.ws, handleSocketMessage)
  console.log("Socket executed")
  watch(
    store.userData,
    () => {
      console.log("Watcher executed")
      if (store.userData?.id && store.userData?.songTitle) {
        console.log(
          "Listen executed",
          store.userData,
          store.userData?.id,
          store.userData?.songTitle
        )
        handleListenChange(
          store.userData.id,
          store.userData.songAlbum,
          store.userData.songArtist,
          store.userData.songTitle,
          store.userData.artworkBase64,
          store.userData.artworkMimeType
        )
      }
    },
    { immediate: true }
  )
}

const allListens = computed(() =>
  currentListen.value ? [currentListen.value, ...listens.value] : listens.value
)

const listensToday = computed(() => {
  return listens.value.filter((listen) => {
    return dayjs(listen.createdAt).isToday()
  })
})

const listensLast7 = computed(() => {
  const start = dayjs().subtract(6, "day").startOf("day")

  return listens.value.filter((listen) => {
    return dayjs(listen.createdAt).isSameOrAfter(start)
  })
})

const listensLast28 = computed(() => {
  const start = dayjs().subtract(27, "day").startOf("day")

  return listens.value.filter((listen) => {
    return dayjs(listen.createdAt).isSameOrAfter(start)
  })
})

const url = route.params.userId ? `/${route.params.userId}` : ""

axios
  .get(`/api/listens${url}`)
  .then((res) => {
    if (route.params.userId) username.value = res.data.username
    listens.value = res.data.listens ?? res.data

    const latest = listens.value[0]

    if (
      latest &&
      latest.title === currentListen.value?.title &&
      latest.album === currentListen.value.album &&
      latest.artist === currentListen.value.artist
    ) {
      listens.value[0].currentlyPlaying = true
      currentListen.value = undefined
      return
    }
  })
  .catch((e) => {
    if (e?.response?.status === 403 || e?.response?.status === 404) {
      allowed.value = false
      return
    }
    store.handleAxiosError(e)
  })

const keyPressed = (e: KeyboardEvent) => {
  if (e.key === "Escape") {
    selected.value = undefined
  }
}

onMounted(() => {
  document.addEventListener("keydown", keyPressed)
})

onUnmounted(() => {
  document.removeEventListener("keydown", keyPressed)
})
</script>

<style scoped>
.stats {
  display: flex;
  width: 100%;
  justify-content: center;
  gap: 20px;
}

.listen {
  height: 48px;
  padding: 8px;
  margin: 16px;
}

.listen-meta {
  width: 150px;
  text-align: right;
  flex-shrink: 0;
}
</style>
