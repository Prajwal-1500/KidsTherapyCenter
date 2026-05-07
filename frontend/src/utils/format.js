export const toTimeOnly = (value) => {
  if (!value) return '';
  return value.length === 5 ? `${value}:00` : value;
};

export const formatDate = (value) => {
  if (!value) return '-';
  try {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return date.toLocaleDateString();
  } catch {
    return String(value);
  }
};

export const formatTime = (value) => {
  if (!value) return '-';
  return String(value).slice(0, 5);
};

export const formatCurrency = (value) => {
  const num = Number(value ?? 0);
  return `₹${Number.isFinite(num) ? num.toFixed(2) : '0.00'}`;
};
