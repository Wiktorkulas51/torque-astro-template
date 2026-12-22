import { describe, expect, it } from 'vitest';
import { formatPrice } from './price';

describe('formatPrice', () => {
  it('puts PLN after the amount in English, like the price list', () => {
    expect(formatPrice(249, 'en')).toBe('249 PLN');
    expect(formatPrice(1400, 'en')).toBe('1,400 PLN');
  });

  it('groups thousands with a space in Polish, also for 4-digit amounts', () => {
    expect(formatPrice(249, 'pl')).toBe('249 zł');
    expect(formatPrice(1400, 'pl-PL')).toBe('1 400 zł');
    expect(formatPrice(12650, 'pl')).toBe('12 650 zł');
  });
});
