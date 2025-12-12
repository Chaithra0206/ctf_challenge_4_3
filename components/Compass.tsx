import React from 'react';

interface CompassProps {
  angle: number;
  className?: string;
}

export const Compass: React.FC<CompassProps> = ({ angle, className = '' }) => {
  return (
    <div className={`relative w-48 h-48 ${className}`}>
   
      <div className="absolute inset-0 rounded-full border-4 border-amber-900/60 bg-[#e6d5ac] shadow-xl flex items-center justify-center box-border">
        <div className="absolute inset-1 rounded-full border-2 border-dashed border-amber-900/30"></div>
        
        <span className="absolute top-2 font-display font-bold text-amber-900 text-lg">N</span>
        <span className="absolute bottom-2 font-display font-bold text-amber-900 text-lg">S</span>
        <span className="absolute left-2 font-display font-bold text-amber-900 text-lg">W</span>
        <span className="absolute right-2 font-display font-bold text-amber-900 text-lg">E</span>

        <div className="w-32 h-32 rounded-full border border-amber-900/20 flex items-center justify-center bg-amber-100/30">
       
           <svg className="w-full h-full opacity-40" viewBox="0 0 100 100">
             {[...Array(12)].map((_, i) => (
               <line
                 key={i}
                 x1="50"
                 y1="10"
                 x2="50"
                 y2="15"
                 stroke="#78350f"
                 strokeWidth="1"
                 transform={`rotate(${i * 30} 50 50)`}
               />
             ))}
           </svg>
        </div>
      </div>

      
      <div 
        className="absolute inset-0 flex items-center justify-center transition-transform duration-[1000ms] ease-in-out will-change-transform"
        style={{ transform: `rotate(${angle}deg)` }}
      >
        <div className="relative w-4 h-36">
          
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[60px] border-l-transparent border-r-transparent border-b-red-900/80 drop-shadow-sm"></div>
          
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-r-[8px] border-t-[60px] border-l-transparent border-r-transparent border-t-slate-800/80 drop-shadow-sm"></div>
          
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-amber-600 rounded-full shadow border border-amber-900"></div>
        </div>
      </div>
      
 
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none"></div>
    </div>
  );
};
