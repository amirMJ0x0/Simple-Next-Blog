import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(3, { message: 'نام باید حداقل شامل ۳ کاراکتر باشد!' }),
  email: z.string().email({ message: 'ایمیل نامعتبر است!' }),
  password: z
    .string()
    .min(6, { message: 'رمز عبور باید حداقل شامل ۶ کاراکتر باشد' }),
});

export const loginSchema = z.object({
  email: z.string().email({ message: 'ایمیل نامعتبر است!' }),
  password: z
    .string()
    .min(6, { message: 'رمز عبور باید حداقل شامل ۶ کاراکتر باشد' }),
});

export const createPostSchema = z.object({
  title: z
    .string({ message: 'عنوان نباید خالی باشد' })
    .min(3, { message: 'عنوان باید حداقل شامل ۳ کاراکتر باشد' }),
  body: z.string({ message: 'توضیحات نباید خالی باشد!' }),
  image: z.string().url({ message: 'لطفا لینک یک عکس معتبر را وارد نمایید' }),
});
