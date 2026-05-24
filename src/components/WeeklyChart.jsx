import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts';
import { formatAmount } from '../utilities/helpers';
import '../styles/components/WeeklyChart.css';

const makeTooltip = (lang) => ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-name">{label}</p>
      <p className="chart-tooltip-val">{formatAmount(payload[0].value, 'SAR', lang)}</p>
    </div>
  );
};

export default function WeeklyChart({ data, lang = 'ar' }) {
  if (!data?.length) return null;

  const max = Math.max(...data.map(d => d.amount));

  return (
    <div className="weekly-chart-wrap">
      <h3 className="chart-title">
        {lang === 'ar' ? 'الإنفاق الأسبوعي' : 'Weekly Spending'}
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 8, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 11, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#6b7280' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => `${(v / 1000).toFixed(0)}k`}
            width={36}
          />
          <Tooltip content={makeTooltip(lang)} cursor={{ fill: 'rgba(26,107,90,0.06)' }} />
          <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={entry.amount === max ? '#1a6b5a' : '#22917a'}
                fillOpacity={entry.amount === max ? 1 : 0.65}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
