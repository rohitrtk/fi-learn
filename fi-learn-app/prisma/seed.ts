import { prisma } from '@/lib/prisma';
import createModules from './create-modules';
import createQuizzes from './create-quizzes';

const main = async () => {
  await Promise.all([createModules(), createQuizzes()]);
};

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
