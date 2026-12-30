import React from 'react';

export const AnthroxMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path
      d="M32 8L54 52H44.5L32 26.5L19.5 52H10L32 8Z"
      fill="none"
      stroke="#16C784"
      strokeWidth="2.4"
      strokeLinejoin="miter"
    />
    <path d="M21 43L32 34.5L43 43" fill="none" stroke="#55E6A5" strokeWidth="1.9" />
    <line x1="32" y1="26.5" x2="32" y2="52" stroke="rgba(241,245,242,0.22)" strokeWidth="1.1" />
    <circle cx="32" cy="21" r="2.2" fill="#F1F5F2" />
  </svg>
);
