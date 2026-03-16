import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { isAddress } from 'viem';
import { mintRewardTokens } from '@/lib/web3/blockchain/reward-token';

type RouteContext = {
  params: Promise<{
    moduleId: string;
  }>;
};

export async function POST(req: Request, { params }: RouteContext) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const { moduleId } = await params;
  const body = await req.json();

  if (!body.wallet) {
    return NextResponse.json(
      { error: 'No wallet address provided' },
      { status: 400 },
    );
  }

  if (!isAddress(body.wallet)) {
    return NextResponse.json(
      { error: 'Invalid wallet address provided' },
      { status: 400 },
    );
  }

  const moduleData = await prisma.module.findUnique({
    where: { id: moduleId },
    include: {
      questions: {
        orderBy: { order: 'asc' },
      },
    },
  });

  if (!moduleData) {
    return NextResponse.json({ error: 'Module not found.' }, { status: 404 });
  }

  const moduleProgress = await prisma.moduleProgress.findUnique({
    where: {
      userId_moduleId: {
        userId: session.user!.id,
        moduleId: moduleData.id,
      },
    },
  });

  if (!moduleProgress) {
    return NextResponse.json(
      { error: 'Module progress not found.' },
      { status: 404 },
    );
  }

  if (!moduleProgress.isCompleted) {
    return NextResponse.json(
      { error: 'Module has not been completed.' },
      { status: 400 },
    );
  }

  if (moduleProgress.rewardClaimed) {
    return NextResponse.json(
      { error: 'Module reward has already been claimed' },
      { status: 400 },
    );
  }

  try {
    const rewardAmount = moduleData.rewardAmount;
    const { hash } = await mintRewardTokens(body.wallet, rewardAmount);

    await prisma.moduleProgress.update({
      where: {
        userId_moduleId: {
          userId: session.user.id,
          moduleId: moduleData.id,
        },
      },
      data: {
        rewardClaimed: true,
        rewardClaimedAt: new Date(),
        rewardTxHash: hash,
        rewardWallet: body.wallet,
      },
    });

    return NextResponse.json({
      success: true,
      txHash: hash,
      rewardAmount,
    });
  } catch (err) {
    console.error('Reward claim failed:', err);
    return NextResponse.json(
      { error: 'Failed to mint reward tokens' },
      { status: 500 },
    );
  }
}
