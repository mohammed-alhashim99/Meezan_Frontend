import '../styles/components/InsightCard.css';

const TYPE_CONFIG = {
  warning: { icon: '⚠️', accent: '#ef4444', bg: '#fef2f2' },
  success: { icon: '✅', accent: '#10b981', bg: '#f0fdf4' },
  info:    { icon: '💡', accent: '#3b82f6', bg: '#eff6ff' },
};

export default function InsightCard({ insight, lang = 'ar' }) {
  const cfg = TYPE_CONFIG[insight.type] || TYPE_CONFIG.info;

  const title = lang === 'ar' ? insight.title_ar : insight.title_en;
  const body  = lang === 'ar' ? insight.body_ar  : insight.body_en;
  const tip   = lang === 'ar' ? insight.tip_ar   : insight.tip_en;

  return (
    <article
      className="insight-card"
      style={{ '--accent': cfg.accent, '--bg': cfg.bg }}
    >
      <div className="insight-icon">{cfg.icon}</div>
      <div className="insight-content">
        <h3 className="insight-title">{title}</h3>
        <p  className="insight-body">{body}</p>
        <p  className="insight-tip">
          <span className="insight-tip-label">
            {lang === 'ar' ? 'نصيحة:' : 'Tip:'}
          </span>{' '}
          {tip}
        </p>
      </div>
    </article>
  );
}
