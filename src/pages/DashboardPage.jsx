import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import TransactionTable from '../components/TransactionTable';
import { formatAmount } from '../utilities/helpers';
import '../styles/pages/DashboardPage.css';

export default function DashboardPage() {
  const { state }  = useLocation();
  const navigate   = useNavigate();

  // Redirect if arrived without data
  if (!state?.transactions) {
    navigate('/');
    return null;
  }

  const [transactions, setTransactions] = useState(state.transactions);

  // ── Summary calculations ─────────────────────────────────────────────────
  const income   = transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
  const net      = income - expenses;

  // ── Manual category correction ───────────────────────────────────────────
  const handleCategoryChange = (idx, newCategory) => {
    setTransactions(prev =>
      prev.map((t, i) =>
        i === idx
          ? { ...t, category: newCategory, category_ar: CAT_AR[newCategory] || '', user_corrected: true }
          : t
      )
    );
  };

  const CAT_AR = {
    'Food & Dining': 'طعام ومطاعم', 'Transport': 'مواصلات',
    'Shopping': 'تسوق', 'Bills & Utilities': 'فواتير',
    'Health': 'صحة', 'Entertainment': 'ترفيه',
    'Transfers': 'تحويلات', 'Other': 'أخرى',
  };

  return (
    <main className="dashboard">

      {/* ── Header ── */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">نتائج التحليل</h1>
          {state.file_name && (
            <p className="dashboard-file">📄 {state.file_name}</p>
          )}
        </div>
        <Link to="/" className="btn-secondary">رفع ملف جديد</Link>
      </div>

      {/* ── Summary cards ── */}
      <div className="summary-cards">
        <div className="summary-card summary-card--neutral">
          <span className="summary-label">المعاملات</span>
          <span className="summary-value">{transactions.length}</span>
        </div>
        <div className="summary-card summary-card--in">
          <span className="summary-label">الإيرادات</span>
          <span className="summary-value">{formatAmount(income)}</span>
        </div>
        <div className="summary-card summary-card--out">
          <span className="summary-label">المصروفات</span>
          <span className="summary-value">{formatAmount(expenses)}</span>
        </div>
        <div className={`summary-card ${net >= 0 ? 'summary-card--in' : 'summary-card--out'}`}>
          <span className="summary-label">الصافي</span>
          <span className="summary-value">{formatAmount(net)}</span>
        </div>
      </div>

      {/* ── Charts placeholder (Day 9) ── */}
      <div className="charts-placeholder">
        <span>📊 المخططات قادمة قريباً</span>
      </div>

      {/* ── Transaction table ── */}
      <section className="dashboard-section">
        <h2 className="section-title">تفاصيل المعاملات</h2>
        <TransactionTable
          transactions={transactions}
          onCategoryChange={handleCategoryChange}
        />
      </section>

    </main>
  );
}
