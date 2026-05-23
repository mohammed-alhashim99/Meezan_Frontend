import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import TransactionTable from '../components/TransactionTable';
import InsightCard      from '../components/InsightCard';
import { getInsights }  from '../utilities/api';
import { formatAmount } from '../utilities/helpers';
import '../styles/pages/DashboardPage.css';

const CAT_AR = {
  'Food & Dining': 'طعام ومطاعم', 'Transport': 'مواصلات',
  'Shopping': 'تسوق', 'Bills & Utilities': 'فواتير',
  'Health': 'صحة', 'Entertainment': 'ترفيه',
  'Transfers': 'تحويلات', 'Other': 'أخرى',
};

export default function DashboardPage() {
  const { state } = useLocation();
  const navigate  = useNavigate();

  if (!state?.transactions) { navigate('/'); return null; }

  const [transactions, setTransactions] = useState(state.transactions);
  const [insights,     setInsights]     = useState([]);
  const [insightLoad,  setInsightLoad]  = useState(true);
  const [lang,         setLang]         = useState('ar');

  // ── Fetch insights async ─────────────────────────────────────────────────
  useEffect(() => {
    getInsights(state.transactions)
      .then(r => setInsights(r.data.insights || []))
      .catch(() => setInsights([]))
      .finally(() => setInsightLoad(false));
  }, []);   // eslint-disable-line

  // ── Summary ──────────────────────────────────────────────────────────────
  const income   = transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
  const net      = income - expenses;

  // ── Manual category correction ───────────────────────────────────────────
  const handleCategoryChange = (idx, newCat) => {
    setTransactions(prev =>
      prev.map((t, i) =>
        i === idx
          ? { ...t, category: newCat, category_ar: CAT_AR[newCat] || '', user_corrected: true }
          : t
      )
    );
  };

  return (
    <main className="dashboard">

      {/* ── Header ── */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">نتائج التحليل</h1>
          {state.file_name && <p className="dashboard-file">📄 {state.file_name}</p>}
        </div>
        <div className="dashboard-header-actions">
          <button
            className="btn-lang"
            onClick={() => setLang(l => l === 'ar' ? 'en' : 'ar')}
          >
            {lang === 'ar' ? 'EN' : 'عر'}
          </button>
          <Link to="/" className="btn-secondary">رفع ملف جديد</Link>
        </div>
      </div>

      {/* ── Summary cards ── */}
      <div className="summary-cards">
        <div className="summary-card summary-card--neutral">
          <span className="summary-label">{lang === 'ar' ? 'المعاملات' : 'Transactions'}</span>
          <span className="summary-value">{transactions.length}</span>
        </div>
        <div className="summary-card summary-card--in">
          <span className="summary-label">{lang === 'ar' ? 'الإيرادات' : 'Income'}</span>
          <span className="summary-value">{formatAmount(income)}</span>
        </div>
        <div className="summary-card summary-card--out">
          <span className="summary-label">{lang === 'ar' ? 'المصروفات' : 'Expenses'}</span>
          <span className="summary-value">{formatAmount(expenses)}</span>
        </div>
        <div className={`summary-card ${net >= 0 ? 'summary-card--in' : 'summary-card--out'}`}>
          <span className="summary-label">{lang === 'ar' ? 'الصافي' : 'Net'}</span>
          <span className="summary-value">{formatAmount(net)}</span>
        </div>
      </div>

      {/* ── Charts placeholder (Day 9) ── */}
      <div className="charts-placeholder">
        <span>📊 {lang === 'ar' ? 'المخططات قادمة قريباً' : 'Charts coming soon'}</span>
      </div>

      {/* ── Insights ── */}
      <section className="dashboard-section">
        <h2 className="section-title">
          {lang === 'ar' ? '💡 رؤى ادخارية' : '💡 Savings Insights'}
        </h2>

        {insightLoad ? (
          <div className="insights-loading">
            <div className="spinner-sm" />
            <span>{lang === 'ar' ? 'جاري توليد الرؤى...' : 'Generating insights...'}</span>
          </div>
        ) : insights.length === 0 ? (
          <p className="insights-empty">
            {lang === 'ar' ? 'لا توجد رؤى متاحة حالياً.' : 'No insights available.'}
          </p>
        ) : (
          <div className="insights-grid">
            {insights.map((ins, i) => (
              <InsightCard key={i} insight={ins} lang={lang} />
            ))}
          </div>
        )}
      </section>

      {/* ── Transaction table ── */}
      <section className="dashboard-section">
        <h2 className="section-title">
          {lang === 'ar' ? 'تفاصيل المعاملات' : 'Transaction Details'}
        </h2>
        <TransactionTable
          transactions={transactions}
          onCategoryChange={handleCategoryChange}
        />
      </section>

    </main>
  );
}
