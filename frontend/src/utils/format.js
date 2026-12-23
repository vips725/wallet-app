export const money = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 2, minimumFractionDigits: 0,
}).format(Number(value) || 0);

export const dateLabel = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
};

export const shortDate = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short' }).format(date);
};

export const asArray = (data, keys = []) => {
  if (Array.isArray(data)) return data;
  for (const key of keys) if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.content)) return data.content;
  return [];
};

export const transactionId = (item) => item?.id ?? item?.incomeId ?? item?.expenseId ?? item?.transactionId;
export const transactionName = (item) => item?.name ?? item?.title ?? item?.description ?? 'Transaction';
export const transactionAmount = (item) => Number(item?.amount ?? item?.totalAmount ?? 0);
export const transactionDate = (item) => item?.incomeDate ?? item?.expenseDate ?? item?.date ?? item?.createdAt;
export const categoryName = (item) => item?.categoryName ?? item?.category?.name ?? item?.category ?? 'Uncategorized';
export const categoryIcon = (item) => item?.icon ?? item?.categoryIcon ?? item?.category?.icon ?? '◈';

export const normalizeCategory = (item) => ({
  ...item,
  id: item?.id ?? item?.categoryId,
  name: item?.name ?? item?.categoryName ?? 'Untitled',
  type: String(item?.type ?? item?.categoryType ?? 'INCOME').toUpperCase(),
  icon: item?.icon ?? item?.emoji ?? '◈',
});

export const normalizeTransaction = (item, type) => ({
  ...item,
  id: transactionId(item),
  name: transactionName(item),
  amount: transactionAmount(item),
  date: transactionDate(item),
  categoryName: categoryName(item),
  icon: categoryIcon(item),
  type,
});

export const monthKey = (date) => {
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? '' : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};
