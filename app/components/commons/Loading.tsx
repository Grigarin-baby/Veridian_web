import React from 'react';
import Image from 'next/image';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgb(var(--background))]">
      <div className="relative">
        {/* Main logo container with pulsing effect */}
        <div className="w-40 h-40 relative">
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--primary))] to-[rgb(var(--secondary))] rounded-full opacity-20 animate-ping" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[rgb(var(--secondary))] to-[rgb(var(--primary))] rounded-full opacity-20 animate-ping animation-delay-300" />
          
          {/* Logo container */}
          <div className="relative  w-full h-full flex items-center justify-center animate-pulse">
            {/* Direct Image to keep colors */}
            <div className="w-auto border-red-500 h-30 relative">
              <Image 
                src="/Verdian_logo.png" 
                alt="Verdian Systems" 
                // fill
                width={240}
                height={80}
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
        
        {/* Orbital rings animation */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52">
          <div className="absolute inset-0 border-2 border-[rgb(var(--primary))] rounded-full animate-spin-slow opacity-20" />
          <div className="absolute inset-0 border-2 border-[rgb(var(--secondary))] rounded-full animate-spin-reverse opacity-20" 
               style={{ animationDuration: '3s' }} />
          <div className="absolute inset-0 border-2 border-[rgb(var(--accent))] rounded-full animate-pulse opacity-10" />
        </div>
      </div>
    </div>
  );
} 