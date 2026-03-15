import { auth } from '@/auth';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';

const HomePage = async () => {
  const session = await auth();

  const userLoggedIn = session?.user;

  return (
    <section className='flex flex-1 flex-col justify-center w-full h-full bg-transparent'>
      {/* https://www.vecteezy.com/vector-art/5051669-abstract-futuristic-technology-background-of-blue-random-bar-city-block-data */}
      <div className='fixed inset-0 -z-10 opacity-10 bg-[url("/bg.jpg")] bg-center bg-no-repeat bg-cover grayscale scale-x-[-1] invert-100 dark:invert-0' />
      <div className='fixed inset-0 -z-5 backdrop-blur-xs' />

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
