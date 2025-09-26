import { getSummaryOfDescriptions } from '@/libs/utils';
import { Post } from '@prisma/client';
import { MoveLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const BlogCard = ({ id, image, title, address, body }: Post) => {
  return (
    <Link
      key={id}
      href={`/blog/${address}`}
      className='flex flex-row-reverse gap-y-1 border-0 pt-8 max-sm:justify-between sm:flex-col sm:rounded-md sm:pt-0 sm:!shadow-lg sm:!transition sm:duration-500 sm:ease-out sm:hover:!scale-105 sm:hover:!shadow-2xl'
    >
      <div className='relative h-44 w-48 overflow-hidden rounded-md sm:w-full sm:rounded-t-md sm:rounded-b-none'>
        <Image
          src={image}
          alt={title}
          fill
          sizes='(max-width: 640px) 192px, (max-width: 768px) 50vw, 33vw'
          className='object-cover'
        />
      </div>
      <div className='flex flex-col justify-between p-2'>
        <div className='space-y-3'>
          <h2 className='font-bold'>{title}</h2>
          <p className='text-gray-600'>
            {getSummaryOfDescriptions(body, 10)} ...
          </p>
        </div>
        <div className='flex items-center justify-center gap-x-2 rounded-full bg-gray-200 px-3 py-2 sm:hidden'>
          <p className='text-xs'>ادامه مطلب</p>
          <MoveLeft className='size-4' />
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
