import { Module } from '@/generated/prisma/client';
import { Badge } from '../ui/badge';
import Link from 'next/link';
import { Card, CardContent, CardHeader } from '../ui/card';
import ModuleCategoryBadge from './module-category-badge';

type Props = {
  module: Module;
  progress: {
    id: string;
    isCompleted: boolean;
    completedAt: Date | null;
    bestScore: number;
    attemptsCount: number;
    lastAttemptAt: Date | null;
  } | null;
};

const ModuleCard = ({ module, progress }: Props) => {
  return (
    <Link href={`modules/${module.slug}`}>
      <Card className='shadow-sm'>
        <CardHeader className='text-2xl font-semibold'>
          {module.title}
        </CardHeader>
        <CardContent>
          <p className='text-muted-foreground text-lg'>{module.summary}</p>
          <div className='flex mt-3 gap-1'>
            <Badge variant='outline' className='bg-muted'>
              {progress?.isCompleted ? 'Completed' : 'Not Started'}
            </Badge>
            <ModuleCategoryBadge category={module.category} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ModuleCard;
