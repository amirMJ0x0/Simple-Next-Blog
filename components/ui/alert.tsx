'use client';

import { useEffect, useState } from 'react';

// Define the props for the Alert component
type AlertProps = {
  message: string;
  type?: 'error' | 'success' | 'info' | 'warning';
  position?:
    | 'top-right'
    | 'top-left'
    | 'bottom-right'
    | 'bottom-left'
    | 'top-center'
    | 'bottom-center';
  duration?: number;
  theme?: 'light' | 'dark';
  onClose?: () => void;
};

const Alert = ({
  message,
  type = 'info',
  position = 'top-right',
  duration = 5000,
  theme = 'light',
  onClose,
}: AlertProps) => {
  const [isVisible, setIsVisible] = useState(true);

  // Define position classes
  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
  };

  const themeClasses = {
    light: {
      alert: 'bg-gray-200 text-gray-800',
      button: 'bg-gray-200 text-gray-500 hover:bg-gray-300 focus:ring-gray-400',
      icon: 'text-gray-600',
    },
    dark: {
      alert: 'bg-gray-800 text-gray-200',
      button: 'bg-gray-800 text-gray-400 hover:bg-gray-700 focus:ring-gray-600',
      icon: 'text-gray-400',
    },
  };

  // Define class sets for different alert types
  const typeClasses = {
    error: {
      light: {
        alert: 'bg-red-200 text-red-800',
        icon: 'text-red-600',
        button: 'bg-red-200 text-red-500 hover:bg-red-300 focus:ring-red-400',
      },
      dark: {
        alert: 'bg-red-800 text-red-400',
        icon: 'text-red-400',
        button: 'bg-red-800 text-red-400 hover:bg-red-700 focus:ring-red-600',
      },
    },
    success: {
      light: {
        alert: 'bg-green-200 text-green-800',
        icon: 'text-green-600',
        button:
          'bg-green-200 text-green-500 hover:bg-green-300 focus:ring-green-400',
      },
      dark: {
        alert: 'bg-green-800 text-green-400',
        icon: 'text-green-400',
        button:
          'bg-green-800 text-green-400 hover:bg-green-700 focus:ring-green-600',
      },
    },
    info: {
      light: {
        alert: 'bg-blue-200 text-blue-800',
        icon: 'text-blue-600',
        button:
          'bg-blue-200 text-blue-500 hover:bg-blue-300 focus:ring-blue-400',
      },
      dark: {
        alert: 'bg-blue-800 text-blue-400',
        icon: 'text-blue-400',
        button:
          'bg-blue-800 text-blue-400 hover:bg-blue-700 focus:ring-blue-600',
      },
    },
    warning: {
      light: {
        alert: 'bg-yellow-200 text-yellow-800',
        icon: 'text-yellow-600',
        button:
          'bg-yellow-200 text-yellow-500 hover:bg-yellow-300 focus:ring-yellow-400',
      },
      dark: {
        alert: 'bg-yellow-800 text-yellow-300',
        icon: 'text-yellow-300',
        button:
          'bg-yellow-800 text-yellow-300 hover:bg-yellow-700 focus:ring-yellow-600',
      },
    },
  };

  // Get the correct classes based on the 'type' prop
  const selectedClasses = typeClasses[type][theme];

  // Effect for auto-dismissal
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onClose) {
          onClose();
        }
      }, duration);
      return () => clearTimeout(timer); // Cleanup on component unmount or prop change
    }
  }, [duration, onClose]);

  if (!isVisible) {
    return null;
  }

  // Handle manual dismissal
  const handleDismiss = () => {
    setIsVisible(false);
    if (onClose) {
      onClose();
    }
  };

  return (
    <div
      className={`fixed z-50 rounded-lg p-4 font-bold shadow-lg ${positionClasses[position]} ${selectedClasses.alert}`}
      role='alert'
    >
      <div className='flex gap-3'>
        <svg
          className={`h-4 w-4 shrink-0 ${selectedClasses.icon}`}
          aria-hidden='true'
          xmlns='http://www.w3.org/2000/svg'
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path d='M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z' />
        </svg>
        <div className='ms-3 text-sm font-medium'>{message}</div>
        <button
          type='button'
          className={`-mx-1.5 -my-1.5 ms-auto inline-flex h-8 w-8 items-center justify-center rounded-lg p-1.5 focus:ring-2 ${selectedClasses.button}`}
          aria-label='Close'
          onClick={handleDismiss}
        >
          <span className='sr-only'>Close</span>
          <svg
            className='h-3 w-3'
            aria-hidden='true'
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 14 14'
          >
            <path
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              d='m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6'
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Alert;
