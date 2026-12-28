<template>
  <modal
    :is-active="showUser !== null && !store.quickSwitcherShown"
    @close="(emit('showUser'), emit('editing', ''))"
  >
    <template v-if="showUser">
      <img
        :src="showUser.banner || 'https://i.electrics01.com/i/d81dabf74c88.png'"
        height="100"
        alt="Profile banner"
        class="profile-banner"
      />
      <div class="profile-page">
        <div class="profile-grid">
          <div class="profile-picture-large">
            <profile-picture size="80" :avatar="showUser.avatar" />
            <status-indicator :size="10" :status="showUser.status" />
          </div>
          <div class="profile-user">
            <h4 style="word-wrap: break-word">
              {{ showUser.username }}
            </h4>
            <div v-if="editing !== 'status'">
              <p class="message-text-large" style="word-wrap: break-word">
                {{ showUser.statusMessage }}
                <icons
                  v-if="showUser.id === store.userData.id"
                  style="cursor: pointer"
                  size="16"
                  icon="edit"
                  @click="editStatusShow()"
                />
              </p>
            </div>
            <input
              v-else
              id="status"
              v-model="editStatus"
              placeholder="Edit your status"
              class="profile-input"
              autocomplete="off"
              @keydown.enter="editStatusMessage()"
            />
          </div>
          <div class="profile-buttons">
            <template v-if="showUser.id !== store.userData.id">
              <button
                v-if="
                  showUser.directMessages === 'everyone' ||
                  (showUser.directMessages === 'friends' &&
                    showUser.friend?.status === 'accepted')
                "
                class="profile-button-message"
                @click="sendUserDm(showUser.id)"
              >
                <icons
                  style="padding-right: 4px"
                  colour="var(--blue)"
                  size="16"
                  icon="message"
                />
                Send Message
              </button>
              <button
                v-if="showUser.friendRequests && !showUser.friend?.status"
                class="profile-button-add"
                @click="addFriend(showUser.id, false)"
              >
                <icons
                  style="padding-right: 4px"
                  colour="var(--green)"
                  size="16"
                  icon="add-user"
                />
                Add Friend
              </button>
              <button
                v-else-if="showUser.friend?.status === 'accepted'"
                class="profile-button-remove"
                @click="addFriend(showUser.id, false)"
              >
                <icons
                  style="padding-right: 4px"
                  colour="var(--red)"
                  size="16"
                  icon="remove-user"
                />
                Remove Friend
              </button>
              <button
                v-else-if="showUser.friend?.status === 'pending'"
                class="profile-button-pending"
                @click="addFriend(showUser.id, false)"
              >
                <icons
                  style="padding-right: 4px"
                  colour="var(--lightest)"
                  size="16"
                  icon="remove-user"
                />
                Pending
              </button>
              <button
                v-else-if="showUser.friend?.status === 'incoming'"
                class="profile-button-add"
                @click="addFriend(showUser.id, false)"
              >
                <icons
                  style="padding-right: 4px"
                  colour="var(--green)"
                  size="16"
                  icon="add-user"
                />
                Accept Friend
              </button>
            </template>
          </div>
        </div>
        <div class="profile-info scroll-bar">
          <div v-if="showUser.gameName">
            <div class="profile-spacer">
              <p>Playing</p>
              <div />
            </div>
            <div style="display: flex">
              <div style="padding-right: 8px">
                <img
                  width="32"
                  height="32"
                  :src="`/icons/${showUser.gameName === 'Tetris' ? 'tetris.ico' : showUser.gameName === 'TonkGame' ? 'tonkgame.ico' : 'favicon.ico'}`"
                />
              </div>
              <div>
                <p class="message-text-large">
                  {{ showUser.gameName }} -
                  {{ showUser.gameStatus }}
                </p>
                <p class="message-text-medium-gray">
                  {{ dayjsOngoing }}
                </p>
              </div>
            </div>
          </div>
          <div v-if="showUser.songTitle">
            <div class="profile-spacer">
              <p>{{ showUser.songPaused ? "Paused" : "Playing" }}</p>
              <div />
            </div>
            <div style="display: flex">
              <div style="padding-right: 8px">
                <img
                  v-if="showUser.artworkBase64"
                  width="32"
                  height="32"
                  :src="`data:${showUser.artworkMimeType || 'image/jpeg'};base64,${showUser.artworkBase64}`"
                  :alt="`${showUser.songArtist} — ${showUser.songTitle} album art`"
                />
                <icons
                  v-else
                  size="32"
                  icon="music"
                  style="background-color: var(--light)"
                />
              </div>
              <div style="flex-grow: 1">
                <p class="message-text-large">
                  {{ showUser.songArtist }} -
                  {{ showUser.songTitle }}
                </p>
                <p class="message-text-medium-gray">
                  {{ showUser.songAlbum }}
                </p>
                <template
                  v-if="
                    showUser.songDurationSeconds != null &&
                    showUser.songDurationSeconds > 0
                  "
                >
                  <progress
                    :value="currentTrackPosition"
                    :max="showUser.songDurationSeconds"
                    aria-label="Track playback progress"
                    style="display: block; width: 100%; height: 6px"
                    inert
                  />
                  <p class="message-text-medium-gray">
                    {{ formatTrackTime(currentTrackPosition) }} /
                    {{ formatTrackTime(showUser.songDurationSeconds) }}
                  </p>
                </template>
              </div>
            </div>
          </div>
          <div v-if="showUser.createdAt">
            <div class="profile-spacer">
              <p>Date Created</p>
              <div />
            </div>
            <p class="message-text-large">
              {{ dayjsDate(showUser.createdAt) }}
            </p>
          </div>
          <div>
            <div class="profile-spacer">
              <p>Description</p>
              <div />
            </div>
            <p
              class="message-text-large"
              style="word-wrap: break-word; white-space: pre-wrap"
            >
              {{ showUser.description || `Hi, I'm ${showUser.username}!` }}
            </p>
          </div>
          <div v-if="showUser.listens?.length">
            <div class="profile-spacer">
              <p>Recent Listens</p>
              <div />
            </div>
            <div
              v-for="(listen, index) in showUser.listens"
              :key="index"
              class="listen"
              :class="{ gradient: listen.service === 'Vinyl' }"
            >
              <div class="listen-content">
                <album-art :listen="listen" />
                <div class="listen-text">
                  <div class="ellipse" :title="listen.title">
                    {{ listen.artist }} - {{ listen.title }}
                  </div>
                  <p class="message-text-medium-gray">
                    {{ listen.album }}
                  </p>
                </div>
              </div>
            </div>
            <router-link :to="`/listens/${showUser.id}`" class="profile-button">
              View all
            </router-link>
          </div>
          <div v-if="showUser.tetris?.length">
            <div class="profile-spacer">
              <p>Tetris Scores</p>
              <div />
            </div>
            <p style="margin-top: 0">
              Easy mode: {{ showUser.tetris[0]?.value }} lines
            </p>
            <p>Medium mode: {{ showUser.tetris[1]?.value }} lines</p>
            <p>Hard mode: {{ showUser.tetris[2]?.value }} lines</p>
            <p>God mode: {{ showUser.tetris[3]?.value }} lines</p>
            <p style="margin-bottom: 0">
              Ultra Nightmare mode: {{ showUser.tetris[4]?.value }} lines
            </p>
          </div>
        </div>
      </div>
    </template>
  </modal>
</template>
<script setup lang="ts">
import Icons from "@/components/core/Icons.vue"
import Modal from "@/components/core/Modal.vue"
import StatusIndicator from "@/components/StatusIndicator.vue"
import ProfilePicture from "@/components/ProfilePicture.vue"

import { useDataStore } from "@/store"
import axios from "axios"
import duration from "dayjs/plugin/duration"
import dayjs from "dayjs"
import { computed, ref, onMounted, onUnmounted } from "vue"
import { sendDm } from "@/helpers/chatUsers"
import { dayjsDate } from "@/helpers/dates"
import { ProfileUser } from "@/types/user"
import { ChatData } from "@/types/chat"
import AlbumArt from "../core/AlbumArt.vue"

dayjs.extend(duration)

const store = useDataStore()

const props = defineProps<{
  addFriend: (userId: number, notOpen: boolean) => Promise<void>
  editing: string | number
  showUser: ProfileUser | null
}>()

const emit = defineEmits<{
  showUser: []
  editing: [string]
  statusMessage: [string]
  dmCreated: [ChatData]
}>()

let editStatus = ""
let creating = false

const dayjsOngoing = ref(
  dayjs
    .duration(dayjs().diff(props.showUser?.playingSince || dayjs()))
    .format("HH:mm:ss")
)
const clock = ref(dayjs())
const currentTrackPosition = computed(() => {
  const song = props.showUser
  const position = Math.max(0, song?.songPositionSeconds ?? 0)
  if (!song || song.songPaused || !song.songPositionUpdatedAt) return position

  const elapsed = Math.max(
    0,
    clock.value.diff(dayjs(song.songPositionUpdatedAt), "second")
  )
  return Math.min(
    song.songDurationSeconds ?? Number.POSITIVE_INFINITY,
    position + elapsed
  )
})

const formatTrackTime = (seconds: number) => {
  const totalSeconds = Math.floor(Math.max(0, seconds))
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const remainingSeconds = totalSeconds % 60
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`
  }
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`
}

const updateCounter = () => {
  clock.value = dayjs()
  dayjsOngoing.value = dayjs
    .duration(dayjs().diff(props.showUser?.playingSince || dayjs()))
    .format("HH:mm:ss")
}

let interval = -1

onMounted(() => {
  interval = setInterval(updateCounter, 1000)
})

onUnmounted(() => {
  clearInterval(interval)
})

const editStatusShow = () => {
  emit("editing", "status")
  editStatus = props.showUser!.statusMessage
  store.editFocus()
}

const editStatusMessage = () => {
  if (
    editStatus.trim() === props.showUser!.statusMessage ||
    editStatus.trim().length > 50
  ) {
    return emit("editing", "")
  }
  axios
    .patch("/api/edit-status-message", {
      statusMessage: editStatus.trim()
    })
    .then((res) => {
      props.showUser!.statusMessage = res.data.statusMessage
      emit("statusMessage", res.data.statusMessage)
      emit("editing", "")
    })
    .catch((e) => {
      store.handleAxiosError(e)
    })
}

const sendUserDm = async (id: number) => {
  if (creating) return
  creating = true

  try {
    const data = await sendDm(id)
    emit("dmCreated", data)

    creating = false
  } catch (e) {
    store.handleAxiosError(e || "Something went wrong")
    creating = false
  }
}
</script>
