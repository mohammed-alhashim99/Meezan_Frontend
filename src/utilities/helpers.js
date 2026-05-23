// ── Formatting ────────────────────────────────────────────────────────────────

export const formatAmount = (amount, currency = 'SAR') =>
  new Intl.NumberFormat('ar-SA', { style: 'currency', currency }).format(amount);

export const formatDate = (dateStr, locale = 'ar-SA') =>
  new Date(dateStr).toLocaleDateString(locale, {
    year: 'numeric', month: 'short', day: 'numeric',
  });

// ── Chart colours per category ────────────────────────────────────────────────

export const CAT_COLORS = {
  'Food & Dining':    '#f59e0b',
  'Transport':        '#3b82f6',
  'Shopping':         '#8b5cf6',
  'Bills & Utilities':'#ef4444',
  'Health':           '#10b981',
  'Entertainment':    '#ec4899',
  'Transfers':        '#6b7280',
  'Other':            '#9ca3af',
};

export const CAT_AR = {
  'Food & Dining':    'طعام ومطاعم',
  'Transport':        'مواصلات',
  'Shopping':         'تسوق',
  'Bills & Utilities':'فواتير',
  'Health':           'صحة',
  'Entertainment':    'ترفيه',
  'Transfers':        'تحويلات',
  'Other':            'أخرى',
};

// ── Data processors ───────────────────────────────────────────────────────────

/** Group expenses by category → [{name, nameAr, value, color}] */
export function buildCategoryData(transactions) {
  const totals = {};
  for (const t of transactions) {
    if (t.amount >= 0) continue;
    const cat = t.category || 'Other';
    totals[cat] = (totals[cat] || 0) + Math.abs(t.amount);
  }
  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({
      name,
      nameAr: CAT_AR[name] || name,
      value: Math.round(value * 100) / 100,
      color: CAT_COLORS[name] || '#9ca3af',
    }));
}

/** Group expenses by calendar week → [{week, label, amount}] */
export function buildWeeklyData(transactions) {
  const weekMap = {};

  for (const t of transactions) {
    if (t.amount >= 0 || !t.date) continue;
    const d = new Date(t.date);
    // ISO week start = Monday
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d.setDate(diff));
    const key = monday.toISOString().slice(0, 10);

    if (!weekMap[key]) {
      const end = new Date(monday);
      end.setDate(end.getDate() + 6);
      weekMap[key] = {
        week: key,
        label: `${monday.getDate()}/${monday.getMonth() + 1}`,
        labelLong: `${monday.toLocaleDateString('ar-SA', { day: 'numeric', month: 'short' })}`,
        amount: 0,
      };
    }
    weekMap[key].amount += Math.abs(t.amount);
  }

  return Object.values(weekMap)
    .sort((a, b) => a.week.localeCompare(b.week))
    .map(w => ({ ...w, amount: Math.round(w.amount * 100) / 100 }));
}

/** Top N merchants by spend → [{merchant, amount, pct}] */
export function buildMerchantData(transactions, n = 8) {
  const totals = {};
  let totalExpenses = 0;

  for (const t of transactions) {
    if (t.amount >= 0) continue;
    const m = t.merchant || 'غير معروف';
    totals[m] = (totals[m] || 0) + Math.abs(t.amount);
    totalExpenses += Math.abs(t.amount);
  }

  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([merchant, amount]) => ({
      merchant,
      amount: Math.round(amount * 100) / 100,
      pct: totalExpenses > 0 ? Math.round((amount / totalExpenses) * 100) : 0,
    }));
}
