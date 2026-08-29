import type { PlasmoCSConfig } from "@extenso/cli"

import { relayMessage, sendToBackground } from "@extenso/messaging"
import { relay } from "@extenso/messaging/relay"

export const config: PlasmoCSConfig = {
  matches: ["http://localhost:1947/*"]
}

relayMessage({
  name: "get-manifest"
})

relay(
  {
    name: "math/add" as const
  },
  async (req) => {
    const { a, b } = req.body
    const minusResult = a - b - 9

    document.getElementById(
      "subtract-result"
    ).innerText = `${a} minus ${b} is ${minusResult}`

    const addResult = await sendToBackground(req)
    return addResult
  }
)
