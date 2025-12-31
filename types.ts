
export interface ZodiacInfo {
  year: number;
  cheongan: string;
  cheonganHanja: string;
  jiji: string;
  jijiHanja: string;
  animal: string;
  color: string;
  element: string;
  fullYearName: string;
  fullYearHanja: string;
  hexColor: string;
  description: string;
}

export enum ElementType {
  WOOD = '목(木)',
  FIRE = '화(火)',
  EARTH = '토(土)',
  METAL = '금(金)',
  WATER = '수(水)'
}
