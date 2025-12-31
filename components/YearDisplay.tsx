
import React from 'react';
import { ZodiacInfo } from '../types';
import { JIJI } from '../constants';

interface YearDisplayProps {
  info: ZodiacInfo;
}

const YearDisplay: React.FC<YearDisplayProps> = ({ info }) => {
  const emoji = JIJI.find(j => j.animal === info.animal)?.emoji || '✨';

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 max-w-2xl mx-auto border-4 zodiac-card animate-fade-in-up delay-500" style={{ borderColor: info.hexColor }}>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-amber-900/60 mb-1">{info.year}년</h2>
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-5xl font-black transition-all duration-500" style={{ color: info.hexColor }}>
            {info.fullYearName}
          </h1>
          <span className="text-2xl text-gray-500 font-serif">({info.fullYearHanja})</span>
        </div>
        <p className="mt-4 text-xl font-medium text-gray-800">
          올해는 <span className="font-bold underline decoration-2" style={{ textDecorationColor: info.hexColor }}>{info.color} {info.animal}</span>의 해입니다!
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-8 py-6">
        <div className="w-48 h-48 rounded-full bg-gray-50 flex items-center justify-center text-8xl shadow-inner border-2 border-dashed border-gray-200 animate-pop-in delay-700">
          {emoji}
        </div>
        <div className="flex-1 space-y-4 w-full">
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-amber-200 transition-colors">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">10천간 (Stem)</h3>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold" style={{ color: info.hexColor }}>{info.cheongan} ({info.cheonganHanja})</span>
              <span className="px-3 py-1 bg-white border rounded-full text-xs font-bold text-gray-700 shadow-sm">
                {info.element} / {info.color}
              </span>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 hover:border-amber-200 transition-colors">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">12간지 (Branch)</h3>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-gray-900">{info.jiji} ({info.jijiHanja})</span>
              <span className="px-3 py-1 bg-white border rounded-full text-xs font-bold text-gray-700 shadow-sm">
                상징 동물: {info.animal}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t pt-6 text-center italic text-gray-600 text-sm md:text-base leading-relaxed">
        "{info.description}"
      </div>
    </div>
  );
};

export default YearDisplay;
