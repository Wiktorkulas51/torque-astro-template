/**
 * Polska zasada składu: jednoliterowe słowa (i, o, w, z, a, u) nie zostają na końcu linii.
 * Łączymy je z następnym słowem twardą spacją. Działa też dla tekstów angielskich (a, I).
 */
export function keepShortWords(text: string): string {
  return text
    .replace(/(^|[\s(„"])([aiouwzAIOUWZ])\s+/g, '$1$2 ')
    // Kwota i czas nie rozdzielają się od jednostki („350 zł”, „1,5 godz.”).
    .replace(/(\d) (?=(?:zł|PLN|godz|min|h)(?![a-ząćęłńóśźż]))/g, '$1\u00a0');
}
