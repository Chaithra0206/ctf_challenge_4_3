import React, { useState, useEffect } from 'react';
import { Compass } from './components/Compass';
import { Map } from './components/Map';
import { COMPASS_CALIBRATION_SEQUENCE, CALIBRATION_INTERVAL_MS } from './config/compass';

const App: React.FC = () => {
  const [currentAngleIndex, setCurrentAngleIndex] = useState(0);
  const [isCalibrating, setIsCalibrating] = useState(true);

  useEffect(() => {
    if (!isCalibrating) return;

    const intervalId = setInterval(() => {
      setCurrentAngleIndex((prevIndex) => 
        (prevIndex + 1) % COMPASS_CALIBRATION_SEQUENCE.length
      );
    }, CALIBRATION_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [isCalibrating]);

  const currentAngle = COMPASS_CALIBRATION_SEQUENCE[currentAngleIndex];

  return (
    <div className="relative w-full h-screen bg-stone-900 flex items-center justify-center p-4 md:p-8 overflow-hidden">
      

      <div className="relative w-full h-full max-w-6xl max-h-[800px] bg-[#2a2a2a] rounded-lg shadow-2xl overflow-hidden border-8 border-stone-800 flex flex-col md:flex-row">
        
        <div className="relative flex-grow h-full bg-[#dcc68e]">
          <Map />

          
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-3/4 md:w-auto text-center z-10">
             <div className="bg-[#fdf6e3] border-2 border-amber-900/40 p-4 rounded-sm shadow-[4px_4px_0px_0px_rgba(69,27,5,0.3)]">
               <h1 className="font-display text-2xl md:text-3xl text-amber-950 font-black mb-2 tracking-wide border-b border-amber-900/20 pb-2">
                 Ancient Map Explorer
               </h1>
              
             </div>
          </div>

          <div className="absolute bottom-8 left-8 z-20 md:bottom-12 md:left-12">
             <div className="relative group cursor-pointer">
                <Compass angle={currentAngle} className="drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] scale-75 md:scale-100" />
                
             
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-max opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-black/80 text-amber-100 text-xs px-2 py-1 rounded">
                    Heading: {currentAngle}°
                  </div>
                </div>
             </div>
          </div>

       
          <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-amber-900/30 rounded-tl-3xl pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-amber-900/30 rounded-tr-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 border-b-4 border-l-4 border-amber-900/30 rounded-bl-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-amber-900/30 rounded-br-3xl pointer-events-none"></div>

        </div>

        
        <div className="hidden lg:flex w-64 bg-[#efe5cd] border-l border-stone-400/50 flex-col p-6 shadow-inner relative z-30">
          <h3 className="font-display text-xl text-amber-950 font-bold mb-4 border-b-2 border-amber-900/20 pb-2">
            Legend
          </h3>
          
          <div className="space-y-4">
             <div className="flex items-center gap-3">
               <div className="w-6 h-6 border-2 border-dashed border-red-900 rounded-full bg-red-900/10"></div>
               <span className="font-serif text-stone-800">Treasure Zone</span>
             </div>
             <div className="flex items-center gap-3">
               <div className="w-6 h-6 bg-[#c2b280] border border-[#5d4037]"></div>
               <span className="font-serif text-stone-800">Dry Land</span>
             </div>
             <div className="flex items-center gap-3">
               <div className="w-6 h-1 bg-[#5d4037]"></div>
               <span className="font-serif text-stone-800">Trade Route</span>
             </div>
          </div>

          <div className="mt-auto opacity-60">
             <h4 className="font-display text-sm font-bold text-amber-900 mb-1">Status</h4>
             <div className="text-xs font-mono text-stone-600 bg-stone-200/50 p-2 rounded border border-stone-300">
               <div className="flex justify-between">
                 <span>Compass:</span>
                 <span className={isCalibrating ? "text-green-700 font-bold" : "text-red-700"}>ACTIVE</span>
               </div>
               <div className="flex justify-between mt-1">
                  <span>Interference:</span>
                  <span>HIGH</span>
               </div>
             </div>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default App;
