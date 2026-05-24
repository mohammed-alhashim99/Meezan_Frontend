// ── Category colours & labels ─────────────────────────────────────────────────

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

export const CATEGORIES = Object.keys(CAT_AR);

// ── Category URL slug helpers ─────────────────────────────────────────────────

export const toSlug   = (cat) => cat.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const fromSlug = (slug) =>
  CATEGORIES.find(c => toSlug(c) === slug) || 'Other';

// ── Formatting ────────────────────────────────────────────────────────────────

export const formatAmount = (amount, currency = 'SAR', lang = 'ar') =>
  new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-US', {
    style: 'currency', currency,
  }).format(amount);

export const formatDate = (dateStr, lang = 'ar') =>
  new Date(dateStr).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });

// ── Chart data processors ─────────────────────────────────────────────────────

/** Group expenses by category → [{name, nameAr, value, color, slug}] */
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
      value:  Math.round(value * 100) / 100,
      color:  CAT_COLORS[name] || '#9ca3af',
      slug:   toSlug(name),
    }));
}

/** Group expenses by calendar week → [{week, label, amount}] */
export function buildWeeklyData(transactions) {
  const weekMap = {};
  for (const t of transactions) {
    if (t.amount >= 0 || !t.date) continue;
    const d   = new Date(t.date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(new Date(t.date).setDate(diff));
    const key = monday.toISOString().slice(0, 10);

    if (!weekMap[key]) {
      weekMap[key] = {
        week:   key,
        label:  `${monday.getDate()}/${monday.getMonth() + 1}`,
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
  let total = 0;
  for (const t of transactions) {
    if (t.amount >= 0) continue;
    const m = t.merchant || 'غير معروف';
    totals[m] = (totals[m] || 0) + Math.abs(t.amount);
    total += Math.abs(t.amount);
  }
  return Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([merchant, amount]) => ({
      merchant,
      amount: Math.round(amount * 100) / 100,
      pct:    total > 0 ? Math.round((amount / total) * 100) : 0,
    }));
}
