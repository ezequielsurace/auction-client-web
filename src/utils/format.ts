export function formatPrice(price: string): string {
  const n = parseFloat(price);
  if (Number.isNaN(n)) return price;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}
