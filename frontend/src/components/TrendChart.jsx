import { formatAmount } from '../lib/format';

const shortLabel = (dateStr) => {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' });
};

export default function TrendChart({ data, labelKey = 'day' }) {
  if (!data.length) {
    return <p className="empty-state">No spending yet for this period.</p>;
  }

  const max = Math.max(...data.map((d) => Number(d.total)), 0.01);

  return (
    <div className="trend-chart" role="img" aria-label="Spending trend">
      {data.map((row) => {
        const value = Number(row.total);
        const height = Math.max((value / max) * 100, value > 0 ? 6 : 0);
        return (
          <div className="trend-col" key={row[labelKey]} title={formatAmount(value)}>
            <span className="trend-value">{value ? formatAmount(value) : ''}</span>
            <span className="trend-track">
              <span className="trend-fill" style={{ height: `${height}%` }} />
            </span>
            <span className="trend-label">{shortLabel(row[labelKey])}</span>
          </div>
        );
      })}
    </div>
  );
}
