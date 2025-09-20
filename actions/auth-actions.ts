'use server';

import prismadb from '@/libs/prismadb';
import { registerSchema } from '@/libs/validations';
import { hash } from 'bcrypt';
import z from 'zod';

export const registerUserAction = async (formdata: FormData) => {
  try {
    const { name, email, password } = registerSchema.parse(
      Object.fromEntries(formdata.entries()),
    );

    const existingUser = await prismadb.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      return { error: 'کاربری با این ایمیل از قبل وجود دارد.', success: false };
    }

    const hashedPassword = await hash(password as string, 12);

    const user = await prismadb.user.create({
      data: {
        name: name,
        email: email,
        hashedPassword,
      },
    });

    if (!user) return { success: false, error: 'ثبت‌نام با خطا مواجه شد.' };

    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: 'اطلاعات ورودی نامعتبر است.',
        issues: error.issues,
      };
    }
    console.error('RegisterUserAction error:', error);
    return { success: false, error: 'ثبت‌نام با خطا مواجه شد.' };
  }
};
