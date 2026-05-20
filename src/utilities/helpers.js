export const formatAmount = (amount, currency = 'SAR') =>
  new Intl.NumberFormat('ar-SA', { style: 'currency', currency }).format(amount);

export const formatDate = (dateStr, locale = 'ar-SA') =>
  new Date(dateStr).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
