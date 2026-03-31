import React from 'react';

export const Logo = ({ className = "w-8 h-8", color = "currentColor" }: { className?: string, color?: string }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={color} />
        <stop offset="100%" stopColor={color} stopOpacity="0.8" />
      </linearGradient>
    </defs>
    {/* Main 'B' shape - refined and centered */}
    <path 
      d="M20 20H43C60 20 73 32 73 48C73 64 60 76 43 76H20V20Z" 
      stroke="url(#logoGradient)" 
      strokeWidth="7" 
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path 
      d="M20 76H43C60 76 73 84 73 92" 
      stroke="url(#logoGradient)" 
      strokeWidth="7" 
      strokeLinecap="round"
    />
    <path 
      d="M20 8V92" 
      stroke="url(#logoGradient)" 
      strokeWidth="7" 
      strokeLinecap="round"
    />
    {/* The Arrow part - sleek and integrated */}
    <path 
      d="M20 60L43 40" 
      stroke="url(#logoGradient)" 
      strokeWidth="7" 
      strokeLinecap="round"
    />
    <path 
      d="M32 40H43V51" 
      stroke="url(#logoGradient)" 
      strokeWidth="7" 
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* The Gold Accent Dot */}
    <circle cx="73" cy="52" r="4.5" fill="#D4AF37" />
  </svg>
);

export const BizzmerceLogo = ({ showText = true, className = "" }: { showText?: boolean, className?: string }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="w-10 h-10 bg-charcoal rounded-xl flex items-center justify-center shadow-lg shadow-charcoal/20">
      <Logo className="w-8 h-8" color="white" />
    </div>
    {showText && (
      <span className="font-bold text-2xl tracking-tight text-charcoal">
        Bizzmerce
      </span>
    )}
  </div>
);
