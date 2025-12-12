import React from 'react';

export const Map: React.FC = () => {
  return (
    <div className="relative w-full h-full overflow-hidden select-none">
     
      <svg className="invisible absolute">
        <filter id="paper-roughness">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
          <feDiffuseLighting in="noise" lightingColor="#f5deb3" surfaceScale="2">
            <feDistantLight azimuth="45" elevation="60" />
          </feDiffuseLighting>
        </filter>
      </svg>
      
      <div 
        className="absolute inset-0 w-full h-full bg-[#dcc68e]"
        style={{ filter: 'url(#paper-roughness) contrast(1.2) brightness(0.95)' }}
      ></div>

  
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(#5d4037 1px, transparent 1px), linear-gradient(90deg, #5d4037 1px, transparent 1px)', 
             backgroundSize: '80px 80px' 
           }}
      ></div>

 
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="waves" x="0" y="0" width="40" height="20" patternUnits="userSpaceOnUse">
             <path d="M0 10 Q10 0 20 10 T40 10" fill="none" stroke="#a1887f" strokeWidth="1" strokeOpacity="0.3" />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#waves)" className="opacity-30" />

        <path 
          d="M-10,100 Q100,50 150,150 T300,100 T400,200 L400,-10 L-10,-10 Z" 
          fill="#c2b280" 
          stroke="#5d4037" 
          strokeWidth="2"
        />
        
        <path 
          d="M600,400 Q550,550 700,600 T900,500 T950,350 T800,300 Z" 
          fill="#c2b280" 
          stroke="#5d4037" 
          strokeWidth="2"
        />

        <path d="M50 80 L80 30 L110 80" fill="none" stroke="#5d4037" strokeWidth="2" />
        <path d="M90 90 L130 20 L170 90" fill="none" stroke="#5d4037" strokeWidth="2" />

        
        <path 
          d="M200,180 Q350,250 500,350 T750,450" 
          fill="none" 
          stroke="#8b0000" 
          strokeWidth="3" 
          strokeDasharray="10,5"
          className="opacity-70"
        />
      </svg>

      <div className="absolute inset-0">
     
        <div className="absolute top-[420px] left-[720px] md:top-[420px] md:left-[720px] sm:top-[60%] sm:left-[70%] transform -translate-x-1/2 -translate-y-1/2">
           <div className="relative">
             <span className="font-display text-6xl text-red-900/80 tracking-widest animate-pulse">X</span>
             <div className="absolute inset-0 rounded-full border-2 border-red-800/40 animate-ping"></div>
           </div>
           <div className="mt-2 text-center">
             <span className="bg-amber-100/60 px-2 py-1 rounded text-xs font-bold text-amber-900 border border-amber-900/20 backdrop-blur-sm">
               Forbidden Zone
             </span>
           </div>
        </div>

      
        <div className="absolute top-24 left-16 rotate-[-10deg] opacity-70">
          <h2 className="font-display text-2xl text-amber-900 font-bold">Sea of Shadows</h2>
        </div>

        <div className="absolute bottom-32 right-64 rotate-[5deg] opacity-70">
          <h2 className="font-display text-2xl text-amber-900 font-bold">Isle of Secrets</h2>
        </div>
      </div>
    </div>
  );
};
