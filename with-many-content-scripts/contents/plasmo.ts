import type { PlasmoCSConfig } from "@extenso/cli"

export const config: PlasmoCSConfig = {
  matches: ["https://www.plasmo.com/*"]
}

window.addEventListener("load", () => {
  document.body.style.background = "pink"
})
