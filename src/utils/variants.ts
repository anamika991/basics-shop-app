import { COLORS, SIZES, type Color, type Size } from '../types';

export function isValidColor(value: string | null): value is Color {
  return COLORS.includes(value as Color);
}

export function isValidSize(value: string | null): value is Size {
  return SIZES.includes(value as Size);
}

export function resolveVariant(
  colorParam: string | null,
  sizeParam: string | null
): { color: Color; size: Size } {
  return {
    color: isValidColor(colorParam) ? colorParam : 'Black',
    size: isValidSize(sizeParam) ? sizeParam : 'M',
  };
}
