import { useEffect, useState } from "react";

const DEFAULT_CATEGORIES = [
  "Food",
  "Transport",
  "Housing",
  "Utilities",
  "Entertainment",
  "Shopping",
  "Health",
  "Other",
];

function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createEmptyForm() {
  return {
    title: "",
    amount: "",
    category: "Food",
    date: getTodayDate(),
  };
}

export default function ExpenseForm({ onSubmit, editingExpense, onCancelEdit }) {
  const [formData, setFormData] = useState(createEmptyForm);
  const [validationError, setValidationError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Sync form fields whenever the user clicks Edit or cancels editing
  useEffect(() => {
    setValidationError("");
    if (editingExpense) {
      setFormData({
        title: editingExpense.title,
        amount: String(editingExpense.amount),
        category: editingExpense.category,
        date: editingExpense.date,
      });
    } else {
      setFormData(createEmptyForm());
    }
  }, [editingExpense]);

  // Keep any custom category visible if an expense was added outside the UI (e.g., via /docs)
  const categoryOptions =
    editingExpense && !DEFAULT_CATEGORIES.includes(editingExpense.category)
      ? [editingExpense.category, ...DEFAULT_CATEGORIES]
      : DEFAULT_CATEGORIES;

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) {
      setValidationError("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = formData.title.trim();
    const numericAmount = Number(formData.amount);

    if (!trimmedTitle) {
      setValidationError("Please enter a title for the expense.");
      return;
    }
    if (!formData.amount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      setValidationError("Please enter an amount greater than 0.");
      return;
    }
    if (!formData.category) {
      setValidationError("Please select a category.");
      return;
    }
    if (!formData.date) {
      setValidationError("Please choose a date.");
      return;
    }

    setSubmitting(true);
    setValidationError("");

    try {
      const success = await onSubmit({
        title: trimmedTitle,
        amount: numericAmount,
        category: formData.category,
        date: formData.date,
      });

      // Reset form after creating a new expense
      if (success && !editingExpense) {
        setFormData(createEmptyForm());
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="card">
      <h2>{editingExpense ? "Edit Expense" : "Add Expense"}</h2>

      <form className="expense-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            maxLength={100}
            placeholder="e.g., Grocery run"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        {validationError && (
          <p className="inline-error" role="alert">
            {validationError}
          </p>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting
              ? "Saving..."
              : editingExpense
                ? "Save Changes"
                : "Add Expense"}
          </button>

          {editingExpense && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
              disabled={submitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
