'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { z } from 'zod';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Spinner } from '@/components/ui/spinner';
import Link from 'next/link';

const signInSchema = z.object({
  email: z.email('Please enter a valid email address.'),
  password: z
    .string()
    .min(1, 'Password is required.')
    .min(8, 'Password must be at least 8 characters long.'),
});

type SignInFormValues = z.infer<typeof signInSchema>;

const SignInPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onBlur',
  });
  const [serverError, setServerError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const onSubmit = async (values: SignInFormValues) => {
    setServerError('');
    setLoading(true);

    const result = await signIn('credentials', {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl,
    });

    if (result?.error) {
      setServerError('Invalid email or password');
      setLoading(false);
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <div className='flex items-center justify-center w-full max-w-6xl'>
      <Card className='w-full max-w-md shadow-md'>
        <CardHeader>
          <CardTitle className='text-2xl font-semibold tracking-wide'>
            Sign In
          </CardTitle>
        </CardHeader>
        <CardContent className='space-y-5'>
          <form
            id='sign-in-form'
            onSubmit={form.handleSubmit(onSubmit)}
            className='space-y-4'
          >
            <FieldGroup>
              <Controller
                name='email'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor='sign-in-form-email'
                      className='text-foreground'
                    >
                      Email
                    </FieldLabel>
                    <Input
                      {...field}
                      id='sign-in-form-email'
                      placeholder='Email address'
                      autoComplete='off'
                      className='text-foreground'
                      type='email'
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name='password'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor='sign-in-form-password'
                      className='text-foreground'
                    >
                      Password
                    </FieldLabel>
                    <Input
                      {...field}
                      id='sign-in-form-password'
                      placeholder='Password'
                      autoComplete='off'
                      className='text-foreground'
                      type='password'
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className='flex flex-col items-center justify-center gap-5'>
          <Field orientation='horizontal'>
            {loading ? (
              <div className='mx-auto'>
                <Spinner className='size-9' />
              </div>
            ) : (
              <Button type='submit' className='w-full' form='sign-in-form'>
                Sign In
              </Button>
            )}
          </Field>

          {serverError && <pre className='text-red-500'>{serverError}</pre>}

          <div>
            <Link href='/sign-up'>Need an account? Sign up here</Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default SignInPage;
