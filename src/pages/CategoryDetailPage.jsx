import { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import {
  formatAmount, formatDate, fromSlug,
  CAT_AR, CAT_COLORS, CATEGORIES,
} from '../utilities/helpers';
import '../styles/pages/CategoryDetailPage.css';

export default function CategoryDetailPage() {
  const { id }    = useParams();
  const { state } = useLocation();
  const navigate  = useNavigate();

  const category = fromSlug(id);
  const color    = CAT_COLORS[category] || '#9ca3af';
  const nameAr   = CAT_AR[category]    || category;

  // If no transactions passed, go home
  const allTransactions = state?.transactions || [];
  if (!allTransactions.length) { navigate('/'); return null; }

  const [transactions, setTransactions] = useState(
    allTransactions.filter(t => (t.category || 'Other') === category)
  );

  // ── Stats ────────────────────────────────────────────────────────────────
  const totalSpend  = transactions
    .filter(t => t.amount < 0)
    .reduce((s, t) => s + Math.abs(t.amount), 0);
  const totalIn     = transactions
    .filter(t => t.amount > 0)
    .reduce((s, t) => s + t.amount, 0);
  const txCount     = transactions.length;
  const avg         = txCount > 0 ? totalSpend / transactions.filter(t => t.amount < 0).length || 0 : 0;

  // Sort state
  const [sortKey, setSortKey]   = useState('date');
  const [sortDir, setSortDir]   = useState('desc');

  const sorted = [...transactions].sort((a, b) => {
    let va = sortKey === 'amount' ? Math.abs(a.amount) : a[sortKey] ?? '';
    let vb = sortKey === 'amount' ? Math.abs(b.amount) : b[sortKey] ?? '';
    return sortDir === 'asc'
      ? (va < vb ? -1 : va > vb ? 1 : 0)
      : (va > vb ? -1 : va < vb ? 1 : 0);
  });

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  // ── Category correction ──────────────────────────────────────────────────
  const handleCatChange = (idx, newCat) => {
    setTransactions(prev =>
      prev.filter((_, i) => i !== idx)   // remove from this category view
    );
    // Note: no global state update — user sees updated list immediately
  };

  const sortIcon = (key) => sortKey === key ? (sortDir === 'asc' ? ' ↑' : ' ↓') : '';

  return (
    <main className="cat-detail">

      {/* ── Header ── */}
      <div className="cat-detail-header" style={{ borderColor: color }}>
        <button className="btn-back" onClick={() => navigate(-1)}>
          ← رجوع
        </button>
        <div className="cat-detail-title-wrap">
          <span className="cat-detail-dot" style={{ background: color }} />
          <h1 className="cat-detail-title">{nameAr}</h1>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="cat-detail-stats">
        <div className="cat-stat">
          <span className="cat-stat-label">إجمالي الإنفاق</span>
          <span className="cat-stat-value" style={{ color }}>
            {formatAmount(totalSpend)}
          </span>
        </div>
        {totalIn > 0 && (
          <div className="cat-stat">
            <span className="cat-stat-label">إجمالي الوارد</span>
            <span className="cat-stat-value cat-stat-value--in">
              {formatAmount(totalIn)}
            </span>
          </div>
        )}
        <div className="cat-stat">
          <span className="cat-stat-label">عدد المعاملات</span>
          <span className="cat-stat-value">{txCount}</span>
        </div>
        {avg > 0 && (
          <div className="cat-stat">
            <span className="cat-stat-label">متوسط المعاملة</span>
            <span className="cat-stat-value">{formatAmount(avg)}</span>
          </div>
        )}
      </div>

      {/* ── Table ── */}
      {sorted.length === 0 ? (
        <p className="cat-empty">لا توجد معاملات في هذه الفئة بعد التصحيح.</p>
      ) : (
        <div className="cat-table-wrap">
          <table className="cat-table">
            <thead>
              <tr>
                <th onClick={() => toggleSort('date')}    className="sortable">
                  التاريخ{sortIcon('date')}
                </th>
                <th>التاجر / البيان</th>
                <th onClick={() => toggleSort('amount')} className="sortable">
                  المبلغ{sortIcon('amount')}
                </th>
                <th>تغيير الفئة</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((t, i) => (
                <tr key={i} className={t.user_corrected ? 'corrected' : ''}>
                  <td className="td-date">{formatDate(t.date)}</td>
                  <td className="td-merchant">
                    {t.merchant}
                    {t.user_corrected && <span className="corrected-badge">✏️</span>}
                  </td>
                  <td className={`td-amount ${t.amount >= 0 ? 'amount-in' : 'amount-out'}`}>
                    {t.amount >= 0 ? '+' : ''}{formatAmount(Math.abs(t.amount))}
                  </td>
                  <td>
                    <select
                      className="cat-select"
                      defaultValue={category}
                      onChange={(e) => handleCatChange(
                        transactions.indexOf(t),
                        e.target.value
                      )}
                    >
                      {CATEGORIES.map(c => (
                        <option key={c} value={c}>{CAT_AR[c]}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
