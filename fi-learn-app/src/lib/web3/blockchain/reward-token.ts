import { parseUnits, isAddress } from 'viem';
import { publicClient, rewardAccount, walletClient } from './clients';
import { fiLearnTokenAbi } from './token-abi';

const tokenAddress = process.env.TOKEN_ADDRESS as `0x${string}` | undefined;

if (!tokenAddress) {
  throw new Error('Missing TOKEN_ADDRESS');
}

export const mintRewardTokens = async (
  to: string,
  amount: number,
): Promise<{ hash: `0x${string}` }> => {
  if (!isAddress(to)) {
    throw new Error('Invalid wallet address');
  }

  const hash = await walletClient.writeContract({
    address: tokenAddress,
    abi: fiLearnTokenAbi,
    functionName: 'mint',
    args: [to as `0x${string}`, parseUnits(String(amount), 18)],
    account: rewardAccount,
    chain: walletClient.chain,
  });

  await publicClient.waitForTransactionReceipt({ hash });

  return { hash };
};
