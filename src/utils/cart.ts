export function makeLineId(productId: number, color: string, size: string): string {
  return `${productId}-${color}-${size}`;
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}
