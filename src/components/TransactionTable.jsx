import { useState } from 'react';
import { formatAmount, formatDate } from '../utilities/helpers';
import '../styles/components/TransactionTable.css';

const PAGE_SIZE = 20;

const CATEGORIES = [
  'Food & Dining', 'Transport', 'Shopping', 'Bills & Utilities',
  'Health', 'Entertainment', 'Transfers', 'Other',
];

const CATEGORIES_AR = {
  'Food & Dining':    'طعام ومطاعم',
  'Transport':        'مواصلات',
  'Shopping':         'تسوق',
  'Bills & Utilities':'فواتير',
  'Health':           'صحة',
  'Entertainment':    'ترفيه',
  'Transfers':        'تحويلات',
  'Other':            'أخرى',
};

const CAT_COLOR = {
  'Food & Dining':    '#f59e0b',
  'Transport':        '#3b82f6',
  'Shopping':         '#8b5cf6',
  'Bills & Utilities':'#ef4444',
  'Health':           '#10b981',
  'Entertainment':    '#ec4899',
  'Transfers':        '#6b7280',
  'Other':            '#9ca3af',
};

export default function TransactionTable({ transactions, onCategoryChange, lang = 'ar' }) {
  const [page, setPage]     = useState(1);
  const [filter, setFilter] = useState('');

  const filtered = filter
    ? transactions.filter(t => t.category === filter)
    : transactions;

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleCatChange = (idx, newCat) => {
    onCategoryChange?.(idx, newCat);
  };

  const catLabel = (cat) => lang === 'ar' ? (CATEGORIES_AR[cat] || cat) : cat;

  return (
    <div className="tx-table-wrap">
      {/* Filter bar */}
      <div className="tx-filter-bar">
        <span className="tx-count">
          {lang === 'ar'
            ? `${filtered.length} معاملة`
            : `${filtered.length} transactions`}
        </span>
        <select
          className="tx-filter-select"
          value={filter}
          onChange={e => { setFilter(e.target.value); setPage(1); }}
        >
          <option value="">{lang === 'ar' ? 'كل الفئات' : 'All Categories'}</option>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{catLabel(c)}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="tx-scroll">
        <table className="tx-table">
          <thead>
            <tr>
              <th>{lang === 'ar' ? 'التاريخ'        : 'Date'}</th>
              <th>{lang === 'ar' ? 'التاجر / البيان' : 'Merchant'}</th>
              <th>{lang === 'ar' ? 'المبلغ'          : 'Amount'}</th>
              <th>{lang === 'ar' ? 'الفئة'           : 'Category'}</th>
            </tr>
          </thead>
          <tbody>
            {slice.map((t, i) => (
              <tr key={i} className={t.user_corrected ? 'tx-row--corrected' : ''}>
                <td className="tx-date">{formatDate(t.date, lang)}</td>
                <td className="tx-merchant">
                  {t.merchant}
                  {t.user_corrected && (
                    <span className="tx-corrected-badge">✏️</span>
                  )}
                </td>
                <td className={`tx-amount ${t.amount >= 0 ? 'tx-amount--in' : 'tx-amount--out'}`}>
                  {formatAmount(Math.abs(t.amount), 'SAR', lang)}
                  {t.amount >= 0 ? ' ↑' : ' ↓'}
                </td>
                <td className="tx-cat">
                  <select
                    className="tx-cat-select"
                    value={t.category || ''}
                    style={{ borderColor: CAT_COLOR[t.category] || '#e5e7eb' }}
                    onChange={e => handleCatChange(
                      transactions.indexOf(t),
                      e.target.value
                    )}
                  >
                    <option value="">{lang === 'ar' ? '— اختر —' : '— Select —'}</option>
                    {CATEGORIES.map(c => (
                      <option key={c} value={c}>{catLabel(c)}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="tx-pagination">
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
          <span>{page} / {totalPages}</span>
          <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>›</button>
        </div>
      )}
    </div>
  );
}
