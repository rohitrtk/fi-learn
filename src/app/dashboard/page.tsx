import { auth } from '@/auth';
import MetricsCard from '@/components/dashboard/metrics-card';
import ModuleCard from '@/components/dashboard/module-card';
import { getDashboardModules, getDashboardStats } from '@/db/dashboard';
import { Activity, CircleCheck, NotebookPen } from 'lucide-react';
import { redirect } from 'next/navigation';

const DashboardPage = async () => {
  const session = await auth();

  if (!session?.user) {
    redirect('/sign-in?callbackUrl=/dashboard');
  }

  const [stats, modules] = await Promise.all([
    getDashboardStats(session.user.id),
    getDashboardModules(session.user.id),
  ]);

  return (
    <div className='w-full h-full space-y-8'>
      <h1 className='text-4xl font-semibold'>Dashboard</h1>
      <section className='flex gap-4'>
        <MetricsCard
          title='Modules Available'
          value={stats.modulesAvailable.toString()}
          icon={<NotebookPen />}
        />
        <MetricsCard
          title='Modules Completed'
          value={stats.modulesCompleted.toString()}
          icon={<CircleCheck />}
        />
        <MetricsCard
          title='Quiz Attempts'
          value={stats.quizAttempts.toString()}
          icon={<Activity />}
        />
      </section>
      <section className='space-y-4'>
        <h2 className='text-3xl font-semibold'>Modules</h2>
        <div className='flex flex-col gap-4'>
          {modules.map((module) => (
            <ModuleCard
              key={module.id}
              module={module}
              progress={module.progresses[0] ?? null}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
