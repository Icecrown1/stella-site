export function reviewsLabel(n: number): string {
  const tens = n % 100;
  const ones = n % 10;
  if (tens < 11 || tens > 14) {
    if (ones === 1) return `${n} отзыв`;
    if (ones >= 2 && ones <= 4) return `${n} отзыва`;
  }
  return `${n} отзывов`;
}
