// Fixed, one-based answer codes are independent of the visitor's language.
export const optionCounts = [4, 6, 5];

export function validEmail(value) {
  return typeof value === 'string' && value.length <= 254 && /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value);
}
