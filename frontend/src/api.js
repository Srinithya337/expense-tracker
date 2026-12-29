const API_BASE_URL = "http://127.0.0.1:8000";

async function handleResponse(response) {
  if (!response.ok) {
    let errorMessage = `Request failed (${response.status} ${response.statusText})`;

    try {
      const errorData = await response.json();
      if (typeof errorData.detail === "string") {
        errorMessage = errorData.detail;
      } else if (Array.isArray(errorData.detail) && errorData.detail.length > 0) {
        errorMessage = errorData.detail.map((item) => item.msg).join(", ");
      }
    } catch {
      // Keep the fallback message if the error response isn't valid JSON
    }

    throw new Error(errorMessage);
  }

  // DELETE returns 204 No Content with an empty body
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function getExpenses() {
  const response = await fetch(`${API_BASE_URL}/expenses`);
  return handleResponse(response);
}

export async function getSummary() {
  const response = await fetch(`${API_BASE_URL}/expenses/summary`);
  return handleResponse(response);
}

export async function createExpense(data) {
  const response = await fetch(`${API_BASE_URL}/expenses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function updateExpense(id, data) {
  const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return handleResponse(response);
}

export async function deleteExpense(id) {
  const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
    method: "DELETE",
  });
  return handleResponse(response);
}
