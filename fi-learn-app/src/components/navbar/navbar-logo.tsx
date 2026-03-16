'use client';

import { useRouter } from 'next/navigation';

const NavbarLogo = () => {
  const router = useRouter();

  return (
    <div
      className='text-3xl cursor-pointer tracking-tight'
      onClick={() => {
        router.push('/');
      }}
    >
      FiLearn
    </div>
  );
};

export default NavbarLogo;
