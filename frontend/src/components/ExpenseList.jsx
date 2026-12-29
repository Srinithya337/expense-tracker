function formatAmount(value) {
  return `$${Number(value || 0).toFixed(2)}`;
}

export default function ExpenseList({ expenses, onEdit, onDelete, editingId }) {
  return (
    <section className="card">
      <div className="section-header">
        <h2>Expenses</h2>
        <span className="count-badge">{expenses.length}</span>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-state">
          <p>No expenses yet.</p>
          <p className="muted-text">
            Add your first expense using the form above to start tracking.
          </p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Category</th>
                <th className="align-right">Amount</th>
                <th className="align-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => {
                const isEditing = editingId === expense.id;
                return (
                  <tr
                    key={expense.id}
                    className={isEditing ? "editing-row" : undefined}
                  >
                    <td className="date-cell">{expense.date}</td>
                    <td className="title-cell">{expense.title}</td>
                    <td>
                      <span className="category-pill">{expense.category}</span>
                    </td>
                    <td className="align-right amount-cell">
                      {formatAmount(expense.amount)}
                    </td>
                    <td className="align-right actions-cell">
                      <button
                        type="button"
                        className="btn btn-small btn-secondary"
                        onClick={() => onEdit(expense)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-small btn-danger"
                        onClick={() => onDelete(expense.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
