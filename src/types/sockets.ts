import { Listen } from "./listen"
import { ProfileUser } from "./user"

export interface SocketMessage {
  newListen?: Listen
  changeUser?: ProfileUser
}
