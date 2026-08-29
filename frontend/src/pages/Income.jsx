import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { LuPlus, LuDownload } from "react-icons/lu";
import DashboardLayout from "../components/DashboardLayout";
import LineChartComponent from "../components/LineChartComponent";
import TransactionItem from "../components/TransactionItem";
import Modal from "../components/Modal";
import AddIncomeForm from "../components/AddIncomeForm";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";

const Income = () => {
  const [incomeData, setIncomeData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  const fetchIncome = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.INCOME.GET_ALL);
      setIncomeData(response.data);
    } catch (err) {
      toast.error("Failed to load income data");
    } finally {
      setLoading(false);
    }
  };

  const handleAddIncome = async (form) => {
    if (!form.source.trim()) {
      toast.error("Please enter an income source");
      return;
    }
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    try {
      await axiosInstance.post(API_PATHS.INCOME.ADD, {
        source: form.source,
        amount: Number(form.amount),
        date: form.date || undefined,
        icon: form.icon,
      });
      setOpenModal(false);
      toast.success("Income added successfully");
      fetchIncome();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add income");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(API_PATHS.INCOME.DELETE(id));
      toast.success("Income deleted successfully");
      fetchIncome();
    } catch (err) {
      toast.error("Failed to delete income");
    }
  };

  const handleDownload = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.INCOME.DOWNLOAD_EXCEL, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "income_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      toast.error("Failed to download Excel file");
    }
  };

  useEffect(() => {
    fetchIncome();
  }, []);

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Income</h2>
        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 text-sm font-medium border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
          >
            <LuDownload size={16} /> Download
          </button>
          <button
            onClick={() => setOpenModal(true)}
            className="flex items-center gap-2 text-sm font-medium bg-primary text-white px-4 py-2 rounded-lg hover:opacity-90"
          >
            <LuPlus size={16} /> Add Income
          </button>
        </div>
      </div>

      <div className="mb-6">
        <LineChartComponent data={incomeData} dataKey="amount" title="Income Overview" color="#16a34a" />
      </div>

      <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
        <h5 className="text-base font-semibold text-gray-800 mb-3">Income Sources</h5>
        {loading && <p className="text-sm text-gray-400">Loading...</p>}
        {!loading && incomeData.length === 0 && (
          <p className="text-sm text-gray-400 py-4">No income records yet</p>
        )}
        <div className="flex flex-col divide-y divide-gray-100">
          {incomeData.map((item) => (
            <TransactionItem key={item._id} item={item} type="income" onDelete={handleDelete} />
          ))}
        </div>
      </div>

      <Modal isOpen={openModal} onClose={() => setOpenModal(false)} title="Add Income">
        <AddIncomeForm onAddIncome={handleAddIncome} />
      </Modal>
    </DashboardLayout>
  );
};

export default Income;
