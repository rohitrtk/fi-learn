import Link from 'next/link';

const NotFound = () => {
  return (
    <div className='flex flex-col items-center justify-center w-full max-w-6xl'>
      <h1 className='text-2xl font-semibold tracking-tight'>
        404 - Page Not Found
      </h1>
      <p>
        Sorry, but the page you&apos;re looking for doesn&apos;t seem to exist
      </p>
      <Link className='mt-6' href='/'>
        Return Home
      </Link>
    </div>
  );
};

export default NotFound;
