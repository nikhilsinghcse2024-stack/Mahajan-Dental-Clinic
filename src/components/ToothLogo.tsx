import React from 'react';

interface ToothLogoProps {
  className?: string;
}

export function ToothLogo({ className = 'w-7 h-7' }: ToothLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-hidden="true"
      className={`tooth-logo ${className}`.trim()}
    >
      <path
        d="M32 8c-5-4-14-4-18 3-3 6-1 12 1 18 2 6 2 14 5 20 2 4 6 4 7-1 1-5 2-9 5-9s4 4 5 9c1 5 5 5 7 1 3-6 3-14 5-20 2-6 4-12 1-18-4-7-13-7-18-3z"
        fill="#FAF7F2"
        stroke="#1F5F63"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M23 20q2-3 4 0M37 20q2-3 4 0"
        fill="none"
        stroke="#0A1B26"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M25 27q7 7 14 0"
        fill="none"
        stroke="#1F5F63"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="21" cy="25" r="2.2" fill="#E8B4A8" opacity="0.7" />
      <circle cx="43" cy="25" r="2.2" fill="#E8B4A8" opacity="0.7" />
      <path
        className="sparkle"
        d="M52 4l1.6 4.4L58 10l-4.4 1.6L52 16l-1.6-4.4L46 10l4.4-1.6z"
        fill="#C6A667"
      />
    </svg>
  );
}
