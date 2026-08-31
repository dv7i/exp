import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { LuPlus, LuDownload } from "react-icons/lu";
import DashboardLayout from "../components/DashboardLayout";
import BarChartComponent from "../components/BarChartComponent";
import TransactionItem from "../components/TransactionItem";
import Modal from "../components/Modal";
import AddExpenseForm from "../components/AddExpenseForm";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

const Expense = () => {
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  const fetchExpense = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.EXPENSE.GET_ALL);
      setExpenseData(response.data);
    } catch (err) {
      toast.error("Failed to load expense data");
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (form) => {
    if (!form.category.trim()) {
      toast.error("Please enter a category");
      return;
    }
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    try {
      await axiosInstance.post(API_PATHS.EXPENSE.ADD, {
        category: form.category,
        amount: Number(form.amount),
        date: form.date || undefined,
        icon: form.icon,
      });
      setOpenModal(false);
      toast.success("Expense added successfully");
      fetchExpense();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add expense");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(API_PATHS.EXPENSE.DELETE(id));
      toast.success("Expense deleted successfully");
      fetchExpense();
    } catch (err) {
      toast.error("Failed to delete expense");
    }
  };

  const handleDownload = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.EXPENSE.DOWNLOAD_EXCEL, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "expense_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      toast.error("Failed to download Excel file");
    }
  };

  useEffect(() => {
    fetchExpense();
  }, []);

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl font-semibold text-ink">Expense Ledger</h2>
        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 text-sm font-medium border border-ink/20 text-ink px-4 py-2 rounded-lg hover:bg-ink/5 transition-colors"
          >
            <LuDownload size={16} /> Download
          </button>
          <button
            onClick={() => setOpenModal(true)}
            className="flex items-center gap-2 text-sm font-medium bg-ink text-paper px-4 py-2 rounded-lg hover:bg-ink/90 transition-colors border-b-2 border-gold"
          >
            <LuPlus size={16} /> Add Expense
          </button>
        </div>
      </div>

      <div className="mb-6">
        <BarChartComponent
          data={expenseData}
          dataKey="amount"
          title="Expense Overview"
          color="#fa2c37"
        />
      </div>

      <div className="lift-card paper-grain rise-in bg-white rounded-xl p-5 border border-ink/10 shadow-sm">
        <h5 className="font-display text-lg font-semibold text-ink mb-3">Expense Categories</h5>
        {loading && <p className="text-sm text-ink/40 italic font-display">Loading...</p>}
        {!loading && expenseData.length === 0 && (
          <p className="text-sm text-ink/40 py-4 italic font-display">No expense entries in the ledger yet.</p>
        )}
        <div className="flex flex-col divide-y divide-ink/5">
          {expenseData.map((item) => (
            <TransactionItem key={item._id} item={item} type="expense" onDelete={handleDelete} />
          ))}
        </div>
      </div>

      <Modal isOpen={openModal} onClose={() => setOpenModal(false)} title="Add Expense">
        <AddExpenseForm onAddExpense={handleAddExpense} />
      </Modal>
    </DashboardLayout>
  );
};

export default Expense;
