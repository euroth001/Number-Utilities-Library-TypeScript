const thaiDigits = ["๐","๑","๒","๓","๔","๕","๖","๗","๘","๙"];
export const toThaiNumber = (n: number | string): string =>
  n.toString().replace(/\d/g, (d) => thaiDigits[parseInt(d)]);
export const toArabicNumber = (s: string): string => {
  const arabicDigits: Record<string,string> = {
    "๐":"0","๑":"1","๒":"2","๓":"3","๔":"4",
    "๕":"5","๖":"6","๗":"7","๘":"8","๙":"9"
  };
  return s.replace(/[๐-๙]/g, (d) => arabicDigits[d]);
};
