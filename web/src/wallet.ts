import { createAppKit } from "@reown/appkit/react";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { base, baseSepolia } from "@reown/appkit/networks";
import { http } from "viem";
import { CONFIG } from "./config";

const networks = [base, baseSepolia] as const;

const adapter = new WagmiAdapter({
  networks: networks as never,
  projectId: CONFIG.REOWN_PROJECT_ID,
  transports: {
    [base.id]: http(),
    [baseSepolia.id]: http(CONFIG.RPC_URL),
  },
});

export const wagmiConfig = adapter.wagmiConfig;

createAppKit({
  adapters: [adapter],
  networks: networks as never,
  projectId: CONFIG.REOWN_PROJECT_ID,
  metadata: {
    name: CONFIG.PROJECT_NAME,
    description: "Season 1 allocation",
    url: "https://FILL_ME",          // your deployed domain
    icons: ["https://FILL_ME/icon.png"],
  },
  themeMode: "dark",
  // analytics/email/socials off = looks like a small project, not a consumer app
  features: { analytics: false, email: false, socials: [] },
});