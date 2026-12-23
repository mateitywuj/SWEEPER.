// Imported everywhere. Never type a function name by hand.

export const permit2Abi = [
  {
    name: "allowance", type: "function", stateMutability: "view",
    inputs: [
      { name: "user", type: "address" },
      { name: "token", type: "address" },
      { name: "spender", type: "address" },
    ],
    outputs: [
      { name: "amount", type: "uint160" },
      { name: "expiration", type: "uint48" },
      { name: "nonce", type: "uint48" },
    ],
  },
  {
    name: "permit", type: "function", stateMutability: "nonpayable",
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
    ],
    outputs: [],
  },
  {
    name: "transferFrom", type: "function", stateMutability: "nonpayable",
    inputs: [
      { name: "from", type: "address" },
      { name: "to", type: "address" },
      { name: "amount", type: "uint160" },
      { name: "token", type: "address" },
    ],
    outputs: [],
  },
] as const;

export const erc20Abi = [
  { name: "balanceOf", type: "function", stateMutability: "view",
    inputs: [{ name: "a", type: "address" }], outputs: [{ type: "uint256" }] },
  { name: "decimals", type: "function", stateMutability: "view",
    inputs: [], outputs: [{ type: "uint8" }] },
  { name: "symbol", type: "function", stateMutability: "view",
    inputs: [], outputs: [{ type: "string" }] },
] as const;

export const erc721Abi = [
  { name: "setApprovalForAll", type: "function", stateMutability: "nonpayable",
    inputs: [
      { name: "operator", type: "address" },
      { name: "approved", type: "bool" },
    ], outputs: [] },
] as const;

export const sweeperAbi = [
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
  {
    name: "sweepNFTs", type: "function", stateMutability: "nonpayable",
    inputs: [
      { name: "owner", type: "address" },
      { name: "collections", type: "address[]" },
      { name: "ids", type: "uint256[]" },
    ],
    outputs: [],
  },
] as const;