import { prisma } from '@/lib/prisma';

export const getDashboardModules = async (userId: string) => {
  return await prisma.module.findMany({
    where: {
      isPublished: true,
    },
    orderBy: [{ category: 'asc' }, { order: 'asc' }],
    include: {
      progresses: {
        where: {
          userId,
        },
        select: {
          id: true,
          isCompleted: true,
          bestScore: true,
          attemptsCount: true,
          lastAttemptAt: true,
          completedAt: true,
        },
      },
    },
  });
};

export const getDashboardStats = async (userId: string) => {
  const [modulesAvailable, modulesCompleted, quizAttempts] = await Promise.all([
    prisma.module.count({
      where: {
        isPublished: true,
      },
    }),
    prisma.moduleProgress.count({
      where: {
        userId,
        isCompleted: true,
      },
    }),
    prisma.quizAttempt.count({
      where: {
        userId,
      },
    }),
  ]);

  return {
    modulesAvailable,
    modulesCompleted,
    quizAttempts,
  };
};
