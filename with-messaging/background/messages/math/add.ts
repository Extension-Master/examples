import type { PlasmoMessaging } from "@extenso/messaging"
import { getPort } from "@extenso/messaging/background"

const handler: PlasmoMessaging.MessageHandler = async (req, res) => {
  const { a, b } = req.body

  const port = getPort("mail")
  port.postMessage("ADDING TWO NUMBERS EH?")
  res.send(a + b + 1)
}

export default handler
