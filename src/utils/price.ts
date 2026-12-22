// Why: the repair order must match the hand-written price list ("1,400 PLN" in English, "1 400 zł" in Polish).
// Intl's PLN currency style puts the code first in en-GB ("PLN 1,400") and skips grouping of 4-digit numbers in pl-PL.
const group = (value: number, separator: string) => Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator);

export const formatPrice = (value: number, locale: string) =>
  locale.startsWith('pl') ? `${group(value, ' ')} zł` : `${group(value, ',')} PLN`;
