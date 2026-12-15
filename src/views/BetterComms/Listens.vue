<template>
  <div class="container">
    <h1>Listens</h1>
    <div class="stats">
      <p>Total: {{ listens.length }}</p>
      <p>Today: {{ listensToday.length }}</p>
    </div>
    <p v-if="listens.length === 0">No listens yet</p>
    <div>
      <div v-for="listen in listens" :key="listen.id" class="listen">
        <div class="listen-content">
          <img
            v-if="listen.song?.artworkBase64"
            width="48"
            height="48"
            :src="`data:${listen.song.artworkMimeType || 'image/jpeg'};base64,${listen.song.artworkBase64}`"
            :alt="`${listen.artist} — ${listen.title} album art`"
          />
          <icons
            v-else
            size="48"
            icon="music"
            style="background-color: var(--light)"
          />
          <div>
            <div class="ellipse" :title="listen.title">
              {{ listen.artist }} - {{ listen.title }}
            </div>
            <p class="message-text-medium-gray">
              {{ listen.album }}
            </p>
          </div>
        </div>
        <div>
          <div>Created: {{ dayjsLong(listen.createdAt) }}</div>
          <div>{{ dayjsSince(listen.createdAt) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue"
import { useDataStore } from "@/store"
import axios from "axios"
import { dayjsLong, dayjsSince } from "@/helpers/dates"
import isToday from "dayjs/plugin/isToday"
import dayjs from "dayjs"
import { Listen } from "@/types/listen"
import Icons from "@/components/core/Icons.vue"

const store = useDataStore()

const listens = ref<Listen[]>([])

dayjs.extend(isToday)

const listensToday = computed(() => {
  return listens.value.filter((listen) => {
    return dayjs(listen.createdAt).isToday()
  })
})

axios
  .get<Listen[]>("/api/listens")
  .then((res) => {
    listens.value = res.data
  })
  .catch((e) => {
    store.handleAxiosError(e)
  })
</script>

<style>
.stats {
  display: flex;
  width: 100%;
  justify-content: center;
  gap: 20px;
}

.listen-content {
  display: flex;
  gap: 10px;
  align-items: center;
}

.listen {
  background-color: var(--grey);
  height: 48px;
  padding: 8px;
  margin: 16px;
  text-align: left;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
