import clsx from 'clsx';
import { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
//A function that merges classnames that has conflicts
export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

export const getSummaryOfDescriptions = (input: string, numWords: number) => {
  const words = input.split(' ');
  const firstWords = words.slice(0, numWords);

  return firstWords.join(' ');
};
