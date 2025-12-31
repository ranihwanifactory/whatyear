
import React, { useState, useEffect } from 'react';
import { calculateZodiac } from './utils';
import YearDisplay from './components/YearDisplay';
import InfoGrid from './components/InfoGrid';

const App: React.FC = () => {
  const [targetYear, setTargetYear] = useState<number>(2026);
  const [zodiacInfo, setZodiacInfo] = useState(calculateZodiac(2026));
  const [isIntroActive, setIsIntroActive] = useState(true);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setZodiacInfo(calculateZodiac(targetYear));
  }, [targetYear]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsIntroActive(false);
      // Wait for intro fade out to complete before showing main content
      setTimeout(() => setIsReady(true), 500);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value)) {
      setTargetYear(value);
    }
  };

  const quickJump = (year: number) => {
    setTargetYear(year);
  };

  return (
    <>
      {/* Intro Overlay */}
      {isIntroActive && (
        <div 
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#fffaf0] transition-opacity duration-700 ease-in-out ${!isIntroActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          {/* Subtle Ink Background Effect */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
             <div className="w-[600px] h-[600px] bg-red-800 rounded-full animate-ink-drop"></div>
          </div>

          <div className="relative text-center">
            <div className="flex gap-2 overflow-hidden mb-2 justify-center">
              {"올해는".split("").map((char, i) => (
                <span 
                  key={i} 
                  className="text-2xl md:text-3xl font-traditional font-bold text-gray-600 animate-blur-in"
                  style={{ animationDelay: `${i * 150}ms` }}
                >
                  {char}
                </span>
              ))}
            </div>
            <div className="flex gap-4 items-center justify-center">
              {"무슨해?".split("").map((char, i) => (
                <span 
                  key={i} 
                  className="text-6xl md:text-8xl font-traditional font-black text-red-700 animate-blur-in"
                  style={{ animationDelay: `${600 + (i * 150)}ms` }}
                >
                  {char}
                </span>
              ))}
            </div>
            <div className="mt-8 h-1 w-24 bg-red-700 mx-auto animate-slide-reveal delay-1000"></div>
            <p className="mt-6 text-gray-600 font-medium animate-fade-in-up delay-700">
              한국의 전통 60갑자 이야기
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={`min-h-screen pb-12 px-4 sm:px-6 transition-opacity duration-1000 ${isReady ? 'opacity-100' : 'opacity-0'}`}>
        {/* Header */}
        <header className="py-12 text-center animate-fade-in-down">
          <div className="inline-block bg-red-600 text-white px-5 py-1.5 rounded-full text-sm font-bold mb-5 shadow-lg animate-bounce">
            2026년 병오년(丙午年) 미리보기
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-gray-900 mb-4 tracking-tighter font-traditional">
            올해는 <span className="text-red-700">무슨해?</span>
          </h1>
          <p className="text-gray-600 max-w-lg mx-auto leading-relaxed font-medium">
            궁금한 연도를 입력해보세요! <br/>
            십천간과 십이지신이 만나는 아름다운 전통의 이름을 알려드립니다.
          </p>
        </header>

        {/* Year Input Section */}
        <div className="max-w-md mx-auto mb-10 animate-scale-in delay-300">
          <div className="relative group">
            <input
              type="number"
              value={targetYear}
              onChange={handleYearChange}
              className="w-full h-20 text-4xl font-black text-center border-4 border-amber-100 rounded-3xl focus:border-amber-400 focus:outline-none transition-all shadow-xl bg-white text-gray-900 group-hover:border-amber-200"
              placeholder="연도 입력"
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-amber-600 font-black text-xl pointer-events-none">
              년
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="flex justify-center gap-3 mt-6 overflow-x-auto no-scrollbar pb-2">
            {[2024, 2025, 2026, 2027, 2028].map(year => (
              <button
                key={year}
                onClick={() => quickJump(year)}
                className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all transform active:scale-95 whitespace-nowrap ${
                  targetYear === year 
                  ? 'bg-amber-600 text-white shadow-lg -translate-y-1' 
                  : 'bg-white border-2 border-amber-50 text-gray-500 hover:border-amber-200 hover:text-amber-600 shadow-sm'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Result Display */}
        <YearDisplay info={zodiacInfo} />

        {/* Educational Information */}
        <div className="animate-fade-in-up delay-700">
          <InfoGrid />
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-10 text-center text-gray-500 text-xs border-t border-gray-200 max-w-4xl mx-auto">
          <p className="font-bold mb-1 text-gray-600">© 2024 올해는 무슨해? - 붉은 말의 기운으로 힘찬 도약을!</p>
          <p>전통 60갑자 계산법을 기반으로 제작되었습니다.</p>
        </footer>
      </div>
    </>
  );
};

export default App;
