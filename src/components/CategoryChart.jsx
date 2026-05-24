import { useNavigate } from 'react-router-dom';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { formatAmount } from '../utilities/helpers';
import '../styles/components/CategoryChart.css';

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, pct, lang }) => {
  if (pct < 5) return null;
  const RAD = Math.PI / 180;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RAD);
  const y = cy + r * Math.sin(-midAngle * RAD);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central"
      fontSize={12} fontWeight={700}>
      {pct}{lang === 'ar' ? '٪' : '%'}
    </text>
  );
};

const makeTooltip = (lang) => ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-name">{lang === 'ar' ? d.nameAr : d.name}</p>
      <p className="chart-tooltip-val">{formatAmount(d.value, 'SAR', lang)}</p>
      <p className="chart-tooltip-hint">
        {lang === 'ar' ? 'اضغط للتفاصيل ↗' : 'Click for details ↗'}
      </p>
    </div>
  );
};

const makeLegend = (lang, onClickLegend) => ({ payload }) => (
  <ul className="cat-legend">
    {payload.map((entry, i) => (
      <li
        key={i}
        className="cat-legend-item cat-legend-item--link"
        onClick={() => onClickLegend?.(entry.payload.slug)}
      >
        <span className="cat-legend-dot" style={{ background: entry.color }} />
        <span>{lang === 'ar' ? entry.payload.nameAr : entry.payload.name}</span>
      </li>
    ))}
  </ul>
);

export default function CategoryChart({ data, lang = 'ar', transactions = [] }) {
  const navigate = useNavigate();

  if (!data?.length) return null;

  const total   = data.reduce((s, d) => s + d.value, 0);
  const withPct = data.map(d => ({ ...d, pct: Math.round((d.value / total) * 100) }));

  const goToCategory = (slug) => {
    navigate(`/category/${slug}`, { state: { transactions } });
  };

  return (
    <div className="cat-chart-wrap">
      <h3 className="chart-title">
        {lang === 'ar' ? 'الإنفاق حسب الفئة' : 'Spending by Category'}
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={withPct}
            cx="50%"
            cy="50%"
            outerRadius={100}
            innerRadius={50}
            dataKey="value"
            labelLine={false}
            label={(props) => renderCustomLabel({ ...props, lang })}
            cursor="pointer"
            onClick={(d) => goToCategory(d.slug)}
          >
            {withPct.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={makeTooltip(lang)} />
          <Legend content={makeLegend(lang, goToCategory)} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
