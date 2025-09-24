'use client';

import { DeletePostAction } from '@/actions/post-actions';
import { Trash } from 'lucide-react';

type DeletePostButtonProps = {
  id: number;
};
const DeletePostButton = ({ id }: DeletePostButtonProps) => {
  return (
    <button
      className='rounded-md bg-gray-100 p-4 text-rose-500 shadow-md hover:bg-gray-200'
      onClick={async (e) => {
        e.preventDefault();
        await DeletePostAction(id);
      }}
    >
      <Trash className='size-5' />
    </button>
  );
};

export default DeletePostButton;
