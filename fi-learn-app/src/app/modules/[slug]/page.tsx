import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getModuleMdxContent } from '@/lib/mdx';
import MdxContent from '@/components/mdx/mdx-content';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import Link from 'next/link';
import { Item, ItemContent } from '@/components/ui/item';
import QuizForm from '@/components/quiz/quiz-form';
import { Separator } from '@/components/ui/separator';
import useServerSession from '@/hooks/useServerSession';
import { Badge } from '@/components/ui/badge';
import ModuleCompleteBadge from '@/components/module/module-complete-badge';

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const ModulePage = async ({ params }: Props) => {
  const session = await useServerSession();

  const { slug } = await params;

  const moduleData = await prisma.module.findUnique({
    where: { slug },
    include: {
      questions: {
        orderBy: {
          order: 'asc',
        },
        include: {
          options: {
            orderBy: {
              order: 'asc',
            },
            select: {
              id: true,
              text: true,
              order: true,
            },
          },
        },
      },
      progresses: {
        where: {
          userId: session.user?.id,
        },
        select: {
          id: true,
          isCompleted: true,
          completedAt: true,
          bestScore: true,
          attemptsCount: true,
          rewardClaimed: true,
          rewardClaimedAt: true,
        },
      },
    },
  });

  if (!moduleData || !moduleData.isPublished) {
    notFound();
  }

  let mdxSource: string = '';
  try {
    mdxSource = await getModuleMdxContent(moduleData.mdxPath);
  } catch (err) {
    console.error('An error occured trying to get module content:', err);
    notFound();
  }

  const hasQuestions = moduleData.questions.length > 0;
  const progress = moduleData.progresses[0] ?? null;

  return (
    <Item
      className='mx-auto w-full max-w-6xl px-6 py-10 bg-background shadow-md'
      variant='outline'
    >
      <ItemContent>
        <div className='flex justify-between'>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href='/dashboard'>Dashboard</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href='/'>Modules</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div>
            <ModuleCompleteBadge
              status={progress?.isCompleted ? 'Complete' : 'Not Complete'}
            />
          </div>
        </div>

        <header className='my-10 space-y-3'>
          <p className='text-sm font-medium uppercase tracking-wide text-muted-foreground'>
            {moduleData.category.replace('_', ' ')}
          </p>
          <h1 className='text-4xl font-bold tracking-tight'>
            {moduleData.title}
          </h1>
          {moduleData.summary ? (
            <p className='text-lg text-muted-foreground'>
              {moduleData.summary}
            </p>
          ) : null}
        </header>

        <article className='prose prose-neutral dark:prose-invert max-w-none'>
          <MdxContent source={mdxSource} />
        </article>

        <Separator />
        <QuizForm
          hasQuestions={hasQuestions}
          moduleId={moduleData.id}
          questions={moduleData.questions}
          rewardAmount={moduleData.rewardAmount}
          initialProgress={
            progress
              ? {
                  isCompleted: progress.isCompleted,
                  rewardClaimed: progress.rewardClaimed,
                  bestScore: progress.bestScore,
                }
              : null
          }
        />
      </ItemContent>
    </Item>
  );
};

export default ModulePage;
