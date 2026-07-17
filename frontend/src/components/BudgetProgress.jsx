const formatAmount = (amount) => `K${Number(amount).toFixed(2)}`;

const statusFor = (percent) => {
  if (percent > 100) return { tone: 'critical', label: 'Over budget' };
  if (percent >= 80) return { tone: 'warning', label: 'Near limit' };
  return { tone: 'good', label: 'On track' };
};

function Row({ name, budget, spent }) {
  if (budget == null) {
    return (
      <div className="budget-row">
        <div className="budget-row-header">
          <span className="budget-name">{name}</span>
          <span className="budget-figures">{formatAmount(spent)} spent · no budget set</span>
        </div>
      </div>
    );
  }

  const percent = budget > 0 ? Math.round((spent / budget) * 100) : 0;
  const { tone, label } = statusFor(percent);
  const fillWidth = Math.min(percent, 100);

  return (
    <div className="budget-row">
      <div className="budget-row-header">
        <span className="budget-name">{name}</span>
        <span className="budget-figures">{formatAmount(spent)} of {formatAmount(budget)}</span>
      </div>
      <div className="budget-track">
        <div
          className="budget-fill"
          style={{ width: `${fillWidth}%`, background: `var(--status-${tone})` }}
        />
      </div>
      <div className={`budget-status-line ${tone}`}>
        <span className={`status-dot ${tone}`} />
        <span>{label} · {percent}%</span>
      </div>
    </div>
  );
}

export default function BudgetProgress({ overall, byCategory }) {
  if (!overall && !byCategory.length) {
    return <p className="empty-state">No budgets set for this month yet.</p>;
  }

  return (
    <div>
      {overall && <Row name="Overall" budget={overall.budget} spent={overall.spent} />}
      {byCategory.map((row) => (
        <Row key={row.category} name={row.category} budget={row.budget} spent={row.spent} />
      ))}
    </div>
  );
}
