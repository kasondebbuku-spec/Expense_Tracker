import { CATEGORY_COLORS } from '../lib/categories';
import { formatAmount } from '../lib/format';

export default function CategoryBreakdown({ data }) {
  if (!data.length) {
    return <p className="empty-state">No spending yet for this period.</p>;
  }

  const max = Math.max(...data.map((d) => Number(d.total)));

  return (
    <div>
      {data.map((row) => (
        <div className="bar-row" key={row.category}>
          <span className="bar-label">{row.category}</span>
          <span className="bar-track">
            <span
              className="bar-fill"
              style={{
                width: max ? `${(Number(row.total) / max) * 100}%` : 0,
                background: CATEGORY_COLORS[row.category] || 'var(--series-other)',
              }}
            />
          </span>
          <span className="bar-value">{formatAmount(row.total)}</span>
        </div>
      ))}
    </div>
  );
}
