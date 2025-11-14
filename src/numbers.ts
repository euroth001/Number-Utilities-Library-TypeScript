export const isEven = (n: number): boolean => n % 2 === 0;
export const isOdd = (n: number): boolean => n % 2 !== 0;
export const randomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};
export const average = (numbers: number[]): number => {
  if (numbers.length === 0) return 0;
  return numbers.reduce((a, b) => a + b, 0) / numbers.length;
};
export const max = (numbers: number[]): number => Math.max(...numbers);
export const min = (numbers: number[]): number => Math.min(...numbers);
