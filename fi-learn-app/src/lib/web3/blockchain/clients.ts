import { createPublicClient, createWalletClient, http } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { sepolia } from 'viem/chains';

const rpcUrl = process.env.SEPOLIA_RPC_URL;
const rawPrivateKey = process.env.SEPOLIA_PRIVATE_KEY;

if (!rpcUrl) {
  throw new Error('Missing SEPOLIA_RPC_URL');
}

if (!rawPrivateKey) {
  throw new Error('Missing SEPOLIA_PRIVATE_KEY');
}

const normalizedKey = rawPrivateKey.startsWith('0x')
  ? rawPrivateKey
  : `0x${rawPrivateKey}`;
const account = privateKeyToAccount(normalizedKey as `0x${string}`);

export const publicClient = createPublicClient({
  chain: sepolia,
  transport: http(rpcUrl),
});

export const walletClient = createWalletClient({
  account,
  chain: sepolia,
  transport: http(rpcUrl),
});

export const rewardAccount = account;
