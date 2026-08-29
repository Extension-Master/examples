import { relayMessage } from "@extenso/messaging";
import type { PlasmoCSConfig } from "@extenso/cli";

export const config: PlasmoCSConfig = {
  matches: ["https://www.plasmo.com/*"],
  run_at: "document_start",
};

relayMessage({
  name: "test-handler",
});
