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

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const ModulePage = async ({ params }: Props) => {
  const { slug } = await params;
  console.log(slug);
  const moduleData = await prisma.module.findUnique({
    where: { slug },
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

  return (
    <div className='mx-auto w-full max-w-4xl px-6 py-10'>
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
      <header className='my-10 space-y-3'>
        <p className='text-sm font-medium uppercase tracking-wide text-muted-foreground'>
          {moduleData.category.replace('_', ' ')}
        </p>
        <h1 className='text-4xl font-bold tracking-tight'>
          {moduleData.title}
        </h1>
        {moduleData.summary ? (
          <p className='text-lg text-muted-foreground'>{moduleData.summary}</p>
        ) : null}
      </header>

      <article className='prose prose-neutral dark:prose-invert max-w-none'>
        <MdxContent source={mdxSource} />
      </article>
    </div>
  );
};

export default ModulePage;
