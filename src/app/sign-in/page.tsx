'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';

const SignInPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError('');

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
      callbackUrl,
    });

    if (result?.error) {
      setError('Invalid email or password');
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <div className='mx-auto max-w-md py-12'>
      <h1 className='mb-6 text-2xl font-semibold'>Sign In</h1>

      <form onSubmit={handleSubmit} className='space-y-4'>
        <input
          className='w-full rounded-md border py-3'
          type='email'
          placeholder='Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className='w-full rounded-md border py-3'
          type='password'
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error ? <p className='text-sm text-red-500'>{error}</p> : null}
        <button className='w-full rounded-md border px-4 py-3' type='submit'>
          Sign In
        </button>
      </form>
    </div>
  );
};

export default SignInPage;
