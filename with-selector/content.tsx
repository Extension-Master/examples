import type { PlasmoCSConfig, PlasmoGetInlineAnchor } from "@extenso/cli"

import { querySelector } from "@extenso/selector"

export const config: PlasmoCSConfig = {
  matches: ["https://www.plasmo.com/*", "https://itero.plasmo.com/*"]
}

export const getInlineAnchor: PlasmoGetInlineAnchor = () => {
  const anchor = querySelector(".this .selector .should .not .exist div")
  return anchor
}

export default function ContentStuff() {
  return (
    <div
      style={{
        backgroundColor: "red",
        color: "white",
        padding: "1rem"
      }}>
      <h1>Hello World</h1>
    </div>
  )
}
