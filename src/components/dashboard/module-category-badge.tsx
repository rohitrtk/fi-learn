import { ModuleCategory } from '@/generated/prisma/enums';
import { Badge } from '../ui/badge';

type Props = {
  category: ModuleCategory;
};

const CATEGORY_MAPPING: Record<ModuleCategory, string> = {
  CRYPTO_BASICS: 'Crypto Basics',
  DEFI: 'Decentralized Finance',
  TRADFI: 'Traditional Finance',
};

const ModuleCategoryBadge = ({ category }: Props) => {
  const mapped = CATEGORY_MAPPING[category];

  return (
    <Badge variant='outline' className='bg-muted'>
      {mapped}
    </Badge>
  );
};

export default ModuleCategoryBadge;
