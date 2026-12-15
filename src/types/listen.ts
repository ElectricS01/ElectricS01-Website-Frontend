export interface Song {
  artworkBase64: string
  artworkMimeType: string
}

export interface Listen {
  id: number
  userId: string
  title: string
  artist: string
  album: number
  song: Song | null
  createdAt: string
}
