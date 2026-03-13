'use client';

import { signOut } from 'next-auth/react';

const SignOutButton = () => {
  return (
    <button
      className='rounded-md border px-4 py-2'
      onClick={() => signOut({ callbackUrl: '/' })}
    >
      Sign Out
    </button>
  );
};

export default SignOutButton;
