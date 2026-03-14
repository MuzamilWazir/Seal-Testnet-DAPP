import { SuiGrpcClient } from "@mysten/sui/grpc";
import { SealClient } from "@mysten/seal";

const network = process.env.NEXT_PUBLIC_SUI_NETWORK || "testnet";
const rpcUrl = process.env.NEXT_PUBLIC_SUI_RPC_URL || "https://fullnode.testnet.sui.io:443";

export const suiClient = new SuiGrpcClient({
  network: network as "testnet" | "mainnet" | "devnet" | "localnet",
  baseUrl: rpcUrl,
});

const keyServerObjectId = process.env.NEXT_PUBLIC_SEAL_KEY_SERVER_OBJECT_ID || "0xb012378c9f3799fb5b1a7083da74a4069e3c3f1c93de0b27212a5799ce1e1e98";
const aggregatorUrl = process.env.NEXT_PUBLIC_SEAL_AGGREGATOR_URL || "https://seal-aggregator-testnet.mystenlabs.com";

export const sealClient = new SealClient({
  suiClient: suiClient,
  serverConfigs: [
    {
      objectId: keyServerObjectId,
      aggregatorUrl: aggregatorUrl,
      weight: 1,
    },
  ],
  verifyKeyServers: false,
});
