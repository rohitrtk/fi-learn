'use client';

import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';
import { LogIn } from 'lucide-react';

const NavbarSignInButton = () => {
  const router = useRouter();

  return (
    <Button
      variant='outline'
      size='icon'
      className='cursor-pointer size-9'
      onClick={() => {
        router.push('/sign-in');
      }}
    >
      <LogIn />
    </Button>
  );
};

export default NavbarSignInButton;
