import { auth } from '@/auth';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';

const HomePage = async () => {
  const session = await auth();

  const userLoggedIn = session?.user;

  return (
    <section className='flex flex-1 flex-col justify-center w-full h-full bg-transparent'>
      <h1 className='text-8xl tracking-tight text-foreground font-semibold'>
        FiLearn
      </h1>
      <p className='text-xl text-muted-foreground max-w-2xl'>
        The online learning platform designed to help you understand finance,
        crypto, and investing through interactive lessons and quizzes.
      </p>
      <Link
        className='mt-3 text-muted-foreground text-lg items-center justify-start inline-flex'
        href={userLoggedIn ? '/dashboard' : '/sign-up'}
      >
        <span className='shrink flex border-b'>
          {userLoggedIn ? 'Continue Learning' : 'Get Started Now'}{' '}
          <ArrowRightIcon />
        </span>
      </Link>
    </section>
  );
};
export default HomePage;
