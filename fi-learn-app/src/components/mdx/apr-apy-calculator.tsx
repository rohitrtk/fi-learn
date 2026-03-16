'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '../ui/button';
import { ArrowLeftRight } from 'lucide-react';

const COMPOUNDING_OPTIONS = [
  { label: 'Yearly', value: 1 },
  { label: 'Quarterly', value: 4 },
  { label: 'Monthly', value: 12 },
  { label: 'Daily', value: 365 },
];

const calculatorSchema = z.object({
  principal: z.coerce.number<number>().min(0),
  rate: z.coerce.number<number>().min(0),
  years: z.coerce.number<number>().min(0),
  compoundsPerYear: z.coerce.number<number>().int().positive(),
});

type CalculatorFormValues = z.infer<typeof calculatorSchema>;
type CalculatorMode = 'APR_TO_APY' | 'APY_TO_APR';

const AprApyCalculator = () => {
  const [mode, setMode] = useState<CalculatorMode>('APR_TO_APY');
  const form = useForm<CalculatorFormValues>({
    resolver: zodResolver(calculatorSchema),
    defaultValues: {
      principal: 1000,
      rate: 12,
      years: 1,
      compoundsPerYear: 12,
    },
    mode: 'onChange',
  });

  const values = form.watch();

  const results = useMemo(() => {
    const parsed = calculatorSchema.safeParse(values);

    if (!parsed.success) {
      return {
        aprPercent: 0,
        apyPercent: 0,
        finalBalance: 0,
        interestEarned: 0,
      };
    }

    const { principal, rate, years, compoundsPerYear } = parsed.data;
    const inputDecimal = rate / 100;

    let aprDecimal = 0;
    let apyDecimal = 0;

    if (mode === 'APR_TO_APY') {
      aprDecimal = inputDecimal;
      apyDecimal = (1 + aprDecimal / compoundsPerYear) ** compoundsPerYear - 1;
    } else {
      apyDecimal = inputDecimal;
      aprDecimal =
        compoundsPerYear * ((1 + apyDecimal) ** (1 / compoundsPerYear) - 1);
    }

    const finalBalance =
      principal *
      (1 + aprDecimal / compoundsPerYear) ** (compoundsPerYear * years);

    const interestEarned = finalBalance - principal;

    return {
      aprPercent: aprDecimal * 100,
      apyPercent: apyDecimal * 100,
      finalBalance,
      interestEarned,
    };
  }, [values, mode]);

  const toggleMode = () => {
    form.setValue(
      'rate',
      mode === 'APR_TO_APY' ? results.apyPercent : results.aprPercent,
    );
    setMode(mode === 'APR_TO_APY' ? 'APY_TO_APR' : 'APR_TO_APY');
  };

  return (
    <Card className='my-8'>
      <CardHeader>
        <div className='flex items-center justify-between gap-4'>
          <CardTitle className='font-semibold'>
            Convert {mode === 'APR_TO_APY' ? 'APR to APY' : 'APY to APR'}
          </CardTitle>
          <Button
            type='button'
            variant='outline'
            onClick={toggleMode}
            size='icon'
            className='cursor-pointer'
          >
            <ArrowLeftRight />
          </Button>
        </div>
      </CardHeader>

      <CardContent className='space-y-6'>
        <div className='grid gap-4 md:grid-cols-2'>
          <div className='space-y-2'>
            <Label htmlFor='principal'>Starting amount</Label>
            <Input
              id='principal'
              type='number'
              min='0'
              {...form.register('principal')}
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='rate'>
              {mode === 'APR_TO_APY' ? 'APR (%)' : 'APY (%)'}
            </Label>
            <Input
              id='rate'
              type='number'
              min='0'
              step='0.01'
              {...form.register('rate')}
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='years'>Years</Label>
            <Input
              id='years'
              type='number'
              min='1'
              {...form.register('years')}
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='compoundsPerYear'>Compounding frequency</Label>
            <select
              id='compoundsPerYear'
              className='flex h-9 w-full rounded-md border bg-background px-3 py-1 text-sm'
              {...form.register('compoundsPerYear')}
            >
              {COMPOUNDING_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className='grid gap-4 md:grid-cols-4'>
          <div className='rounded-lg border p-4'>
            <p className='text-sm text-muted-foreground'>APR</p>
            <p className='text-2xl font-semibold'>
              {formatPercent(results.aprPercent)}
            </p>
          </div>

          <div className='rounded-lg border p-4'>
            <p className='text-sm text-muted-foreground'>APY</p>
            <p className='text-2xl font-semibold'>
              {formatPercent(results.apyPercent)}
            </p>
          </div>

          <div className='rounded-lg border p-4'>
            <p className='text-sm text-muted-foreground'>Final balance</p>
            <p className='text-2xl font-semibold'>
              {formatCurrency(results.finalBalance)}
            </p>
          </div>

          <div className='rounded-lg border p-4'>
            <p className='text-sm text-muted-foreground'>Interest earned</p>
            <p className='text-2xl font-semibold'>
              {formatCurrency(results.interestEarned)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AprApyCalculator;
