
import { CHEONGAN, JIJI, ANIMAL_DESCRIPTIONS } from './constants';
import { ZodiacInfo } from './types';

export const calculateZodiac = (year: number): ZodiacInfo => {
  // Formula: (Year - 4) % 60 gives the position in the 60-year cycle
  // But we can calculate Cheongan and Jiji separately
  const cheonganIdx = (year - 4) % 10;
  const adjustedCheonganIdx = cheonganIdx < 0 ? cheonganIdx + 10 : cheonganIdx;
  
  const jijiIdx = (year - 4) % 12;
  const adjustedJijiIdx = jijiIdx < 0 ? jijiIdx + 12 : jijiIdx;

  const c = CHEONGAN[adjustedCheonganIdx];
  const j = JIJI[adjustedJijiIdx];

  return {
    year,
    cheongan: c.name,
    cheonganHanja: c.hanja,
    jiji: j.name,
    jijiHanja: j.hanja,
    animal: j.animal,
    color: c.color,
    element: c.element,
    fullYearName: `${c.name}${j.name}년`,
    fullYearHanja: `${c.hanja}${j.hanja}年`,
    hexColor: c.hex,
    description: ANIMAL_DESCRIPTIONS[j.animal] || ''
  };
};
