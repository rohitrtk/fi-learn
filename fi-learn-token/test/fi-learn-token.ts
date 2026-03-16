import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { network } from 'hardhat';
import { isAddressEqual, getAddress, zeroAddress } from 'viem';

describe('FiLearnToken', async () => {
  const { viem } = await network.connect();

  it('Should set the correct name, symbol, and owner on deployment', async () => {
    const [owner] = await viem.getWalletClients();
    const token = await viem.deployContract('FiLearnToken', [
      owner.account.address,
    ]);

    assert.equal(await token.read.name(), 'FiLearn Token');
    assert.equal(await token.read.symbol(), 'FILEARN');
    assert.ok(isAddressEqual(await token.read.owner(), owner.account.address));
    assert.equal(await token.read.totalSupply(), 0n);
  });

  it('Should allow the owner to mint tokens', async () => {
    const [owner, user] = await viem.getWalletClients();
    const token = await viem.deployContract('FiLearnToken', [
      owner.account.address,
    ] as const);

    const mintAmount = 100n * 10n ** 18n;
    const userAddress = getAddress(user.account.address);

    await viem.assertions.emitWithArgs(
      token.write.mint([userAddress, mintAmount]),
      token,
      'Transfer',
      [zeroAddress, userAddress, mintAmount],
    );

    assert.equal(await token.read.balanceOf([userAddress]), mintAmount);
    assert.equal(await token.read.totalSupply(), mintAmount);
  });

  it('Should reject minting from a non-owner', async () => {
    const [owner, user] = await viem.getWalletClients();
    const token = await viem.deployContract('FiLearnToken', [
      getAddress(owner.account.address),
    ]);

    const mintAmount = 100n * 10n ** 18n;
    const userAddress = getAddress(user.account.address);

    await viem.assertions.revertWithCustomErrorWithArgs(
      token.write.mint([userAddress, mintAmount], {
        account: user.account,
      }),
      token,
      'OwnableUnauthorizedAccount',
      [getAddress(user.account.address)],
    );

    assert.equal(await token.read.balanceOf([userAddress]), 0n);
    assert.equal(await token.read.totalSupply(), 0n);
  });

  it('Should support multiple mints', async () => {
    const [owner, user] = await viem.getWalletClients();
    const token = await viem.deployContract('FiLearnToken', [
      getAddress(owner.account.address),
    ]);

    const amount1 = 50n * 10n ** 18n;
    const amount2 = 25n * 10n ** 18n;

    const userAddress = getAddress(user.account.address);
    await token.write.mint([userAddress, amount1]);
    await token.write.mint([userAddress, amount2]);

    assert.equal(await token.read.balanceOf([userAddress]), amount1 + amount2);
    assert.equal(await token.read.totalSupply(), amount1 + amount2);
  });

  it('Should allow token transfers', async () => {
    const [owner, user1, user2] = await viem.getWalletClients();

    const token = await viem.deployContract('FiLearnToken', [
      getAddress(owner.account.address),
    ]);

    const mintAmount = 100n * 10n ** 18n;

    await token.write.mint([getAddress(user1.account.address), mintAmount]);

    const transferAmount = 20n * 10n ** 18n;

    await token.write.transfer(
      [getAddress(user2.account.address), transferAmount],
      {
        account: user1.account,
      },
    );

    assert.equal(
      await token.read.balanceOf([getAddress(user2.account.address)]),
      transferAmount,
    );
  });
});
