import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import AprApyCalculator from './apr-apy-calculator';

type Props = {
  source: string;
};

const components = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className='text-4xl font-bold tracking-tight mb-6' {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className='text-2xl font-semibold tracking-tight mt-10 mb-4'
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className='text-xl font-semibold mt-8 mb-3' {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className='leading-8 text-base text-foreground/90 mb-4' {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className='list-disc pl-6 space-y-2 mb-4' {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className='list-decimal pl-6 space-y-2 mb-4' {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className='leading-7' {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLElement>) => (
    <blockquote
      className='border-l-4 pl-4 italic text-muted-foreground my-6'
      {...props}
    />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code className='rounded bg-muted px-1.5 py-0.5 text-sm' {...props} />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className='rounded-lg bg-muted p-4 overflow-x-auto my-6' {...props} />
  ),

  AprApyCalculator,
};

const MdxContent = ({ source }: Props) => {
  return (
    <MDXRemote
      source={source}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
      }}
      components={components}
    />
  );
};

export default MdxContent;
