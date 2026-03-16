import { ModuleUncheckedCreateInput } from '@/generated/prisma/models';
import { prisma } from '@/lib/prisma';

const modules: ModuleUncheckedCreateInput[] = [
  {
    title: 'Bitcoin',
    slug: 'bitcoin',
    category: 'CRYPTO_BASICS',
    summary: 'Learn about what Bitcoin is and why it exists.',
    mdxPath: 'crypto-basics/bitcoin',
    order: 1,
    isPublished: true,
    passingScore: 70,
  },
  {
    title: 'Altcoins',
    slug: 'altcoins',
    category: 'CRYPTO_BASICS',
    summary: 'Learn about what Altcoins are and why they exist.',
    mdxPath: 'crypto-basics/altcoins',
    order: 2,
    isPublished: true,
    passingScore: 70,
  },
  {
    title: 'Blockchain',
    slug: 'blockchain',
    category: 'CRYPTO_BASICS',
    summary: `Learn about what Blockchain is and why it's useful.`,
    mdxPath: 'crypto-basics/blockchain',
    order: 3,
    isPublished: true,
    passingScore: 70,
  },
  {
    title: 'Mutual Funds',
    slug: 'mutual-funds',
    category: 'TRADFI',
    summary: 'Learn about what Mutual Funds are.',
    mdxPath: 'tradfi/mutual-funds',
    order: 3,
    isPublished: true,
    passingScore: 70,
  },
  {
    title: 'Exchange Traded Funds (ETFs)',
    slug: 'exchange-traded-funds',
    category: 'TRADFI',
    summary: 'Learn about what Exchange Traded Funds are and why they exist.',
    mdxPath: 'tradfi/exchange-traded-funds',
    order: 4,
    isPublished: true,
    passingScore: 70,
  },
  {
    title: 'APR vs APY',
    slug: 'apr-vs-apy',
    category: 'TRADFI',
    summary: 'Learn about the differences between APR and APY.',
    mdxPath: 'tradfi/apr-vs-apy',
    order: 5,
    isPublished: true,
    passingScore: 70,
  },
];

const createModules = async () => {
  for (const moduleData of modules) {
    await prisma.module.upsert({
      where: {
        slug: moduleData.slug,
      },
      update: moduleData,
      create: moduleData,
    });
  }
};

export default createModules;
