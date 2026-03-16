import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';
import { CircleCheck, CircleX } from 'lucide-react';

type Props = {
  status: 'Complete' | 'Not Complete';
};

const ModuleCompleteBadge = ({ status }: Props) => {
  return (
    <Badge
      className={
        status === 'Complete'
          ? 'bg-green-600 dark:bg-green-200'
          : 'bg-red-600 dark:bg-red-400'
      }
    >
      {status === 'Complete' ? <CircleCheck /> : <CircleX />}
      {status === 'Complete' ? 'Complete' : 'Incomplete'}
    </Badge>
  );
};

export default ModuleCompleteBadge;
