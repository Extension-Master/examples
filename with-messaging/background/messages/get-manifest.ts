import type { PlasmoMessaging } from "@extenso/messaging"

const handler: PlasmoMessaging.MessageHandler = async (_, res) => {
  const manifest = chrome.runtime.getManifest()

  res.send(manifest)
}

export default handler
