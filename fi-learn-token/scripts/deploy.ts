import { network } from 'hardhat';
import { loadEnvFile } from 'node:process';

loadEnvFile();

const main = async () => {
  const { viem } = await network.connect();
  const [owner] = await viem.getWalletClients();

  const token = await viem.deployContract('FiLearnToken', [
    owner.account.address,
  ]);

  console.log('FiLearn Token deployed to:', token.address);
};

void main();
