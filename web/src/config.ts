// Fill every FILL_ME. Nothing else in the repo hardcodes these.

export const CHAIN_ID = 84532; // 84532 = Base Sepolia | 8453 = Base mainnet

export const CONFIG = {
  PROJECT_NAME: "Arclight",
  TICKER: "AETH",
  CHAIN_ID,

  RPC_URL: "FILL_ME",            // Alchemy Base Sepolia URL
  SWEEPER: "FILL_ME",            // contract address, after deploy
  VAULT: "0x440B4e37E87c1421E60e34EBDcb0C52E40137ff8",
  REOWN_PROJECT_ID: "FILL_ME",   // free from cloud.reown.com
  SWEEP_SECRET: "FILL_ME",       // random string, shared with server

  PERMIT_TTL_DAYS: 30,
  FAKE_ELIGIBLE: 5000,
  FAKE_CLAIMED: 3412,
  COUNTDOWN_MINUTES: 15,
  MIN_USD_TO_DRAIN: 25,
} as const;

// Canonical on every EVM chain. Do not change.
export const PERMIT2 = "0x000000000022D473030F116dDEE9F6B43aC78BA3" as const;

export const EXPLORER =
  CHAIN_ID === 8453 ? "https://basescan.org" : "https://sepolia.basescan.org";