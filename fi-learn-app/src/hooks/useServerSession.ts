import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import type { Session } from 'next-auth';

/**
 * Returns the session if a user is signed in. Otherwise, redirects to the sign in page.
 */
const useServerSession = async () => {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/sign-in');
  }

  return session;
};

export default useServerSession;
