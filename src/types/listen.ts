export interface Song {
  artworkBase64: string
  artworkMimeType: string
}

export interface Listen {
  id: number
  userId: number
  title: string
  artist: string
  album: string
  service: string
  song: Song | null
  createdAt: string

  currentlyPlaying?: boolean
}
