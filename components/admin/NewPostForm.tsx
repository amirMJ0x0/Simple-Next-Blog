'use client';

import { useForm } from 'react-hook-form';
import SubmitButton from '../ui/submit-button';
import z from 'zod';
import { createPostSchema } from '@/libs/validations';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreatePostAction } from '@/actions/post-actions';
import Alert from '../ui/alert';
type CreatePostFormData = z.infer<typeof createPostSchema>;
const NewPostForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<CreatePostFormData>({
    resolver: zodResolver(createPostSchema),
  });

  const onSubmit = async (data: CreatePostFormData) => {
    reset();

    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('body', data.body);
    formData.append('image', data.image);
    const res = await CreatePostAction(formData);

    if (res?.success) {
      return <Alert message={''} type='success' position='top-right' />;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
      <div className='flex flex-col gap-y-1'>
        <label htmlFor=''>عنوان</label>
        <input
          type='text'
          className={`w-full rounded-md border ${errors.title && 'border-red-500'} p-2 shadow-md outline-0 focus:border-2`}
          placeholder='پست جدید'
          {...register('title')}
        />
        {errors.title && (
          <i className='mt-1 text-sm text-red-500'>{errors.title.message}</i>
        )}
      </div>
      <div className='flex flex-col gap-y-1'>
        <label htmlFor=''>توضیحات</label>
        <textarea
          rows={5}
          className={`w-full rounded-md border ${errors.body && 'border-red-500'} p-2 shadow-md outline-0 focus:border-2`}
          placeholder='شرح پست'
          {...register('body')}
        />
        {errors.body && (
          <i className='mt-1 text-sm text-red-500'>{errors.body.message}</i>
        )}
      </div>
      <div className='flex flex-col gap-y-1'>
        <label htmlFor=''>تصویر</label>
        <input
          type='text'
          className={`w-full rounded-md border ${errors.image && 'border-red-500'} p-2 shadow-md outline-0 focus:border-2`}
          placeholder='اآدرس تصویر'
          {...register('image')}
        />
        {errors.image && (
          <i className='mt-1 text-sm text-red-500'>{errors.image.message}</i>
        )}
      </div>

      <SubmitButton pending={isSubmitting} />
    </form>
  );
};

export default NewPostForm;
