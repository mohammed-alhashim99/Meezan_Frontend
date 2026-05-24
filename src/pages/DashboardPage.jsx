import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

import TransactionTable from '../components/TransactionTable';
import InsightCard      from '../components/InsightCard';
import CategoryChart    from '../components/CategoryChart';
import WeeklyChart      from '../components/WeeklyChart';
import MerchantList     from '../components/MerchantList';

import { getInsights }  from '../utilities/api';
import {
  formatAmount, CAT_AR,
  buildCategoryData, buildWeeklyData, buildMerchantData,
} from '../utilities/helpers';
import '../styles/pages/DashboardPage.css';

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
  }, []); // eslint-disable-line

  // ── Switch document direction & language when lang changes ───────────────
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir  = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // ── Summary ──────────────────────────────────────────────────────────────
  const income   = transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
  const net      = income - expenses;

  // ── Chart data (recompute when transactions change) ──────────────────────
  const catData      = buildCategoryData(transactions);
  const weeklyData   = buildWeeklyData(transactions);
  const merchantData = buildMerchantData(transactions);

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
          <button className="btn-lang" onClick={() => setLang(l => l === 'ar' ? 'en' : 'ar')}>
            {lang === 'ar' ? 'EN' : 'عر'}
          </button>
          <Link to="/" className="btn-secondary">
            {lang === 'ar' ? 'رفع ملف جديد' : 'Upload New File'}
          </Link>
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
          <span className="summary-value">{formatAmount(income, 'SAR', lang)}</span>
        </div>
        <div className="summary-card summary-card--out">
          <span className="summary-label">{lang === 'ar' ? 'المصروفات' : 'Expenses'}</span>
          <span className="summary-value">{formatAmount(expenses, 'SAR', lang)}</span>
        </div>
        <div className={`summary-card ${net >= 0 ? 'summary-card--in' : 'summary-card--out'}`}>
          <span className="summary-label">{lang === 'ar' ? 'الصافي' : 'Net'}</span>
          <span className="summary-value">{formatAmount(net, 'SAR', lang)}</span>
        </div>
      </div>

      {/* ── Charts row ── */}
      <div className="charts-row">
        <CategoryChart data={catData} lang={lang} transactions={transactions} />
        <WeeklyChart   data={weeklyData} lang={lang} />
      </div>

      {/* ── Merchant list ── */}
      <div className="dashboard-section">
        <MerchantList data={merchantData} lang={lang} />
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
            {lang === 'ar' ? 'لا توجد رؤى متاحة.' : 'No insights available.'}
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
          lang={lang}
        />
      </section>

    </main>
  );
}
