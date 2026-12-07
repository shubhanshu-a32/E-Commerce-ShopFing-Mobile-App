export const formatPrice = (value: number) =>
  `₹${Math.round(Number(value || 0)).toLocaleString('en-IN')}`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
