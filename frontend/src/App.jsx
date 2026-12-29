import { useCallback, useEffect, useState } from "react";

import {
  createExpense,
  deleteExpense,
  getExpenses,
  getSummary,
  updateExpense,
} from "./api.js";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import Summary from "./components/Summary.jsx";

const EMPTY_SUMMARY = { total: 0, by_category: {} };

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    try {
      const [expensesData, summaryData] = await Promise.all([
        getExpenses(),
        getSummary(),
      ]);
      setExpenses(expensesData);
      setSummary(summaryData);
      setError("");
    } catch (err) {
      setError(err.message || "Could not load expenses from the server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleFormSubmit(data) {
    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, data);
        setEditingExpense(null);
      } else {
        await createExpense(data);
      }
      await loadData();
      return true;
    } catch (err) {
      setError(err.message || "Failed to save the expense.");
      return false;
    }
  }

  function handleEdit(expense) {
    setError("");
    setEditingExpense(expense);
  }

  function handleCancelEdit() {
    setEditingExpense(null);
  }

  async function handleDelete(id) {
    try {
      await deleteExpense(id);
      if (editingExpense?.id === id) {
        setEditingExpense(null);
      }
      await loadData();
    } catch (err) {
      setError(err.message || "Failed to delete the expense.");
    }
  }

  return (
    <div className="container">
      <header className="app-header">
        <h1>Personal Expense Tracker</h1>
        <p className="subtitle">Track daily spending and see where your money goes.</p>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="btn-dismiss"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            Dismiss
          </button>
        </div>
      )}

      {loading ? (
        <div className="card loading-state">
          <p className="muted-text">Loading your expenses...</p>
        </div>
      ) : (
        <main className="main-content">
          <div className="top-grid">
            <ExpenseForm
              onSubmit={handleFormSubmit}
              editingExpense={editingExpense}
              onCancelEdit={handleCancelEdit}
            />
            <Summary summary={summary} />
          </div>

          <ExpenseList
            expenses={expenses}
            onEdit={handleEdit}
            onDelete={handleDelete}
            editingId={editingExpense?.id}
          />
        </main>
      )}
    </div>
  );
}
