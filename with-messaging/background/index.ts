import "@extenso/messaging/background"

import { startHub } from "@extenso/messaging/pub-sub"

console.log(`BGSW - Starting Hub`)
startHub()
