const CATEGORY_COLORS = {
  'Food': 'var(--series-1)',
  'Transport': 'var(--series-2)',
  'Rent': 'var(--series-3)',
  'Utilities': 'var(--series-4)',
  'Books & Supplies': 'var(--series-5)',
  'Entertainment': 'var(--series-6)',
  'Health': 'var(--series-7)',
  'Savings': 'var(--series-8)',
  'Other': 'var(--series-other)',
};

const formatAmount = (amount) => `K${Number(amount).toFixed(2)}`;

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
