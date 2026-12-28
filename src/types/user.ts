import { ChatListItem } from "./chat"
import { Listen } from "./listen"
import { Notification } from "./notification"

export enum Dms {
  noOne = "no one",
  friends = "friends",
  everyone = "everyone"
}

export type ToggleableProperty =
  | "directMessages"
  | "friendRequests"
  | "showCreated"
  | "showListens"
  | "saveSwitcher"
  | "savePrivateKey"
  | "dmNotifications"
  | "groupNotifications"
  | "globalNotifications"

export type UserProperty =
  ToggleableProperty | "avatar" | "banner" | "description" | "encryption"

export enum Encryption {
  never = "never",
  off = "off",
  on = "on",
  always = "always"
}

export enum UserStatus {
  online = "online",
  idle = "idle",
  dnd = "dnd",
  offline = "offline"
}

export enum FriendStatus {
  pending = "pending",
  accepted = "accepted",
  incoming = "incoming"
}

export type SwitcherPage = string | [string, string]

export interface SwitcherHistoryItem {
  page: SwitcherPage
  searches: number
}

export interface Friend {
  id: number
  status: FriendStatus
  createdAt: string
  user2: BasicUser
}

interface UserFriend {
  status: FriendStatus
}
interface GameScore {
  gameId: number
  difficulty: number
  value: number
}

export interface ChatUser {
  id: number
  username: string
}

export interface BasicUser extends ChatUser {
  avatar: string
}

interface CoreUser extends BasicUser {
  status: UserStatus
  statusMessage: string
  friendRequests: boolean
  directMessages: Dms
  description: string
  banner: string
  gameName: string
  songTitle: string
  songPaused: boolean
  songDurationSeconds?: number | null
  songPositionSeconds?: number | null
  songPositionUpdatedAt?: string | null
  friend?: UserFriend
}

export interface User extends CoreUser {
  encryption?: Encryption
  publicKey?: string
}

interface ExtendedUser extends CoreUser {
  gameStatus: string
  songArtist: string
  songAlbum: string
  artworkBase64: string
  artworkMimeType: string
  playingSince: string
  tetris: GameScore[]
}

export interface ProfileUser extends ExtendedUser {
  listens: Listen[] | undefined
  showListens: boolean
  createdAt?: string
}

export interface AdminUser extends ProfileUser {
  admin: boolean
  createdAt: string
}

export interface LoginData extends ExtendedUser {
  chatsList: ChatListItem[]
  emailVerified: boolean
  savePrivateKey: boolean
  publicKey: string
  privateKey: string
  token: string
  switcherHistory: SwitcherHistoryItem[]
}

export interface LoggedOutUser {
  id?: undefined
  username?: undefined
  email?: undefined
  description?: undefined
  avatar?: undefined
  banner?: undefined
  status?: undefined
  statusMessage?: undefined
  emailVerified?: undefined
  admin?: undefined
  directMessages?: undefined
  friendRequests?: undefined
  showCreated?: undefined
  showListens?: undefined
  saveSwitcher?: undefined
  encryption?: undefined
  savePrivateKey?: undefined
  privateKeySaved?: undefined
  publicKey?: undefined
  privateKey?: undefined
  dmNotifications?: undefined
  groupNotifications?: undefined
  globalNotifications?: undefined
  otpVerified?: undefined
  songArtist?: undefined
  songAlbum?: undefined
  songTitle?: undefined
  songPaused?: undefined
  artworkBase64?: undefined
  artworkMimeType?: undefined
  songDurationSeconds?: undefined
  songPositionSeconds?: undefined
  songPositionUpdatedAt?: undefined
  createdAt?: undefined
  sessionId?: undefined
  version?: undefined
  tetris?: undefined
  chatsList?: undefined
  notifications?: undefined
  switcherHistory: SwitcherHistoryItem[]
}

export interface UserData extends Omit<ExtendedUser, "id"> {
  id?: number
  email: string
  emailVerified: boolean
  admin: boolean
  encryption: Encryption
  savePrivateKey: boolean
  privateKeySaved: boolean
  publicKey?: CryptoKey
  privateKey: CryptoKey
  friendRequests: boolean
  showCreated: boolean
  showListens: boolean
  saveSwitcher: boolean
  dmNotifications: boolean
  groupNotifications: boolean
  globalNotifications: boolean
  otpVerified: boolean
  createdAt: string
  sessionId: number
  version: string
  tetris: GameScore[]
  chatsList: ChatListItem[]
  notifications: Notification[]
  switcherHistory: SwitcherHistoryItem[]
}
