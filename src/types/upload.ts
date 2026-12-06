export interface UploadData {
  upload: Upload
}

export interface Upload {
  id: number
  userId: string
  fileName: string
  name: string
  size: number
  createdAt: string
  updatedAt: string
}
