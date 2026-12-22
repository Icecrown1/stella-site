// Автозаполнение телефона часто вставляет номер вместе с кодом страны.
// Без этой очистки «+992 93 364 02 90» превращался в неверный номер.
export function normalizePhoneDigits(raw: string, countryCode: string, length: number): string {
  let digits = raw.replace(/\D/g, '');
  const code = countryCode.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length > length && digits.startsWith(code)) {
    digits = digits.slice(code.length);
  } else if (code === '7' && digits.length > length && digits.startsWith('8')) {
    digits = digits.slice(1);
  }
  return digits.slice(0, length);
}
