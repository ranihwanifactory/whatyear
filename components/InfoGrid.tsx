
import React from 'react';
import { CHEONGAN, JIJI } from '../constants';

const InfoGrid: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto mt-20 space-y-16 pb-20">
      <section>
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px bg-gray-200 flex-1"></div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">10천간 (十天干)</h2>
          <div className="h-px bg-gray-200 flex-1"></div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {CHEONGAN.map((c) => (
            <div key={c.name} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
              <div className="text-2xl font-black mb-1" style={{ color: c.hex }}>{c.name}</div>
              <div className="text-xs text-gray-400 font-serif mb-2">{c.hanja}</div>
              <div className="px-2 py-1 bg-gray-50 rounded-lg text-[10px] font-bold text-gray-500 uppercase">{c.element}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px bg-gray-200 flex-1"></div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">12간지 (十二干支)</h2>
          <div className="h-px bg-gray-200 flex-1"></div>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {JIJI.map((j) => (
            <div key={j.name} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center group hover:bg-amber-50 hover:border-amber-200 transition-all cursor-default">
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">{j.emoji}</div>
              <div className="text-xl font-black text-gray-800">{j.name}</div>
              <div className="text-xs text-gray-300 font-serif mb-1">{j.hanja}</div>
              <div className="text-[10px] font-bold text-gray-400">{j.animal}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default InfoGrid;
