import { useEffect, useState } from "react";
import AddEditExpense from "./AddEditExpense";
import { deleteExpense, fetchExpenses } from "../services/api";
import { toast } from "react-toastify";

function Dashboard() {
  const [modal, setModalOpen] = useState(false);
  const [type, setType] = useState("");
  const [data, setData] = useState({});
  const [count, setCount] = useState(0);
  const [Transactionlist, setList] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    getExpenseList();
  }, []);

  const getExpenseList = async () => {
    const list = await fetchExpenses();
    setList(list);
    setCount(list?.length);
    const totalAmount = list.reduce((sum, item) => {
      return sum + Number(item.amount || 0);
    }, 0);

    setTotal(totalAmount);
  };

  const openModal = () => {
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
  };

  const deleteItem = async (id) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );
    if (!isConfirmed) return;

    await deleteExpense(id);
    toast.success(`Item with id ${id} deleted successfully`);
    getExpenseList();
  };

  return (
    <>
      <div className="dashboard">
        <nav className="navbar">
          <h2>Expense Tracker</h2>
          <small>Total: ₹{total}</small>

          {/* Add Transaction Button */}
          <button
            className="add-btn"
            onClick={() => {
              openModal();
              setType("ADD");
              setData({ id: Number(count) + 1 });
            }}
          >
            + Add
          </button>
        </nav>
        <div className="transaction-container">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Transactionlist?.length > 0 ? (
                Transactionlist.map((item) => {
                  return (
                    <tr key={item.id}>
                      <td>{item.title}</td>
                      <td>{item.amount}</td>
                      <td>{item.category}</td>
                      <td>{item.date}</td>
                      <td className="actions">
                        <span
                          className="edit"
                          onClick={() => {
                            openModal();
                            setData(item);
                            setType("EDIT");
                          }}
                        >
                          ✏️
                        </span>
                        <span
                          className="delete"
                          onClick={() => deleteItem(item.id)}
                        >
                          🗑️
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No data found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {modal ? (
        <AddEditExpense
          type={type}
          data={data}
          close={closeModal}
          fetch={getExpenseList}
        />
      ) : (
        <div></div>
      )}
      <style>
        {`
        .dashboard {
          padding: 20px 40px;
        }

        /* Navbar */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: white;
          padding: 15px 25px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }

        .add-btn {
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          background: #4f46e5;
          color: white;
          cursor: pointer;
        }

        .add-btn:hover {
          opacity: 0.9;
        }

        /* Transaction Section */
        .transaction-container {
          margin-top: 30px;
          background: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }

        .transaction-container h3 {
          margin-bottom: 15px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th, td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid #eee;
        }

        th {
          background: #fafafa;
        }

        .actions span {
          cursor: pointer;
          margin-right: 10px;
        }

        .edit:hover {
          color: green;
        }

        .delete:hover {
          color: red;
        }
        `}
      </style>
    </>
  );
}

export default Dashboard;
