import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { addExpense, editExpense } from "../services/api";
import { fetchExpenses } from "../services/api";

function AddEditExpense({ type, data, close, fetch }) {
  useEffect(() => {
    getExpenseList();
  }, []);
  const [form, setForm] = useState({
    id: 0,
    title: "",
    amount: "",
    category: "",
    date: "",
  });

  const getExpenseList = async () => {
    await fetchExpenses();
  };

  useEffect(() => {
    if (data) {
      setForm({
        id: data.id,
        title: data.title || "",
        amount: data.amount || "",
        category: data.category || "",
        date: data.date ? new Date(data.date).toISOString().split("T")[0] : "",
      });
    }
  }, [data, type]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = (data) => {
    if (!(data.title && data.amount && data.category && data.date)) {
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    const validate = validateForm(form);

    if (!validate) {
      toast.error("Please fill required fields");
      return;
    }

    if (type === "ADD") {
      await addExpense(form);
      toast.success("Transaction Added Successfully");
    } else {
      await editExpense(form.id, {
        title: form.title,
        amount: form.amount,
        category: form.category,
        date: form.date,
      });
      toast.success("Transaction Updated Successfully");
    }

    close();
    fetch();
  };

  return (
    <>
      <div className="modal-overlay">
        <div className="modal">
          <h3>{type === "ADD" ? "Add Expense" : "Edit Expense"}</h3>

          <input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
          />

          <input
            name="amount"
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />

          <div className="modal-actions">
            <button className="save" onClick={handleSubmit}>
              {type === "ADD" ? "Save" : "Update"}
            </button>

            <button
              className="cancel"
              onClick={() => {
                close();
                fetch();
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

      {/* ================= CSS ================= */}
      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal {
          background: white;
          width: 350px;
          padding: 25px;
          border-radius: 12px;
        }

        .modal h3 {
          margin-bottom: 15px;
        }

        .modal input {
          width: 100%;
          padding: 8px;
          margin-bottom: 12px;
          border-radius: 6px;
          border: 1px solid #ddd;
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
        }

        .save {
          background: #4f46e5;
          color: white;
          border: none;
          padding: 8px 14px;
          border-radius: 6px;
          cursor: pointer;
        }

        .cancel {
          background: #eee;
          border: none;
          padding: 8px 14px;
          border-radius: 6px;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}

export default AddEditExpense;
