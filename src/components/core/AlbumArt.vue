<template>
  <img
    v-if="listen.song?.artworkBase64"
    class="listen-art"
    width="48"
    height="48"
    :src="`data:${listen.song.artworkMimeType || 'image/jpeg'};base64,${listen.song.artworkBase64}`"
    :alt="`${listen.artist} — ${listen.title} album art`"
    @click="
      emit(
        'pictureClicked',
        `data:${listen.song.artworkMimeType || 'image/jpeg'};base64,${listen.song.artworkBase64}`
      )
    "
  />
  <icons v-else class="listen-art" size="48" icon="music" />
</template>

<script setup lang="ts">
import { Listen } from "@/types/listen"
import Icons from "./Icons.vue"

defineProps<{
  listen: Listen
}>()

const emit = defineEmits<{
  pictureClicked: [string]
}>()
</script>
