import type { PlasmoCSConfig } from "@extenso/cli"

import { sendToBackground } from "@extenso/messaging"
import { relay } from "@extenso/messaging/relay"

export const config: PlasmoCSConfig = {
  matches: ["<all_urls>"]
}

relay(
  {
    name: "open-extension" as const
  },
  async (req) => {
    const openResult = await sendToBackground(req)
    return openResult
  }
)
