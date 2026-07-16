const formatAmount = (amount) => `K${Number(amount).toFixed(2)}`;

const shortLabel = (dateStr) => {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' });
};

export default function TrendChart({ data, labelKey = 'day' }) {
  if (!data.length) {
    return <p className="empty-state">No spending yet for this period.</p>;
  }

  const max = Math.max(...data.map((d) => Number(d.total)), 0.01);

  return (
    <div>
      {data.map((row) => (
        <div className="bar-row" key={row[labelKey]}>
          <span className="bar-label">{shortLabel(row[labelKey])}</span>
          <span className="bar-track">
            <span
              className="bar-fill"
              style={{
                width: `${(Number(row.total) / max) * 100}%`,
                background: 'var(--series-1)',
              }}
            />
          </span>
          <span className="bar-value">{formatAmount(row.total)}</span>
        </div>
      ))}
    </div>
  );
}
