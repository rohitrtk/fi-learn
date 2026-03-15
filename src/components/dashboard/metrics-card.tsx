import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

type Props = {
  title: string;
  value: string;
};

const MetricsCard = ({ title, value }: Props) => {
  return (
    <Card className='max-w-6xl w-6xl shadow-sm'>
      <CardHeader>
        <CardTitle className='tracking-tight text-xl text-muted-foreground'>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className='flex flex-col gap-3'>
        <p className='text-3xl font-semibold tracking-tight'>{value}</p>
      </CardContent>
    </Card>
  );
};

export default MetricsCard;
