'use client';

import { useState } from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

const signUpSchema = z
  .object({
    name: z.string().min(4, 'Name must be atleast 4 characters'),
    email: z.email('Please enter a valid email address'),
    password: z
      .string()
      .min(1, 'Password is required')
      .min(8, 'Password must be at least 8 characters long.'),
    confirmPassword: z.string().min(1, 'Confirm password is required'),
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        code: 'custom',
        message: 'Passwords must match.',
        path: ['confirmPassword'],
      });
    }
  });

type SignUpFormValues = z.infer<typeof signUpSchema>;

const SignUpPage = () => {
  const router = useRouter();

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onBlur',
  });
  const [serverError, setServerError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const onSubmit = async (values: SignUpFormValues) => {
    setServerError('');
    setLoading(true);

    try {
      const res = await fetch('/api/sign-up', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
        }),
      });

      if (res.status !== 200) {
        const { error } = await res.json();
        setServerError(error);
        return;
      }

      const result = await signIn('credentials', {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.error) {
        setServerError('Account created, but automatic sign-in failed');
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      setServerError('Sorry, something went wrong');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex items-center justify-center w-full max-w-6xl'>
      <Card className='w-full max-w-md shadow-md'>
        <CardHeader>
          <CardTitle className='text-2xl font-semibold tracking-wide'>
            Sign Up
          </CardTitle>
        </CardHeader>
        <CardContent className='space-y-5'>
          <form
            id='sign-up-form'
            onSubmit={form.handleSubmit(onSubmit)}
            className='space-y-4'
          >
            <FieldGroup>
              <Controller
                name='name'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor='sign-up-form-name'
                      className='text-foreground'
                    >
                      Name
                    </FieldLabel>
                    <Input
                      {...field}
                      id='sign-up-form-name'
                      placeholder='Name'
                      autoComplete='off'
                      className='text-foreground'
                      type='text'
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name='email'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor='sign-up-form-email'
                      className='text-foreground'
                    >
                      Email
                    </FieldLabel>
                    <Input
                      {...field}
                      id='sign-up-form-email'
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
                      htmlFor='sign-up-form-password'
                      className='text-foreground'
                    >
                      Password
                    </FieldLabel>
                    <Input
                      {...field}
                      id='sign-up-form-password'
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

              <Controller
                name='confirmPassword'
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      htmlFor='sign-up-form-confirm-password'
                      className='text-foreground'
                    >
                      Confirm Password
                    </FieldLabel>
                    <Input
                      {...field}
                      id='sign-up-form-confirm-password'
                      placeholder='Confirm password'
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
              <Button type='submit' className='w-full' form='sign-up-form'>
                Sign Up
              </Button>
            )}
          </Field>

          {serverError && <pre className='text-red-500'>{serverError}</pre>}

          <div>
            <Link href='/sign-in'>Have an account already? Sign in here</Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default SignUpPage;
