import { watch } from "vue"

export function useSocketMessage(
  getSocket: () => WebSocket | null | undefined,
  handleMessage: (event: MessageEvent) => void
) {
  return watch(
    getSocket,
    (socket, _previousSocket, onCleanup) => {
      if (!socket) return

      socket.addEventListener("message", handleMessage)
      onCleanup(() => socket.removeEventListener("message", handleMessage))
    },
    { immediate: true }
  )
}
