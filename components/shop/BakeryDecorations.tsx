'use client';

// Bakery-themed SVG decorative elements

export function WheatIcon({ className = '', size = 24 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21V10M12 10C12 10 14.5 7.5 14.5 4.5C14.5 4.5 12 6 12 10ZM12 10C12 10 9.5 7.5 9.5 4.5C9.5 4.5 12 6 12 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 14C12 14 15 11.5 15 8C15 8 12 10 12 14ZM12 14C12 14 9 11.5 9 8C9 8 12 10 12 14Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 17.5C12 17.5 15.5 15 15.5 11.5C15.5 11.5 12 13.5 12 17.5ZM12 17.5C12 17.5 8.5 15 8.5 11.5C8.5 11.5 12 13.5 12 17.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function BreadIcon({ className = '', size = 24 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M5 11C5 8.23858 7.23858 6 10 6H14C16.7614 6 19 8.23858 19 11V12C19 13.1046 18.1046 14 17 14H7C5.89543 14 5 13.1046 5 12V11Z" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M6 14V17C6 17.5523 6.44772 18 7 18H17C17.5523 18 18 17.5523 18 17V14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M9 10.5C9 10.5 10 9 12 9C14 9 15 10.5 15 10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

export function SteamEffect({ className = '' }: { className?: string }) {
  return (
    <svg width="40" height="50" viewBox="0 0 40 50" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M10 45C10 45 8 35 12 30C16 25 8 20 12 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3">
        <animate attributeName="d" values="M10 45C10 45 8 35 12 30C16 25 8 20 12 10;M10 45C10 45 14 35 10 30C6 25 14 20 10 10;M10 45C10 45 8 35 12 30C16 25 8 20 12 10" dur="3s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.3;0.15;0.3" dur="3s" repeatCount="indefinite"/>
      </path>
      <path d="M20 48C20 48 18 38 22 33C26 28 18 23 22 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.25">
        <animate attributeName="d" values="M20 48C20 48 18 38 22 33C26 28 18 23 22 13;M20 48C20 48 24 38 20 33C16 28 24 23 20 13;M20 48C20 48 18 38 22 33C26 28 18 23 22 13" dur="3.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.25;0.1;0.25" dur="3.5s" repeatCount="indefinite"/>
      </path>
      <path d="M30 44C30 44 28 34 32 29C36 24 28 19 32 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.2">
        <animate attributeName="d" values="M30 44C30 44 28 34 32 29C36 24 28 19 32 9;M30 44C30 44 34 34 30 29C26 24 34 19 30 9;M30 44C30 44 28 34 32 29C36 24 28 19 32 9" dur="4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.2;0.08;0.2" dur="4s" repeatCount="indefinite"/>
      </path>
    </svg>
  );
}

export function WheatPattern({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`}>
      <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <defs>
          <pattern id="wheat-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="1" fill="currentColor" opacity="0.08"/>
            <path d="M10 30L10 25M10 25C10 25 12 23 12 20C12 20 10 22 10 25ZM10 25C10 25 8 23 8 20C8 20 10 22 10 25Z" stroke="currentColor" strokeWidth="0.5" opacity="0.06"/>
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#wheat-pattern)"/>
      </svg>
    </div>
  );
}

export function FloatingBakeryElements({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`}>
      {/* Floating wheat */}
      <div className="absolute top-[10%] start-[5%] opacity-[0.07] animate-float" style={{ animationDelay: '0s' }}>
        <WheatIcon size={60} className="text-amber-500" />
      </div>
      <div className="absolute top-[30%] end-[8%] opacity-[0.05] animate-float" style={{ animationDelay: '1.5s' }}>
        <WheatIcon size={45} className="text-amber-600 rotate-12" />
      </div>
      <div className="absolute bottom-[20%] start-[10%] opacity-[0.06] animate-float" style={{ animationDelay: '3s' }}>
        <BreadIcon size={50} className="text-amber-500" />
      </div>
      <div className="absolute bottom-[40%] end-[5%] opacity-[0.04] animate-float" style={{ animationDelay: '2s' }}>
        <WheatIcon size={35} className="text-amber-400 -rotate-12" />
      </div>
    </div>
  );
}
