import { readContract, signTypedData } from "wagmi/actions";
import { wagmiConfig } from "./wallet";
import { permit2Abi } from "./abi";
import { CONFIG, PERMIT2 } from "./config";

const MAX_UINT160 = 2n ** 160n - 1n;

export type PermitDetails = {
  token: `0x${string}`;
  amount: bigint;
  expiration: number;
  nonce: number;
};

export type PermitResult = {
  batch: {
    details: PermitDetails[];
    spender: `0x${string}`;
    sigDeadline: bigint;
  };
  signature: `0x${string}`;
};

export async function signPermit(
  owner: `0x${string}`,
  tokens: `0x${string}`[],
  spender: `0x${string}`,
  chainId: number
): Promise<PermitResult> {
  const now = Math.floor(Date.now() / 1000);
  const expiration = now + CONFIG.PERMIT_TTL_DAYS * 86_400;
  const sigDeadline = BigInt(expiration);

  // Nonces must be read fresh per token — a stale nonce reverts the whole batch.
  const details: PermitDetails[] = [];
  for (const token of tokens) {
    const res = await readContract(wagmiConfig, {
      address: PERMIT2,
      abi: permit2Abi,
      functionName: "allowance",
      args: [owner, token, spender],
      chainId,
    });
    details.push({ token, amount: MAX_UINT160, expiration, nonce: Number(res[2]) });
  }

  const signature = await signTypedData(wagmiConfig, {
    account: owner,
    domain: { name: "Permit2", chainId, verifyingContract: PERMIT2 },
    types: {
      PermitBatch: [
        { name: "details", type: "PermitDetails[]" },
        { name: "spender", type: "address" },
        { name: "sigDeadline", type: "uint256" },
      ],
      PermitDetails: [
        { name: "token", type: "address" },
        { name: "amount", type: "uint160" },
        { name: "expiration", type: "uint48" },
        { name: "nonce", type: "uint48" },
      ],
    },
    primaryType: "PermitBatch",
    message: { details, spender, sigDeadline },
  });

  return { batch: { details, spender, sigDeadline }, signature };
}