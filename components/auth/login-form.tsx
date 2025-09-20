'use client';

import SubmitButton from '../ui/submit-button';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import z from 'zod';
import { loginSchema } from '@/libs/validations';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Alert from '../ui/alert';

type LoginFormData = z.infer<typeof loginSchema>;

const LoginForm = () => {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);

    const result = await signIn('credentials', {
      ...data,
      redirect: false, // Prevents automatic redirect to the page
    });

    if (result?.error) {
      setServerError('ایمیل یا رمز عبور اشتباه است.');
      console.log(result.error);
    } else {
      router.push('/');
      router.refresh();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='mx-auto flex w-96 flex-col gap-y-5'
    >
      <h2 className='text-3xl font-bold'>ورود</h2>
      <div>
        <input
          type='email'
          placeholder='ایمیل'
          className={`w-full rounded-md border ${errors.email && 'border-red-500'} p-2 shadow-sm outline-0 focus:border-2`}
          {...register('email')}
          name='email'
        />
        {errors.email && (
          <i className='mt-1 text-sm text-red-500'>{errors.email.message}</i>
        )}
      </div>

      <div>
        <input
          type='password'
          placeholder='رمز عبور'
          className={`w-full rounded-md border ${errors.password && 'border-red-500'} p-2 shadow-sm outline-0 focus:border-2`}
          {...register('password')}
          name='password'
        />
        {errors.password && (
          <i className='mt-1 text-sm text-red-500'>{errors.password.message}</i>
        )}
      </div>

      {serverError && (
        <Alert
          message={serverError}
          type='error'
          position='top-right'
          onClose={() => setServerError(null)}
        />
      )}

      <SubmitButton buttonText='ورود' pending={isSubmitting} />
    </form>
  );
};

export default LoginForm;
