'use client';

type SubmitButtonProps = {
  buttonText?: string;
  pending: boolean;
};
const SubmitButton = ({ buttonText = 'ثبت', pending }: SubmitButtonProps) => {
  return (
    <button
      type='submit'
      disabled={pending}
      className='cursor-pointer rounded-md bg-black px-7 py-2 text-white hover:bg-gray-800 disabled:bg-gray-400'
    >
      {pending ? `در حال ${buttonText}...` : `${buttonText}`}
    </button>
  );
};

export default SubmitButton;
