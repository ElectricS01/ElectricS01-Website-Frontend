<template>
  <div class="container">
    <h1>Listens</h1>
    <p v-if="listens.length === 0">No listens yet</p>
    <div class="grid-home">
      <div v-for="listen in listens" :key="listen.id" class="listen">
        <div style="padding: 4px" class="ellipse" :title="listen.title">
          Title: {{ listen.title }}
        </div>
        <div style="padding: 4px">Artist: {{ listen.artist }}</div>
        <div style="padding: 4px">Album: {{ listen.album }}</div>
        <div style="padding: 4px">
          Created: {{ dayjsLong(listen.createdAt) }}
        </div>
        <div style="padding: 4px">{{ dayjsSince(listen.createdAt) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useDataStore } from "@/store"
import axios from "axios"
import { dayjsLong, dayjsSince } from "@/helpers/dates"
import { Listen } from "@/types/listen"

const store = useDataStore()

const listens = ref<Listen[]>([])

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
.listen {
  background-color: var(--grey);
  height: 151px;
  width: 320px;
  padding: 8px;
  border-radius: 15px;
  margin: 16px;
  text-align: left;
}
</style>
