const BASE_URL = "http://localhost:5000/transactions";

export const fetchExpenses = async () => {
  const list = await fetch(BASE_URL, { method: "GET" });
  return list.json();
};

export const addExpense = async (data) => {
  await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const editExpense = async (id, data) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const deleteExpense = async (id) => {
  const newId = Number(id);
  await fetch(`${BASE_URL}/${newId}`, {
    method: "DELETE",
  });
};
