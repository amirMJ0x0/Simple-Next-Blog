'use client';

import { registerUserAction } from '@/actions/auth-actions';
import SubmitButton from '../ui/submit-button';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import z from 'zod';
import { registerSchema } from '@/libs/validations';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Alert from '../ui/alert';

type RegisterFormData = z.infer<typeof registerSchema>;
const RegisterForm = () => {
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setServerError(null);

    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('password', data.password);

    const result = await registerUserAction(formData);
    if (result?.success) {
      await signIn('credentials', {
        email: data.email,
        password: data.password,
        callbackUrl: '/',
      });
    }
    if (result?.error) {
      setServerError(result.error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='mx-auto flex w-96 flex-col gap-y-5'
    >
      <h2 className='text-3xl font-bold'>ثبت نام</h2>
      <div>
        <input
          type='text'
          placeholder='نام'
          className={`w-full rounded-md border ${errors.name && 'border-red-500'} p-2 shadow-sm outline-0 focus:border-2`}
          {...register('name')}
          name='name'
        />
        {errors.name && (
          <i className='mt-1 text-sm text-red-500'>{errors.name.message}</i>
        )}
      </div>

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

      <SubmitButton pending={isSubmitting} />
    </form>
  );
};

export default RegisterForm;
