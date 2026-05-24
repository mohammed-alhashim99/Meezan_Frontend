import { formatAmount } from '../utilities/helpers';
import '../styles/components/MerchantList.css';

export default function MerchantList({ data, lang = 'ar' }) {
  if (!data?.length) return null;

  return (
    <div className="merchant-list-wrap">
      <h3 className="chart-title">
        {lang === 'ar' ? 'أبرز التجار' : 'Top Merchants'}
      </h3>
      <ul className="merchant-list">
        {data.map((m, i) => (
          <li key={i} className="merchant-item">
            <span className="merchant-rank">#{i + 1}</span>
            <span className="merchant-name">{m.merchant}</span>
            <div className="merchant-bar-wrap">
              <div
                className="merchant-bar"
                style={{ width: `${m.pct}%` }}
              />
            </div>
            <span className="merchant-pct">{m.pct}{lang === 'ar' ? '٪' : '%'}</span>
            <span className="merchant-amount">{formatAmount(m.amount, 'SAR', lang)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
