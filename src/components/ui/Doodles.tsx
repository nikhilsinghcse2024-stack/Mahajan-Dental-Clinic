import React from 'react';

export function ToothLineArt({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16.5 8.5C12.2 8.5 9 12 9 16.8C9 21.8 11.4 25.4 13 30.2C14.2 33.8 15.2 39.5 17.8 39.5C19.8 39.5 20.8 34.4 22.3 31.6C23.1 30.1 24.9 30.1 25.7 31.6C27.2 34.4 28.2 39.5 30.2 39.5C32.8 39.5 33.8 33.8 35 30.2C36.6 25.4 39 21.8 39 16.8C39 12 35.8 8.5 31.5 8.5C28.8 8.5 26.6 10.1 24 10.1C21.4 10.1 19.2 8.5 16.5 8.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 15.5C15.2 13.7 16.8 12.6 18.7 12.5"
        stroke="#BFA06A"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LeafLineArt({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M38 10C25 10 14 18 12 33C25 32 36 22 38 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 38C15 31 22 23 33 15"
        stroke="#BFA06A"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
