import { auth } from '@/auth';
import { redirect } from 'next/navigation';

const DashboardPage = async () => {
  const session = await auth();

  if (!session?.user) {
    redirect('/sign-in?callbackUrl=/dashboard');
  }

  return (
    <div className='space-y-4'>
      <h1 className='text-2xl font-semibold'>Dashboard</h1>
      <p>Signed in as {session.user.email}</p>
    </div>
  );
};

export default DashboardPage;
