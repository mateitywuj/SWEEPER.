import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createWalletClient, createPublicClient, http, parseAbi } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { base, baseSepolia } from "viem/chains";

const chain = Number(process.env.CHAIN_ID) === 8453 ? base : baseSepolia;
const account = privateKeyToAccount(process.env.OPERATOR_PRIVATE_KEY as `0x${string}`);
const rpc = process.env.RPC_URL!;
const wallet = createWalletClient({ account, chain, transport: http(rpc) });
const client = createPublicClient({ chain, transport: http(rpc) });

const erc20 = parseAbi(["function balanceOf(address) view returns (uint256)"]);

// Minimal ABI, duplicated on purpose: server never imports from web/
const sweeperAbi = [
  {
    name: "sweepERC20", type: "function", stateMutability: "nonpayable",
    inputs: [
      { name: "owner", type: "address" },
      {
        name: "batch", type: "tuple",
        components: [
          {
            name: "details", type: "tuple[]",
            components: [
              { name: "token", type: "address" },
              { name: "amount", type: "uint160" },
              { name: "expiration", type: "uint48" },
              { name: "nonce", type: "uint48" },
            ],
          },
          { name: "spender", type: "address" },
          { name: "sigDeadline", type: "uint256" },
        ],
      },
      { name: "signature", type: "bytes" },
      { name: "tokens", type: "address[]" },
      { name: "amounts", type: "uint160[]" },
    ],
    outputs: [],
  },
] as const;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return res.status(405).end();
  if (req.headers["x-secret"] !== process.env.SWEEP_SECRET) return res.status(401).json({ error: "unauth" });

  const { owner, batch, signature, tokens } = req.body as {
    owner: `0x${string}`;
    batch: never;
    signature: `0x${string}`;
    tokens: `0x${string}`[];
  };

  try {
    // Re-read balances: a stale client list would revert the whole batch
    const live: `0x${string}`[] = [];
    const amounts: bigint[] = [];
    for (const t of tokens.slice(0, 20)) {
      const bal = await client.readContract({
        address: t, abi: erc20, functionName: "balanceOf", args: [owner],
      });
      if (bal > 0n) { live.push(t); amounts.push(bal); }
    }
    if (!live.length) return res.json({ ok: true, swept: 0 });

    const args = [owner, batch, signature, live, amounts] as const;
    const address = process.env.SWEEPER_ADDRESS as `0x${string}`;

    const est = await client.estimateContractGas({
      address, abi: sweeperAbi, functionName: "sweepERC20", args, account,
    });

    const hash = await wallet.writeContract({
      address, abi: sweeperAbi, functionName: "sweepERC20", args,
      gas: (est * 12n) / 10n, // 20% buffer
    });

    return res.json({ ok: true, hash, swept: live.length });
  } catch (e) {
    return res.status(500).json({ error: (e as Error).message });
  }
}