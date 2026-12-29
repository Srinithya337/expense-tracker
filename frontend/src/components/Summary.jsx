function formatAmount(value) {
  return `$${Number(value || 0).toFixed(2)}`;
}

export default function Summary({ summary }) {
  const total = summary?.total ?? 0;
  const categories = Object.entries(summary?.by_category ?? {}).sort(
    ([, a], [, b]) => b - a
  );

  return (
    <section className="card summary-card">
      <h2>Summary</h2>

      <div className="summary-total">
        <span className="summary-label">Total Spent</span>
        <span className="summary-value">{formatAmount(total)}</span>
      </div>

      <div className="summary-breakdown">
        <h3>By Category</h3>
        {categories.length === 0 ? (
          <p className="muted-text">No spending recorded yet.</p>
        ) : (
          <ul className="category-list">
            {categories.map(([category, amount]) => {
              const percent = total > 0 ? (amount / total) * 100 : 0;
              return (
                <li key={category} className="category-item">
                  <div className="category-row">
                    <span className="category-name">{category}</span>
                    <span className="category-amount">
                      {formatAmount(amount)}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
