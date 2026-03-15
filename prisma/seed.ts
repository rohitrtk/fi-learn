import { prisma } from '@/lib/prisma';

const main = async () => {
  await prisma.module.create({
    data: {
      title: 'Bitcoin',
      slug: 'bitcoin',
      category: 'CRYPTO_BASICS',
      summary: 'Learn about what Bitcoin is and why it exists.',
      mdxPath: 'crypto-basics/bitcoin',
      order: 1,
      isPublished: true,
      passingScore: 70,
    },
  });

  await prisma.module.create({
    data: {
      title: 'Altcoins',
      slug: 'altcoins',
      category: 'CRYPTO_BASICS',
      summary: 'Learn about what Altcoins are and why they exist.',
      mdxPath: 'crypto-basics/altcoins',
      order: 2,
      isPublished: true,
      passingScore: 70,
    },
  });

  await prisma.module.create({
    data: {
      title: 'Blockchain',
      slug: 'blockchain',
      category: 'CRYPTO_BASICS',
      summary: `Learn about what Blockchain is and why it's useful.`,
      mdxPath: 'crypto-basics/blockchain',
      order: 3,
      isPublished: true,
      passingScore: 70,
    },
  });

  await prisma.module.create({
    data: {
      title: 'Mutual Funds',
      slug: 'mutual-funds',
      category: 'TRADFI',
      summary: 'Learn about what Mutual Funds are.',
      mdxPath: 'tradfi/mutual-funds',
      order: 3,
      isPublished: true,
      passingScore: 70,
    },
  });

  await prisma.module.create({
    data: {
      title: 'Exchange Traded Funds (ETFs)',
      slug: 'exchange-traded-funds',
      category: 'TRADFI',
      summary: 'Learn about what Exchange Traded Funds are and why they exist.',
      mdxPath: 'tradfi/exchange-traded-funds',
      order: 4,
      isPublished: true,
      passingScore: 70,
    },
  });

  await prisma.module.create({
    data: {
      title: 'APR vs APY',
      slug: 'apr-vs-apy',
      category: 'TRADFI',
      summary: 'Learn about the differences between APR and APY.',
      mdxPath: 'tradfi/apr-vs-apy',
      order: 4,
      isPublished: true,
      passingScore: 70,
    },
  });
};

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
